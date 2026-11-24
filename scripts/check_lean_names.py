"""Check that every Lean declaration name the site mentions is defined somewhere.

The site names Lean declarations in code spans (`LinkG`, `UpperTheory.TP.K.tLiftK`, ...). This script
collects those names from the concept pages, the guides, content/lean-concepts.yaml and
content/lean-links.jsonl, and looks for a definition line of each name

    def / theorem / lemma / abbrev / structure / class / inductive / instance / opaque / axiom,
    a structure field, or an inductive constructor,

first in the released archive (commit 40e56bab, the directory that holds src/), then in Mathlib
and Batteries, then in the Lean core library. It reads source text only; it builds and runs
nothing. A name counts as found when it equals a fully qualified declared name or is a dotted
suffix of one (`tLiftK` matches `UpperTheory.TP.K.tLiftK`).

    python3 -I scripts/check_lean_names.py --archive <archive root> [--mathlib DIR] [--core DIR]
           [--out report.json]

The archive root is the directory that contains src/. Defaults: Mathlib and Batteries under
lean/.lake/packages, the core library of the toolchain in lean/lean-toolchain under ~/.elan.
Exit status 0 when every name is found, 1 otherwise.
"""
import argparse
import json
import os
import re
import sys
from pathlib import Path

import yaml

SITE = Path(__file__).resolve().parent.parent

DECL = re.compile(
    r"^\s*(?:@\[[^\]]*\]\s*)*(?:(?:private|protected|noncomputable|partial|unsafe|nonrec|scoped)\s+)*"
    r"(def|theorem|lemma|abbrev|structure|class(?:\s+inductive)?|inductive|instance|opaque|axiom|alias)\s+([^\s:({\[⦃]+)")
SYNTAX = re.compile(r'^\s*(?:local\s+|scoped\s+)?(?:elab|macro|syntax)(?::\w+)?(?:\s*\([^)]*\))?\s+"([^"\s]+)')
NAMESPACE = re.compile(r"^\s*namespace\s+(\S+)")
SECTION = re.compile(r"^\s*(?:noncomputable\s+|public\s+)?section(?:\s+(\S+))?\s*$")
END = re.compile(r"^\s*end(?:\s+(\S+))?\s*$")
FIELD = re.compile(r"^\s{2,}([^\s:(){}\[\]]+)\s*:[^=]")
CTOR = re.compile(r"^\s*\|\s*([^\s:(){}\[\]]+)")
CODE_SPAN = re.compile(r"`([^`\n]+)`")
NAME = re.compile(r"^[A-Za-z_Ͱ-Ͽ][\w'.!?Ͱ-Ͽ₀-ₜᵢ-ᵪ]*$")
# code spans that are not declaration names: commands, options, tactics, keywords, file kinds
NOT_DECL = {
    "sorry", "decide", "native_decide", "simp", "rfl", "omega", "norm_num", "ring", "linarith",
    "def", "theorem", "lemma", "abbrev", "structure", "class", "instance", "axiom", "opaque",
    "inductive", "noncomputable", "partial", "unsafe", "private", "protected", "implemented_by",
    "extern", "macro", "elab", "syntax", "import", "open", "namespace", "section", "end", "variable",
    "set_option", "maxHeartbeats", "maxRecDepth", "autoImplicit", "Prop", "Type", "Sort", "True",
    "False", "lake", "lean", "leanchecker", "lean4export", "comparator", "nanoda", "lean4lean",
    "olean", "ilean", "main", "master", "Main", "Mathlib", "Batteries", "Init", "Std", "Lean",
    # commands, options and configuration keys rather than declarations
    "initialize", "run_cmd", "run_tac", "notation", "require", "lakefile", "leanOptions", "moreLeanArgs",
    "allowUnsafeReducibility", "debug.skipKernelTC", "permitted_axioms", "landrun", "mdata", "mathlib",
    "skipKernelTC", "maxSynthPendingDepth", "synthInstance.maxHeartbeats", "backward.isDefEq.respectTransparency",
    "defaultTargets", "prelude", "enable_nanoda", "primitive_issue", "simple_axiom_issue", "simple_kind_mismatch",
    "simple_mismatch",
    # relation names of the literature-links format
    "exactMatch", "closeMatch", "broadMatch", "narrowMatch", "relatedMatch", "hasPart", "noMatch", "misnamed",
}
# code spans that look like Lean names but are not meant as declarations of the archive, Mathlib or core
EXPLAINED = {
    "HasseWeilBound": "an invented name in an illustration (lean-kernel: a definition with this name could be True)",
    "zetazero": "the mpmath function used for the numerical zeros, not a Lean name",
}
HEX = re.compile(r"^[0-9a-f]{7,}$")
FILEISH = re.compile(r"\.(pdf|tex|txt|yaml|yml|zip|tar|gz|lock|toml|json|olean|ilean|c|py|sh)$")
PARTNAME = re.compile(r"^part\d+$")


