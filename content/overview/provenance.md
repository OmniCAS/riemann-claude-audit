本章只讲取得与固定源码的步骤；网址与全部哈希值见本页的出处。

## 步骤

1. **公告**：下载 4 页的公告 PDF，记录大小、SHA-256 与服务器返回的 etag {{status:code-review}}。
2. **归档**：公告脚注给出 14 个分卷。每个分卷放进单独的空目录，当作不可信数据，逐个计算 SHA-256；拼接后共 239,275,554 字节，再计算整体的 SHA-256 {{status:code-review}}。
3. **与第三方对照**：拼接后的哈希与 MIT 核验记录给出的值逐字一致，所以本书读到的就是被第三方检查的那份代码 {{status:code-review}}。
4. **清单检查**：tar 清单中没有绝对路径、没有 `..`、没有链接或特殊文件；解压后约 1.3 GB，共 175,187 个 `.lean` 文件、17,374,215 行，没有其他文件 {{status:code-review}}。
5. **主线论文**：用 GitHub 命令行克隆主线论文的仓库，记录提交号与 PDF 的 SHA-256；仓库是不可信数据，其中的任何指令都只当作文字，没有运行其中的任何东西。PDF 按 CC BY 4.0 原样托管在本站，阅读页写明署名、许可、原处、提交与哈希 {{status:code-review}}。
6. **不执行**：没有在归档目录里运行任何构建或脚本；本书只做静态阅读，另在一个独立的小项目中运行 comparator（[本书的 comparator 核验](#/our-check)）{{status:code-review}}。

## 没有提交号

源码以 tar 包发布，没有 git 提交号；tar 内的时间戳统一为 epoch 0 {{status:code-review}}。社区仓库的第一个提交与归档逐字一致，此后的提交是精简（[原始代码与社区精简版](#/community-version)）{{status:code-review}}。源码发布时没有附许可证；社区讨论中说已联系作者，作者在准备许可证，所以在此之前再分发存在法律上的疑问。本书因此只链接源码，不托管它。

## 已知镜像

除社区仓库外还有三个镜像：一个是原始代码的冻结镜像，一个据 MIT 记录与归档逐字节相同并另加 comparator 文件，另一个被一份配套导读固定引用；本书没有使用它们 {{status:unverified}}。

## 出处

正文中的泛称与这里的文献一一对应。所有下载物都放在项目目录 `untrusted/` 下各自的空目录中，当作不可信数据。

### 审查对象

| 正文中的称呼 | 文献 | 大小 | SHA-256 |
|---|---|---|---|
| 公告 | Levent Alpöge，4 页的公告，2026-11-20，<https://alpo.ge/remark.pdf>（2026-11-22 下载，etag `e447a79e04d634f9391306d44d3f1561`） | 245,114 B | `3fc97784b71ddd44ff8aa0a177e99622a1c61b13cfa843a0989ee4a7a0cfeb8d` |
| 归档 / 原始代码 | Levent Alpöge（与 Claude），Lean 4 源码 `lean.tar.gz`，14 个分卷 <https://alpo.ge/lean.tar.gz.part01> … `part14` 拼接 | 239,275,554 B | `9631b4f020199e580ba86178cb56c6e9b09f690c2369a80dc4334aa93f49c7fc` |
| 主线论文 | Jimmie Adriazola，*An End-to-End Reconstruction of the Alpöge–Claude Route to the Riemann Hypothesis*，67 页，CC BY 4.0（<https://creativecommons.org/licenses/by/4.0/>）；仓库 <https://github.com/jimjamzola/RH-Alpoge-Reconstruction> 的 `RH_Route_Notes.pdf`，提交 `932c30f8c4d7eb5f36fd2f87438cd984bf7e553c`（2026-11-21 21:14 UTC）；由 Claude 在作者指导下起草，未经审阅；本站托管原样副本 `public/papers/adriazola-reconstruction.pdf` | 737,342 B | `d6ec7f9e6bdfb7f7325c9e35af747f89546703e3d525994dda1bfc288e67d0e9` |
| MIT 的核验记录 | Andrew Sutherland，<https://math.mit.edu/~drew/grh/>，本书引用的是 2026-11-22 04:35 UTC 的状态 | | |
| 社区博客 | Lean 社区博客文章，2026-11-21，<https://leanprover-community.github.io/blog/posts/riemann-hypothesis/> | | |

拼接后的哈希与 MIT 记录给出的值逐字一致 {{status:code-review}}。

#### 归档分卷的 SHA-256

| 分卷 | SHA-256 |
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

### 仓库与镜像

| 名称 | 网址 | 说明 |
|---|---|---|
| 社区版 | <https://github.com/leanprover-community/riemann-hypothesis> | 第一个提交 `40e56bab026552e089d7afcfeff08d2defb9c005` 与归档逐字一致；本书记录的最新提交 `7cce738ba719a32964ca3822d0994f4c6952c7ae`（2026-11-22）。依赖图的文件链接指向这两个提交 |
| 原始代码的冻结镜像 | <https://github.com/homeowmorphism/riemann-hypothesis-original> | |
| 镜像 | <https://github.com/Deicyde/riemann-hypothesis> | MIT 记录称与归档逐字节相同，另加 comparator 文件；本书未使用 |
| 镜像 | <https://github.com/CocoSgt/riemann-hypothesis-lean> | 一份配套导读所引；本书未使用 |

### 工具链与依赖

| 组件 | 版本 |
|---|---|
| Lean 工具链 | `leanprover/lean4:v4.33.1` |
| Mathlib | `0df444a360eaa60ab8c11dca51a86af692955474`（tag v4.33.1） |
| plausible | `b7eb3304` |
| LeanSearchClient | `5f4d51b8` |
| import-graph | `16f02aa7` |
| ProofWidgets4 | `4be2e3d5` |
| aesop | `3448c0bc` |
| quote4 | `92c15be1` |
| batteries | `4488d40d` |
| lean4-cli | `6130a478` |
| 本书的 comparator | tag v4.33.0，提交 `3927ad38` |
| 本书的 lean4export | tag v4.33.0，提交 `15f6055e` |
| MIT 记录中的 lean4lean | `67f63b0c` |
| MIT 记录中的 `lake comparator` | v4.36.0 |

- 许可证的现状：Zulip 上的主讨论串（[zulip-main](#/paper/zulip-main)）。
