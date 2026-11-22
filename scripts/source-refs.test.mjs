import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import yaml from 'js-yaml';

// src/papers.js without its imports, in a context with the data it needs.
function load(names, paperIndex = JSON.parse(fs.readFileSync(new URL('../content/paper-index.json', import.meta.url), 'utf8')), concepts = []) {
  const source = fs.readFileSync(new URL('../src/papers.js', import.meta.url), 'utf8').replace(/^import .*;$/gm, '').replace(/export /g, '');
  const context = {
    byId: new Map(concepts.map(concept => [concept.id, concept])), tr: (zh) => zh, yaml,
    papersSource: fs.readFileSync(new URL('../content/papers.yaml', import.meta.url), 'utf8'),
    paperIndex,
  };
  vm.createContext(context);
  vm.runInContext(`${source}\n${names.map(name => `this.${name} = ${name};`).join('\n')}`, context);
  return context;
}

test('citations of the main-line paper give index keys and pages in either language', () => {
  const { sourceRefs } = load(['sourceRefs']);
  const refs = sources => JSON.parse(JSON.stringify(sourceRefs({ sources }))).map(r => [r.paper?.id ?? null, r.label ?? null, r.key ?? null, r.page]);
  assert.deepEqual(refs(['主线论文 §4.5']), [['paper-adriazola-route', '§4.5', 'section 4.5', 21]]);
  assert.deepEqual(refs(['Main-line paper Theorem 2.4']), [['paper-adriazola-route', 'Theorem 2.4', 'theorem 2.4', 9]]);
  assert.deepEqual(refs(['主线论文 §6']), [['paper-adriazola-route', '§6', 'chapter 6', 35]]);
  assert.deepEqual(refs(['主线论文 §8.9–8.10']).map(r => r[2]), ['section 8.9', 'section 8.10']);
  assert.deepEqual(refs(['MIT 记录']), [['verify-mit-sutherland', null, null, null]]);
  assert.deepEqual(refs(['公告 item 8']), [['alpoge-remark', 'item 8', 'item 8', 4]]);
  assert.deepEqual(refs(['zm-buzzard-await']), [['zm-buzzard-await', null, null, null]]);
  assert.deepEqual(refs(['src/Main.lean']), [[null, null, null, null]]);
});

test('a paper index gives pages and the section index orders keys by number', () => {
  const index = { 'paper-adriazola-route': { pages: 67, labels: { 'chapter 4': 16, 'section 4.1': 16, 'section 4.10': 31, 'proposition 4.1': 16 }, titles: { 'section 4.1': 'The accounting' }, lean: { 'section 4.1': ['MeanBoundSecondForm'] }, code: { 'section 4.1': ['Formalism/SizeWindowBrackets/'] } } };
  const concept = { id: 'w', sources: ['主线论文 §4.1', '主线论文 Proposition 4.1'] };
  const { sourceRefs, sectionIndex, paperById, indexKeyLabel } = load(['sourceRefs', 'sectionIndex', 'paperById', 'indexKeyLabel'], index, [concept]);
  assert.deepEqual(JSON.parse(JSON.stringify(sourceRefs(concept))).map(r => r.page), [16, 16]);
  const rows = JSON.parse(JSON.stringify(sectionIndex(paperById.get('paper-adriazola-route'))));
  assert.deepEqual(rows.map(r => r.key), ['chapter 4', 'section 4.1', 'proposition 4.1', 'section 4.10']);
  assert.equal(rows[1].title, 'The accounting');
  assert.deepEqual(rows[1].lean, ['MeanBoundSecondForm']);
  assert.deepEqual(rows[1].code, ['Formalism/SizeWindowBrackets/']);
  assert.deepEqual(rows[1].concepts.map(c => c.id), ['w']);
  assert.equal(indexKeyLabel('section 4.1'), '§4.1');
});

test('papers carry a group; the main line is the hosted, licensed reconstruction; the guides are marked', () => {
  const { papers, mainlineId, PAPER_GROUPS } = load(['papers', 'mainlineId', 'PAPER_GROUPS']);
  for (const paper of papers) assert.ok(PAPER_GROUPS.includes(paper.group), paper.id);
  const mainline = papers.find(paper => paper.id === mainlineId);
  assert.ok(mainline && !mainline.guide && mainline.mainline);
  assert.equal(mainline.file, 'adriazola-reconstruction.pdf');
  assert.equal(mainline.license, 'CC BY 4.0');
  assert.match(mainline.commit, /^[0-9a-f]{40}$/);
  assert.match(mainline.sha256, /^[0-9a-f]{64}$/);
  for (const paper of papers.filter(p => p.group === 'guides' && p.id !== mainlineId)) assert.ok(paper.guide && paper.covers, `${paper.id}: a guide says what it covers`);
  for (const paper of papers.filter(p => p.file)) assert.ok(paper.license && paper.license !== 'none', `${paper.id}: a hosted file needs a licence`);
  const index = JSON.parse(fs.readFileSync(new URL('../content/paper-index.json', import.meta.url), 'utf8'))[mainlineId];
  assert.equal(index.pages, 67);
  for (const [key, ids] of Object.entries(index.concepts)) assert.ok(Array.isArray(ids) && index.labels[key], key);
});