def site_names():
    names = {}

    def add(name, where):
        names.setdefault(name, set()).add(where)

    def from_text(text, where):
        for span in CODE_SPAN.findall(text):
            s = span.strip().rstrip(",;")
            if s.startswith("@"):
                s = s[1:]
            if "/" in s or " " in s or s.endswith((".lean", ".json", ".olean", ".toml", ".md", ".py")):
                continue
            if s.startswith("_root_."):
                s = s[len("_root_."):]
            if s in NOT_DECL or not NAME.match(s) or s.isdigit() or HEX.match(s) or FILEISH.search(s) or PARTNAME.match(s):
                continue
            if s.startswith(".") or s.endswith("."):
                continue
            if "." in s and s.split(".")[0] in {"src", "lean", "content", "scripts"}:
                continue
            if s.islower() and "_" not in s and "." not in s and len(s) <= 4:
                continue
            add(s, where)

    for folder in ("content/concepts", "content/en/concepts", "content/overview", "content/en/overview"):
        for f in sorted((SITE / folder).glob("*.md")):
            from_text(f.read_text(), f"{folder}/{f.name}")
    lc = SITE / "content/lean-concepts.yaml"
    if lc.exists():
        from_text(lc.read_text(), "content/lean-concepts.yaml")
        data = yaml.safe_load(lc.read_text()) or {}
        for item in (data.get("items") or data.get("concepts") or []) if isinstance(data, dict) else []:
            if isinstance(item, dict):
                for key in ("decl", "declaration", "name"):
                    v = item.get(key)
                    if isinstance(v, str) and NAME.match(v) and "." in v:
                        add(v, "content/lean-concepts.yaml")
    links = SITE / "content/lean-links.jsonl"
    if links.exists():
        for ann in (json.loads(line) for line in links.read_text().splitlines() if line.strip()):
            for end in ann.get("object", []) + ann.get("subject", []):
                if end.get("type") == "lean":
                    d = (end.get("location") or {}).get("declaration")
                    if d:
                        add(d, "content/lean-links.jsonl")
    return names


