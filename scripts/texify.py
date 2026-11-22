"""Turn bare mathematics in the site's texts into TeX \\( … \\) (rendered by KaTeX).

Finds mathematical spans written in Unicode or ASCII (ζ(s)=∏_p (1−p^{-s})^{-1}, Re s>1, m≍√x, G_χ,
π↦π⊞μ_j[t]) and rewrites each as one inline formula; long Lean names and paths found outside code
are put in backticks instead. Code, existing TeX, links, URLs and status marks are left alone.

YAML files are edited line by line (comments and layout kept): only the values of text keys
(title, en, summary, plan, zh, why, intro, claim, note, …) and the lines of their block scalars.
Markdown files are edited as a whole. `scripts/check-math.mjs` lists what is left.

Run: python3 -I scripts/texify.py [--write] FILE…   (without --write: report only)
"""
import re
import sys
import unicodedata

GREEK = {
    "α": r"\alpha", "β": r"\beta", "γ": r"\gamma", "δ": r"\delta", "ε": r"\varepsilon", "ϵ": r"\epsilon", "ζ": r"\zeta",
    "η": r"\eta", "θ": r"\theta", "ϑ": r"\vartheta", "ι": r"\iota", "κ": r"\kappa", "λ": r"\lambda", "μ": r"\mu", "ν": r"\nu",
    "ξ": r"\xi", "π": r"\pi", "ρ": r"\rho", "σ": r"\sigma", "ς": r"\varsigma", "τ": r"\tau", "υ": r"\upsilon", "φ": r"\varphi",
    "ϕ": r"\phi", "χ": r"\chi", "ψ": r"\psi", "ω": r"\omega", "Γ": r"\Gamma", "Δ": r"\Delta", "Θ": r"\Theta", "Λ": r"\Lambda",
    "Ξ": r"\Xi", "Π": r"\Pi", "Σ": r"\Sigma", "Υ": r"\Upsilon", "Φ": r"\Phi", "Ψ": r"\Psi", "Ω": r"\Omega",
}
SYMBOLS = {
    "∑": r"\sum", "∏": r"\prod", "∫": r"\int", "∮": r"\oint", "∂": r"\partial", "∇": r"\nabla", "∞": r"\infty",
    "≤": r"\le", "≥": r"\ge", "≦": r"\le", "≧": r"\ge", "≠": r"\ne", "≈": r"\approx", "≅": r"\cong", "≡": r"\equiv",
    "≢": r"\not\equiv", "≍": r"\asymp", "∼": r"\sim", "≃": r"\simeq", "≪": r"\ll", "≫": r"\gg", "∈": r"\in", "∉": r"\notin",
    "∋": r"\ni", "⊂": r"\subset", "⊆": r"\subseteq", "⊃": r"\supset", "⊇": r"\supseteq", "⊊": r"\subsetneq", "∪": r"\cup",
    "∩": r"\cap", "∖": r"\setminus", "×": r"\times", "÷": r"\div", "±": r"\pm", "∓": r"\mp", "→": r"\to", "←": r"\leftarrow",
    "↔": r"\leftrightarrow", "↦": r"\mapsto", "⇒": r"\Rightarrow", "⇐": r"\Leftarrow", "⇔": r"\Leftrightarrow",
    "⟶": r"\longrightarrow", "⟹": r"\Longrightarrow", "⟺": r"\iff", "↪": r"\hookrightarrow", "↠": r"\twoheadrightarrow",
    "⊗": r"\otimes", "⊕": r"\oplus", "⊞": r"\boxplus", "⊠": r"\boxtimes", "⊙": r"\odot", "∘": r"\circ", "∗": r"\ast",
    "⋆": r"\star", "∨": r"\vee", "∧": r"\wedge", "¬": r"\neg", "∀": r"\forall", "∃": r"\exists", "∄": r"\nexists",
    "⌊": r"\lfloor", "⌋": r"\rfloor", "⌈": r"\lceil", "⌉": r"\rceil", "⟨": r"\langle", "⟩": r"\rangle", "∥": r"\parallel",
    "∣": r"\mid", "∤": r"\nmid", "∅": r"\emptyset", "ℂ": r"\mathbb{C}", "ℝ": r"\mathbb{R}", "ℤ": r"\mathbb{Z}", "ℚ": r"\mathbb{Q}",
    "ℕ": r"\mathbb{N}", "ℙ": r"\mathbb{P}", "ℍ": r"\mathbb{H}", "ℓ": r"\ell", "ℏ": r"\hbar", "℘": r"\wp", "ℑ": r"\Im",
    "ℜ": r"\Re", "−": "-", "·": r"\cdot", "…": r"\dots", "⋯": r"\cdots", "′": "'", "″": "''", "Ш": r"\text{Ш}", "√": r"\sqrt",
    "‾": r"\overline{\ }", "⟦": r"\llbracket ", "⟧": r"\rrbracket ", "⋃": r"\bigcup", "⋂": r"\bigcap", "‖": r"\|", "≲": r"\lesssim", "≳": r"\gtrsim", "ϖ": r"\varpi", "≇": r"\ncong",
    "⊔": r"\sqcup", "⊠": r"\boxtimes", "≺": r"\prec", "≻": r"\succ", "∐": r"\coprod", "⨁": r"\bigoplus", "⨂": r"\bigotimes",
    "∠": r"\angle", "△": r"\triangle", "⊥": r"\perp", "∝": r"\propto",
}
SUP = dict(zip("⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁱⁿᵗᵀʳˢᵃᵇᶜᵈᵉᶠᵍʰʲᵏˡᵐᵒᵖᵘᵛʷˣʸᶻ", "0123456789+-=()intTrsabcdefghjklmopuvwxyz"))
SUB = dict(zip("₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑₒₓₕₖₗₘₙₚₛₜ", "0123456789+-=()aeoxhklmnpst"))
COMBINING = {"̄": r"\bar", "̅": r"\overline", "̃": r"\tilde", "̂": r"\hat", "̇": r"\dot"}
OPERATORS = {"log": r"\log", "exp": r"\exp", "cos": r"\cos", "sin": r"\sin", "tan": r"\tan", "det": r"\det", "deg": r"\deg",
             "dim": r"\dim", "max": r"\max", "min": r"\min", "sup": r"\sup", "inf": r"\inf", "lim": r"\lim", "gcd": r"\gcd",
             "ker": r"\ker", "arg": r"\arg", "Re": r"\operatorname{Re}", "Im": r"\operatorname{Im}"}
