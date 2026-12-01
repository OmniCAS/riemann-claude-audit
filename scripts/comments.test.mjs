import test from 'node:test';
import assert from 'node:assert/strict';
import { commentPage, commentPages, commentConfig, setCommentChapters } from '../src/comment-routing.js';

// Concept pages share their chapter's thread: a and riemann-zeta in a chapter without a guide,
// b in a chapter that opens with the guide final-statements.
const CHAPTERS=[{id:'p-zeta',sections:['riemann-zeta','a']},{id:'statements-chapter',guide:'final-statements',sections:['b']}];
setCommentChapters(CHAPTERS);
import { createCommentController, interceptCommentAnchor } from '../src/comments.js';

test('the Lean pages and the guides retired on 2026-11-30 are no threads',()=>{
  for (const hash of ['#/lean','#/lean/items','#/lean/item/theorem','#/lean/src/Challenge%2FEndgame.lean?L=17','#/our-check','#/timeline','#/third-party','#/verification-status','#/ideas-family','#/expert-hexagon','#/ideas-chain-slopes','#/expert-gives','#/endgame']) assert.equal(commentPage(hash),null,hash);
});
test('reply parent anchors scroll inside comments without changing the SPA route',()=>{
  let prevented=false,scrolled=false;
  const target={scrollIntoView(){scrolled=true;}};
  const link={getAttribute(){return '#cc-ab12';}};
  const host={ownerDocument:{getElementById(){return target;}},contains:e=>e===target};
  const event={button:0,target:{closest(){return link;}},preventDefault(){prevented=true;}};
  assert.equal(interceptCommentAnchor(event,host),true);assert.ok(prevented);assert.ok(scrolled);
});

test('book introduction and chapter routes keep independent stable discussions',()=>{
  assert.equal(commentPage('#/book'),'/book');
  assert.equal(commentPage('#/book/zeta-and-l-functions?lang=en'),'/book/zeta-and-l-functions');
  const pages=commentPages({bookChapters:[{id:'zeta-and-l-functions'},{id:'statements-chapter',guide:'final-statements'},{id:'tools'}]});
  assert.ok(pages.includes('/book'));assert.ok(pages.includes('/book/zeta-and-l-functions'));assert.ok(pages.includes('/book/tools'));
  assert.ok(pages.includes('/final-statements'));assert.ok(!pages.includes('/book/statements-chapter'));
});

test('thread keys ignore filters, language and paper positions but preserve route identity', () => {
  assert.equal(commentPage('#/'), '/');
  assert.equal(commentPage(''), '/');
  assert.equal(commentPage('#/c/riemann-zeta?lang=en'), '/book/p-zeta');
  assert.equal(commentPage('#/c/b'), '/final-statements');
  assert.equal(commentPage('#/c/not-in-the-book'), null);
  assert.equal(commentPage('#/paper/paper-adriazola-route?p=12&at=section%204.5'), '/papers');
  assert.equal(commentPage('#/graph?open=part-engine&focus=riemann-zeta'), '/graph');
  assert.equal(commentPage('#/code-graph?dir=Formalism'), '/code-graph');
  assert.equal(commentPage('#/list?q=hello'), '/list');
  assert.notEqual(commentPage('#/c/a'), commentPage('#/c/b'));
});
test('invalid or unknown hashes never create public threads', () => {
  for (const hash of ['#cc-123','#/unknown','#/c/../private','#/c/a%2fb','#/c/%xx','#/c/%252f','#//host/path','#/c/a/extra','#/lean/src/../x','#/c/a\\b']) assert.equal(commentPage(hash), null, hash);
});
test('config is optional, HTTPS-only and contains no credentials', () => {
  assert.equal(commentConfig('', 'site'), null);
  assert.deepEqual(commentConfig('https://comments.example.test/','research'), {api:'https://comments.example.test',site:'research'});
  for (const api of ['http://example.test','javascript:alert(1)','https://u:p'+'@example.test','https://example.test/?token=x','https://example.test/x','https://example.test/#x']) assert.equal(commentConfig(api,'site'),null);
  assert.equal(commentConfig('https://example.test','bad/id'),null);
});
test('manifest enumerates stable public threads deterministically without duplicates', () => {
  const pages=commentPages({concepts:[{id:'a'},{id:'a'}],papers:[{id:'p'}],bookChapters:CHAPTERS});
  for (const p of ['/','/book/p-zeta','/final-statements','/papers','/provenance','/code-graph','/statuses','/computations']) assert.ok(pages.includes(p),p);
  for (const p of ['/timeline','/lean','/our-check']) assert.ok(!pages.includes(p),p);
  assert.ok(!pages.includes('/c/a'),'concept pages share the thread of their chapter');
  assert.ok(!pages.includes('/paper/p'),'sources share the thread of the literature list');
  assert.equal(pages.length,new Set(pages).size);
  assert.deepEqual(pages,[...pages].sort());
});
function fixture(loader) {
  const host={hidden:true,children:[],replaceChildren(x){this.children=x?[x]:[];}};
  const shells=[];const mounted=[];const locales=[];
  const render=createCommentController({host,config:{api:'https://comments.example.test',site:'research'},load:loader||(async()=>({mount:async x=>{mounted.push(x);return {setLocale:locale=>locales.push(locale)};}})),shell:(page,language,retry)=>{const s={element:{page},target:{page},failure:null,language,setLocale(next){s.language=next;},fail(e){s.failure=e;},retry};shells.push(s);return s;}});
  return {host,shells,mounted,locales,render};
}
test('same thread survives query changes; a different route gets a distinct mount',async()=>{
  const f=fixture();await f.render('#/c/a?lang=zh','zh');await f.render('#/c/a?p=2','zh');assert.equal(f.mounted.length,1);await f.render('#/c/b','zh');assert.equal(f.mounted.length,2);assert.equal(f.mounted[1].page,'/final-statements');
});
test('a delayed script load cannot mount an abandoned route',async()=>{
  let finish;const gate=new Promise(r=>{finish=r;});const f=fixture(async()=>{await gate;return {mount:async x=>f.mounted.push(x)};});
  const first=f.render('#/c/a','zh');const second=f.render('#/c/b','zh');finish();await Promise.all([first,second]);assert.deepEqual(f.mounted.map(x=>x.page),['/final-statements']);
});
test('failed load shows a retry and can recover without duplicate mounts',async()=>{
  let calls=0;const f=fixture(async()=>{if(++calls===1)throw Error('offline');return {mount:async x=>f.mounted.push(x)};});await f.render('#/','zh');assert.ok(f.shells[0].failure);await f.shells[0].retry();assert.equal(f.mounted.length,1);
});
test('disabled configuration and invalid routes never load the widget',async()=>{
  const host={replaceChildren(){},hidden:false};let n=0;const r=createCommentController({host,config:null,load:async()=>{n++;}});await r('#/','zh');assert.equal(n,0);assert.equal(host.hidden,true);
  const f=fixture();await f.render('#/unknown','zh');assert.equal(f.mounted.length,0);assert.equal(f.host.hidden,true);
});

