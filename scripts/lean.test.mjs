import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {syllabus,targets,prefix,ref} from '../src/course.js';

const read=f=>JSON.parse(readFileSync(new URL('../static/'+f,import.meta.url)));
const manifest=read('erh-384.json'), index=read('research/lean-index.json');
const files=new Map(manifest.files.map(f=>[f.path,f]));
const blocks=new Map();
function moduleText(m){
 const n=index[m][0];
 if(!blocks.has(n))blocks.set(n,read('research/lean-'+n+'.json'));
 return blocks.get(n)[m];
}

test('384 snapshots, shipped modules, and challenge files agree byte for byte',()=>{
 assert.equal(files.size,1087);assert.equal(manifest.after,ref);
 assert.notEqual(manifest.before,ref);
 for(const f of files.values()){assert.match(f.before,/^[0-9a-f]{40}$/);assert.equal(f.before,f.after,f.path)}
 for(const path of ['lean/docs/384.md','lean/lean-toolchain','lean/lakefile.lean','lean/lake-manifest.json'])assert.ok(files.has(path));
 assert.equal(Object.keys(index).length,1083);
 for(const [m,[,count,deps]] of Object.entries(index)){
   const text=moduleText(m);
   const path='lean/'+m.replaceAll('.','/')+'.lean';
   const id=createHash('sha1').update('blob '+Buffer.byteLength(text)+'\0').update(text).digest('hex');
   assert.equal(files.get(path)?.after,id,path);
   assert.equal(text.split('\n').length-1,count,m);
   const found=[...text.matchAll(/^(?:public )?(?:meta )?import (?:all )?(OAI\.[\w.]+)/gm)].map(x=>x[1]);
   assert.deepEqual(found,deps,m);
   for(const key of deps)assert.ok(index[key],key);
 }
});
test('FormalConjectures reaches exactly 1,081 solution modules and the import graph has no cycle',()=>{
 const done=new Set(), inPath=new Set();
 function visit(m){
   if(done.has(m))return;
   assert.ok(!inPath.has(m),m);inPath.add(m);
   for(const child of index[m][2])visit(child);
   inPath.delete(m);done.add(m);
 }
 visit(prefix+'FormalConjectures');
 assert.equal(done.size,1081);
 assert.ok([...done].every(k=>k.startsWith('OAI.')));
 assert.equal([...done].reduce((a,k)=>a+index[k][1],0),199784);
 assert.equal([...done].reduce((a,k)=>a+index[k][2].length,0),2600);
 assert.equal([...done].reduce((a,k)=>a+new Set(index[k][2]).size,0),2597);
});
test('the five links land on the correct statements in the challenge AND the solution',()=>{
 assert.equal(targets.length,5);
 for(const [,challenge,n,file,m,sym] of targets){
  for(const [key,line] of [['ComparatorChallenges.'+challenge,n],[prefix+file,m]])assert.ok(moduleText(key).split('\n')[line-1].includes('theorem '+sym),key);
 }
 for(const c of syllabus)assert.match(moduleText(prefix+c.file).split('\n')[c.line-1],/(?:def|theorem) /,c.id);
});
