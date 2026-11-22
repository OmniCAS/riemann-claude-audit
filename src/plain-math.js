// Plain-text form of a text with TeX formulas \( … \): for places that cannot render KaTeX
// (graph labels, tooltips, the browser title, search). Formulas become a Unicode approximation;
// the rest of the text is unchanged. No imports, so src/data.js can use it.
const MACROS = [
  [/\\operatorname\{([^}]*)\}/g, "$1 "], [/\\(?:mathrm|text|textrm|mathit)\{([^}]*)\}/g, "$1"],
  [/\\mathbb\{?C\}?/g, "ℂ"], [/\\mathbb\{?R\}?/g, "ℝ"], [/\\mathbb\{?Z\}?/g, "ℤ"], [/\\mathbb\{?Q\}?/g, "ℚ"], [/\\mathbb\{?N\}?/g, "ℕ"],
  [/\\mathbb\{?F\}?/g, "𝔽"], [/\\mathbb\{?A\}?/g, "𝔸"], [/\\mathbb\{?P\}?/g, "ℙ"], [/\\mathbb\{?G\}?/g, "𝔾"], [/\\mathbb\{?H\}?/g, "ℍ"],
  [/\\(?:mathfrak|mathcal|mathbf|boldsymbol|mathsf)\{([^}]*)\}/g, "$1"], [/\\(?:bar|overline|widetilde|tilde|hat|widehat)\{([^}]*)\}/g, "$1"],
  [/\\(?:d|t)?frac\{([^}]*)\}\{([^}]*)\}/g, "$1/$2"], [/\\tfrac(\d)(\d)/g, "$1/$2"], [/\\sqrt\{([^}]*)\}/g, "√$1"],
  [/\\varepsilon|\\epsilon/g, "ε"], [/\\vartheta/g, "ϑ"], [/\\varphi/g, "φ"], [/\\varrho/g, "ρ"],
  ...Object.entries({
    alpha: "α", beta: "β", gamma: "γ", delta: "δ", zeta: "ζ", eta: "η", theta: "θ", iota: "ι", kappa: "κ", lambda: "λ",
    mu: "μ", nu: "ν", xi: "ξ", pi: "π", rho: "ρ", sigma: "σ", tau: "τ", upsilon: "υ", phi: "φ", chi: "χ", psi: "ψ", omega: "ω",
    Gamma: "Γ", Delta: "Δ", Theta: "Θ", Lambda: "Λ", Xi: "Ξ", Pi: "Π", Sigma: "Σ", Phi: "Φ", Psi: "Ψ", Omega: "Ω",
    sum: "Σ", prod: "∏", int: "∫", infty: "∞", partial: "∂", nabla: "∇", ell: "ℓ", Sha: "Ш",
    leq: "≤", geq: "≥", le: "≤", ge: "≥", neq: "≠", ne: "≠", approx: "≈", equiv: "≡", asymp: "≍", sim: "∼", ll: "≪", gg: "≫",
    in: "∈", notin: "∉", subset: "⊂", subseteq: "⊆", cup: "∪", cap: "∩", setminus: "∖", times: "×", cdot: "·", pm: "±", mp: "∓",
    to: "→", mapsto: "↦", rightarrow: "→", Rightarrow: "⇒", Longrightarrow: "⟹", iff: "⟺", otimes: "⊗", oplus: "⊕", boxplus: "⊞",
    mid: "|", nmid: "∤", circ: "∘", prime: "′", ast: "∗", star: "⋆", vee: "∨", wedge: "∧", lfloor: "⌊", rfloor: "⌋", langle: "⟨", rangle: "⟩",
    log: "log", exp: "exp", det: "det", deg: "deg", dim: "dim", max: "max", min: "min", sup: "sup", inf: "inf", gcd: "gcd", lim: "lim",
    Re: "Re", Im: "Im", ker: "ker", cdots: "…", ldots: "…", dots: "…",
  }).map(([name, symbol]) => [new RegExp(`\\\\${name}(?![A-Za-z])`, "g"), symbol]),
  [/\\(?:left|right|big|Big|bigl|bigr|Bigl|Bigr|displaystyle|textstyle|limits)(?![A-Za-z])/g, ""],
  [/\\(?:,|;|:|!|quad|qquad)/g, " "], [/\\([{}%#&_$])/g, "$1"], [/\\\\/g, " "],
  [/\^\{([^{}]*)\}/g, "^$1"], [/_\{([^{}]*)\}/g, "_$1"], [/[{}]/g, ""], [/\s{2,}/g, " "],
];

/** The formula `tex` (without delimiters) as plain text. */
export function plainFormula(tex) {
  let text = String(tex ?? "");
  for (const [pattern, replacement] of MACROS) text = text.replace(pattern, replacement);
  return text.trim();
}

/** `text` with every \( … \) and \[ … \] formula replaced by its plain-text form. */
export function plainMath(text) {
  return String(text ?? "").replace(/\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g, (_, inline, display) => plainFormula(inline ?? display));
}
