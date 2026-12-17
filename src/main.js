import 'katex/dist/katex.min.css';
import './vendor/chatcomment/widget.css';
import './styles.css';
import './erh.css';
import './edition.css';
import {lang,applyLang,setLang,tr as t} from './i18n.js';
import {commentConfig,commentPage} from './comment-routing.js';
import {setupComments} from './comments.js';
import {home} from './home.js';
import {archive,syllabus,lesson} from './course.js';
import {chapter,contents,map,papers,paths,lookup,name} from './reading.js';
import {reader,code} from './inspect.js';
import {lab} from './lab.js';
import {glossary} from './glossary.js';

const $=s=>document.querySelector(s);
const comments=setupComments({host:$('#site-comments'),api:import.meta.env.VITE_CHATCOMMENT_API,site:import.meta.env.VITE_CHATCOMMENT_SITE});
const tabs=()=>[
 ['',t('首页','Home')],['book',t('十讲','Chapters')],['graph',t('证明图','Proof map')],['list',t('概念','Glossary')],
 ['computations',t('实验','Lab')],['code-graph','Lean'],['papers',t('论文','Paper')]
];
const aliases={'openai/sources':'papers','openai/compare':'openai/consequences',openai:'book',lean:'openai/lean','lean/graph':'code-graph',
 'lean/items':'openai/lean','lean/files':'code-graph','third-party':'openai/lean','verification-status':'openai/lean','our-check':'openai/lean',
 'book/part-problem':'openai/start','book/p-function-field':'openai/zeros','book/g-idea':'openai/proof','book/s-endgame':'openai/assembly',
 'c/mathlib-riemann-hypothesis':'openai/lean','c/riemann-hypothesis':'openai/start','c/grh-dirichlet':'openai/consequences',
 'ideas-primes-zeros':'openai/zeros','ideas-why-hard':'openai/proof',results:'openai/consequences',endgame:'openai/assembly',
 'final-statements':'openai/lean','lean-reading':'openai/lean',statuses:'openai/lean','expert-intro':'openai/proof',home:''};
