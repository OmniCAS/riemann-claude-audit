// Rules shared by the content checks (check-content.mjs, check_overview.mjs, check_english.mjs):
// the fixed part ids and kinds, the rule that nothing says the Riemann Hypothesis is proved, and
// the rule that sources (addresses, hashes, personal names) appear only in a page's section
// "出处" / "Sources".
// The fourteen parts of the PRD (projects/11-22-riemann-claude-audit/PRD.md, 书的结构, 2026-11-30): the guide,
// the preliminaries, the problem itself, the ten parts of the proof and of the formalisation, and the appendices.
export const PART_IDS = ["part-guide", "part-prelim", "part-problem", "part-idea", "part-reduction", "part-lattices", "part-derivatives",
  "part-upper", "part-spanning", "part-determinant", "part-congruences", "part-library", "part-formalization", "part-appendix"];
// The parts of the proof route (textbook rules "route"), and the part on the Lean code ("event").
export const ROUTE_PART_IDS = ["part-idea", "part-reduction", "part-lattices", "part-derivatives", "part-upper", "part-spanning",
  "part-determinant", "part-congruences", "part-library"];
export const EVENT_PART_IDS = ["part-formalization"];
export const KIND_IDS = ["background", "definition", "theorem", "lemma", "proposition", "conjecture", "example", "method", "result", "idea", "statement", "literature-input"];
// Never state or imply that the Riemann Hypothesis is proved.
export const PROVED_PATTERNS = [
  /黎曼猜想(已|已经)(被)?(证|解决)/, /(已|已经)证明了?(黎曼猜想|RH|GRH)/, /(黎曼猜想|RH|GRH)(的)?证明(已|已经)完成/,
  /\b(Riemann Hypothesis|RH|GRH)\b (is|has been|was|have been) (now )?(proved|proven|settled|resolved)\b/i,
  /\bproof of the Riemann Hypothesis is (complete|correct|verified)\b/i,
];
// Sources only in "出处": addresses, hashes and personal names belong there.
export const URL_PATTERN = /https?:\/\/|www\./i;
export const HASH_PATTERN = /\b(?=[0-9a-f]*[a-f])(?=[0-9a-f]*[0-9])[0-9a-f]{7,}\b/;
export const PERSONAL_NAMES = ["Alpöge", "Alpoge", "Levent", "Sutherland", "Andrew", "Claude", "Anthropic", "OpenAI", "Deicyde", "CocoSgt", "homeowmorphism",
  // authors of the main-line paper, the companion guides and the verification discussion
  "Adriazola", "Rubinstein", "Jaswal", "Kramer", "Naskręcki", "Masullo", "Vakil", "Buzzard", "Breitner", "Loeffler", "Morrison", "McCarthy"];
export const stripCode = (text) => text.replace(/(^|\n)(`{3,}|~{3,})[^\n]*\n[\s\S]*?\n\2[ \t]*(?=\n|$)/g, "\n").replace(/`[^`\n]*`/g, "");
/** The body of a page without its section of sources (the H2 "出处"/"Sources" and what follows). */
export function bodyWithoutSources(text) {
  const at = text.search(/^## (出处|Sources)\s*$/m);
  return at < 0 ? text : text.slice(0, at);
}
/** Problems of the rules above in a text (`where` names it). */
export function sourceRuleProblems(where, text) {
  const problems = [];
  const body = stripCode(bodyWithoutSources(text));
  if (URL_PATTERN.test(body)) problems.push(`${where}: addresses belong in the section “出处” only`);
  const hash = HASH_PATTERN.exec(body);
  if (hash) problems.push(`${where}: the hash-like string “${hash[0]}” belongs in the section “出处” only`);
  for (const name of PERSONAL_NAMES) if (body.includes(name)) problems.push(`${where}: the name “${name}” belongs in the section “出处” only`);
  for (const pattern of PROVED_PATTERNS) if (pattern.test(stripCode(text))) problems.push(`${where}: never state that the Riemann Hypothesis is proved (${pattern})`);
  return problems;
}
