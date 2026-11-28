import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import yaml from "js-yaml";

import {
  siteIndex, certifiedTargets, challengeConfig, challengeStatements, closure, conceptIndex,
  matchesQuery, shortName, sourceURL, statusClass, statusLabel,
} from "../formalization/model.js";
import { checkAgainstCheckout, checkFormalization, checkLeanConcepts, checkLeanMarks, leanCheckout, siteTexts } from "./check_formalization.mjs";

const data = JSON.parse(readFileSync(new URL("../lean/docs/formalization.json", import.meta.url), "utf8"));
const registry = yaml.load(readFileSync(new URL("../content/registry.yaml", import.meta.url), "utf8"));
const conceptIds = new Set(registry.concepts.map(concept => concept.id));
const byId = new Map(data.items.map(item => [item.id, item]));
const leanConcepts = yaml.load(readFileSync(new URL("../content/lean-concepts.yaml", import.meta.url), "utf8"));
const leanConceptsEnglish = yaml.load(readFileSync(new URL("../content/en/lean-concepts.yaml", import.meta.url), "utf8"));

test("the committed registry passes the checks", () => {
  assert.deepEqual(checkFormalization(data, conceptIds), []);
});

test("the checks report broken references", () => {
  const broken = structuredClone(data);
  broken.items[0].concepts = ["no-such-concept"];
  broken.items[1].uses = ["no-such-item"];
  broken.items[2].summary = "see [[missing-concept]] and \\(\\frac{1\\)";
  const errors = checkFormalization(broken, conceptIds).join("\n");
  assert.match(errors, /unknown concept no-such-concept/);
  assert.match(errors, /uses unknown item no-such-item/);
  assert.match(errors, /\[\[missing-concept\]\] is not a concept of the site/);
  assert.match(errors, /formula does not render/);
});

test("the checks report a dependency cycle", () => {
  const broken = structuredClone(data);
  const first = broken.items.find(item => (item.uses ?? []).length);
  broken.items.find(item => item.id === first.uses[0]).uses = [first.id];
  assert.match(checkFormalization(broken, conceptIds).join("\n"), /dependency cycle/);
});

test("a certified target belongs to a proved item, sits in a Challenge file and in a configuration that was run", () => {
  const broken = structuredClone(data);
  broken.items.find(item => certifiedTargets(item).length).status = "third-party";
  assert.match(checkFormalization(broken, conceptIds).join("\n"), /certified but its status is third-party/);
  const moved = structuredClone(data);
  const proved = moved.items.find(item => certifiedTargets(item).length);
  proved.lean = proved.lean.filter(entry => !entry.file.startsWith("Challenge/"));
  assert.match(checkFormalization(moved, conceptIds).join("\n"), /is not in a Challenge file/);
  const notRun = structuredClone(data);
  notRun.comparatorRun = [];
  assert.match(checkFormalization(notRun, conceptIds).join("\n"), /not in a comparator configuration that was run/);
});

