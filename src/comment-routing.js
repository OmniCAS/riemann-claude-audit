// Stable thread identifiers; view filters and reading positions are not new discussions.
// The guides and lists retired on 2026-11-30 (our-check, timeline, the Lean pages, …) are no threads any
// more: their old threads stay in the comment service (docs/comment-moves-2026-11-30.tsv).
// The ten ideas/expert guides retired with the rewrite of the Key ideas column (batch B5: ideas-chain-slopes,
// ideas-explorations and eight expert-* guides) and the guide endgame (batch B4) likewise keep their old
// threads in the service.
const sections = new Set(['statuses','final-statements','provenance','code-graph','lean-reading','results','list','graph','papers','book','computations','ideas-primes-zeros','ideas-why-hard','ideas-stepanov','ideas-chebyshev','ideas-cm-integers','ideas-cancellation','ideas-novelty','expert-intro','expert-analytic','expert-cm','expert-unitary-theta','expert-automorphic','expert-galois','expert-questions']);
// Concept pages share the thread of their chapter (2026-11-24): the chapter's guide page when it has
// one, otherwise #/book/<chapter>. The comment service allows at most 500 paths, and the book is
// read chapter by chapter. To give every concept page its own thread again, make conceptThread
// return '/c/'+id (and list the concepts in commentPages).
const conceptChapter = new Map();
/** Registers the chapters of the book (id, guide, sections) for the concept → chapter mapping. */
export function setCommentChapters(chapters = []) {
  conceptChapter.clear();
  for (const chapter of chapters) for (const id of chapter.sections ?? []) conceptChapter.set(id, chapter);
}
/** The thread of a chapter: its guide page when it has one, otherwise its page in the book. */
export const chapterThread = (chapter) => chapter.guide ? '/'+chapter.guide : '/book/'+chapter.id;
/** The thread of a concept page: the thread of its chapter (null when the concept is not in the book). */
export function conceptThread(id) {
  const chapter = conceptChapter.get(id);
  return chapter ? chapterThread(chapter) : null;
}
export function commentPage(hash = '') {
  const raw=hash.replace(/^#/, '') || '/';
  const path=raw.split('?')[0];
  if (path==='/' || path==='/home') return '/';
  if (!path.startsWith('/') || path.includes('//') || path.includes('\\')) return null;
  const parts=path.slice(1).split('/');
  try { for (let i=0;i<parts.length;i++) parts[i]=decodeURIComponent(parts[i]); } catch { return null; }
  if (parts.some(p=>!p || p==='.' || p==='..' || !/^[A-Za-z0-9._-]+$/.test(p))) return null;
  if (parts.length===1 && sections.has(parts[0])) return '/'+parts[0];
  // A source has no thread of its own: its page shares the thread of the literature list (the
  // comment service allows at most 500 paths, and the discussion belongs to the concept pages).
  if (parts.length===2 && parts[0]==='paper') return '/papers';
  if (parts.length===2 && parts[0]==='c') return conceptThread(parts[1]);
  if (parts.length===2 && parts[0]==='book') return '/'+parts.join('/');
  return null;
}
export function commentConfig(api,site) {
  if (!api || !/^[a-z0-9][a-z0-9_-]{0,63}$/.test(site || '')) return null;
  try { const u=new URL(api); if(u.protocol!=='https:' || u.username || u.password || u.search || u.hash || !['','/'].includes(u.pathname)) return null; return {api:u.origin,site}; } catch { return null; }
}
export function commentPages({concepts=[],papers=[],bookChapters=[]}={}) {
  const pages=['/',...Array.from(sections,s=>'/'+s)];
  // Concept pages are not threads of their own: they share their chapter's thread.
  for(const chapter of bookChapters) pages.push(chapterThread(chapter));
  for(const page of pages) if(commentPage('#'+page)!==page) throw Error('Invalid comment thread: '+page);
  const result=[...new Set(pages)].sort();
  if(result.length>500) throw Error('Comment page registry exceeds the service allowlist limit');
  return result;
}
