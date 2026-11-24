按时间（UTC）排列的事件：公告与源码、第一天的编译与独立检查器、社区仓库与联合声明、导读与重构、MIT 的核验记录与本书的核验。本页只记录有记录的事实；机器检查与数学追踪严格分开：机器检查一轴是本书的 comparator 认证与第三方核验（本书未复现），书面证明一轴是文字重构、代码审查与未追踪。各来源怎样表述同一件事，见[核验现状](#/verification-status)。每一条的原始来源按日期写在本页的出处里。

## 一览

| 时间（UTC） | 事件 | 状态 |
|---|---|---|
| 2026-10-06 至 11-16 | 公告列出 20 步的发现时间线，首项是一个 Stepanov 行列式，末项是 GRH | {{status:unverified}} |
| 11-15 深夜 | 公告所说得出结果的时间（新闻写作 11-16，深夜跨日，两者不矛盾） | {{status:unverified}} |
| 11-20 12:52 | 公告 PDF 生成；同日发布 14 个分卷的 Lean 源码 | {{status:code-review}} |
| 11-20 13:58 | Lean Zulip 开设主讨论帖，开始在两台机器上编译 | — |
| 11-20 15:01–15:06 | 只导入 Mathlib 的 challenge 写出；第一个带 comparator 配置的镜像建立 | — |
| 11-20 16:43 | MIT 完成全部 175,187 个模块的编译（8 台 192 核机器，约一小时） | {{status:third-party}} |
| 11-20 约 18:17 | `leanchecker` 逐模块内核重放 \(175,187 / 175,187\) 通过 | {{status:third-party}} |
| 11-20 约 18:18 | 另一份独立的、路线不同的 940 页 GRH 证明尝试公布 | — |
| 11-20 18:41 / 19:03 | 官方默认内核与 paranoid 内核对完整导出开始（单线程）；`lake comparator` 的内核阶段开始 | {{status:third-party}} |
| 11-20 19:05 | nanoda 接受完整导出；`lake comparator --paranoid` 的陈述比对与公理检查通过 | {{status:third-party}} |
| 11-20 20:40–22:06 | con-leche、con-leche `--compare`（五条均由解答证成）、con-agua 等多个独立检查器接受；另一次从零构建加 nanoda 通过 | {{status:third-party}} |
| 11-20 23:25 | 方法论四问中“是否改变了陈述的含义”一问被认为尚未处理 | — |
| 11-21 01:07 | Lean 社区维护者称对正确性已基本没有疑问，转向理解与清理 | — |
| 11-21 03:24 | 镜像转入 leanprover-community，成为社区仓库 | — |
| 11-21 07:58 | 另一次独立构建的导出与 MIT 的导出逐字节相同 | {{status:third-party}} |
| 11-21 12:46 | 开发的本原特征陈述与一份独立写成的 GRH 陈述的机器等价证明 | {{status:third-party}} |
| 11-21 13:55 | 社区博客发表联合声明 | {{status:third-party}} |
| 11-21 18:07 / 19:32 | MIT 在沙箱内完成 `lake build Main`，沙箱导出与已发布的导出逐字节相同 | {{status:third-party}} |
| 11-21 20:03 / 20:28 | 只做 \(\zeta\) 的 164 页导读、73 页的文献归属笔记发布 | {{status:paper}} |
| 11-21 21:14 | 主线论文（67 页的端到端重构）最后一次提交 | {{status:paper}} |
| 11-21 23:02 | MIT：con-ron `--compare` 通过 | {{status:third-party}} |
| 11-22 02:29–04:16 | MIT：与 Robin 判据的独立形式化合并，得到不含 \(\zeta\) 的 Robin 与 Lagarias 不等式 | {{status:third-party}} |
| 11-22 13:22 | 以独立写成的 RH 与 GRH 陈述为 challenge 的 con-leche `--compare` 通过（单一报告） | {{status:third-party}} |
| 11-22 14:09 | 社区仓库升级到 Lean 与 Mathlib v4.36.0，删去 15,068 个不可达文件；陈述文件不变 | {{status:third-party}} |
| 11-22 | 本书：下载并核对哈希、静态审查源码、用 comparator 核验末端推导 | {{status:certified}} |
| 11-22 16:20 | MIT 记录最近一次更新：`lake comparator` 全流程与官方内核对完整导出仍在运行 | {{status:third-party}} |
| 11-22 16:50 | 一位核验者：两次 `--compare` 通过可算更强的证据，跑 `lake comparator` 的理由主要是文化上的 | — |

## 发现与公告

公告是 4 页的短文，没有证明。它声称与一个 AI 系统合作得到黎曼猜想的证明，方法推广到 Dirichlet L 函数的广义黎曼猜想，并声称论证已在 Lean 4 中形式化、没有额外假设；第 3–4 页是 20 步的发现时间线（10-06 至 11-16）{{status:unverified}}。公告说 AI 生成的文本超过 25 万页，作者决定只发布 Lean；这份文本至今没有发布 {{status:unverified}}。同时发布的 Lean 源码由 14 个分卷拼成：175,187 个文件，17,374,215 行，没有注释、没有许可证、没有提交号，tar 内时间戳统一为 epoch 0 {{status:code-review}}。

## 第一天：编译与独立检查器

发布当天，多人独立编译了全部模块，五个定理的 `#print axioms` 只有三条标准公理 {{status:third-party}}。逐模块内核重放、nanoda 对完整导出的检查、con-leche 与它的 `--compare`、con-agua、Pestka、nanoclo、tenet 等独立检查器依次报告接受 {{status:third-party}}。官方内核对完整导出的那一遍与 `lake comparator` 的内核阶段在当天傍晚开始，单线程运行 {{status:third-party}}。当晚的讨论认为方法论四问中的三问已经满足，第四问（是否改变了陈述的含义）还要单独处理 {{status:unverified}}。

## 社区仓库与联合声明

最早带 comparator 配置的镜像在 11-21 转入 leanprover-community，成为社区仓库；它的第一个提交是归档原样 {{status:code-review}}。此后的提交删去证明用不到的文件、缩短证明，11-22 升级到 Lean 与 Mathlib v4.36.0 并改用模块系统；`Challenge.lean` 逐字节不变 {{status:third-party}}。两版之间的差别见[原始代码与社区精简版](#/community-version)。

11-21 社区博客发表联合声明，表示对陈述与证明的正确性“full confidence”，并把官方内核列入已检查完整导出的检查器；声明只谈 RH {{status:third-party}}。它的措辞比 MIT 记录强，名义与语气也引起了程序性争议，见[核验现状](#/verification-status)。

## 导读与重构

从 11-20 晚到 11-22，出现了十余份导读、重构与蓝图：一份 11 页的架构导读与一本中英双语的科普书（11-20），一份逐步给出代码位置的 54 页读者导读与一份 137 页的长篇讲解（11-21 至 22），只做 \(\zeta\) 的 164 页导读与 73 页的文献归属笔记（11-21 晚），以及本书的主线论文：一份 67 页的端到端重构，11-21 21:14 最后一次提交 {{status:paper}}。它们都由 AI 大量参与写成，都没有经过外部审阅；目前还没有经人审阅的完整自然语言证明 {{status:unverified}}。同日公布的另一份 940 页 GRH 证明尝试路线完全不同，不是这份开发的导读 {{status:unverified}}。各份文本与它们覆盖的部分见[文献](#/papers)。

## MIT 的核验记录（截至 2026-11-22 16:20 UTC）

记录核验的归档哈希与本书下载的一致 {{status:code-review}}。各步骤当时的状态 {{status:third-party}}：

| 步骤 | 状态 |
|---|---|
| 用 `lean` 构建全部 175,187 个模块 | 通过，0 错误 |
| 五个定理的 `#print axioms` | 通过：`[propext, Classical.choice, Quot.sound]` |
| `leanchecker` 逐模块内核重放 | \(175,187 / 175,187\) 通过 |
| nanoda（完整导出） | 接受 |
| lean4lean（逐模块） | 通过 |
| con-leche（完整导出）与 con-leche `--compare` | 接受；五个定理均由解答证成 |
| con-ron `--compare` | 接受（11-21 23:02） |
| 离线沙箱 `lake build Main` | 通过；导出与已发布的导出逐字节相同 |
| 与 Robin 判据的形式化合并 | 得到不含 \(\zeta\) 的 Robin 与 Lagarias 不等式 |
| Lean 官方默认内核与 paranoid 内核（完整导出） | **运行中，尚无结论** |
| `lake comparator`（v4.36.0）全流程 | **运行中**：陈述比对与公理检查已通过，内核阶段未完 |

更早的快照（2026-11-22 04:35 UTC）的逐项细节见[第三方核验](#/third-party)。

## 本书的核验（2026-11-22）

本书下载公告与 14 个分卷，逐个计算哈希；拼接后的哈希与 MIT 记录给出的值一致 {{status:code-review}}。本书静态阅读了构建配置与全部元编程，扫描了全部文件中的风险构造，没有发现偷换定义、额外假设或可以跳过内核的构造 {{status:code-review}}。本书用 comparator 核验了末端推导：从半平面非零这一条陈述推出 RH 与两条临界线陈述；comparator 以退出码 0 接受，公理只有 `propext`、`Classical.choice`、`Quot.sound` {{status:certified}}。这项核验不检查深部陈述本身，深部陈述在内核意义下成立只有第三方的整体核验支持 {{status:third-party}}。详见[本书的 comparator 核验](#/our-check)。

## 仍在等待的

Lean 官方内核对完整导出的检查与 `lake comparator` 全流程的最终结果；社区仓库 v4.36 版的 comparator 运行；在本地复现第三方核验；主线论文七个内部包的阅读与文献边界的逐条对照；经人审阅的完整自然语言证明 {{status:unverified}}。见[未解决的问题](#/open-questions)。

## 出处

- 公告：Levent Alpöge，*`remark.pdf`*，PDF CreationDate 2026-11-20 12:52:48 UTC，<https://alpo.ge/remark.pdf>（第 2 页脚注 2：约 25 万页的文本；第 3–4 页：20 步时间线）。
- 归档：Lean 4 源码 `lean.tar.gz`，<https://alpo.ge/lean.tar.gz.part01> … `part14`，SHA-256 `9631b4f020199e580ba86178cb56c6e9b09f690c2369a80dc4334aa93f49c7fc`。
- Lean Zulip 主讨论帖 “Discussion: Alpöge Proves the Riemann Hypothesis”：开帖（Jack McCarthy，11-20 13:58，<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642224678>）；challenge 的写法（Floris van Doorn，11-20 15:01，<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642244078>）；第一次完整编译（Andrew Sutherland，11-20 16:55，<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642277830>）；nanoda 接受（11-20 19:09，<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642313194>）；独立检查器汇总（Szymon Teżewski，11-20 22:06，<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642355040>）；四问的状态（Kevin Buzzard，11-20 23:25，<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642370013>）；转向理解与清理（Kim Morrison，11-21 01:07，<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642386327>）；转入社区仓库（11-21 03:24，<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642409652>）；导出逐字节相同（Ishaan Dixit，11-21 07:58，<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642441508>）；导读与笔记的发布（Michael Rubinstein 11-21 20:03，Robin Zhang 11-21 20:28）；“mostly cultural”（Andrew Sutherland，11-22 16:50，<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642680277>）。
- 方法论四问：Kevin Buzzard，“…and the proof is checked in Lean”，2026-11-12，<https://xenaproject.wordpress.com/2026/11/12/and-the-proof-is-checked-in-lean/>。
- 社区仓库：<https://github.com/leanprover-community/riemann-hypothesis>，第一个提交 `40e56bab026552e089d7afcfeff08d2defb9c005`；issue #34（11-21 12:46，<https://github.com/leanprover-community/riemann-hypothesis/issues/34>）；PR #88（11-22 13:22，<https://github.com/leanprover-community/riemann-hypothesis/pull/88>）；PR #66（11-22 14:09 合并，<https://github.com/leanprover-community/riemann-hypothesis/pull/66>）。
- 社区博客：Lean 社区博客联合声明 “Lean verification of the Riemann Hypothesis”，2026-11-21，<https://leanprover-community.github.io/blog/posts/riemann-hypothesis/>。
- MIT 的核验记录：Andrew Sutherland，<https://math.mit.edu/~drew/grh/>，2026-11-22 16:20 UTC 的状态；更早的快照为 04:35 UTC。
- 导读与重构：主线论文 J. Adriazola，*An End-to-End Reconstruction of the Alpöge–Claude Route to the Riemann Hypothesis*（仓库 <https://github.com/jimjamzola/RH-Alpoge-Reconstruction>，提交 `932c30f8c4d7eb5f36fd2f87438cd984bf7e553c`，2026-11-21 21:14 UTC）；M. Rubinstein 等的 \(\zeta\) 情形导读；M. Jaswal 的读者导读（Zenodo）；B. Kramer 的长篇讲解（Zenodo）；Robin Zhang 的文献归属笔记（IHES）；B. Naskręcki 的架构导读；The Omega Institute 的科普书。书目见[文献](#/papers)“重构与导读”一组。
- 另一份 GRH 尝试：A. M. Masullo，*The Music of the Primes*，2026-11-20，经 Ravi Vakil 的博客 “Hurried Announcement” 发布（<https://math216.wordpress.com/2026/11/20/hurried-announcement-alessandro-masullo-grh/>）。
- 发现时间的新闻写法：Quanta Magazine 滚动更新，<https://www.quantamagazine.org/updates/transformation/>。
- 本书：审查报告（2026-11-22，未公开）；本仓库 `lean/comparator/endgame.json` 与 `lean/comparator/endgame-axioms.txt`。