NAMED = {"lcm", "mod", "conj", "ord", "Gal", "Hom", "End", "Aut", "Spec", "Frob", "rank", "rk", "tr", "Tr", "Res", "Nm", "Ind",
         "Ext", "Pic", "covol", "vol", "sgn", "ht", "supp", "id", "Ad", "ad", "Sym", "Lie", "char", "disc", "cond", "Stab"}
MATH_SIGNAL = re.compile(
    "[" + re.escape("".join(GREEK) + "".join(k for k in SYMBOLS if k not in "·…″") + "".join(SUP) + "".join(SUB)) + "]"
    r"|[\U0001D400-\U0001D7FF]|[A-Za-z0-9)\]}][_^][A-Za-z0-9{(\-+*]|[A-Za-z0-9)][=<>][-−]?[A-Za-z0-9(]|[A-Za-z0-9)]\+[A-Za-z0-9(]|[̄̅]")
OP_TOKEN = re.compile(r"^(?:[=<>+−\-/×·*]|[≤≥≠≈≡≍∼≪≫∈∉⊂⊆∪∩→↦⇒⟹⟺⊗⊕⊞∘≅≃]|<=|>=|->)$")
OP_EDGE_START = re.compile(r"^[=<>+−\-/×·*≤≥≠≈≡≍∼≪≫∈∉⊂⊆∪∩→↦⇒⟹⟺⊗⊕⊞∘^_]")
OP_EDGE_END = re.compile(r"[=<>+−\-/×·*≤≥≠≈≡≍∼≪≫∈∉⊂⊆∪∩→↦⇒⟹⟺⊗⊕⊞∘^_]$")
ATOM = re.compile(r"^(?:[A-Za-z]|\d+(?:[.,]\d+)*|[A-Za-z0-9]{1,2}\([^()\s]{1,8}\)|\([^()\s]{1,8}\)|[A-Za-z0-9]{1,3}/[A-Za-z0-9]{1,3})$")
CODE = re.compile(r"^(?:(?=[\w.']{6,}$)[A-Za-z][\w']*(?:\.[A-Za-z][\w'₀-₉]*)+|[A-Za-z][A-Za-z0-9']*(?:_[A-Za-z0-9']+){2,}|[A-Za-z][a-z0-9]*[A-Z][\w']*_[\w']+|(?:src|lean|content|scripts|Mathlib|public|paper)/[\w./-]+|[\w./-]+\.(?:lean|olean|md|ya?ml|json|py|mjs|js|tex|pdf|toml|txt))$")
BOUNDARY = re.compile(r"[\u2E80-\u9FFF\u3000-\u303F\uFF00-\uFFEF“”‘’《》「」『』\n]| \| |^\||\|$", re.M)
CJK = re.compile(r"[\u2E80-\u9FFF\u3000-\u303F\uFF00-\uFFEF]")


