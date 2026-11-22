同一件事，不同来源的措辞并不一致：社区博客的联合声明、MIT 的核验记录、社区仓库的笔记、新闻报道与各份导读各有各的说法。本页把这些说法并排写出，列出争议与疑点，并说明本站严格区分的三种状态。只写有记录的事实；每一条的来源写在本页的出处里。时间线见[时间线与核验现状](#/timeline)。

## 本站的三种状态

本站对这份开发的每一条说法只用下面三种核验状态之一（另有文字重构、经典结果等标签，见[状态标签与读法](#/statuses)）：

| 状态 | 含义 | 目前属于这一状态的 |
|---|---|---|
| {{status:certified}} | 本站自己运行 comparator，Lean 内核接受，陈述与只导入 Mathlib 的 challenge 一致，公理只有三条标准公理 | 末端推导：从半平面非零推出 RH 与两条临界线陈述 |
| {{status:third-party}} | 他人报告的机器检查，本站没有复现 | 整个开发的构建、`#print axioms`、逐模块内核重放、多个独立检查器对完整导出的检查、两种 `--compare`、沙箱重建与导出复现 |
| {{status:unverified}} | 未追踪：没有核验或仍在进行；深部陈述中没有哪一份重构追踪到代码、或各份说法不一致而代码未判定的步骤 | 官方内核对完整导出的检查与 `lake comparator` 全流程（截至 2026-11-22 16:20 UTC 仍在运行）；深部陈述背后尚未追踪的数学；主线论文的七个内部包与文献边界 |

“认证”只用于本站自己的运行。他人报告的检查，即使是内核重放或带正确性证明的检查器，也只标“第三方核验”。

## 同一件事，不同的说法

| 事项 | 一方的说法 | 另一方的说法 | 本站的写法 |
|---|---|---|---|
| 核验是否完成 | 联合声明：“full confidence”，并“certify”陈述与证明都正确；一位社区维护者：基本没有剩下的疑问 | MIT 记录：`lake comparator` 与官方内核对完整导出仍在运行；方法论四问的作者在 11-20 说仍在等待一次成功的 comparator 运行 | 两边都对：已完成的检查都通过；按“一条命令”的标准，最后一项仍在运行 {{status:third-party}} |
| comparator 是否已跑完 | 一家科学杂志：那次运行“has now been completed” | MIT 记录（11-22 16:20 UTC）：运行中；社区仓库的维护者 11-21：主证明的 `lake comparator` 还没有人跑完 | 那篇报道不准确。完成的是 comparator 的陈述比对与公理检查阶段，以及独立实现的 con-leche 与 con-ron 的 `--compare` {{status:third-party}} |
| 官方内核是否检查了导出 | 联合声明把官方内核列入已检查完整导出的检查器 | MIT 记录：官方内核用 `leanchecker` 逐模块重放全部编译产物通过；对完整导出的那一遍仍在运行 | 官方内核逐模块接受了全部产物；对完整导出的那一遍尚未完成 {{status:third-party}} |
| 导出被复现了多少次 | 联合声明：“dozens of people”复现了同一个导出文件 | 社区笔记（11-22 上午）：解答的导出只复现过一次；之后 MIT 的沙箱重建又复现一次 | 有记录的独立导出复现只有两三次；“几十人”若指编译者可能成立，指导出复现则未见依据 {{status:unverified}} |
| RH 还是 GRH | 联合声明与 Lean 官网的新闻条目只写 RH；一份核验汇总称 Lean 验证了 RH 的证明 | 公告、MIT 记录、社区仓库的说明：RH 与 Dirichlet L 函数的 GRH；一份文献归属笔记称 GRH 的 Lean 证明已被验证 | 五条最终陈述中三条是 Dirichlet GRH 的形式。本站写“RH 与 Dirichlet L 函数的 GRH”，并说明 GRH 陈述的核验方式（下一节）{{status:code-review}} |
| 声明以谁的名义 | 标题是 Lean 与 Mathlib 社区的联合声明 | 正文写由两个 Lean 组织背书；多位社区成员认为不应代表“社区”发表，应以公开信征集签名 | 本站称它为社区博客发表的联合声明，并注明它由两个组织背书 |
| con-leche 的保证有多强 | 联合声明：相对集合论的形式证明，不可能接受假证明；一篇博客：一直核到集合论公理 | 检查器作者：依赖某种集合论变体、Lean 编译器与运行时（不信后者可用 Rust 版 con-ron）；另一篇：并非无懈可击；截至 10 月尚无覆盖 Lean 类型论的完整公开相对一致性证明 | 一致性相对于集合论，且仍需信任编译器与运行时（或 Rust 编译器与翻译）{{status:third-party}} |
| con-leche/con-ron 能否检查这份证明 | MIT 记录早期与社区笔记：退出码 2，不支持反身互归纳类型 | 新版已支持，MIT 记录现列为接受 | 笔记的那一段已过时 |
| 能否在“汇编层”上验证 | 方法论四问：至少一个内核被形式验证到汇编层（指 con-agua） | con-agua 因 ID 上限只能检查 MIT 精简后的导出 | con-agua 确有机器码层面的证明，但它检查的是精简后的导出 {{status:third-party}} |
| 发现时间 | 公告：周日深夜（11-15） | 新闻：周一 11-16；公告时间线末项 11/16 | 不矛盾（深夜跨日），按公告原文写 |
| 可读文本应有多长 | 公告：AI 生成的文本超过 25 万页 | \(\zeta\) 情形导读的作者：思路远没有 25 万页；Lean 社区的估计从数千页到数万页不等，都明说是猜测 | 没有共识；本站的主线论文 67 页，但它自己说七个内部包没有读完 {{status:unverified}} |
| 新数学占多少 | 按行重复的粗算：约 79% 是“新”的 | 另一位社区成员猜 10–20%；另有 24% 的说法（未核实） | 没有可靠的估计 {{status:unverified}} |

## RH 还是 GRH

Mathlib 有 `RiemannHypothesis` 的定义，没有 GRH 的定义，这是措辞差异的直接原因 {{status:mathlib}}。开发的五条最终陈述中，RH 用 Mathlib 的定义；半平面非零与两条临界线陈述是 Dirichlet L 函数的 GRH，在 Mathlib 的 `DirichletCharacter.LFunction` 之上用两三行写出，由多人人工核过 {{status:code-review}}。GRH 一侧还有两项机器比对：一条机器证明说开发的本原特征陈述与一年前独立写成的 GRH 陈述等价（它用函数方程补上 \(\operatorname{Re}s\le0\) 的情形，只用三条公理）；一份单一报告称，以那份独立陈述为 challenge 的 con-leche `--compare` 通过 {{status:third-party}}。范围只到 Dirichlet L 函数，不含 Dedekind \(\zeta\)、Hecke L 函数或一般自守 \(L\) 函数；后者在公告中只是展望 {{status:code-review}}。

## “编译”“内核检查”“comparator”

这几个词常被混用，它们检查的东西不同：

| 说法 | 检查了什么 | 现状 |
|---|---|---|
| 编译（`lake build`） | 阐释器生成证明项，内核在构建时逐个检查声明；它信任构建环境与元编程 | 多人通过 {{status:third-party}} |
| `#print axioms` | 五个定理只依赖 `propext`、`Classical.choice`、`Quot.sound` | 通过 {{status:third-party}} |
| 逐模块内核重放（`leanchecker`、lean4lean） | 用官方内核或它的 Lean 实现，从编译产物重放每个模块 | 175,187 个模块全部通过 {{status:third-party}} |
| 完整导出加独立检查器 | 把整个环境导出成一个文件，由独立实现的内核检查（nanoda、con-leche、con-ron、con-agua 等）；导出文件本身就是证书，导出器不需要信任 | 多个检查器接受；官方内核对完整导出那一遍仍在运行 {{status:third-party}} |
| 陈述比对（`--compare`、comparator 的陈述阶段） | 证明的定理与只导入 Mathlib 的 challenge 陈述一致，解答中的内容不改变陈述的解释 | 两种独立实现通过 {{status:third-party}} |
| `lake comparator` 全流程（`--paranoid`） | 一条命令完成上面全部：陈述比对、公理检查、多个内核 | 截至 2026-11-22 16:20 UTC 运行中 {{status:unverified}} |
| 本站的 comparator | 只针对末端推导，深部陈述是显式的前提 | 通过 {{status:certified}} |

## 争议与疑点

**核验流程。** 联合声明在 `lake comparator` 全流程完成前发布：一方认为既然方法论四问被当作金标准，就应等它跑完；另一方认为已做的检查（两种陈述比对，其一是已验证的代码；多个证明检查器，其中两个已验证）超过了 paranoid 模式能做的，差的只是一条打包命令 {{status:third-party}}。工具链 v4.33.1 含 2026 年夏内核漏洞复盘中的修复，但不含 4.34.1 的运行时修复，社区笔记因此把判定交给 4.36.0 与独立检查器 {{status:third-party}}。MIT 最早的构建没有沙箱，随后在沙箱中重建并复现了导出 {{status:third-party}}。有人提出“单一文化”质疑：同一个 AI 参与编写了内核补丁、检查器、核验页与证明本身；回应是检查器代码不到 1 万行、证明是标准的程序语言理论，且部分内核由无关的人编写 {{status:unverified}}。各内核共享同一套类型检查算法与部分底层库；社区的回答是只要有一个内核正确即可挫败利用 {{status:unverified}}。`.olean` 中存有构建目录的绝对路径，个别文件因并行阐释而不确定，这些都不影响导出内容的判定 {{status:third-party}}。

**陈述与范围。** GRH 不在 Mathlib；开发的陈述只谈 \(\operatorname{Re}s>0\)，\(\operatorname{Re}s\le0\) 由函数方程补上（上一节）。开发用到较大宇宙上的导出范畴；Lean 的公理强于 ZFC，是否真的需要宇宙尚无定论，有人认为算术命题在道义上不需要，但形式确认需要大量工作 {{status:unverified}}。

**代码层面的名不副实。** `kexactB`、`kcopy` 等构造让阐释器不比对类型，内核是唯一的检查；这是生成代码的特征，不是漏洞 {{status:code-review}}。有若干平凡的占位定义（`True`）与以 `True ∧` 开头的合取；一位社区成员审读了 105 条以文献定理为名的陈述，所见弱化都在安全方向，另有 83 条未审；一份读者导读指出，满足局部参数规则的映射不必是局部 Langlands 对应 {{status:unverified}}。中间名称因此不能当作经典定理来读，但最终陈述仍是 Mathlib 的定义，由内核检查。死代码的估计从约 9%（安全裁剪）到约 24%（未被用到的声明）不等；源码没有引用、没有许可证 {{status:third-party}}。

**数学。** 目前没有经人审阅的完整常规证明：主线论文的七个内部包、\(\zeta\) 情形导读里引自 Lean 的主不等式、读者导读列出的十条找不到文献的陈述，都还没有常规证明 {{status:unverified}}。公告与代码的对应有缺口：一份导读报告公告第 2 步的可除指数在最简单的例子上核不出，第 3 步在代码中找不到痕迹 {{status:unverified}}。开发自带的 Behrend 集目录据依赖分析 0% 被用，一份导读解释为最终证明改用 Mathlib 已有的构造 {{status:unverified}}。有一条秩一致的局部 Bessel 估计找不到文献，只能指向 Lean 中的证明 {{status:unverified}}。也有已确认为标准强度的输入：Kato 定理所用的 \(L\) 值在 \(s=1\)，不会为零 {{status:unverified}}。

**发布方式。** 时机（有评论把它与开发作者所在公司前一天上市联系起来，公告否认这种看法）；只发 Lean、不发论文；学界获得 AI 资源的不平等；同日另一份 GRH 尝试被迫提前公布；联合声明的名义与庆祝的语气。

**噪声。** 一份自称反驳的稿件与几条没有可检验内容的 issue 出现在讨论中；Lean 社区成员认为它们可以忽略。本站列出它们出现过，但不当作疑点。

## 已有共识与未决问题

已有共识：五条最终陈述就是 Mathlib 的 RH 与 Dirichlet L 函数的 GRH，没有偷换定义 {{status:code-review}}；归档可编译，五条定理只依赖三条标准公理，全库没有 `sorry`、`axiom`、`native_decide` {{status:third-party}}；导出被多个独立实现的检查器接受，其中有带一致性或正确性证明的检查器 {{status:third-party}}；在形式化专家中，对“形式正确性”已无可信疑问，争议在于何时、以谁的名义、用什么措辞宣布，以及“正确”是否等于“被理解”。

未决问题：`lake comparator` 全流程与官方内核对完整导出的结果；社区仓库 v4.36 版的 comparator 运行；主线论文的七个内部包与文献边界、主不等式与十条无文献陈述的常规证明；新数学占多少；所需的公理强度；许可证与引用；公告所说的书面说明 {{status:unverified}}。

## 出处

- 联合声明：Lean 社区博客，“Lean verification of the Riemann Hypothesis”，2026-11-21 13:55，<https://leanprover-community.github.io/blog/posts/riemann-hypothesis/>；Lean 官网新闻条目，<https://lean-lang.org/>。
- MIT 的核验记录：Andrew Sutherland，<https://math.mit.edu/~drew/grh/>，2026-11-22 16:20 UTC 的状态。
- 社区笔记：`verification/NOTES.md`，<https://github.com/leanprover-community/riemann-hypothesis/blob/main/verification/NOTES.md>（11-22 上午的版本）。
- 方法论四问：Kevin Buzzard，<https://xenaproject.wordpress.com/2026/11/12/and-the-proof-is-checked-in-lean/>；Zulip 上“仍在等待一次成功的 comparator 运行”（11-20 18:44，<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642306912>）。
- “基本没有剩下的疑问”：Kim Morrison，Zulip 11-21 01:07（<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642386327>）；“主证明的 lake comparator 还没有人跑完”：Jack McCarthy，Zulip 11-21 09:40（<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642453558>）。
- “has now been completed”：Clara Moskowitz，Scientific American，2026-11-20，<https://www.scientificamerican.com/article/the-ai-riemann-hypothesis-proof-is-almost-certainly-true-independent-mathematicians-attest/>。
- con-leche 的保证：Joachim Breitner，Zulip 11-20 20:50（<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642337543>）；Leonardo de Moura，<https://leodemoura.github.io/blog/2026-10-15-lean-now-ships-with-verified-kernels/>；Thomas Hales，<https://terrytao.wordpress.com/2026/10/09/what-mathematicians-should-know-about-the-lean-theorem-proverquestions-of-reliability-and-ai/>；Scott Aaronson，<https://scottaaronson.blog/?p=10344>。
- con-agua 只能检查精简导出：Zulip 11-21 12:11（<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642470479>）；更正：Zulip 11-22 02:02（<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642590778>）。
- RH 与 GRH：David Loeffler，Zulip 11-21 16:38（<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642506926>）；社区仓库 issue #34（<https://github.com/leanprover-community/riemann-hypothesis/issues/34>）与 PR #88（<https://github.com/leanprover-community/riemann-hypothesis/pull/88>）；formal-conjectures 的 GRH 陈述（<https://github.com/google-deepmind/formal-conjectures/blob/d8d031d4998c78575159ccab9a7a9e95ce043883/FormalConjectures/Millennium/RiemannHypothesis.lean>）；Robin Zhang 的文献归属笔记（<https://www.ihes.fr/~rzhang/files/GRH%20note.pdf>）；Rubinstein 的核验汇总页（<https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/>）。
- 声明的名义：Anton Mellit，Zulip 11-22 11:36（<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642651099>）；David Loeffler，Zulip 11-22 11:06（<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642648569>）。
- 金标准之争：Riccardo Brasca，Zulip 11-21 09:14（<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642450414>）；Joachim Breitner，Zulip 11-21 10:09（<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642456684>）；Andrew Sutherland，Zulip 11-22 16:50（<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642680277>）。
- 内核漏洞与版本：Leonardo de Moura，<https://leodemoura.github.io/blog/2026-8-24-postmortem-for-the-kernel-soundness-bug-hunt/>；社区笔记。
- 单一文化：Hacker News <https://news.ycombinator.com/item?id=50590441>；回应：Joachim Breitner，Zulip 信任帖 11-22 13:51（<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/RH.3A.20why.20can.20I.20trust.20Lean.3F/near/642663120>）；只要一个内核正确：Zulip 信任帖 11-22 08:32（<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/RH.3A.20why.20can.20I.20trust.20Lean.3F/near/642635375>）。
- 导出与 `.olean`：社区仓库 issue #6（<https://github.com/leanprover-community/riemann-hypothesis/issues/6>）；导出复现：Ishaan Dixit，<https://ishaan2006.github.io/rh-lean-reproduction/>。
- 宇宙与公理强度：Joël Riou，Zulip 11-21 00:36（<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642380208>）；Timothy Chow，Zulip 11-21 02:05（<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642396874>）。
- 代码层面：社区仓库 issue #2（<https://github.com/leanprover-community/riemann-hypothesis/issues/2>）、issue #3（<https://github.com/leanprover-community/riemann-hypothesis/issues/3>）、issue #39（<https://github.com/leanprover-community/riemann-hypothesis/issues/39>）、issue #59（<https://github.com/leanprover-community/riemann-hypothesis/issues/59>）；局部参数映射：M. Jaswal，*The Riemann hypothesis for Dirichlet L-functions [after Levent Alpöge]*，<https://doi.org/10.5281/zenodo.24410057>；导出层去重：Tanner Clary，Zulip 11-22 11:49（<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/RH.3A.20cleaning.20up.20the.20proof/near/642652193>）；内核层依赖：James Shore，<https://github.com/james-shore/rh-proof-dependencies>。
- 数学：主线论文 §1.3、§11（七个内部包与文献边界，<https://github.com/jimjamzola/RH-Alpoge-Reconstruction>）；\(\zeta\) 情形导读 §I.9（<https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/zeta-paper.pdf>）；M. Jaswal 表 1；Behrend 集：Jinho Noh，<https://thekeunpie-hash.github.io/rh-kernel-backbone/>；Kato 定理：David Loeffler，Zulip 11-21 08:08（<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642442900>）。
- 篇幅与新数学的估计：Michael Rubinstein，Zulip 11-21 20:03（<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642543538>）；Joseph Myers，Zulip 11-20 23:44 与 23:46（<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642372552>、<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642372869>）；Ethan Bodzioney，Zulip 11-20 16:20（<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642266483>）。
- 发布方式：Nature，<https://www.nature.com/articles/d41586-026-03812-7>；公告；Ravi Vakil，<https://math216.wordpress.com/2026/11/20/hurried-announcement-alessandro-masullo-grh/>；Simon DeDeo，Zulip 11-22 13:44（<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642662495>）。
- 噪声：J. L. Nielsen，<https://philarchive.org/rec/NIEIOT-2>；Johan Commelin，Zulip 11-21 08:22（<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642444448>）。
- 措辞对照、争议与共识的整理：本项目的独立调研报告（2026-11-22，资料截止 16:53 UTC，未公开）第 3–5 节。
