import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync,readdirSync} from 'node:fs';
import {syllabus, lesson, nodes} from '../src/course.js';
import {renderMarkdown,renderMathText} from '../src/markdown.js';
import {glossary} from '../src/glossary.js';
import {price,carries} from '../src/lab.js';
import {commentPage} from '../src/comment-routing.js';

const read=path=>readFileSync(new URL('../'+path,import.meta.url));
const ids=syllabus.map(c=>c.id);
const modules=JSON.parse(read('static/research/lean-index.json'));
const pdf=read('static/research/erh.pdf');
const registry=JSON.parse(read('content/discussions.json'));

function validate(html,context){
 assert.ok(!/katex-error|SITE(?:MATH|CODE|LEAN)\d+TOKEN|\[\[|href="javascript:/i.test(html),context);
 const links=[...html.matchAll(/href="([^"]+)"/g)].map(x=>x[1].replaceAll('&amp;','&'));
 for(const link of links){
  if(link.startsWith('https://'))continue;
  const [path,q]=link.split('?'),params=new URLSearchParams(q);
  if(path==='#/code-graph'){
    const name=params.get('m');
    assert.ok(Object.hasOwn(modules,name) && +params.get('L')>=1 && +params.get('L')<=modules[name][1],link);
  }else if(path==='#/paper/384')assert.ok(+params.get('p')>=1&&+params.get('p')<=145);
  else assert.ok(ids.some(id=>lesson(id)===path)||glossary.some(([key])=>'#/c/'+key===path),link);
 }
 return links.map(x=>x.replace(/\?lang=(zh|en)/,'')).sort();
}

for(const id of [...ids,'sources'])test('published guide in both languages: '+id,()=>{
 const [zh,en]=['','en/'].map(dir=>{
   const source=read('content/'+dir+'openai/'+id+'.md').toString();
   assert.ok(!/十一月|旧站|earlier book|#\/november/.test(source));
   const {html,headings}=renderMarkdown(source);
   assert.ok(headings.length>=2);
   assert.equal((html.match(/\{\{SPLIT\}\}/g)??[]).length,id==='start'?1:0);
   return [headings.length,validate(html,id)];
 });
 assert.deepEqual(zh,en);
});
test('course, paper, concept pointers and the original discussions stay in sync',()=>{
 assert.equal(ids.length,10);
 assert.equal(new Set(ids).size,ids.length);
 assert.equal(nodes.length,7);
 for(const [,id,p] of nodes)assert.ok(ids.includes(id)&&p>=1&&p<=145);
 for(const [,id] of glossary)assert.ok(ids.includes(id));
 assert.equal(registry.length,133);
 for(const c of syllabus){
   assert.ok(registry.includes(commentPage(lesson(c.id))));
   assert.equal(commentPage(lesson(c.id)),'/openai');
 }
 for(const path of ['#/','#/book','#/code-graph','#/graph','#/papers','#/list','#/computations'])assert.ok(registry.includes(commentPage(path)),path);
 assert.equal(createHash('sha256').update(pdf).digest('hex'),'95af7eae4661b66b4a4b2e21ca84f96dcb7558a5cde6b7ef7611898bea903ac1');
 assert.deepEqual(readdirSync('static').sort(),['erh-384.json','favicon.svg','research','vendor']);
});
test('every mathematical chapter has a bilingual exercise with a hint and solution',()=>{
 const items=JSON.parse(read('content/practice.json'));
 assert.deepEqual(items.map(p=>p.id),ids.slice(0,-1));
 for(const p of items)for(const key of ['question','hint','solution']){
   assert.equal(p[key].length,2);
   for(const value of p[key])validate(renderMathText(value),p.id);
 }
});
test('the effective digit and the two carries are consistent for every slider position',()=>{
 for(let d=0;d<=2;d++)for(let x=0;x<243;x++)for(let y=0;y<243;y++){
  const {target,u,whole,rows}=carries(d,x,y);
  assert.equal(target,u.reduce((a,b)=>a+b,0)+243*whole);
  for(const {digits,residue} of rows)assert.equal(digits.reduce((a,b)=>a+b,0)%3,residue);
 }
 assert.equal(carries(2,38,37).whole,-2);
 assert.deepEqual(carries(2,38,37).rows.map(r=>r.carry),[1,-1]);
});
test('the local loss stays below the archimedean cost in the diagonal model',()=>{
 for(let a=0;a<=10;a++){
  const {loss,cost}=price(a);
  assert.ok(loss>=0&&loss<Math.log(2)&&loss<=cost);
 }
 assert.ok(Math.abs(price(1).loss-Math.log(4/3))<1e-12);
});
