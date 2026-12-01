// Checks what the site publishes: no symlinks or credentials in the published folders; no PDF in
// public/ unless content/papers.yaml lists it as the `file` of a paper whose licence is on the
// allow-list below and which carries what the licence asks for (attribution, licence name and
// link, source address, commit or version, SHA-256); documents without such a licence (the
// announcement, most guides) are linked, never copied; a local file has the recorded bytes.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// Credentials that must never be published (API keys, tokens).
const secret = /\bsk-[A-Za-z0-9_-]{20,}|\bghp_[A-Za-z0-9]{20,}|\bgithub_pat_[A-Za-z0-9_]{20,}|-----BEGIN [A-Z ]*PRIVATE KEY-----/;
let files = 0;
function scan(directory) {
  for (const item of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, item.name);
    if (item.isSymbolicLink()) throw Error('Published content must not contain symlinks: ' + path.relative(root, file));
    if (item.isDirectory()) scan(file);
    else if (/\.(?:md|yaml|json|js|css|html)$/.test(file)) {
      if (secret.test(fs.readFileSync(file, 'utf8'))) throw Error('Credential in published content: ' + path.relative(root, file));
      files++;
    }
  }
}
for (const folder of ['content', 'src', 'public', 'formalization', 'lean/docs']) if (fs.existsSync(path.join(root, folder))) scan(path.join(root, folder));

// A missing PDF only disables its reader; a PDF whose bytes differ from the record is an error.
const papers = yaml.load(fs.readFileSync(path.join(root, 'content/papers.yaml'), 'utf8')).papers.filter(paper => paper.file && paper.sha256);
let absent = 0;
for (const { file, sha256 } of papers) {
  const target = path.join(root, 'public/papers', file);
  if (!fs.existsSync(target)) { absent++; console.log(`warn: public/papers/${file} is not present (copy it in with npm run papers -- <folder>)`); continue; }
  if (createHash('sha256').update(fs.readFileSync(target)).digest('hex') !== sha256) throw Error('PDF bytes differ from content/papers.yaml: ' + file);
}
console.log(`Published content: ${files} files checked; PDF hashes match (${papers.length - absent} of ${papers.length} PDFs present)`);
// No PDF without a license: every PDF under public/ is a `file` of a paper with a `license`.
const allPapers = yaml.load(fs.readFileSync(path.join(root, 'content/papers.yaml'), 'utf8')).papers;
const licensed = new Set(allPapers.filter(paper => paper.file && paper.license).map(paper => paper.file));
const pdfs = [];
const findPdfs = directory => {
  if (!fs.existsSync(directory)) return;
  for (const item of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, item.name);
    if (item.isDirectory()) findPdfs(file);
    else if (/\.pdf$/i.test(item.name)) pdfs.push(path.relative(path.join(root, 'public/papers'), file));
  }
};
findPdfs(path.join(root, 'public'));
for (const file of pdfs) if (!licensed.has(file)) throw Error('A PDF without a recorded license is in public/: ' + file + ' (link it instead; see content/papers.yaml)');
// Licences that allow the site to host a copy (with attribution and the licence named and linked).
const HOSTABLE = new Map([
  ['CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0/'],
  ['CC0', null],
  ['0BSD', null],
  ['MIT', null],
  ['Apache-2.0', null],
]);
for (const paper of allPapers) {
  if (!paper.file) continue;
  if (!paper.license) throw Error('content/papers.yaml: ' + paper.id + ' has a local file but no license');
  // This book's own PDFs (`own: true`, `source`: a path in this repository, copied at build time by
  // scripts/copy-book-papers.mjs) are the site's own work and change with the book: no redistributable
  // licence, hash or commit is required, but the source must exist and the attribution and licence
  // fields must be filled in.
  if (paper.own) {
    if (!paper.source) throw Error('content/papers.yaml: ' + paper.id + ' is own work and needs source (a path in this repository)');
    if (!fs.existsSync(path.join(root, paper.source))) throw Error('content/papers.yaml: ' + paper.id + ': the source ' + paper.source + ' does not exist');
    for (const key of ['attribution', 'license', 'url']) if (!paper[key]) throw Error('content/papers.yaml: ' + paper.id + ' is hosted and needs ' + key);
    continue;
  }
  if (paper.source) throw Error('content/papers.yaml: ' + paper.id + ': only own work (own: true) is copied from a source in this repository');
  if (!HOSTABLE.has(paper.license)) throw Error('content/papers.yaml: ' + paper.id + ': the licence ' + paper.license + ' is not on the allow-list of scripts/check-public.mjs');
  const expected = HOSTABLE.get(paper.license);
  if (!paper.license_url || (expected && paper.license_url !== expected)) throw Error('content/papers.yaml: ' + paper.id + ' needs license_url' + (expected ? ' ' + expected : ''));
  for (const key of ['attribution', 'url', 'sha256']) if (!paper[key]) throw Error('content/papers.yaml: ' + paper.id + ' is hosted and needs ' + key);
  if (!paper.commit && !paper.version) throw Error('content/papers.yaml: ' + paper.id + ' is hosted and needs the commit or version it was taken from');
  if (!fs.existsSync(path.join(root, 'public/papers', paper.file))) throw Error('content/papers.yaml: ' + paper.id + ': public/papers/' + paper.file + ' is missing');
}
console.log(`No unlicensed PDF in public/ (${pdfs.length} PDF${pdfs.length === 1 ? '' : 's'}).`);
