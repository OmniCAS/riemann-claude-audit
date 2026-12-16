import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {renderMarkdown} from '../src/markdown.js';
import {commentPage, commentPages} from '../src/comment-routing.js';

const read = name => readFileSync(new URL('../' + name, import.meta.url), 'utf8');
const chapters = ['start', 'proof', 'lean', 'compare', 'sources'];

test('ERH guide has corresponding sections and complete math in both languages', () => {
  for (const id of chapters) {
    const counts = ['', 'en/'].map(prefix => {
      const source = read('content/' + prefix + 'openai/' + id + '.md');
      const {html, headings} = renderMarkdown(source);
      assert.ok(headings.length >= (id === 'proof' ? 5 : 1), id);
      assert.doesNotMatch(html, /katex-error|SITE(MATH|CODE)\d+TOKEN|class="math-error"/);
      for (const [, target] of html.matchAll(/href="#\/openai\/([^"]+)"/g)) {
        assert.ok(chapters.includes(target), target);
      }
      return headings.length;
    });
    assert.equal(counts[0], counts[1], id);
  }
});

test('One new thread for the guide, preserving the original overview discussion', () => {
  for (const id of chapters) assert.equal(commentPage('#/openai/' + id), '/openai');
  assert.equal(commentPage('#/openai/typo'), null);
  assert.equal(commentPage('#/november'), '/');
  assert.equal(commentPages().filter(x => x.startsWith('/openai')).length, 1);
});

test('Pinned 384 snapshot covers the audited closure, challenges and build references', () => {
  const {before, after, files} = JSON.parse(read('public/erh-384.json'));
  assert.notEqual(before, after);
  assert.equal(files.length, 1087);
  const paths = new Set(files.map(f => f.path));
  assert.equal(paths.size, files.length);
  for (const path of ['lean/docs/384.md', 'lean/lean-toolchain', 'lean/lakefile.lean', 'lean/lake-manifest.json']) assert.ok(paths.has(path), path);
  assert.equal(files.filter(f => f.path.startsWith('lean/ComparatorChallenges/')).length, 2);
  for (const f of files) {
    assert.match(f.before, /^[a-f0-9]{40}$/);
    assert.equal(f.before, f.after, f.path);
  }
});