test('guides do not fork on reading positions; routes of the other sites are not threads',()=>{
  assert.equal(commentPage('#/final-statements?lang=en'),'/final-statements');
  assert.equal(commentPage('#/provenance'),'/provenance');
  assert.equal(commentPage('#/computations'),'/computations');
  assert.equal(commentPage('#/experiments'),null);
  assert.equal(commentPage('#/exp/x'),null);
});
test('an outline page (no hash) has no thread',async()=>{
  const f=fixture();await f.render(null,'zh');assert.equal(f.mounted.length,0);assert.equal(f.host.hidden,true);
});

// Locale-only changes must not remount a thread or discard an in-progress form.
test('English is the default and a locale-only switch preserves the mounted thread',async()=>{
  const f=fixture();await f.render('#/');const element=f.host.children[0],target=f.shells[0].target;
  target.draft='unfinished comment';assert.equal(f.mounted[0].locale,'en');
  await f.render('#/','zh');assert.equal(f.mounted.length,1);assert.equal(f.host.children[0],element);
  assert.equal(f.shells[0].target,target);assert.equal(target.draft,'unfinished comment');
  assert.equal(f.shells[0].language,'zh');assert.equal(f.locales.at(-1),'zh');
});
test('a locale selected while loading is passed to the first mount',async()=>{
  let finish;const gate=new Promise(r=>{finish=r;});const f=fixture(async()=>{await gate;return {mount:async x=>{f.mounted.push(x);return {setLocale:locale=>f.locales.push(locale)};}};});
  const first=f.render('#/','en');await f.render('#/','zh');finish();await first;
  assert.equal(f.mounted.length,1);assert.equal(f.mounted[0].locale,'zh');assert.equal(f.locales.at(-1),'zh');
});
test('a locale selected during an async mount is applied once the handle is ready',async()=>{
  let finish,started;const gate=new Promise(r=>{finish=r;}),ready=new Promise(r=>{started=r;});
  const f=fixture(async()=>({mount:async x=>{f.mounted.push(x);started();await gate;return {setLocale:locale=>f.locales.push(locale)};}}));
  const first=f.render('#/','en');await ready;const element=f.host.children[0];await f.render('#/','zh');finish();await first;
  assert.equal(f.mounted.length,1);assert.equal(f.host.children[0],element);assert.equal(f.locales.at(-1),'zh');
});
test('retry uses the active locale after a failed initialization',async()=>{
  let calls=0;const f=fixture(async()=>{if(++calls===1)throw Error('offline');return {mount:async x=>{f.mounted.push(x);return {setLocale:locale=>f.locales.push(locale)};}};});
  await f.render('#/','en');await f.render('#/','zh');assert.equal(calls,1);await f.shells[0].retry();
  assert.equal(f.mounted.length,1);assert.equal(f.mounted[0].locale,'zh');
});
