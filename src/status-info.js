// The status vocabulary of the site (projects/…/playground/phase1-spec.md): the labels are in
// content/registry.yaml (`statuses`, English in content/en/registry.yaml); this module adds what
// the registry does not carry and the inventory must not have to repeat: the definition shown
// in tooltips and on the legend page, the order of strength, and the colour (src/styles.css,
// classes `status-<id>`). No DOM code: the checks import it.

/** Statuses about the development, from the strongest evidence to the weakest. */
export const STRENGTH_ORDER = ["certified", "third-party", "code-review", "paper", "unverified"];

/** All statuses, in the order of the legend and of the results table. */
export const STATUS_ORDER = ["certified", "third-party", "code-review", "paper", "unverified", "classical", "conjecture", "mathlib", "definition"];

/** One-sentence definitions (zh, en); the long form is the guide content/overview/statuses.md. */
export const STATUS_DESCRIPTION = {
  certified: ["本书自己运行 comparator 核验通过：Lean 内核接受证明，陈述与只导入 Mathlib 的挑战文件一致，公理只有 propext、Classical.choice、Quot.sound。", "Checked by a comparator run of our own: the Lean kernel accepts the proof, the statements match a challenge file that imports only Mathlib, and the only axioms are propext, Classical.choice and Quot.sound."],
  "third-party": ["他人报告的机器检查（构建、内核重放、独立检查器、陈述比对），本书没有复现。", "Machine checks reported by others (build, kernel replay, independent checkers, statement comparison), not reproduced here."],
  "code-review": ["本书对源码的静态阅读，没有编译，也没有运行。", "Our static reading of the source code, without compiling or running it."],
  paper: ["有一份或几份自然语言的重构给出这一步的论证；页面的“出处”写明是哪一份（主线论文、ζ 情形导读、代码地图导读、长篇讲解、文献归属笔记、架构导读等），并尽可能与代码交叉对比。没有经过机器或本书核验。", "One or more natural-language reconstructions give the argument for this step; the page's sources name which one (the main-line paper, the zeta-case guide, the code-map guide, the long exposition, the attribution note, the architecture guide, …), cross-compared with the code where possible. Not checked by a machine or by us."],
  unverified: ["没有哪一份重构把这一步追踪到代码，或者各份说法不一致而代码还没有判定；也用于尚未完成的核验与公开问题。", "No reconstruction traces this step to the code, or the accounts disagree and the code has not settled it; also used for checks not yet completed and for open questions."],
  classical: ["标准文献中的经典结果，与这份开发无关。", "A classical result of the standard literature, independent of this development."],
  conjecture: ["未解决的猜想：它是问题本身或问题的近亲，不是这份开发里的一步；正文说明证明路线对它声称了什么。", "An open conjecture: the problem itself or a close relative, not a step of the development; the text says what the proof route claims about it."],
  mathlib: ["已在 Mathlib 中形式化的定义或定理。", "A definition or theorem formalised in Mathlib."],
  definition: ["开发中的定义：无所谓真假，只问它是否忠实于名字所指的对象。", "A definition of the development: neither true nor false; the question is whether it is faithful to what its name refers to."],
};

/** The statuses of the results table (#/results): definitions are not results. */
export const RESULT_STATUSES = ["certified", "third-party", "code-review", "paper", "unverified", "classical", "conjecture", "mathlib"];

/** Kinds that state something (the results table and the "status line" rule of written pages). */
export const CLAIM_KINDS = new Set(["theorem", "lemma", "proposition", "conjecture", "result", "statement", "literature-input", "method", "idea", "example"]);
