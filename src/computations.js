// The computations of the site (content/computations.yaml): numerical and exact computations that
// illustrate or check the mathematics of the book on small cases. They are computations, not proofs
// and not checks of the development; the site labels every one "计算". English texts are in
// content/en/computations.yaml and fall back to Chinese.
import yaml from "js-yaml";

import source from "../content/computations.yaml?raw";
import englishSource from "../content/en/computations.yaml?raw";
import { lang } from "./i18n.js";

const english = yaml.load(englishSource)?.computations ?? {};
/** The fields of an entry that have an English version. */
export const TEXT_FIELDS = ["title", "claim", "scale", "method", "result", "meaning", "figure_caption"];

const data = yaml.load(source) ?? {};

export const computations = (data.computations ?? []).map((entry) => {
  const result = { ...entry, concepts: entry.concepts ?? [], sources: entry.sources ?? [] };
  for (const key of TEXT_FIELDS) {
    const zh = entry[key];
    const en = english[entry.id]?.[key];
    Object.defineProperty(result, key, { get: () => (lang === "en" && en ? en : zh), enumerable: true, configurable: true });
  }
  return result;
});

export const computationById = new Map(computations.map((entry) => [entry.id, entry]));

/** Computations by concept id. */
export const computationsByConcept = new Map();
for (const entry of computations) for (const id of entry.concepts) {
  if (!computationsByConcept.has(id)) computationsByConcept.set(id, []);
  computationsByConcept.get(id).push(entry);
}
