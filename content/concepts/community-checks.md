## 内容

本页列出他人对这份形式化做过的机器检查，照各自的记录写，不加概括；本书自己不做任何这类检查。检查分三种，各自说明的东西不同（[[what-a-build-establishes]]）：

- **构建与公理**：全部文件在所钉的 Lean 与 Mathlib 下编译通过，五个最终定理的 `#print axioms` 只列出 `propext`、`Classical.choice`、`Quot.sound`。它说明内核在加入每个声明时都接受了它，并且证明没有用到额外的公理（[[print-axioms]]）。
- **内核重放与独立检查器**：把构建得到的环境再交给 Lean 的内核逐个常量检查一遍（`leanchecker`），或导出成文本后交给独立实现的检查器（nanoda、con-leche、con-ron 等）。它把要信任的东西从这一次构建换成检查器本身（[[lean-kernel]]）。
- **陈述比对**：在只导入 Mathlib 与 `Statements.lean` 的挑战文件中写出五个陈述，由比对工具确认解答证明的正是这些陈述，并核对公理；`--paranoid` 模式另用几个独立内核检查（[[buzzard-four-questions]]）。它说明证明的是哪几句话，不说明这几句话是想要的数学（[[statement-faithfulness]]）。

### 重写版（其中的展开版 grh/ 是本书所讲的版本）

| 记录 | 版本 | 做了什么 | 结果（照原记录） |
|---|---|---|---|
| 展开版的说明（作者自述） | 展开版 | 构建；`#print axioms`；导出五个定理及其全部依赖（含 Mathlib），交给 nanoda、con-leche、con-ron；在 Linux 上运行 v4.35.0 的比对工具，沙箱用一个替代品，栈不设上限 | 全部文件在所钉的 Lean 与 Mathlib 下编译通过，没有错误与 `sorry`；五个定理的类型就是所陈述的（第一个是 Mathlib 的黎曼猜想），只依赖三条标准公理；三个独立检查器接受导出；比对工具接受证明，需要约 64 GB 内存与几个小时。说明给出了逐模块内核重放的命令，但没有说运行过 |
| 紧凑版的说明（作者自述） | 紧凑版 | 构建；内核重放；`#print axioms`；在 Linux 上运行 v4.35.0 的比对工具，条件同上 | 全部文件编译通过，没有错误与 `sorry`，并经 Lean 的内核重放；五个定理的类型就是所陈述的，只依赖三条标准公理；比对工具接受证明，需要约 64 GB 内存与几个小时 |
| MIT 的记录 | 展开版 | 构建；公理；逐模块重放；多个检查器；`comparator --paranoid` | 在 16 核、128 GB 的机器上构建用 32 分 12 秒，803 个模块全部重放通过，用 12 分 0 秒；记录的结语是 “All checks have finished”。`--paranoid` 中 lean4lean 的内存峰值为 332 GB，展开版的这一项在这台 128 GB 的机器上没有跑完 |
| Waterloo 对紧凑版的记录（11 月 26 日） | 紧凑版 | 构建全部 794 个模块；五个定理的 `#print axioms`；逐模块经 Lean 内核重放（`leanchecker`）；用六个内核（Lean 的默认与 paranoid 内核、lean4lean、nanoda、con-leche、con-ron）运行 `lake comparator --paranoid`，因集群不允许而没有用比对工具的沙箱 | 794 个模块全部编译；五个定理只依赖 `propext`、`Classical.choice`、`Quot.sound`；重放 794 个模块全部接受；比对报告 “Your solution is okay!” |
| 主线文本附录 E（文本作者自述） | 展开版 | 2026-11-26 用 Lean 4.35.0 与所钉的 Mathlib 重建；`#print axioms`；`leanchecker --fresh Main` | 9,852 个构建任务全部成功，用时 2 小时 37 分；五个定理只依赖三条标准公理；重放用 53 分钟，退出码 0；五个定理的依赖锥有 49,822 个声明，其中 9,621 个在 `New` 下 |
| 首读提纲 1.5.7 版（作者自述） | 两个版本的变体 | 把全部的 18480 换成 1680、把小素数的界 \(p\ge13\) 换成 \(p\ge11\) 后重建 | 两个版本都编译通过，只依赖三条标准公理 |

第一、三、五行检查的是所钉的展开版本身；第二、四行检查的是同一提交上的紧凑版，不是本书所讲的代码（Waterloo 的那次运行也没有沙箱对项目自身构建代码的保证）；Waterloo 记录的总页另说，MIT 的记录在紧凑版上带沙箱运行了 `lake comparator --paranoid`，在两台机器上都通过；最后一行检查的是改了一个常数的变体，说明的是 18480 中的因子 11 不必要，不是对所钉代码的检查。

### 原始归档（不是本书所讲的版本）

2026-11-20 至 22 日，社区对原始归档（约 1,737 万行，175,187 个文件，Lean 与 Mathlib v4.33.1）做了大量检查，下表是其中有记录的几项。