test("the line numbers of the registry point at the declarations in lean/", () => {
  assert.deepEqual(checkAgainstCheckout(data, leanCheckout), []);
  const moved = structuredClone(data);
  moved.items.find(item => item.lean?.length).lean[0].line += 1;
  assert.match(checkAgainstCheckout(moved, leanCheckout).join("\n"), /is not at lean\//);
});

test("the four endgame theorems are certified by comparator/endgame.json", () => {
  const statements = challengeStatements(data);
  assert.deepEqual(statements.certified.map(({ entry }) => shortName(entry.name)).sort(),
    ["endgame_riemannHypothesis", "endgame_zeros_on_line_all", "endgame_zeros_on_line_primitive", "endgame_zeta_zeros_on_line"]);
  for (const { item, entry } of statements.certified) {
    assert.equal(item.status, "proved");
    assert.equal(challengeConfig(item, entry.name), "comparator/endgame.json");
  }
  const config = JSON.parse(readFileSync(new URL("../lean/comparator/endgame.json", import.meta.url), "utf8"));
  assert.deepEqual([...config.theorem_names].sort(), statements.certified.map(({ entry }) => entry.name).sort());
  assert.equal(statements.certified.length, data.source.certifiedTargets);
});

test("the five final statements are third-party, never certified, and listed in the prepared configuration", () => {
  const statements = challengeStatements(data);
  const names = statements.thirdParty.map(({ entry }) => entry.name).sort();
  assert.deepEqual(names, ["LFunction_eq_zero_re", "LFunction_eq_zero_re_of_isPrimitive", "LFunction_ne_zero_of_half_lt_re", "riemannHypothesis", "riemannZeta_eq_zero_re"]);
  for (const { item } of statements.thirdParty) {
    assert.deepEqual(certifiedTargets(item), []);
    assert.deepEqual(item.prepared, ["comparator/full-development.json"]);
    assert.equal(statusClass(item), "third-party");
    assert.match(statusLabel(item), /Third-party/);
  }
  const prepared = JSON.parse(readFileSync(new URL("../lean/comparator/full-development.json", import.meta.url), "utf8"));
  assert.deepEqual([...prepared.theorem_names].sort(), names);
  assert.ok(!(data.comparatorRun ?? []).includes("comparator/full-development.json"), "the full-development check was not run");
});

test("the labels keep the states apart", () => {
  const certified = byId.get("endgame-rh"), thirdParty = byId.get("final-rh"), definition = byId.get("final-definitions"), lemma = byId.get("endgame-lemmas");
  assert.equal(new Set([certified, thirdParty, definition, lemma].map(statusLabel)).size, 4);
  assert.match(statusLabel(certified), /comparator/);
  assert.equal(statusClass(certified), "certified");
  assert.equal(statusClass(definition), "definition");
  assert.equal(statusClass(lemma), "proved");
});

test("the state marks of the site's texts name declarations of the registry", () => {
  assert.deepEqual(checkLeanMarks(data, siteTexts()), []);
  assert.match(checkLeanMarks(data, [["x.md", "see {{lean:no_such_theorem}}"]]).join("\n"), /\{\{lean:no_such_theorem\}\} is not a declaration/);
});

test("source links point at the exported commit", () => {
  const entry = data.items[0].lean[0];
  assert.equal(sourceURL(data, entry),
    `https://github.com/${data.repository}/blob/${data.source.commit}/${data.path ? `${data.path}/` : ""}${entry.file}#L${entry.line}`);
});

test("search matches titles and Lean names", () => {
  const item = byId.get("endgame-rh");
  assert.ok(matchesQuery(item, ""));
  assert.ok(matchesQuery(item, "endgame_riemannHypothesis"));
  assert.ok(!matchesQuery(item, "kac"));
});

test("the main page gets the concept index and the counts by state", () => {
  const index = siteIndex(data, {}, {}, leanConcepts.concepts);
  assert.deepEqual(index.concepts, conceptIndex(data, {}, leanConcepts.concepts));
  assert.equal(index.source.certifiedTargets, 4);
  assert.equal(index.source.thirdPartyStatements, 5);
  assert.ok(index.concepts["endgame-reduction"].every(entry => byId.has(entry.id)));
  assert.ok(index.concepts["final-statement-rh"].some(entry => entry.id === "final-rh" && !entry.certified));
});

test("the dependency closure of the Riemann Hypothesis reaches the deep statement and the endgame", () => {
  const uses = closure(byId, "final-rh", "uses");
  for (const id of ["final-nonvanishing", "endgame-rh", "endgame-lemmas", "final-definitions"]) assert.ok(uses.has(id), id);
  assert.ok(closure(byId, "final-nonvanishing", "usedBy").has("final-rh"));
});

test("the concept sections \"Lean 里怎么表达\" refer to existing concepts, items and declarations", () => {
  assert.deepEqual(checkLeanConcepts(data, conceptIds, leanConcepts, leanConceptsEnglish), []);
  const broken = structuredClone(leanConcepts);
  broken.concepts["no-such-concept"] = { note: "x", decls: ["riemannHypothesis"] };
  broken.concepts["mathlib-riemann-hypothesis"].decls.push("no_such_theorem", { name: "noSuchDef", file: "Challenge/Final.lean" });
  broken.concepts["riemann-zeta-function"].mathlib.push({ name: "riemannZeta_one_sub" });
  broken.concepts["final-statement-rh"].items.push("no-such-item");
  const errors = checkLeanConcepts(data, conceptIds, broken, leanConceptsEnglish).join("\n");
  assert.match(errors, /no-such-concept: no such concept/);
  assert.match(errors, /no-such-concept: no English note/);
  assert.match(errors, /no_such_theorem is not in the registry/);
  assert.match(errors, /noSuchDef is not declared in lean\/Challenge\/Final.lean/);
  assert.match(errors, /Mathlib entry needs name, module and code/);
  assert.match(errors, /no such item no-such-item/);
});

test("a concept linked only to certified endgame theorems is the certified endgame", () => {
  for (const concept of registry.concepts) {
    const linked = (leanConcepts.concepts[concept.id]?.items ?? []).map(id => byId.get(id)).filter(item => item?.kind === "theorem");
    if (!linked.length) continue;
    const allCertified = linked.every(item => certifiedTargets(item).length);
    if (concept.status === "certified") assert.ok(allCertified, concept.id);
    if (allCertified && concept.kind === "theorem") assert.equal(concept.status, "certified", concept.id);
  }
});
