本章说明本书讲的是哪一份代码、哪几份文本，它们怎样固定版本，以及它们与原始归档、社区仓库的关系；网址、提交号与哈希值全部在本页的出处中。

## 本书所讲的代码

本书讲的是重写版仓库在一个固定提交上的文件夹 `grh/`，即展开版：803 个 Lean 文件，约 30 万行代码，许可证 Apache-2.0。同一提交上还有紧凑版 `grh-compact/`，证明同样的五个定理（[[three-editions]]）。两个文件夹都固定在 Lean v4.35.0 与 Mathlib 的一个提交上（[[toolchain-mathlib-pin]]）。

本书不托管源码。各页“出处”里的 Lean 名字与路径都指这个提交，网站用带提交号与行号的链接指向上游；这个提交上的名字是稳定的，上游以后的改动不影响书中的引用。

## 文本

本书照着讲的主线文本写的正是这个提交上的展开版，它的 677 条锚点把陈述连到声明。它以 CC BY 4.0 发布，有版本号与 DOI，本书原样托管，并记录 PDF 的 SHA-256。首读的提纲、习题讲义的 9 页总览与一份详细讲解也以 CC BY 4.0 发布，本书托管固定的版本；习题讲义的整部仓库只链接，记下所钉的提交。各份文本在本书中的用法与它们和代码的分歧，见附录 C（[[comparison-texts]]）。

## 原始归档

随公告发布的原始归档是 14 个分卷拼成的 tar 包，没有提交号，tar 内的时间戳统一为 epoch 0，也没有许可证。本书只链接它，记下拼接后的大小与 SHA-256。社区仓库的第一个提交与它逐字一致，另有一个冻结的镜像保存原样代码。本书在 2026-11-30 以前讲的是原始归档里的路线，那条路线与旧版的书一起存档（[[original-route]]）。

## 社区仓库

社区仓库从原始归档开始，加入了挑战文件、比对工具的配置、核验笔记与构建缓存，之后删减、升级，11 月 25 日以后又换成了重写版的布局，并且还在改（[[community-repo-drift]]）。本书不跟随它的主分支，只钉住上面那个提交；社区仓库中的名字与本书引用的名字可能不同。

## 出处

| 正文中的称呼 | 文献 | 固定的版本 | 哈希 |
|---|---|---|---|
| 所讲的代码 | lsernau/grh-lean（repo-grh-lean），<https://github.com/lsernau/grh-lean>，Apache-2.0 | 提交 `72fead102f663d5c7a407964a13dc0cf9d977207`（2026-11-25）；Lean v4.35.0；Mathlib `56a005855ea17e0b0958f73ec801ae140b0a1679` | |
| 主线文本 | V. Liu，*The Rhythm of Primes*（paper-liu-rhythm），<https://doi.org/10.5281/zenodo.24593828>，CC BY 4.0 | 1.0.0 版（2026-11-27）；仓库 AlienMuse/the-rhythm-of-primes 提交 `6baeb541`；PDF 3,551,207 字节 | `363684d2072c9df1435d58d13fb57e3b7cf289746d1dd5f4df85838cd1696d77` |
| 首读的提纲 | M. O. Rubinstein，*An outline of the shortened proof of the Riemann Hypothesis*（paper-rubinstein-outline），<https://hexagonmath.org/2611.01258v2>，CC BY 4.0 | Hexagon 2611.01258v2（1.5.6 版） | `db1f9fa83760716a9b9243a7f770fb2337f91711f2cebe487d0b3faa7fbf9cfc` |
| 详细讲解 | Y. Li（paper-li-exposition），<https://hexagonmath.org/2611.01264v1>，CC BY 4.0 | Hexagon 2611.01264v1 | `b0c00c1f9d727d8a69458da3d3f9c46ad390d2d77199f5ad376ee9d9e986968b` |
| 习题讲义总览 | P. D. Nelson 编，*GRH via exercises — Overview*（paper-nelson-overview），<https://ultronozm.github.io/grh-workbook/20261127T100000--overview__workbook.pdf>，CC BY 4.0 | 提交 `8d4b305a6c3c2b24e5038718d778ec5f2d6c4bfc`（9 页，350,549 字节） | `2cb49db3280e25b1544fd61e9cc0c6aed1a1fc56ffbd60d0ff2f6425d568ebd4` |
| 习题讲义（仓库） | P. D. Nelson（paper-nelson-workbook），<https://github.com/ultronozm/grh-workbook>，CC BY 4.0 | 对照提交 `4eee051b` | |
| 公告 | Levent Alpöge（alpoge-remark），<https://alpo.ge/remark.pdf>，2026-11-20 | 245,114 字节 | `3fc97784b71ddd44ff8aa0a177e99622a1c61b13cfa843a0989ee4a7a0cfeb8d` |
| 原始归档 | Levent Alpöge（与 Claude）（alpoge-lean-archive），<https://alpo.ge/lean.tar.gz.part01> … `part14` 拼接，无许可证 | 无提交号；Lean 与 Mathlib v4.33.1；拼接后 239,275,554 字节 | `9631b4f020199e580ba86178cb56c6e9b09f690c2369a80dc4334aa93f49c7fc` |
| 社区仓库 | leanprover-community/riemann-hypothesis（repo-community），<https://github.com/leanprover-community/riemann-hypothesis> | 第一个提交 `40e56bab026552e089d7afcfeff08d2defb9c005` 与原始归档逐字一致 | |
| 冻结镜像 | homeowmorphism/riemann-hypothesis-original（repo-mirror-original），<https://github.com/homeowmorphism/riemann-hypothesis-original> | 原样代码加挑战文件 | |

- 旧版的书：本书仓库的分支 `alpoge-original` 与标签 `original-route-2026-11-30`（[[original-route]]）。
- 托管文件的许可条件与记录：本书仓库 `scripts/check-public.mjs` 的说明；全部文献见[文献](#/papers)。
