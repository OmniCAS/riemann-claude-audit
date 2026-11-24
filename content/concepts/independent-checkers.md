## 内容

**独立检查器**是重新实现 Lean 内核类型规则的程序：它读入一批声明，逐个检查每个证明项具有所声称的类型，不经过 Lean 自带的内核（[[lean-kernel]]）。几个彼此独立的实现都接受同一份对象，一个错误的证明要通过，就需要它们在同一处都出错。输入有两种：一种是逐模块重放编译产物，在给定导入的前提下检查每个模块新加入的声明；另一种是先由导出工具把整个环境写成一个文本文件，再从头检查文件中的全部声明（[[lean4export]]）。下表前两行不是独立检查器，而是 Lean 自带内核在构建之外的两种用法，列出来作为对照。

| 检查器 | 实现 | 输入 | 还要信任什么 |
|---|---|---|---|
| leanchecker | Lean 自带的 C++ 内核 | 编译产物 | 与 Lean 本身相同的代码 |
| paranoid 内核 | 同一个内核的另一个构建，大整数不用 GMP | 导出 | 同上，但不依赖 GMP |
| lean4lean | 用 Lean 写的内核 | 编译产物 | Lean 的编译器与运行时 |
| nanoda | Rust，独立的设计 | 导出 | Rust 的编译器 |
| con-leche | 用 Lean 写，带相对于集合论的一致性证明 | 导出 | Lean 的编译器与运行时 |
| con-ron | 由 con-leche 翻译的 Rust 版 | 导出 | Rust 的编译器与翻译 |
| con-agua | 正确性证明一直到机器码 | 导出（有规模上限） | 处理器的规范 |

### 可信计算基

一个机器证明要被相信，需要信任的东西称为它的**可信计算基**。对五个最终定理，它包括：内核的实现；所用的公理；最终陈述所用的定义，即 Mathlib 的定义与挑战文件；构建与导出的环境，即被检查的对象确实来自这份源码、挑战没有被篡改；以及编译器、运行时与硬件。每一项检查削减其中的一部分：多个独立检查器把第一项削减为“至少有一个实现是对的”；公理检查处理第二项（[[print-axioms]]）；读 Mathlib 的定义与陈述比对处理第三项（[[statement-faithfulness]]）；隔离的构建、从干净副本生成的挑战与逐字节相同的导出处理第四项（[[third-party-build]]）；带形式证明的检查器部分地处理最后一项。剩下的是各个实现共同遵守的类型规则本身：它们在规则这一层上并不独立，规则的一致性是另一个问题（[[universes-zfc-strength]]）。

### paranoid 模式

comparator 的 `--paranoid` 模式在 Lean 内核之外再调用若干个检查器；在 v4.36.0 的 `lake comparator` 中是五个：paranoid 内核、nanoda、con-leche、con-ron 与 lean4lean，任何一个以非零状态退出都算拒绝。它回答方法论四问中的最后一问：证明是否利用了官方内核的漏洞（[[comparator-tool]]）。对这份归档，其中三个因与证明无关的原因不能运行：随 v4.36.0 发布的 con-leche 与 con-ron 不支持一个反身的互归纳类型，v4.36 的 lean4lean 读不了 v4.33.1 产生的导出，因为核心库中的一个定义改了；所以社区的配置只列 paranoid 内核与 nanoda（[[independent-checker-results]]）。讨论中有人指出，分别做过的检查已经多于 paranoid 模式能做的（[[official-kernel-pending]]）。

## 例子

社区在一个与 Mathlib 同等规模的小例子上试运行过各个检查器：解答只证明四个小陈述，导出有 54,461 个声明、371 MB。

| 检查器（Lean v4.36.0） | 结论 | 时间 | 内存峰值 |
|---|---|---|---|
| Lean 内核 | 接受 | 70 秒 | 0.75 GB |
| paranoid 内核 | 接受 | 81 秒 | 0.78 GB |
| nanoda | 接受 | 14 秒 | 0.41 GB |
| con-leche | 接受 | 15 秒 | 1.05 GB |
| con-ron | 接受 | 27 秒 | 1.47 GB |
| lean4lean | 拒绝：找不到一个核心库常量 | 11 秒 | 0.68 GB |

最后一行是版本不匹配，不是证明有错。在另一个小项目上，一个写错的陈述、一个 `sorry` 与一条多余的公理都在任何内核运行之前就被拒绝；在导出文件里换掉一个证明，每个内核都拒绝。

## 在本问题中的作用

对这份归档，官方内核之外，nanoda 与 con-leche 两种独立的设计接受了完整导出，con-leche 带相对于集合论的一致性证明；con-ron 是 con-leche 的翻译，con-agua 带一直到机器码的证明但只检查了精简导出，lean4lean 逐模块重放编译产物（[[independent-checker-results]]）。这把“内核实现有漏洞而被利用”的风险降到很低；它不涉及陈述是否忠实，也不涉及公理的选择。讨论中有人质疑这些检查器有一部分也是在 AI 协助下写成的，回应是它们的代码不到一万行，背后是标准的程序语言理论，可以独立理解与复现。

## 出处

- 检查器：repo-con-leche（con-leche、`--compare`、con-ron、con-agua）；blog-demoura-verified-kernels（Lean 的多内核检查；con-leche 的一致性相对于集合论，仍需信任编译器与运行时）。
- paranoid 模式与检查器的取舍、试运行的结果：repo-community-notes 的“Smoke test”与“Checkers”两节。
- 方法论四问：blog-xena-checked-in-lean。讨论：zulip-main 中 2026-11-21 09:12 UTC 的一条（paranoid 只多出不用 GMP 的官方内核）；zm-breitner-best-abilities；zt-breitner-checkers（检查器的规模与可复现性）；zulip-trust（共享的算法与依赖；只要有一个内核正确即可）。
- de Moura–Ullrich 2021；Carneiro 2019（*The Type Theory of Lean*）。