def fancy_letter(ch):
    name = unicodedata.name(ch, "")
    m = re.match(r"MATHEMATICAL (BOLD |)(FRAKTUR|DOUBLE-STRUCK|SCRIPT|BOLD SCRIPT|BOLD|ITALIC|BOLD ITALIC|SANS-SERIF|MONOSPACE) (CAPITAL|SMALL) (\w+)$", name)
    if not m:
        return None
    style, case, letter = m.group(2), m.group(3), m.group(4)
    letter = letter if case == "CAPITAL" else letter.lower()
    macro = {"FRAKTUR": r"\mathfrak", "DOUBLE-STRUCK": r"\mathbb", "SCRIPT": r"\mathcal", "BOLD SCRIPT": r"\mathcal",
             "BOLD": r"\mathbf", "ITALIC": "", "BOLD ITALIC": r"\boldsymbol", "SANS-SERIF": r"\mathsf", "MONOSPACE": r"\mathtt"}[style]
    return f"{macro}{{{letter}}}" if macro else letter


def to_tex(span):
    """The span (bare mathematics) as TeX, without delimiters."""
    out, i, n, brace_stack = [], 0, len(span), []
    span = re.sub(r"\(mod\s+([^()]+)\)", lambda m: "\x00pmod{" + m.group(1).strip() + "}", span.replace("\u2063", " "))
    n = len(span)
    while i < n:
        ch = span[i]
        if ch == "\x00":
            out.append(r"\p")
            i += 1
            continue
        if ch.isascii() and ch.isalpha():
            j = i
            while j < n and span[j].isascii() and span[j].isalpha():
                j += 1
            word = span[i:j]
            prev = "".join(out).rstrip()[-1:] if out else ""
            if prev and prev in "_^":
                if len(word) == 1 or (len(word) == 2 and j < n and span[j] in "_^"):
                    out.append(word[0])
                    i += 1
                    continue
                if len(word) == 2 and not (j < n and span[j] in "_^"):
                    out.append("{" + word + "}")
                    i = j
                    continue
                out.append("{" + (OPERATORS.get(word, r"\mathrm{" + word + "}") if word not in ("Re", "Im") else r"\mathrm{" + word + "}") + "}")
                i = j
                continue
            if out and out[-1] == r"\p" and word == "pmod":
                out[-1] = r"\pmod"
            elif word in OPERATORS:
                out.append(OPERATORS[word] + (" " if j < n and span[j].isalnum() else ""))
            elif word in NAMED:
                out.append(r"\operatorname{" + word + "}")
            elif len(word) >= 3 or word in ("GL", "SL", "SO", "SU", "Sp", "RH", "ZF", "ZB", "CM", "HN", "LG"):
                out.append(r"\mathrm{" + word + "}")
            else:
                out.append(word)
            i = j
            continue
        if ch in SUP or ch in SUB:
            table, mark = (SUP, "^") if ch in SUP else (SUB, "_")
            j = i
            while j < n and span[j] in table:
                j += 1
            out.append(mark + "{" + "".join(table[c] for c in span[i:j]) + "}")
            i = j
            continue
        if ch in COMBINING and out:
            out[-1] = COMBINING[ch] + "{" + out[-1].strip() + "}"
            i += 1
            continue
        if ch == "√":
            j = i + 1
            if j < n and span[j] == "(":
                depth, k = 0, j
                while k < n:
                    depth += span[k] == "("
                    depth -= span[k] == ")"
                    if depth == 0:
                        break
                    k += 1
                out.append(r"\sqrt{" + to_tex(span[j + 1:k]) + "}")
                i = k + 1
                continue
            k = j
            if k < n and span[k] in "−-":
                k += 1
            while k < n and (span[k].isalnum() or span[k] in GREEK or (span[k] == "_" and k + 1 < n and span[k + 1].isalnum())) and not ("\u4e00" <= span[k] <= "\u9fff"):
                k += 1
            out.append(r"\sqrt{" + to_tex(span[j:k]) + "}")
            i = k
            continue
        if ch == "Σ" and i + 1 < n and (span[i + 1] in "_^ " or span[i + 1].isalnum() or span[i + 1] in GREEK):
            out.append(r"\sum" + (" " if span[i + 1].isascii() and span[i + 1].isalpha() else ""))
            i += 1
            continue
        macro = GREEK.get(ch) or SYMBOLS.get(ch) or fancy_letter(ch)
        if macro is not None:
            nxt = span[i + 1] if i + 1 < n else ""
            out.append(macro + (" " if macro.startswith("\\") and macro[-1].isalpha() and (nxt.isascii() and nxt.isalpha()) else ""))
            i += 1
            continue
        if ch == "{" or ch == "}":
            # Braces after a script or a macro group; any other braces are set braces.
            if ch == "{":
                before = "".join(out).rstrip()
                grouping = bool(re.search(r"(?:[_^]|\\\\(?:mathrm|operatorname|mathbb|mathfrak|mathcal|mathbf|mathsf|mathtt|boldsymbol|text|textrm|sqrt|bar|overline|underline|tilde|widetilde|hat|widehat|dot|ddot|vec|pmod|frac|tfrac|dfrac|binom|mathit|operatorname\\*))$", before)) or before.endswith("}")
                brace_stack.append(grouping)
                out.append("{" if grouping else r"\{")
            else:
                out.append("}" if (brace_stack.pop() if brace_stack else True) else r"\}")
            i += 1
            continue
        if ch == "\\":
            out.append(r"\backslash ")
        elif ch in "%#&$":
            out.append("\\" + ch)
        elif ch == "~":
            out.append(r"\sim ")
        elif not ch.isascii():
            out.append(r"\text{" + ch + "}")
        else:
            out.append(ch)
        i += 1
    tex = "".join(out).replace("ZF*", r"\mathrm{ZF}^*")
    # Statement labels such as (S4), (ZF*), (GRH) inside a formula stay upright text.
    tex = re.sub(r"\((?:\\mathrm\{)?(S|ZF|GRH|RH)\}?(\d*)('?)(\^\*|\*)?\)", lambda m: r"\text{(" + m.group(1) + m.group(2) + ("′" if m.group(3) else "") + ("*" if m.group(4) else "") + ")}", tex)
    tex = re.sub(r"([_^])\s*(\\[A-Za-z]+(?:\{[^{}]*\})?)", r"\1{\2}", tex)
    return re.sub(r"\s+", " ", tex).strip()


