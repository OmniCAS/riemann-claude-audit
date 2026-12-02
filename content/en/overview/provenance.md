This chapter says which code and which texts the book explains, how their versions are pinned, and how they relate to the original archive and to the community repository; all addresses, commit identifiers and hashes are in the sources of this page.

## The code this book explains

The book explains the folder `grh/` of the rewriting's repository at one fixed commit, the readable edition: 803 Lean files, about 300,000 lines of code, licence Apache-2.0. The same commit also holds the compact edition `grh-compact/`, which proves the same five theorems ([[three-editions]]). Both folders are pinned to Lean v4.35.0 and to one commit of Mathlib ([[toolchain-mathlib-pin]]).

The book does not host the source. The Lean names and paths in the sources of every page refer to this commit, and the site links upstream with the commit and line numbers; the names at this commit are stable, and later changes upstream do not affect the citations of the book.

## The texts

The main text that the book follows was written from exactly this readable edition, and its 677 anchors tie its statements to declarations. It is published under CC BY 4.0 with a version number and a DOI; the site hosts an unchanged copy and records the SHA-256 of the PDF. The outline read first, the nine-page overview of the workbook and a detailed exposition are also published under CC BY 4.0, and the site hosts pinned versions of them; the full repository of the workbook is linked, with its pinned commit recorded. How these texts are used in the book, and where they differ from the code, is in Appendix C ([[comparison-texts]]).

## The original archive

The original archive published with the announcement is a tar archive joined from 14 parts, with no commit identifier, all timestamps inside set to epoch 0, and no licence. The book only links it, recording the size and SHA-256 of the joined file. The first commit of the community repository is word for word the archive, and a separate frozen mirror keeps the original code. Before 30 November 2026 the book explained the route of the original archive; that route is archived with the earlier version of the book ([[original-route]]).

## The community repository

The community repository started from the original archive, added a challenge file, the configuration of the comparison tool, verification notes and a build cache, then deleted and upgraded, and after 25 November switched to the layout of the rewriting, which it keeps changing ([[community-repo-drift]]). The book does not follow its main branch and pins only the commit above; names in the community repository may differ from those the book cites.

## Sources

| Name in the text | Reference | Pinned version | Hash |
|---|---|---|---|
| the code explained | lsernau/grh-lean (repo-grh-lean), <https://github.com/lsernau/grh-lean>, Apache-2.0 | commit `72fead102f663d5c7a407964a13dc0cf9d977207` (2026-11-25); Lean v4.35.0; Mathlib `56a005855ea17e0b0958f73ec801ae140b0a1679` | |
| the main text | V. Liu, *The Rhythm of Primes* (paper-liu-rhythm), <https://doi.org/10.5281/zenodo.24593828>, CC BY 4.0 | version 1.0.0 (2026-11-27); repository AlienMuse/the-rhythm-of-primes at commit `6baeb541`; PDF of 3,551,207 bytes | `363684d2072c9df1435d58d13fb57e3b7cf289746d1dd5f4df85838cd1696d77` |
| the outline read first | M. O. Rubinstein, *An outline of the shortened proof of the Riemann Hypothesis* (paper-rubinstein-outline), <https://hexagonmath.org/2611.01258v2>, CC BY 4.0 | Hexagon 2611.01258v2 (version 1.5.6) | `db1f9fa83760716a9b9243a7f770fb2337f91711f2cebe487d0b3faa7fbf9cfc` |
| the detailed exposition | Y. Li (paper-li-exposition), <https://hexagonmath.org/2611.01264v1>, CC BY 4.0 | Hexagon 2611.01264v1 | `b0c00c1f9d727d8a69458da3d3f9c46ad390d2d77199f5ad376ee9d9e986968b` |
| the workbook overview | P. D. Nelson (compiler), *GRH via exercises — Overview* (paper-nelson-overview), <https://ultronozm.github.io/grh-workbook/20261127T100000--overview__workbook.pdf>, CC BY 4.0 | commit `8d4b305a6c3c2b24e5038718d778ec5f2d6c4bfc` (9 pages, 350,549 bytes) | `2cb49db3280e25b1544fd61e9cc0c6aed1a1fc56ffbd60d0ff2f6425d568ebd4` |
| the workbook (repository) | P. D. Nelson (paper-nelson-workbook), <https://github.com/ultronozm/grh-workbook>, CC BY 4.0 | commit `4eee051b` compared here | |
| the announcement | Levent Alpöge (alpoge-remark), <https://alpo.ge/remark.pdf>, 2026-11-20 | 245,114 bytes | `3fc97784b71ddd44ff8aa0a177e99622a1c61b13cfa843a0989ee4a7a0cfeb8d` |
| the original archive | Levent Alpöge (with Claude) (alpoge-lean-archive), <https://alpo.ge/lean.tar.gz.part01> … `part14` joined, no licence | no commit identifier; Lean and Mathlib v4.33.1; 239,275,554 bytes joined | `9631b4f020199e580ba86178cb56c6e9b09f690c2369a80dc4334aa93f49c7fc` |
| the community repository | leanprover-community/riemann-hypothesis (repo-community), <https://github.com/leanprover-community/riemann-hypothesis> | first commit `40e56bab026552e089d7afcfeff08d2defb9c005`, word for word the original archive | |
| the frozen mirror | homeowmorphism/riemann-hypothesis-original (repo-mirror-original), <https://github.com/homeowmorphism/riemann-hypothesis-original> | the original code plus a challenge file | |

- The earlier version of the book: the branch `alpoge-original` and the tag `original-route-2026-11-30` of the book's repository ([[original-route]]).
- Licence conditions and records of hosted files: the notes of `scripts/check-public.mjs` in the book's repository; all references are in [the literature](#/papers).