| 记录 | 做了什么 | 结果（照原记录） |
|---|---|---|
| MIT 的记录（11-20 至 11-22） | 编译、公理、逐模块重放、多个独立检查器、两种 `--compare` | 都通过；到 11-22 16:20 UTC，官方内核对完整导出的检查与比对工具的全流程仍在运行 |
| Waterloo 的记录 | 编译、公理、`replayFromImports` 逐模块重放 175,187 个模块、nanoda | 全部无错误；`riemannHypothesis` 的依赖闭包有 1,478,198 个声明 |
| 检查器汇总（Zulip） | 用 con-leche `--compare`、con-leche、con-agua、Pestka、nanoclo、tenet 检查 MIT 的导出 | 都接受 |
| con-ron 的检查 | 从源码编译 con-ron 通宵检查 | 通过（需提高栈大小） |
| 两份独立重建 | 从零构建并导出 | 一份的导出与 MIT 的逐字节相同；另一份 nanoda 0 错误，导出哈希与 MIT 不同，原因未核实，构建没有沙箱 |
| 社区仓库 issue #2 | 源码层的导入锥 | 全部模块都在 `Main` 的导入锥内；没有 `sorry` 与 `axiom` |
| 社区仓库 issue #34 | 机器证明 | `PrimitiveDirichletLZerosOnLine` 与另一个库中独立写成的 GRH 陈述等价，用函数方程补上 \(\operatorname{Re}s\le0\) 的情形，只用三条公理 |
| 社区仓库 PR #88 | 以那份独立的 RH 与 GRH 陈述为挑战文件做比对 | 一份报告称 con-leche `--compare` 两条都通过；没有运行完整的比对工具 |
| 联合声明（11-21） | 社区博客的声明 | 对形式化表示完全信任，只谈 RH；措辞强于当时的 MIT 记录 |

## 证据与范围

第一张表中关于展开版的三行适用于本书所讲的版本。第二张表检查的是另一份代码：原始归档的构建、重放与检查器结果，不说明展开版的任何文件能否编译。

陈述一侧情况不同。展开版 `Statements.lean` 的四个定义与原始归档的同名定义逐字相同，五个定理的名字与类型也相同（[[main-file]]）。所以对陈述的阅读，以及 issue #34 中 (S4) 与独立 GRH 陈述的等价，都是关于同一段文字的；只是那个等价证明是在 v4.33.1 的 Mathlib 上做的，而展开版所钉的是另一个 Mathlib 提交（[[toolchain-mathlib-pin]]）。

上面引用的结果都是记录者自己的说法；本书没有重做其中任何一项，也不在别处为单页标注机器检查。

## 在本问题中的作用

这是全书唯一集中交代机器检查的地方。其余各页的状态只说书把数学讲到了什么程度（[状态标签](#/statuses)）。准确的说法是：这份形式化通过了他人的机器检查；数学论证尚无经同行审阅的书面证明（[[no-human-proof]]）。

## 出处

- 展开版与紧凑版的说明：repo-grh-lean，提交 `72fead102f663d5c7a407964a13dc0cf9d977207`，`README.md`；`grh/README.md` 与 `grh-compact/README.md` 各自的“Checks”一节；`grh/README.md` 的“Build”一节给出重放命令 `lake env leanchecker <module>`；`grh/Challenge.lean`、`grh/comparator.json`。
- MIT 的记录：对重写版是 verify-mit-shortgrh（Andrew Sutherland），<https://math.mit.edu/~drew/shortgrh/>，这个地址列在首读提纲 1.5.7 版的参考文献中；表中的数字（32 分 12 秒、803/803、12 分 0 秒、16 核 128 GB、“All checks have finished”、332 GB）是本项目 2026-11-30 读到的状态。对原始归档是 verify-mit-sutherland，<https://math.mit.edu/~drew/grh/>。
- Waterloo 对紧凑版的记录：verify-rubinstein-compact（Michael Rubinstein），<https://mrubinst.github.io/grh-lean-compact-check/>，最后更新 2026-11-26 05:36 UTC；由总页 rubinstein-index（<https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/>）链接，总页也报告了 MIT 在紧凑版上的运行；两页均为 2026-11-30 读到的内容。
- 主线文本：Liu，*The Rhythm of Primes*，§1.4（第 6 页）与附录 E.1–E.5（第 490–491 页）；仓库 `AlienMuse/the-rhythm-of-primes` 的 `verification/`。
- 首读提纲：Rubinstein，*An outline of the shortened proof*，1.5.7 版（本地源码 `rh-outline.tex` 中关于 1680 的段落）；本书托管的是 1.5.6 版（paper-rubinstein-outline）。
- 原始归档：verify-mit-sutherland（2026-11-22 16:20 UTC 的状态）；Waterloo 的记录 verify-rubinstein 与汇总页 rubinstein-index（Michael Rubinstein，2026-11-20 至 21 日）；verify-tezewski-checkers（Szymon Teżewski）；verify-sbp-con-ron；verify-dixit-reproduction、verify-arledge-receipts；repo-community-issue2、repo-community-issue34、repo-community-pr88、repo-formal-conjectures-grh；repo-community-notes；blog-lean-joint-statement。
- 工具：repo-con-leche、comparator；blog-demoura-verified-kernels（多个独立内核）。
