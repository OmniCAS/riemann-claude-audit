// The canonical comment threads of a build (dist/comment-pages.json, see docs/comments.md). Only
// concepts with a written page get a thread: an outline page has nothing to discuss yet, and the
// comment service allows at most 500 paths.
import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';
import { commentPages } from '../src/comment-routing.js';
export function getCommentPages(root) {
  const y=f=>yaml.load(fs.readFileSync(path.join(root,f),'utf8'));
  const j=f=>fs.existsSync(path.join(root,f))?JSON.parse(fs.readFileSync(path.join(root,f),'utf8')):{};
  const book=y('content/book.yaml');
  const bookChapters=[...(book.parts??[]).flatMap(part=>part.chapters??[]),...(book.appendices??[])];
  const written=id=>fs.existsSync(path.join(root,'content/concepts',id+'.md'));
  const files=[];
  const collect=rel=>{const dir=path.join(root,'lean',rel); if(!fs.existsSync(dir)) return; for(const item of fs.readdirSync(dir,{withFileTypes:true})){const next=path.join(rel,item.name); if(item.isDirectory()) collect(next); else if(item.name.endsWith('.lean')) files.push(next.split(path.sep).join('/'));}};
  for(const rel of ['Challenge','Solution']) collect(rel);
  return commentPages({bookChapters,concepts:y('content/registry.yaml').concepts.filter(concept=>written(concept.id)),papers:y('content/papers.yaml').papers,items:j('lean/docs/formalization.json').items??[],files});
}
