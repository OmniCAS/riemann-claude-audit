## 内容

公告前八天发表的一篇方法论文章，针对“这个证明已在 Lean 中检查过”这类说法，提出四个应当依次回答的问题。它们后来成了讨论这份形式化时的共同清单。

1. **陈述问题**：Lean 中的陈述与非形式的陈述相符吗？这一问只能由人来答：读最终定理的类型及它用到的定义，确认没有被换掉的名字、多余的假设或被触及的约定值（[[statement-faithfulness]]）。
2. **编译问题**：代码能编译吗？即构建是否无错误，`#print axioms` 是否只列出标准公理（[[standard-axioms]]）。
3. **所证问题**：代码证明的是所陈述的那个定理吗？不可信的代码可以用元编程、重定义或改写记号，让编译通过的定理与看上去的陈述不同。文章给出的工具是比对工具 `lake comparator`：把陈述写进一个只导入 Mathlib 的可信文件，与解答逐个比对。
4. **内核问题**：证明是否利用了官方内核的漏洞？工具是比对工具的 `--paranoid` 模式：用几个独立实现的内核检查，其中至少一个有直到机器码层面的正确性证明。

四问的次序有意义。第二问通过不回答第三问：编译成功只说明某些定理被证明了，不说明被证明的是哪一句话。第三问通过也不回答第一问：比对工具只保证解答证明了挑战文件中的陈述，挑战文件说的是不是想要的数学，仍要人读。四问都只问形式证明是否正确，没有一问涉及数学是否被人读懂（[[no-human-proof]]）。

## 例子

把四问用于本书所讲的展开版，各问由谁的哪份记录回答，见下表；记录的细节在[[community-checks]]。

| 问题 | 要读或要跑的东西 | 记录 |
|---|---|---|
| 1 陈述 | `Statements.lean` 的四个定义、`Main.lean` 的五个类型与它们引用的 Mathlib 定义 | 人工阅读：[五条最终陈述](#/book/s-statements)；(S4) 与另一个库中独立写成的 GRH 陈述等价的机器证明，是对原始归档中同一段文字做的 |
| 2 编译 | 在所钉的 Lean 与 Mathlib 下构建；`#print axioms` | 展开版的说明（作者自述）；MIT 的记录（构建与 803 个模块的逐模块重放）；主线文本附录 E（作者自述）；只对紧凑版：Waterloo 11 月 26 日的记录（794 个模块全部编译，三条公理） |
| 3 所证 | `Challenge.lean` 与 `comparator.json` | 展开版的说明（作者自述：比对工具接受证明，沙箱用替代品） |
| 4 内核 | `--paranoid` 或独立检查器 | 展开版的说明（作者自述：nanoda、con-leche、con-ron 接受导出）；MIT 的记录：`--paranoid` 中 lean4lean 的内存峰值为 332 GB，展开版的这一项在 128 GB 的机器上没有跑完；只对紧凑版：Waterloo 11 月 26 日的记录（794 个模块重放全部接受；`comparator --paranoid` 被六个内核接受，没有用沙箱） |

对原始归档，到 2026 年 11 月 22 日，编译、公理与多个独立检查器的记录都已经有了，第三问已由两种独立实现的陈述比对回答，只有把一切打包成一条命令的 `lake comparator` 还没有跑完（[[community-checks]]）。

## 在本问题中的作用

四问是讨论这份形式化的共同框架，对原始归档的核验也是按四问逐条报告的。本书不回答其中任何一问的机器部分，只引用他人的记录（[[community-checks]]）；第一问中“陈述说的是不是想要的数学”这一半，由[五条最终陈述](#/book/s-statements)一章逐条读出。

## 出处

- 方法论文章：Buzzard，blog-xena-checked-in-lean（2026-11-12）。
- 原始归档上四问的经过：公告当晚的讨论认为第一、二、四问已经满足、第三问还要等比对工具，见 zm-buzzard-q-status（2026-11-20 23:25 UTC）、zm-buzzard-await（2026-11-20 18:44 UTC）；11 月 21 日的联合声明按四问逐条报告，见 blog-lean-joint-statement；是否应等 `lake comparator` 跑完再发声明的争论，见 zm-brasca-gold-standard、zm-breitner-best-abilities、zm-sutherland-cultural；11 月 22 日的状态见 verify-mit-sutherland。
- 展开版的检查：repo-grh-lean（`grh/README.md`、`grh/Challenge.lean`、`grh/comparator.json`，提交 `72fead10`）；verify-mit-shortgrh（本项目 2026-11-30 读到的状态）；Liu，*The Rhythm of Primes*，附录 E（第 490–491 页）。
- 只对紧凑版的检查（表中第 2、4 行）：verify-rubinstein-compact（Waterloo，最后更新 2026-11-26 05:36 UTC，本项目 2026-11-30 读到的状态）。
- 独立的 GRH 陈述与等价证明：repo-formal-conjectures-grh、repo-community-issue34。
- 多个独立内核：blog-demoura-verified-kernels。
