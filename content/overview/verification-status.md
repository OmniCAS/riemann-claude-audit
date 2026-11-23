这份 Lean 开发的机器检查是别人做的：MIT 的核验记录、社区仓库与它的志愿者，以及多个独立检查器的作者。他们做得比本书全面得多，本书也没有重做的资源，所以这一节只跟踪各项检查的状态并给出记录的链接，每一项以所链接的记录为准。资料截至 2026-11-22（MIT 的核验记录取 16:20 UTC 的版本）。开发声称证明了黎曼猜想与 Dirichlet L 函数的广义黎曼猜想；机器检查通过不等于数学已被理解，目前没有经人审阅的完整证明。

## 现状一览

| 检查 | 谁做的 | 覆盖什么 | 状态（截至 2026-11-22 16:20 UTC） | 记录 |
|---|---|---|---|---|
| 编译与 `#print axioms` | MIT 与多位社区成员 | 全部 175,187 个模块与五个最终定理的公理 | 通过；只有 `propext`、`Classical.choice`、`Quot.sound` | [MIT 的核验记录](#/paper/verify-mit-sutherland) |
| 逐模块内核重放 | MIT | 官方内核（`leanchecker`）与 lean4lean 逐个重放模块 | \(175,187 / 175,187\) 通过 | [MIT 的核验记录](#/paper/verify-mit-sutherland) |
| 独立检查器检查完整导出 | MIT 与检查器的作者 | 整个环境导出成一个文件，由 nanoda、con-leche、con-ron、con-agua 等独立内核检查 | 接受；con-agua 检查的是精简后的导出 | [MIT 的核验记录](#/paper/verify-mit-sutherland)、[检查器汇总](#/paper/verify-tezewski-checkers) |
| 陈述比对 | MIT 与检查器的作者 | con-leche 与 con-ron 的 `--compare`：所证定理就是只导入 Mathlib 的 challenge 陈述 | 通过，五个定理都由解答证成 | [MIT 的核验记录](#/paper/verify-mit-sutherland) |
| 沙箱重建与导出复现 | MIT；另一次独立构建 | 离线沙箱中重建，比对导出 | 两次的导出都与已发布的逐字节相同 | [MIT 的核验记录](#/paper/verify-mit-sutherland)、[独立复现](#/paper/verify-dixit-reproduction) |
| GRH 陈述的独立参照 | 社区仓库的贡献者 | 本原特征陈述与一年前独立写成的 GRH 陈述比对 | 等价已有机器证明；`--compare` 通过（单一报告） | [issue #34](#/paper/repo-community-issue34)、[PR #88](#/paper/repo-community-pr88) |
| 官方内核检查完整导出 | MIT | 官方默认内核与 paranoid 内核，单线程，自 11-20 18:41 UTC 起 | **运行中，尚无结论** | [MIT 的核验记录](#/paper/verify-mit-sutherland) |
| `lake comparator` 全流程 | MIT | 一条命令完成陈述比对、公理检查与多个内核（v4.36.0） | **运行中**：陈述比对与公理检查已通过，内核阶段未完 | [MIT 的核验记录](#/paper/verify-mit-sutherland) |
| 社区版的 comparator | 社区仓库 | 升级到 v4.36.0 并删去不可达文件后的版本 | 尚无运行记录 | [社区仓库](#/paper/repo-community) |
| 末端推导 | 本书 | 从半平面非零推出五条最终陈述 | 通过 | [末端推导的 comparator 核验](#/our-check) |

前六项都是他人报告、本书没有复现的检查 {{status:third-party}}；第七、八项尚无结论，第九项还没有人运行 {{status:unverified}}。最后一项是本书唯一的认证，见下文。

## MIT 的核验记录

这是最系统的第三方记录，从 11-20 起逐项更新，记录的归档哈希与本书下载的一致（[来源、版本与哈希](#/provenance)）。它也写明了局限：最早的构建在云机器上、没有沙箱，所以才在离线沙箱中重建并比对导出；官方内核对完整导出与 `lake comparator` 的内核阶段自 11-20 傍晚起单线程运行，到最近一次更新仍未结束。记录结尾提醒，这些检查只说明五个陈述在 Mathlib 的定义下由三条标准公理推出，依赖所用的内核与 Mathlib 的定义本身。维护者 11-22 补充说，两次 `--compare` 通过可算更强的证据，跑完 `lake comparator` 的理由主要是文化上的。较早快照的逐项细节见[第三方核验](#/third-party)。

## 社区仓库与独立检查器

[社区仓库](#/paper/repo-community)由最早带 comparator 配置的镜像在 11-21 转入 Lean 社区组织而成，第一个提交与归档逐字一致；它加上了只导入 Mathlib 的 challenge、构建缓存、志愿者 CI 与[核验笔记](#/paper/repo-community-notes)。笔记指出 v4.33.1 不含 4.34.1 的运行时修复，单靠 v4.33.1 内核通过只算有限证据；其中说 con-leche 与 con-ron 拒绝检查的一段已过时。11-22 仓库[升级到 v4.36.0](#/paper/repo-community-pr66)，删去 15,068 个不可达文件，challenge 逐字节不变，这一版尚无 comparator 运行记录。两版的差别见[原始代码与社区精简版](#/community-version)。

独立检查器方面，一位检查器作者 11-20 晚[汇总](#/paper/verify-tezewski-checkers)：con-leche、它的 `--compare`、con-agua、Pestka、nanoclo、tenet 都接受 MIT 的导出；源码编译的 con-ron 也[通宵检查通过](#/paper/verify-sbp-con-ron)。独立构建中，[一次](#/paper/verify-rubinstein)在编译、公理、逐模块重放与 nanoda 上无错误，[一次](#/paper/verify-arledge-receipts)从零构建加 nanoda 无错误但导出哈希与 MIT 不同（原因未核实），[一次](#/paper/verify-dixit-reproduction)的导出与 MIT 逐字节相同。一份[核验看板](#/paper/verify-naskrecki-riemann-rev)（自述不是证明，也不是背书）与一份[汇总页](#/paper/rubinstein-index)收集这些结果的链接。

## 各方的说法与争议

- **措辞。** [社区博客](#/paper/blog-lean-joint-statement)的联合声明（11-21）表示“full confidence”，把官方内核列入已检查完整导出的检查器，并说几十人复现了导出；MIT 的核验记录写官方内核对完整导出仍在运行，核验笔记写导出当时只复现过一次。一家科学杂志称 comparator 已跑完，也与记录不符。本书以记录为准。
- **RH 还是 GRH。** 联合声明只谈 RH；公告、MIT 的核验记录与社区仓库写 RH 与 Dirichlet L 函数的 GRH。五条最终陈述中三条是 GRH 的形式；Mathlib 没有 GRH 的定义，这一侧靠人工阅读与上表的独立参照。
- **流程与名义。** 一方认为方法论四问既被当作金标准，就该等 `lake comparator` 跑完再发声明；另一方认为已完成的陈述比对与多个检查器（有的带正确性证明）已超过它，差的只是一条打包命令。以“社区”名义发表也引起了程序性异议。
- **信任。** 有人质疑同一个 AI 参与编写了内核补丁、检查器、核验页与证明；回应是检查器不到 1 万行、证明是标准的程序语言理论，且部分内核由无关的人编写。con-leche 的一致性相对于集合论，仍需信任编译器与运行时。
- **数学。** 没有经人审阅的完整常规证明；可读文本多长、新数学占多少，都没有共识 {{status:unverified}}。

逐日的经过见[时间线与核验现状](#/timeline)，MIT 记录的逐项细节见[第三方核验](#/third-party)。

## 本书做了什么

本书只认证了末端推导：用 comparator 检查从半平面非零推出五条最终陈述的那一段，内核接受，公理只有三条标准公理 {{status:certified}}，见[末端推导的 comparator 核验](#/our-check)。深部陈述本身只有上面的第三方检查 {{status:third-party}}，本书没有运行其他任何检查；这份数学也没有经人审阅的完整证明。

## 出处

- MIT 的核验记录：Andrew Sutherland，“Verification files for the Lean proof of the Riemann Hypothesis”，<https://math.mit.edu/~drew/grh/>，2026-11-22 16:20 UTC 的状态（[第三方核验](#/third-party)引用 04:35 UTC 的快照）；维护者的评论“mostly cultural”：Lean Zulip，2026-11-22 16:50 UTC（<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642680277>）。
- 社区仓库：leanprover-community/riemann-hypothesis，<https://github.com/leanprover-community/riemann-hypothesis>（第一个提交 `40e56bab026552e089d7afcfeff08d2defb9c005`；main 为 2026-11-22 16:24 UTC 的 `1334509a`）；核验笔记 `verification/NOTES.md`，<https://github.com/leanprover-community/riemann-hypothesis/blob/main/verification/NOTES.md>（11-22 上午的版本）；PR #66（Vasily Ilin，2026-11-22 14:09 UTC 合并，<https://github.com/leanprover-community/riemann-hypothesis/pull/66>）；issue #34（2026-11-21 12:46 UTC，<https://github.com/leanprover-community/riemann-hypothesis/issues/34>）；PR #88（Jack McCarthy，检查报告来自 ishaan2006，2026-11-22 13:22 UTC，<https://github.com/leanprover-community/riemann-hypothesis/pull/88>）；作为独立参照的 formal-conjectures GRH 陈述，<https://github.com/google-deepmind/formal-conjectures/blob/d8d031d4998c78575159ccab9a7a9e95ce043883/FormalConjectures/Millennium/RiemannHypothesis.lean>。
- 独立检查器与独立构建：Szymon Teżewski 的汇总，Lean Zulip 2026-11-20 22:06 UTC（<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642355040>）；sbp，“con-ron check of the RH proof”，<https://gist.github.com/sbp/0d141dad6f5e60b645746fca1d81fe56>；Michael Rubinstein，grh-lean-verification，<https://mrubinst.github.io/grh-lean-verification/>；Elliot Arledge，rh-verification-receipts，<https://github.com/Infatoshi/rh-verification-receipts>；Ishaan Dixit，rh-lean-reproduction，<https://ishaan2006.github.io/rh-lean-reproduction/>；con-leche，<https://github.com/leanprover/con-leche>；comparator，<https://github.com/leanprover/comparator>。
- 跟踪页：Bartosz Naskręcki，riemann-rev，<https://nasqret.github.io/riemann-rev/>；Michael Rubinstein 的汇总页，<https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/>。
- 联合声明：Lean 社区博客，“Lean verification of the Riemann Hypothesis”，2026-11-21 13:55 UTC，<https://leanprover-community.github.io/blog/posts/riemann-hypothesis/>。
- 称 comparator 已跑完的报道：Clara Moskowitz，Scientific American，2026-11-20，<https://www.scientificamerican.com/article/the-ai-riemann-hypothesis-proof-is-almost-certainly-true-independent-mathematicians-attest/>。
- 方法论四问：Kevin Buzzard，“…and the proof is checked in Lean”，2026-11-12，<https://xenaproject.wordpress.com/2026/11/12/and-the-proof-is-checked-in-lean/>。
- 流程与名义之争：Riccardo Brasca，Zulip 11-21 09:14（<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642450414>）；Joachim Breitner，Zulip 11-21 10:09（<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642456684>）；Anton Mellit，Zulip 11-22 11:36（<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642651099>）。
- 信任：Hacker News，<https://news.ycombinator.com/item?id=50590441>；回应：Joachim Breitner，Zulip 信任帖 11-22 13:51（<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/RH.3A.20why.20can.20I.20trust.20Lean.3F/near/642663120>）；con-leche 的保证：Joachim Breitner，Zulip 11-20 20:50（<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642337543>）。
- RH 与 GRH：David Loeffler，Zulip 11-21 16:38（<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642506926>）。
- 本书：本仓库 `lean/comparator/endgame.json` 与 `lean/comparator/endgame-axioms.txt`，运行日期 2026-11-22。
- 整理：本项目的独立调研报告（2026-11-22，资料截止 16:53 UTC，未公开）第 1–5 节。
