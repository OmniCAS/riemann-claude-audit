# ChatComment integration

The optional discussion section uses a separately operated ChatComment service. No administrator token belongs in the site, JavaScript, or browser storage.

Build with two public settings:

```sh
VITE_CHATCOMMENT_API=https://comments.example.com \
VITE_CHATCOMMENT_SITE=research npm run build
```

Omit them to disable the comment section. The API must be an HTTPS origin, without credentials, a path or query string. Register the site's exact frontend origin in ChatComment, explicitly make the site public if guest posting is intended, and retain management credentials on the server only. Default ChatComment moderation and field policy remain server-owned.

Every supported hash route has its own stable path: for example `#/c/riemann-zeta?lang=en` uses `/c/riemann-zeta`. Language, filters, PDF page position and source line numbers do not create duplicate threads. Widget initialization errors show a retry without blocking the article; late loads cannot mount a route the visitor has already left. The vendored MIT ChatComment v0.4.0 frontend supplies Markdown preview, replies, likes and pagination. Its UI follows the site's language (English by default, Chinese by explicit choice). A language-only switch updates labels and dates in place without refetching or replacing the form, draft, reply state or user comment content. API paths, credentials, CSRF and server-owned field/moderation policy are unchanged. See `src/vendor/chatcomment/UPSTREAM.md` for the fixed source and `public/vendor/chatcomment/LICENSE.txt` for the distributed notice.

Each production build emits `dist/comment-pages.json`. After a successful build and before switching the static release, add these canonical paths through ChatComment's local `Store.allow_pages(site_id, paths)` API or `chatcomment --db DB site allow-page SITE ...`. This is additive: never recreate the site or restore a database to publish new pages. The manifest is bounded by ChatComment's 500-path allowlist. Since 2026-11-24 the threads follow the chapters of the book. A concept page (`#/c/<id>`) has no thread of its own: it shares the thread of its chapter, which is the chapter's guide page (`/<guide>`) when the chapter opens with one and `/book/<chapter>` otherwise. Source pages (`#/paper/<id>`) share the thread `/papers` of the literature list. The manifest therefore holds the fixed sections, one thread per chapter and the Lean pages (about 150 paths). The mapping is the function `conceptThread` in `src/comment-routing.js`; to give concept pages their own threads again, make it return `/c/<id>` and list the written concepts in `commentPages`.

Before deploying this change, check the production comment database for comments on the old per-page paths `/c/<id>` and `/paper/<id>`. After the switch those comments are no longer shown on any page (the site neither writes nor migrates comment data); decide whether to move them to the chapter threads in ChatComment before the release. The comment database stays outside the source/static release directory, so static updates and rollbacks do not discard comments. For staging, register the exact staging origin separately and keep acceptance messages distinguishable from visitor content.

`npm run check` includes comment-routing, configuration, stale-navigation and retry tests. The normal GitHub workflow runs the complete build and content/data checks; it does not compile the Lean proof project.