def index_tree(root, files=None):
    """Return the set of fully qualified names declared under root: declarations, structure fields,
    constructors, namespaces, syntax keywords and module names."""
    full = set()
    root = Path(root)
    paths = files if files is not None else (p for p in root.rglob("*.lean"))
    for path in paths:
        rel = path.relative_to(root).with_suffix("")
        for i in range(1, len(rel.parts) + 1):  # module names and their directory prefixes
            full.add(".".join(rel.parts[:i]))
        full.add(".".join((root.name,) + rel.parts))
        try:
            text = path.read_text(errors="replace")
        except OSError:
            continue
        stack = []  # (kind, name) for namespace / section
        current_struct = None
        for line in text.split("\n"):
            m = SYNTAX.match(line)
            if m:
                full.add(m.group(1))
            m = NAMESPACE.match(line)
            if m:
                for part in m.group(1).split("."):  # `end A` closes only the last component
                    stack.append(("ns", part))
                full.add(".".join([n for k, n in stack if k == "ns"]))
                current_struct = None
                continue
            m = SECTION.match(line)
            if m:
                stack.append(("sec", m.group(1) or ""))
                current_struct = None
                continue
            m = END.match(line)
            if m and stack:
                for _ in range(len(m.group(1).split(".")) if m.group(1) else 1):
                    if stack:
                        stack.pop()
                current_struct = None
                continue
            prefix = ".".join(n for k, n in stack if k == "ns")
            m = DECL.match(line)
            if m:
                kind, name = m.groups()
                if name.startswith("_root_."):
                    q = name = name[len("_root_."):]
                else:
                    q = f"{prefix}.{name}" if prefix else name
                full.add(q)
                full.add(name)
                current_struct = q if kind.startswith(("structure", "class", "inductive")) else None
                continue
            if current_struct:
                st = line.strip()
                if st == "" or st.startswith(("--", "/-", "-/", "@[")):
                    continue  # blank lines, comments and attributes do not end a structure
                if not line[0].isspace() and not line.startswith("|"):
                    current_struct = None  # a new top-level item ends the structure
                    continue
                f = FIELD.match(line) or CTOR.match(line)
                if f and f.group(1) not in ("where", "extends", "deriving"):
                    full.add(f"{current_struct}.{f.group(1)}")
    return full


def suffix_index(full):
    idx = set()
    for q in full:
        parts = q.split(".")
        for i in range(len(parts)):
            idx.add(".".join(parts[i:]))
    return idx


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--archive", required=True, help="archive root (the directory that contains src/)")
    ap.add_argument("--mathlib", default=str(SITE / "lean/.lake/packages"))
    ap.add_argument("--core", default=None)
    ap.add_argument("--out", default=None)
    a = ap.parse_args()

    names = site_names()
    archive_full = index_tree(Path(a.archive) / "src")
    lakefile = Path(a.archive) / "lakefile.toml"
    if lakefile.exists():  # library names of the Lake configuration
        archive_full |= set(re.findall(r'^name\s*=\s*"([^"]+)"', lakefile.read_text(), re.M))
    archive = suffix_index(archive_full)
    pk = Path(a.mathlib)
    lib = suffix_index(index_tree(pk / "mathlib/Mathlib") | index_tree(pk / "batteries/Batteries"))
    core_dir = a.core
    if core_dir is None:
        tc = (SITE / "lean/lean-toolchain").read_text().strip().replace("/", "--").replace(":", "---")
        core_dir = str(Path.home() / ".elan/toolchains" / tc / "src/lean")
    core = suffix_index(index_tree(core_dir)) if Path(core_dir).exists() else set()

    result = {"archive": [], "library": [], "core": [], "missing": []}
    own = suffix_index(index_tree(SITE / "lean/Challenge") | index_tree(SITE / "lean/Solution") | index_tree(SITE / "lean/Checks"))
    result["own"] = []
    for name in sorted(names):
        probe = name
        head, _, rest = name.partition(".")
        if rest and len(head) <= 2 and head[:1].islower() or (rest and len(head) == 1):
            probe = rest  # field access on a variable, e.g. χ.IsPrimitive, s.re
        if name in EXPLAINED:
            result.setdefault("explained", []).append({"name": name, "reason": EXPLAINED[name], "pages": sorted(names[name])})
            continue
        where = ("archive" if probe in archive else "library" if probe in lib else "core" if probe in core
                 else "own" if probe in own else "missing")
        result[where].append({"name": name, "pages": sorted(names[name])})
    summary = {k: len(v) for k, v in result.items()}
    print(f"{len(names)} names: " + ", ".join(f"{v} {k}" for k, v in summary.items()))
    for item in result["missing"]:
        print(f"missing: {item['name']}  ({', '.join(item['pages'][:4])}{' …' if len(item['pages']) > 4 else ''})")
    if a.out:
        Path(a.out).write_text(json.dumps({"summary": summary, **result}, ensure_ascii=False, indent=1))
    sys.exit(1 if result["missing"] else 0)


if __name__ == "__main__":
    main()
