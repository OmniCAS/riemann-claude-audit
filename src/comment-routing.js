// Stable thread identifiers; view filters and reading positions are not new discussions.
const sections = new Set(['statuses','final-statements','endgame','deep-statement','provenance','build-config','risk-scan','code-graph','community-version','third-party','our-check','timeline','open-questions','lean-reading','results','list','graph','papers','book','computations','ideas-primes-zeros','ideas-why-hard','ideas-stepanov','ideas-chebyshev','ideas-cm-integers','ideas-chain-slopes','ideas-family','ideas-novelty','ideas-explorations','expert-intro','expert-criterion','expert-stepanov','expert-bost','expert-integer','expert-chain','expert-accounting','expert-inputs','expert-gives','expert-hexagon']);
export function commentPage(hash = '') {
  const raw=hash.replace(/^#/, '') || '/';
  const path=raw.split('?')[0];
  if (path==='/' || path==='/home') return '/';
  if (!path.startsWith('/') || path.includes('//') || path.includes('\\')) return null;
  const parts=path.slice(1).split('/');
  try { for (let i=0;i<parts.length;i++) parts[i]=decodeURIComponent(parts[i]); } catch { return null; }
  if(parts[0]==='lean' && parts[1]==='src') parts.splice(2,parts.length-2,...parts.slice(2).join('/').split('/'));
  if (parts.some(p=>!p || p==='.' || p==='..' || !/^[A-Za-z0-9._-]+$/.test(p))) return null;
  if (parts.length===1 && sections.has(parts[0])) return '/'+parts[0];
  // A source has no thread of its own: its page shares the thread of the literature list (the
  // comment service allows at most 500 paths, and the discussion belongs to the concept pages).
  if (parts.length===2 && parts[0]==='paper') return '/papers';
  if (parts.length===2 && ['c','book'].includes(parts[0])) return '/'+parts.join('/');
  if (parts[0]==='lean') {
    if (parts.length===1 || (parts.length===2 && ['items','files','graph'].includes(parts[1])) || (parts.length===3 && parts[1]==='item') || (parts.length>=3 && parts[1]==='src' && parts.at(-1).endsWith('.lean'))) return '/'+parts.join('/');
  }
  return null;
}
export function commentConfig(api,site) {
  if (!api || !/^[a-z0-9][a-z0-9_-]{0,63}$/.test(site || '')) return null;
  try { const u=new URL(api); if(u.protocol!=='https:' || u.username || u.password || u.search || u.hash || !['','/'].includes(u.pathname)) return null; return {api:u.origin,site}; } catch { return null; }
}
export function commentPages({concepts=[],papers=[],items=[],files=[],bookChapters=[]}={}) {
  const pages=['/',...Array.from(sections,s=>'/'+s),'/lean','/lean/items','/lean/files','/lean/graph'];
  for(const [kind,rows] of [['c',concepts],['lean/item',items]]) for(const row of rows) pages.push('/'+kind+'/'+row.id);
  for(const chapter of bookChapters) if(!chapter.guide) pages.push('/book/'+chapter.id);
  for(const file of files) pages.push('/lean/src/'+file);
  for(const page of pages) if(commentPage('#'+page)!==page) throw Error('Invalid comment thread: '+page);
  const result=[...new Set(pages)].sort();
  if(result.length>500) throw Error('Comment page registry exceeds the service allowlist limit');
  return result;
}
