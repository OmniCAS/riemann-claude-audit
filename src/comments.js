import { commentPage, commentConfig } from './comment-routing.js';
import { mount as mountWidget } from './vendor/chatcomment/widget.js';

export function createCommentController({host,config,load,shell}) {
  let generation=0,lastPage=null,activeLocale='en',activeWidget=null,activeShell=null;
  async function render(hash,language='en') {
    const locale=language==='zh'?'zh':'en';
    const page=hash==null?null:commentPage(hash);
    if(!config || !page) {
      generation++;lastPage=null;activeWidget=null;activeShell=null;activeLocale=locale;
      host.hidden=true;host.replaceChildren();return;
    }
    if(page===lastPage) {
      if(locale!==activeLocale) {
        activeLocale=locale;
        activeShell?.setLocale?.(locale);
        activeWidget?.setLocale?.(locale);
      }
      return;
    }
    lastPage=page;activeLocale=locale;activeWidget=null;
    const mine=++generation;
    const ui=shell(page,locale,()=>{lastPage=null;return render(hash,activeLocale);});
    activeShell=ui;host.replaceChildren(ui.element);host.hidden=false;
    try {
      const widget=await load(config.api);
      if(mine!==generation) return;
      const mounted=await widget.mount({target:ui.target,api:config.api,site:config.site,page,locale:activeLocale});
      if(mine!==generation) return;
      activeWidget=mounted;
      // A language change can happen while the widget's initial API reads are pending.
      activeWidget?.setLocale?.(activeLocale);
    } catch(error) { if(mine===generation) ui.fail(error); }
  }
  return render;
}
async function loadWidget() { return {mount:mountWidget}; }
function createShell(page,language,retry) {
  let locale=language,failed=false;
  const element=document.createElement('section');element.className='site-discussion';
  const title=document.createElement('h2');
  const note=document.createElement('p');note.className='discussion-note';
  const target=document.createElement('div');target.dataset.commentPage=page;
  const status=document.createElement('p');status.setAttribute('role','status');status.className='discussion-note';
  const button=document.createElement('button');button.type='button';button.hidden=true;button.addEventListener('click',retry);
  function setLocale(next) {
    locale=next;const en=locale==='en';
    title.textContent=en?'Comments & discussion':'留言与讨论';
    note.textContent=en?'This page has its own discussion. Comments are public and saved on the server; email is not public.':'每个页面有独立的讨论。留言公开并保存在服务器；邮箱不会公开。';
    button.textContent=en?'Retry loading comments':'重试加载留言';
    if(failed) status.textContent=en?'Comments could not be loaded. The article is still available.':'留言暂时无法加载，不影响正文阅读。';
  }
  setLocale(locale);element.append(title,note,target,status,button);
  return {element,target,setLocale,fail(){failed=true;setLocale(locale);button.hidden=false;}};
}
export function interceptCommentAnchor(event,host) {
  const link=event.target.closest?.('a[href^="#cc-"]');
  const id=link?.getAttribute('href')?.slice(1);
  if(event.button!==0 || !/^cc-[a-f0-9]+$/.test(id || '')) return false;
  const target=host.ownerDocument.getElementById(id);
  if(!target || !host.contains(target)) return false;
  event.preventDefault();target.scrollIntoView({behavior:'smooth',block:'center'});return true;
}
export function setupComments({host,api,site}) {
  if(!host) return ()=>{};
  host.addEventListener('click',event=>interceptCommentAnchor(event,host));
  const config=commentConfig(api,site);
  const jump=document.querySelector('#comments-jump');
  if(jump) {jump.hidden=!config;jump.addEventListener('click',()=>host.scrollIntoView({behavior:'smooth',block:'start'}));}
  return createCommentController({host,config,load:loadWidget,shell:createShell});
}
