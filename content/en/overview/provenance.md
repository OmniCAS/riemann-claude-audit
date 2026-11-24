This chapter describes only how the source was obtained and pinned; the URLs and all hash values are in the sources of this page.

## Procedure

1. **Announcement**: download the 4-page announcement PDF and record its size, SHA-256 and the etag returned by the server {{status:code-review}}.
2. **Archive**: a footnote of the announcement lists 14 parts. Each part goes into its own empty directory and is treated as untrusted data; the SHA-256 of each part is computed, the parts are joined (239,275,554 bytes in all), and the SHA-256 of the whole is computed {{status:code-review}}.
3. **Comparison with the third party**: the joined hash agrees character for character with the value in the MIT verification record, so the code we read is the code the third party checked {{status:code-review}}.
4. **Listing check**: the tar listing has no absolute paths, no `..`, no links and no special files; extracted, it is about 1.3 GB, with 175,187 `.lean` files and 17,374,215 lines, and nothing else {{status:code-review}}.
5. **Main-line paper**: the repository of the main-line paper was cloned with the GitHub command line, and its commit and the SHA-256 of the PDF were recorded; the repository is untrusted data, any instruction in it is treated as text only, and nothing in it was run. The PDF is hosted unchanged on the site under CC BY 4.0; its reader page gives attribution, licence, source, commit and hash {{status:code-review}}.
6. **Nothing executed**: no build or script was run in the archive's directory; we only read it, and ran comparator in a separate small project ([our comparator check](#/our-check)) {{status:code-review}}.

## No commit identifier

