// Status labels. The fixed set of five labels, the "check running" state that a data-driven label
// (content/status.json) may take, and the "to be expanded" mark of skeleton chapters.
//
// This module has no DOM code: scripts/check-content.mjs imports it to validate the content.

/** The fixed set, from strongest to weakest evidence. */
export const LABEL_KEYS = ["certified", "third-party", "code-review", "paper", "not-verified"];

/** Values a key of content/status.json may take. */
export const STATUS_VALUES = ["pending", ...LABEL_KEYS];

export const LABELS = {
  certified: {
    zh: "认证",
    en: "Certified",
    desc: {
      zh: "本站自己运行 comparator 核验通过：Lean 内核接受证明，陈述与挑战文件一致，公理只有 propext、Classical.choice、Quot.sound。只用于本站的运行。",
      en: "Checked by this site's own comparator run: the Lean kernel accepts the proof, the statements match the challenge file, and the only axioms are propext, Classical.choice and Quot.sound. Used only for our own runs.",
    },
  },
  "third-party": {
    zh: "第三方核验",
    en: "Third-party checked",
    desc: {
      zh: "他人报告的机器检查（构建、内核重放、独立检查器、陈述比对），本站没有复现。",
      en: "Machine checks reported by others (build, kernel replay, independent checkers, statement comparison), not reproduced here.",
    },
  },
  "code-review": {
    zh: "代码审查",
    en: "Code review",
    desc: {
      zh: "本站对源码的静态阅读，没有编译，也没有运行。",
      en: "Our static reading of the source code, without compiling or running it.",
    },
  },
  paper: {
    zh: "纸面",
    en: "Paper",
    desc: {
      zh: "只有自然语言论证（主要是从代码重写的重构），没有经过机器或本站核验。",
      en: "A natural-language argument only (mostly the reconstruction written from the code), not checked by a machine or by us.",
    },
  },
  "not-verified": {
    zh: "未核验",
    en: "Not verified",
    desc: {
      zh: "没有任何核验，或仍是公开问题。",
      en: "No check at all, or still an open question.",
    },
  },
  pending: {
    zh: "核验中",
    en: "Check running",
    desc: {
      zh: "本站的 comparator 核验正在运行；结束后改为对应的标签。",
      en: "Our comparator check is running; the label changes when it ends.",
    },
  },
  skeleton: {
    zh: "待展开",
    en: "To be expanded",
    desc: {
      zh: "本章目前只有提纲：摘要、计划中的小节与代码位置。",
      en: "This chapter is an outline for now: a summary, the planned sections and the code anchors.",
    },
  },
};

/**
 * Strength of the evidence, used to give a part the weakest status of its chapters (the map,
 * chapter 0.3). A running check sits below our static code review and above an argument on paper.
 */
export const STRENGTH = { certified: 5, "third-party": 4, "code-review": 3, pending: 2, paper: 1, "not-verified": 0 };

/** A manifest status ("paper", "@endgame", or null) resolved against content/status.json. */
export function resolveStatus(value, status) {
  if (value == null) return null;
  if (value.startsWith("@")) return status[value.slice(1)] ?? null;
  return value;
}

/** The weakest of several resolved statuses (null entries are ignored). */
export function weakest(values) {
  const known = values.filter((value) => value in STRENGTH);
  if (!known.length) return null;
  return known.reduce((a, b) => (STRENGTH[b] < STRENGTH[a] ? b : a));
}

export function labelText(key, lang) {
  const label = LABELS[key];
  return label ? label[lang] ?? label.zh : key;
}

export function badgeHTML(key, lang) {
  const label = LABELS[key];
  if (!label) return "";
  const title = String(label.desc[lang] ?? label.desc.zh).replaceAll('"', "&quot;");
  return `<span class="badge st-${key}" title="${title}">${label[lang] ?? label.zh}</span>`;
}