def balanced_core(token):
    core = token.strip("*,.;:!?")
    while core.startswith(("(", "[")) and core.count(core[0]) > core.count(")" if core[0] == "(" else "]"):
        core = core[1:]
    while core.endswith((")", "]")) and core.count(core[-1]) > core.count("(" if core[-1] == ")" else "["):
        core = core[:-1]
    return core.strip("*,.;:!?")


LABEL = re.compile(r"^\(?(?:S|ZF|GRH|RH)\d*′?\*?\)?[,.;:]?$")


def classify(token, nxt):
    core = balanced_core(token)
    if not core or LABEL.match(token.strip("*")):
        return "word"
    if core in OPERATORS and core not in ("Re", "Im") and nxt and ATOM.match(balanced_core(nxt) or "-"):
        return "core"
    if (core in OPERATORS and core not in ("Re", "Im")) or core == "mod":
        return "atom"
    if core.startswith("(mod\u2063"):
        return "core"
    bare = core.strip("()[]")
    if (CODE.match(core) or CODE.match(bare)) and (not MATH_SIGNAL.search(bare) or re.search(r"[A-Za-z]{4,}", bare)):
        return "code"
    if core.lstrip("|") in ("Re", "Im") and nxt and re.match(r"^\(?[sz]", nxt):
        return "core"
    if OP_TOKEN.match(core) or MATH_SIGNAL.search(core):
        return "core"
    if ATOM.match(core):
        return "atom"
    return "word"


