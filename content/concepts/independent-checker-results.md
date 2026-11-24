## 内容

下表汇总第三方报告的各个检查器的结果。“对象”区分两种输入：编译产物（逐模块重放，在给定导入的前提下重新检查每个模块的声明）与完整导出（从一个文本文件出发，把全部声明从头检查一遍）。各检查器的实现与信任基础见 [[independent-checkers]]。

| 检查器 | 实现 | 对象 | 结果 |
|---|---|---|---|
| leanchecker（官方内核） | C++，Lean 自带 | 编译产物 | \(175{,}187/175{,}187\) 个模块接受 |
| lean4lean | 用 Lean 写的内核 | 编译产物 | \(175{,}187\) 个模块接受，其中 5 个提高燃料上限后接受 |
| nanoda | Rust | 完整导出 | 接受，80 线程 27 分 42 秒 |
| con-leche（主分支） | Lean，带相对于集合论的一致性证明 | 完整导出 | 接受 1,468,418 个声明 |
| con-leche 与 con-ron 的 `--compare` | 两种实现 | 挑战与解答的导出 | 五个定理均由解答证成 |
| con-ron | 由 con-leche 翻译的 Rust 版 | 完整导出 | 接受（提高栈大小后通宵运行） |
| con-agua | 有机器码层面的正确性证明 | 精简后的导出 | 接受；因标识符的 30 位上限只能检查精简导出 |
| Pestka、nanoclo、tenet 等 | 社区实现 | 完整导出 | 接受；一个早期版本因性能卡住，一个解析器读不了导出，都不是拒绝 |
| nanoda（另一次从零构建） | Rust | 那次构建的导出 | 1,484,729 个声明，0 错误 |
| 官方默认内核与 paranoid 内核 | C++ | 完整导出 | 运行中（[[official-kernel-pending]]） |

另有一次绕开导出工具、直接从编译产物读取声明的检查，也报告接受；它排除的是导出工具本身出错的可能。

### 反身互归纳类型

归档里有一个互归纳类型块，其中一个类型的某个构造子参数是一个取值于被定义类型本身的函数：

```lean
hcert : ∀ z hz, PrincipalizationCertificate …
```

这样的归纳类型称为**反身的**（reflexive）。它满足严格正性，是标准的构造；最简单的例子是无穷分叉的树 `inductive Tree | node : (ℕ → Tree) → Tree`，构造子的参数是从 \(\mathbb N\) 到 `Tree` 的函数。Lean v4.36.0 自带的 con-leche 与 con-ron 不支持互归纳块中的反身成员，遇到它就以退出码 2 拒绝处理，在验证模式与信任模式下都是如此；`lake comparator` 把检查器的任何非零退出都当作拒绝，所以社区的配置只列官方的 paranoid 内核与 nanoda。两者的主分支早已去掉这一限制，并接受了完整导出。

“拒绝处理”与“拒绝证明”是两回事：前者是检查器不支持某种声明，后者是检查器发现某个证明项不具有它所声称的类型。社区在一个小项目上复现了这一现象：同一个反身互归纳对，官方内核、paranoid 内核与 nanoda 都接受，旧版的两个检查器都以同样的消息退出。

## 证据与范围

表中所有结果都是第三方报告的，本书没有复现 {{status:third-party}}。逐个看：nanoda（Rust）与 con-leche（Lean，带相对于集合论的一致性证明）是官方内核之外两种彼此独立的设计，都接受了完整导出；con-ron 由 con-leche 翻译而来，属于同一设计；con-agua 有一直到机器码的正确性证明，但只检查了精简后的导出；lean4lean 是第三种设计，它逐模块重放编译产物，没有检查导出。这降低的是“某一个内核实现有漏洞而恰好被利用”的风险：要让一个错误的证明通过全部检查，需要所有这些实现在同一处出错。它不涉及陈述是否忠实，也不涉及所用公理的选择；各内核共享同一套类型检查规则，在“规则本身是否一致”这一层上并不独立（[[independent-checkers]]）。

## 在本问题中的作用

这些结果是“最终定理在内核意义下成立”这一判断的主要机器证据，它们使深部陈述在机器检查一轴上标为第三方核验（[[claimed-theorem]]）。依次进行的先后与代价见 [[verification-timeline]]，完整的记录与它和联合声明的措辞差别见[第三方核验](#/third-party)。

## 出处

- MIT 的核验记录（verify-mit-sutherland），2026-11-22 04:35 与 16:20 UTC 的状态：leanchecker、lean4lean、nanoda、con-leche、两种 `--compare`、v4.36.0 自带的 con-leche 与 con-ron 的退出码 2。
- 社区检查器：verify-tezewski-checkers（con-leche、`--compare`、con-agua、Pestka、nanoclo、tenet）；verify-sbp-con-ron（源码编译的 con-ron；精简导出上的 con-agua）；zulip-main（2026-11-22 08:59 UTC，绕开导出工具的检查）；verify-arledge-receipts。
- 检查器的设计与保证：repo-con-leche；blog-demoura-verified-kernels。
- 反身互归纳类型：repo-community-notes 的“Checkers”一节（声明 `FunctorialResolution.EmbeddedResolution.PrincipalizationCertificate` 与 `OrderCertificate`、小项目上的复现、配置只列两个内核）；zulip-main（2026-11-20 19:57 与 20:56 UTC 的两条）。
