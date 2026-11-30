// The canonical comment threads of a build (dist/comment-pages.json, see docs/comments.md). Only
// concepts with a written page get a thread: an outline page has nothing to discuss yet, and the
// comment service allows at most 500 paths.
import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';
import { commentPages } from '../src/comment-routing.js';
export function getCommentPages(root) {
  const y=f=>yaml.load(fs.readFileSync(path.join(root,f),'utf8'));
  const book=y('content/book.yaml');
  const bookChapters=[...(book.parts??[]).flatMap(part=>part.chapters??[]),...(book.appendices??[])];
  const written=id=>fs.existsSync(path.join(root,'content/concepts',id+'.md'));
  return commentPages({bookChapters,concepts:y('content/registry.yaml').concepts.filter(concept=>written(concept.id)),papers:y('content/papers.yaml').papers});
}