def convert_segment(segment):
    """Converts the math spans of a segment without boundary characters."""
    segment = re.sub(r"\(mod\s+([A-Za-z0-9]+)\)", lambda m: "(mod\u2063" + m.group(1) + ")", segment)
    # “ζ-function”, “ℓ-adic”: the suffix is a word, not part of the formula.
    segment = re.sub(r"(\S)-([a-z]{3,})", lambda m: m.group(1) + " \u2064-" + m.group(2) if (m.group(1) in GREEK or m.group(1) in SYMBOLS or m.group(1) in SUP or m.group(1) in SUB or m.group(1) == ")") else m.group(0), segment)
    marker = re.match(r"^(\s*(?:[-*+]|\d+\.)\s+)", segment)
    if marker:
        return marker.group(1) + convert_segment(segment[marker.end():])
    parts, depth, sqrt_depth, current = [], 0, 0, ""
    for index, ch in enumerate(segment):
        if ch == "{":
            depth += 1
        elif ch == "}":
            depth = max(0, depth - 1)
        elif ch == "(" and (sqrt_depth or (index and segment[index - 1] == "√")):
            sqrt_depth += 1
        elif ch == ")" and sqrt_depth:
            sqrt_depth -= 1
        if ch.isspace() and not depth and not sqrt_depth:
            if current and not current.isspace():
                parts.append(current)
                current = ""
            current += ch
        else:
            if current and current.isspace():
                parts.append(current)
                current = ""
            current += ch
    if current:
        parts.append(current)
    tokens = [(k, p) for k, p in enumerate(parts) if p and not p.isspace()]
    if not tokens:
        return segment
    kinds = [classify(t, tokens[x + 1][1] if x + 1 < len(tokens) else "") for x, (_, t) in enumerate(tokens)]
    for x in range(len(tokens) - 1):
        if tokens[x][1].lstrip("|") in ("Re", "Im") and kinds[x] == "core":
            kinds[x + 1] = "core"
    result = list(parts)
    x = 0
    while x < len(tokens):
        if kinds[x] == "code":
            k, t = tokens[x]
            lead = re.match(r"^[*(\[]*", t).group(0)
            trail = re.search(r"[*,.;:!?)\]]*$", t).group(0)
            result[k] = lead + "`" + t[len(lead):len(t) - len(trail)] + "`" + trail
            x += 1
            continue
        if kinds[x] not in ("core", "atom"):
            x += 1
            continue
        y = x
        def opens(t):
            return t.lstrip("*").startswith("(") and t.count("(") > t.count(")")
        def closes(t):
            return t.rstrip("*,.;:!?").endswith(")") and t.count(")") > t.count("(")
        while y + 1 < len(tokens) and kinds[y + 1] in ("core", "atom") and not opens(tokens[y + 1][1]) and not closes(tokens[y][1]):
            y += 1
        a, b = x, y
        # Atoms at the edges belong to the span only next to an operator.
        def op_start(t):
            return OP_EDGE_START.search(t) or balanced_core(t) in OPERATORS
        def op_end(t):
            return OP_EDGE_END.search(t) or balanced_core(t) in OPERATORS
        while a <= b and kinds[a] == "atom" and not (a < b and (op_start(tokens[a + 1][1]) or op_end(tokens[a][1]))):
            a += 1
        while b >= a and kinds[b] == "atom" and not (b > a and (op_end(tokens[b - 1][1]) or op_start(tokens[b][1]))):
            b -= 1
        if a <= b and any(kinds[z] == "core" for z in range(a, b + 1)):
            first, last = tokens[a][0], tokens[b][0]
            text = "".join(parts[first:last + 1])
            lead, trail = "", ""
            while text and (text[0] in "*" or (text[0] in "([" and text.count(text[0]) > text.count(")" if text[0] == "(" else "]"))):
                lead, text = lead + text[0], text[1:]
            while text and (text[-1] in "*,;:!?" or text[-1] == "." or (text[-1] in ")]" and text.count(text[-1]) > text.count("(" if text[-1] == ")" else "["))):
                trail, text = text[-1] + trail, text[:-1]
            if re.search(r"[A-Za-z0-9\u0370-\u03ff]", text) or MATH_SIGNAL.search(text):
                result[first] = lead + r"\(" + to_tex(text) + r"\)" + trail
                for z in range(first + 1, last + 1):
                    result[z] = ""
        x = y + 1
    return "".join(result)


PROTECT = re.compile(r"```[\s\S]*?```|`[^`\n]*`|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]|\$\$[\s\S]*?\$\$|\[\[[^\]]*\]\]|\{\{[^}]*\}\}"
                     r"|\]\([^)]*\)|<[^>\n]+>|https?://\S+|^#{1,6} .*$", re.M)


