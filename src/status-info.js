// The status vocabulary of the site (PRD 2026-11-30): one axis only, how far a page explains the
// mathematics. The labels are in content/registry.yaml (`statuses`, English in
// content/en/registry.yaml); this module adds what the registry does not carry: the definition shown in
// tooltips and on the legend page, the order of depth, and the colour (src/styles.css, classes
// `status-<id>`). Machine checking is not a label of a page; it is reported once, in the chapter on this
// formalisation and the community's checks. No DOM code: the checks import it.

/** The statuses of an argument, from the deepest explanation to the shallowest. */
export const STRENGTH_ORDER = ["proof", "reconstruction", "sketch", "statement"];

/** All statuses, in the order of the legend and of the results table. */
export const STATUS_ORDER = ["proof", "reconstruction", "sketch", "statement", "classical", "conjecture", "definition"];

/** One-sentence definitions (zh, en); the long form is the guide content/overview/statuses.md. */
export const STATUS_DESCRIPTION = {
  proof: ["本页给出完整的论证，并与代码的陈述和证明步骤对过。", "The page gives a complete argument, compared with the statement and the steps of the proof in the code."],
  reconstruction: ["照一份文本写出论证，并与代码的文件头对过；页面写明依据哪份文本。", "The argument is written after one text and compared with the file headers of the code; the page names the text."],
  sketch: ["只写出论证的形状：主要步骤与它们怎样衔接，细节留在代码与文献中。", "Only the shape of the argument: the main steps and how they fit together; the details stay in the code and the literature."],
  statement: ["只给出代码证明了什么（读声明与文件头），不给论证。", "Only what the code proves (read from its declarations and file headers), without the argument."],
  classical: ["标准文献中的结果；Mathlib 里有的，另记 Mathlib 中的名字。", "A result of the standard literature; when Mathlib has it, its Mathlib names are recorded too."],
  conjecture: ["未解决的猜想：问题本身或它的近亲。", "An open conjecture: the problem itself or a close relative."],
  definition: ["标准的定义，或代码中的定义：无所谓真假，只问它是否忠实于所指的对象。", "A standard definition, or one of the code: neither true nor false; the question is whether it is faithful to what it names."],
};

/** The statuses of the results table (#/results): definitions are not results. */
export const RESULT_STATUSES = ["proof", "reconstruction", "sketch", "statement", "classical", "conjecture"];

/** Kinds that state something (the results table and the "status line" rule of written pages). */
export const CLAIM_KINDS = new Set(["theorem", "lemma", "proposition", "conjecture", "result", "statement", "literature-input", "method", "idea", "example"]);