const goSearch=q=>{location.hash='#/list?q='+encodeURIComponent(q.trim())};
$('#search').onkeydown=event=>{if(event.key==='Enter'&&!event.isComposing)goSearch(event.target.value)};
$('#theme').onclick=()=>{
 const html=document.documentElement;
 const theme=getComputedStyle(html).colorScheme==='dark'?'light':'dark';
 html.dataset.theme=theme;try{localStorage.setItem('site-theme',theme)}catch{}
};
$('#lang').onclick=()=>{
 const next=lang==='zh'?'en':'zh';
 const url=new URL(location.href);url.searchParams.set('lang',next);history.replaceState(null,'',url);
 setLang(next);render();
};
$('#app').addEventListener('submit',ev=>{
 if(ev.target.matches('.finder')){ev.preventDefault();goSearch(ev.target.querySelector('input').value)}
});
$('#app').addEventListener('click',ev=>{
 const button=ev.target.closest('[data-scroll]');
 if(button)document.getElementById(button.dataset.scroll)?.scrollIntoView({block:'start'});
});
function header(view){
 const chinese=lang==='zh';
 $('.brand-text strong').textContent=t('黎曼猜想','Riemann Hypothesis');
 $('.brand-text small').textContent=t('算术张量几何 · OpenAI 384','Arithmetic tensor geometry · 384');
 $('#lang').textContent=chinese?'EN':'中文';$('#lang').lang=chinese?'en':'zh-CN';$('#lang').title=chinese?'English':'中文';
 $('#comments-jump').textContent=$('#comments-jump').title=t('留言','Discuss');
 $('#theme').title=t('切换深浅色','Toggle theme');
 $('#search').placeholder=t('搜索全文、定理…','Search…');$('#search').setAttribute('aria-label',t('搜索全文','Search all chapters'));
 $('#tabs').setAttribute('aria-label',t('主导航','Main navigation'));
 $('#tabs').innerHTML=tabs().map(([key,label])=>`<a href="#/${key}" ${view===key?'aria-current="page"':''}>${label}</a>`).join('');
 const selected=$('#tabs a[aria-current]');
 if(selected && $('#tabs').scrollWidth>$('#tabs').clientWidth)$('#tabs').scrollLeft=selected.offsetLeft-$('#tabs').offsetLeft-15;
 $('footer').innerHTML=`<a href="#/">ζ · OpenAI 384</a><a href="https://atg.lookeng.cn/?lang=${lang}#/read/zeta-and-heights">${t('算术张量几何','Arithmetic tensor geometry')} ↗</a><a href="https://github.com/OmniCAS/riemann-claude-audit">GitHub ↗</a><a href="#/archive">${t('版本说明','Editions')}</a>`;
}
function old(root,explicit){
 root.innerHTML=`<section class="page reading"><div class="erh-kicker">${t('版本说明','Editions')}</div>
 <h1>${explicit?t('关于本版','About this edition'):t('这个旧地址已停用','This address has been retired')}</h1>
 <p>${t('当前十讲依据 OpenAI 第 384 组预印本和对应的 Lean 项目编写。原版的章节、论文和代码使用另一套编号，保存在只供查阅的历史分支。原有讨论保留在原路径。','The course follows the OpenAI family 384 preprint and Lean development. The earlier edition used separate chapter, paper and code identifiers. Its sources are on a retired branch. Earlier discussions retain their paths.')}</p>
 <div class="actions"><a class="button primary" href="#/book">${t('当前目录','Current course')}</a><a href="${archive}">archive/november-rh ↗</a></div></section>`;
}
let release=null;
async function render(){
 release?.();release=null;
 const [raw,query='']=location.hash.replace(/^#\/?/,'').split('?');
 const route=Object.hasOwn(aliases,raw)?aliases[raw]:raw, params=new URLSearchParams(query);
 const item=syllabus.find(c=>route==='openai/'+c.id);
 const term=glossary.find(([id])=>route==='c/'+id);
 const view=item?item.id==='lean'?'code-graph':'book':term?'list':route==='paper/384'?'papers':route;
 const root=document.createElement('div');
 $('#app').replaceChildren(root);window.scrollTo(0,0);
 header(view);
 const title=item?name(item):term?t(term[2],term[3]):tabs().find(([k])=>k===view)?.[1]||t('版本说明','Editions');
 document.title=title+' · '+t('黎曼猜想','Riemann Hypothesis')+' · OpenAI 384';
 $('#search').value=route==='list'?params.get('q')||'':'';
 const active=item?'#/openai':term?'#/list':route==='paper/384'?'#/papers':'#/'+route;
 $('#comments-jump').hidden=!commentConfig(import.meta.env.VITE_CHATCOMMENT_API,import.meta.env.VITE_CHATCOMMENT_SITE)||!commentPage(active);
 void comments(active,lang);
 try{
  if(item)chapter(root,item);
  else if(term || route==='list')lookup(root,params.get('q')||'',term?.[0]);
  else switch(route){
   case '':home(root,paths());break;
   case 'book':contents(root);break;
   case 'graph':map(root,parseInt(params.get('step'),10));break;
   case 'computations':lab(root);break;
   case 'papers':papers(root);break;
   case 'paper/384':{const stop=await reader(root,params);if(root.isConnected)release=stop;else stop?.();break}
   case 'code-graph':await code(root,params);break;
   default:old(root,route==='archive'||route==='november');
  }
 }catch(err){
  console.error(err);
  root.innerHTML=`<section class="page reading"><p>${t('资料载入失败，请重试。','Could not load this resource. Please retry.')}</p><a href="#/book">${t('返回目录','Contents')}</a></section>`;
 }
}
applyLang();
window.addEventListener('hashchange',render);render();