def texify(text):
    """The text with every bare mathematical span written as \\( … \\)."""
    out, pos = [], 0
    for m in PROTECT.finditer(text):
        out.append(convert_free(text[pos:m.start()]))
        link = re.fullmatch(r"\[\[([^\]|]+)\|([^\]]+)\]\]", m.group(0))
        out.append(f"[[{link.group(1)}|{convert_free(link.group(2))}]]" if link else m.group(0))
        pos = m.end()
    out.append(convert_free(text[pos:]))
    return "".join(out)


def convert_free(text):
    out, pos = [], 0
    matches = list(BOUNDARY.finditer(text))
    for m in matches + [None]:
        end = m.start() if m else len(text)
        segment = text[pos:end]
        before = text[pos - 1] if pos > 0 else ""
        after = text[end] if end < len(text) else ""
        # A lone Latin letter next to Chinese text is a variable (素数 p，域 K 上).
        single = re.fullmatch(r"(\s*)([A-Za-z])(\s*)", segment)
        if single and (CJK.match(before) or CJK.match(after)) and (not before or CJK.match(before) or before in "（(") and (not after or CJK.match(after)):
            out.append(single.group(1) + r"\(" + single.group(2) + r"\)" + single.group(3))
        else:
            out.append(convert_segment(segment).replace("\u2063", " ").replace(" \u2064", ""))
        if m:
            out.append(m.group(0))
            pos = m.end()
    return "".join(out)


TEXT_KEYS = {"title", "en", "zh", "summary", "plan", "why", "intro", "claim", "pending", "note", "mainline_intro", "companions",
             "others", "lead", "text", "label", "subtitle", "caption", "scale", "method", "result", "meaning"}
LINE = re.compile(r"^(\s*)(- )?([\w-]+):( ?)(.*)$")


def yaml_value(raw):
    """(style, text) of a one-line YAML scalar."""
    if raw.startswith("'") and raw.endswith("'") and len(raw) >= 2:
        return "sq", raw[1:-1].replace("''", "'")
    if raw.startswith('"') and raw.endswith('"') and len(raw) >= 2:
        return "dq", re.sub(r'\\(.)', lambda m: {"n": "\n", "t": "\t"}.get(m.group(1), m.group(1)), raw[1:-1])
    return "plain", raw


def yaml_scalar(style, text, original):
    if text == yaml_value(original)[1]:
        return original
    if style == "dq":
        return '"' + text.replace("\\", "\\\\").replace('"', '\\"') + '"'
    safe = not re.search(r": |\s#|^[-?:,\[\]{}#&*!|>'\"%@`]|^\s|\s$", text)
    if style == "plain" and safe:
        return text
    return "'" + text.replace("'", "''") + "'"


def texify_yaml(source):
    lines, out, k = source.split("\n"), [], 0
    while k < len(lines):
        line = lines[k]
        m = LINE.match(line)
        if m and m.group(3) in TEXT_KEYS:
            indent, dash, key, space, raw = m.groups()
            if raw in ("|", "|-", "|+", ">", ">-", ">+"):
                # A block scalar: converted as one Markdown text (code fences stay protected).
                base = len(indent) + (2 if dash else 0)
                block = []
                k += 1
                while k < len(lines) and (lines[k].strip() == "" or len(lines[k]) - len(lines[k].lstrip()) > base):
                    block.append(lines[k])
                    k += 1
                while block and block[-1].strip() == "":
                    k -= 1
                    block.pop()
                width = min((len(l) - len(l.lstrip()) for l in block if l.strip()), default=base + 2)
                body = texify("\n".join(l[width:] if l.strip() else "" for l in block))
                out.append(line)
                out.extend((" " * width + l) if l.strip() else "" for l in body.split("\n"))
                continue
            if raw and not raw.startswith(("[", "{", "&", "*")):
                style, text = yaml_value(raw)
                out.append(f"{indent}{dash or ''}{key}:{space}{yaml_scalar(style, texify(text), raw)}")
                k += 1
                continue
        out.append(line)
        k += 1
    return "\n".join(out)


def main():
    write = "--write" in sys.argv
    files = [a for a in sys.argv[1:] if not a.startswith("--")]
    changed = 0
    for path in files:
        source = open(path, encoding="utf-8").read()
        new = texify_yaml(source) if path.endswith((".yaml", ".yml")) else texify(source)
        if new != source:
            changed += 1
            diff = sum(1 for a, b in zip(source.split("\n"), new.split("\n")) if a != b)
            print(f"{path}: {diff} lines changed")
            if write:
                open(path, "w", encoding="utf-8").write(new)
    print(f"{changed} of {len(files)} files {'changed' if write else 'would change'}")


if __name__ == "__main__":
    main()