The source was published as a tar package without a git commit identifier; all timestamps inside the tar are epoch 0 {{status:code-review}}. The first commit of the community repository is identical to the archive, and later commits are a clean-up ([the original code and the community version](#/community-version)) {{status:code-review}}. The source was released without a licence; the community discussion reports that the author has been contacted and is preparing one, so until then redistribution is legally doubtful. This book therefore links to the source and does not host it.

## Known mirrors

Besides the community repository there are three mirrors: a frozen mirror of the original code, one that according to the MIT record is byte-identical to the archive with comparator files added, and one cited at a fixed revision by a companion guide; we did not use them {{status:unverified}}.

## Sources

The generic references of the body correspond one to one to the documents listed here. All downloads are kept in separate empty directories under `untrusted/` in the project directory and treated as untrusted data.

### The objects of the audit

| Called in the body | Document | Size | SHA-256 |
|---|---|---|---|
| The announcement | Levent Alpöge, 4-page announcement, 2026-11-20, <https://alpo.ge/remark.pdf> (downloaded 2026-11-22, etag `e447a79e04d634f9391306d44d3f1561`) | 245,114 B | `3fc97784b71ddd44ff8aa0a177e99622a1c61b13cfa843a0989ee4a7a0cfeb8d` |
| The archive / original code | Levent Alpöge (with Claude), Lean 4 source `lean.tar.gz`, joined from 14 parts <https://alpo.ge/lean.tar.gz.part01> … `part14` | 239,275,554 B | `9631b4f020199e580ba86178cb56c6e9b09f690c2369a80dc4334aa93f49c7fc` |
| The main-line paper | Jimmie Adriazola, *An End-to-End Reconstruction of the Alpöge–Claude Route to the Riemann Hypothesis*, 67 pages, CC BY 4.0 (<https://creativecommons.org/licenses/by/4.0/>); `RH_Route_Notes.pdf` in the repository <https://github.com/jimjamzola/RH-Alpoge-Reconstruction>, commit `932c30f8c4d7eb5f36fd2f87438cd984bf7e553c` (2026-11-21 21:14 UTC); drafted by Claude under the author's direction, not reviewed; the site hosts an unchanged copy `public/papers/adriazola-reconstruction.pdf` | 737,342 B | `d6ec7f9e6bdfb7f7325c9e35af747f89546703e3d525994dda1bfc288e67d0e9` |
| The MIT verification record | Andrew Sutherland, <https://math.mit.edu/~drew/grh/>; this book cites its state at 04:35 UTC on 2026-11-22 | | |
| The community blog | A Lean community blog post, 2026-11-21, <https://leanprover-community.github.io/blog/posts/riemann-hypothesis/> | | |

The joined hash agrees character for character with the value given in the MIT record {{status:code-review}}.

#### SHA-256 of the archive parts

| Part | SHA-256 |
|---|---|
| part01 | `86974b1c242ca7b6748f3299df4fc64ee0f6e06c776ac964fb64888101a3de77` |
| part02 | `1c2a2477354a9dfa97ff1ce54861e96ed885bd456fffbaaabc2028314a229c42` |
| part03 | `1465a23b1b579a881e24e5ffaf7c4c3727af28ea24741f1ec80e1d67947530a3` |
| part04 | `3929e327eecb4e2c5c7cae30e104e6a4a52fa6b82d28325bcda8e9da1c86893b` |
| part05 | `f25d7e80f7c4ad6d674aa18b323ca760f848857c8755501c149317c38a66c75d` |
| part06 | `a8c651a68327811b37dce3cca8eda5e0b2102fa227c0d395cbb7553e4dd69939` |
| part07 | `65c7e502a9b236a0f68d9e0aa6e089d4c09b9fc7a0960a149384063ccbe5e869` |
| part08 | `71b027ad6e4179c3a50ce72921e3fec0a2dd751ec7472ac2c644ad145a50ec7e` |
| part09 | `47718977ebaa8613f1647e93134479780db9320c5fa911463fd312a6257b796f` |
| part10 | `1d85ece78e0779cec26b0cce29c6462d9f90180e56d78120b152df101715240b` |
| part11 | `cf83a159d1a9540012229c376562587dd966da10cd657cbcef53acfd03232448` |
| part12 | `1aa5415bd2db83b2689afeeb946419303b3c4f599ae790ad74d38465f768b502` |
| part13 | `2de4edbce8ebdbfd0b94bc89bab518c7294209f408ec5b14a7be9e4832d9da81` |
| part14 | `53f8ea43a9b5dcab97b84a52f3ac2848711c844a5420a4c56418093bacb3c6f6` |

### Repositories and mirrors

| Name | URL | Note |
|---|---|---|
| Community version | <https://github.com/leanprover-community/riemann-hypothesis> | First commit `40e56bab026552e089d7afcfeff08d2defb9c005`, identical to the archive; latest commit recorded here `7cce738ba719a32964ca3822d0994f4c6952c7ae` (2026-11-22). The file links of the dependency graph point to these two commits |
| Frozen mirror of the original code | <https://github.com/homeowmorphism/riemann-hypothesis-original> | |
| Mirror | <https://github.com/Deicyde/riemann-hypothesis> | Byte-identical to the archive with comparator files added, according to the MIT record; not used here |
| Mirror | <https://github.com/CocoSgt/riemann-hypothesis-lean> | Cited by a companion guide; not used here |

### Toolchain and dependencies

| Component | Version |
|---|---|
| Lean toolchain | `leanprover/lean4:v4.33.1` |
| Mathlib | `0df444a360eaa60ab8c11dca51a86af692955474` (tag v4.33.1) |
| plausible | `b7eb3304` |
| LeanSearchClient | `5f4d51b8` |
| import-graph | `16f02aa7` |
| ProofWidgets4 | `4be2e3d5` |
| aesop | `3448c0bc` |
| quote4 | `92c15be1` |
| batteries | `4488d40d` |
| lean4-cli | `6130a478` |
| Our comparator | tag v4.33.0, commit `3927ad38` |
| Our lean4export | tag v4.33.0, commit `15f6055e` |
| lean4lean in the MIT record | `67f63b0c` |
| `lake comparator` in the MIT record | v4.36.0 |

- The state of the licence: the main thread on Zulip ([zulip-main](#/paper/zulip-main)).
