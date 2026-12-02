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

test('citations of the main-line text give index keys and pages in either language', () => {
  const { sourceRefs } = load(['sourceRefs']);
  const refs = sources => JSON.parse(JSON.stringify(sourceRefs({ sources }))).map(r => [r.paper?.id ?? null, r.label ?? null, r.key ?? null, r.page]);
  assert.deepEqual(refs(['Liu §4.1']), [['paper-liu-rhythm', '§4.1', 'section 4.1', 15]]);
  assert.deepEqual(refs(['Liu Theorem 5.7']), [['paper-liu-rhythm', 'Theorem 5.7', 'theorem 5.7', 21]]);
  assert.deepEqual(refs(['Liu Theorem A']), [['paper-liu-rhythm', 'Theorem A', 'theorem a', 36]]);
  assert.deepEqual(refs(['Liu 附录 B']), [['paper-liu-rhythm', '附录 B', 'appendix b', 457]]);
  assert.deepEqual(refs(['Liu §9.2–9.3']).map(r => r[2]), ['section 9.2', 'section 9.3']);
  assert.deepEqual(refs(['Liu §25–26']).map(r => r[2]), ['chapter 25', 'chapter 26']);
  assert.deepEqual(refs(['Adriazola §4.5']), [['paper-adriazola-route', '§4.5', 'section 4.5', 21]]);
  assert.deepEqual(refs(['Rubinstein 提纲']), [['paper-rubinstein-outline', null, null, null]]);
  assert.deepEqual(refs(['MIT 记录']), [['verify-mit-sutherland', null, null, null]]);
  assert.deepEqual(refs(['公告 item 8']), [['alpoge-remark', 'item 8', 'item 8', 4]]);
  assert.deepEqual(refs(['zm-buzzard-await']), [['zm-buzzard-await', null, null, null]]);
  assert.deepEqual(refs(['src/Main.lean']), [[null, null, null, null]]);
});

test('a paper index gives pages and the section index orders keys by number', () => {
  const index = { 'paper-adriazola-route': { pages: 67, labels: { 'chapter 4': 16, 'section 4.1': 16, 'section 4.10': 31, 'proposition 4.1': 16 }, titles: { 'section 4.1': 'The accounting' }, lean: { 'section 4.1': ['MeanBoundSecondForm'] }, code: { 'section 4.1': ['Formalism/SizeWindowBrackets/'] } } };
  const concept = { id: 'w', sources: ['Adriazola §4.1', 'Adriazola Proposition 4.1'] };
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

test('papers carry a group; the main line is the hosted, licensed text of Liu; the first reading is hosted too; the guides are marked', () => {
  const { papers, mainlineId, PAPER_GROUPS } = load(['papers', 'mainlineId', 'PAPER_GROUPS']);
  for (const paper of papers) assert.ok(PAPER_GROUPS.includes(paper.group), paper.id);
  const mainline = papers.find(paper => paper.id === mainlineId);
  assert.equal(mainlineId, 'paper-liu-rhythm');
  assert.ok(mainline && !mainline.guide && mainline.mainline);
  assert.equal(mainline.file, 'the-rhythm-of-primes.pdf');
  assert.equal(mainline.license, 'CC BY 4.0');
  assert.ok(mainline.version || mainline.commit);
  assert.match(mainline.sha256, /^[0-9a-f]{64}$/);
  const first = papers.find(paper => paper.id === 'paper-rubinstein-outline');
  assert.ok(first.guide && first.file && first.license === 'CC BY 4.0');
  const nelsonOverview = papers.find(paper => paper.id === 'paper-nelson-overview');
  assert.ok(nelsonOverview.guide && nelsonOverview.file === 'nelson-overview.pdf' && nelsonOverview.license === 'CC BY 4.0');
  assert.equal(papers.filter(paper => paper.file && !paper.own).length, 4, 'four hosted PDFs of others (Liu, Rubinstein, Nelson overview, Li)');
  assert.deepEqual(papers.filter(paper => paper.own).map(paper => paper.id), ['book-manuscript', 'book-design'], "this book's own PDFs come first");
  assert.ok(!papers.find(paper => paper.id === 'paper-adriazola-route').file, 'the old main-line paper is linked only');
  for (const paper of papers.filter(p => p.group === 'guides' && p.id !== mainlineId)) assert.ok(paper.guide && paper.covers, `${paper.id}: a guide says what it covers`);
  for (const paper of papers.filter(p => p.file)) assert.ok(paper.license && paper.license !== 'none', `${paper.id}: a hosted file needs a licence`);
  const index = JSON.parse(fs.readFileSync(new URL('../content/paper-index.json', import.meta.url), 'utf8'))[mainlineId];
  assert.equal(index.pages, 497);
  for (const [key, ids] of Object.entries(index.concepts)) assert.ok(Array.isArray(ids) && index.labels[key], key);
  for (const paths of Object.values(index.code)) for (const p of paths) assert.match(p, /^(?:(?:New|Lib)\/[\w/]+\.lean|Main\.lean|Statements\.lean)$/);
});
