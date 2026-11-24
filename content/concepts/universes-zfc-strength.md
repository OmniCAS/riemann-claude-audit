## 陈述

Lean 的类型论有一列**宇宙**：\(\mathrm{Prop}\)、\(\mathrm{Type}=\mathrm{Type}\,0\)、\(\mathrm{Type}\,1\)、\(\mathrm{Type}\,2\)、……，每一层的类型都是下一层的元素（[[dependent-type-theory]]）。在集合论的模型中，每一层宇宙对应一个不可达基数之下的集合宇宙；Lean 实现的类型论，连同它的三条标准公理（[[standard-axioms]]），在 ZFC 加不可达基数中有模型：对每个 \(n\)，只用 \(n\) 层宇宙的那一部分在 ZFC 加 \(n\) 个不可达基数中有模型。一份 Lean 证明用到第几层宇宙，就大致说明它在 ZFC 之上需要几个不可达基数。

问题是：这份证明真的需要这些宇宙吗？它的结论能否在 ZFC 中、甚至在 Peano 算术中证明？截至本书引用的讨论，这个问题没有定论 {{status:unverified}}。

## 证明

下面两个经典事实说明问题的哪一部分是容易的，哪一部分不是。

命题 1（RH 与 GRH 是算术命题）。Riemann 假设与 Dirichlet L 函数的广义 Riemann 假设都等价于 \(\Pi^0_1\) 命题，即形如“对一切自然数 \(n\)，某个可判定的性质成立”的命题。

证明梗概。一个满足 \(\operatorname{Re}\rho>\tfrac12\) 的零点 \(\rho\) 若存在，可以用有限的计算证实：在 \(\rho\) 附近取一个小矩形，用辐角原理与严格的误差界计算 \(L\) 在矩形边界上的辐角变化，得到非零的整数。所以“存在偏离临界线的零点”是 \(\Sigma^0_1\) 命题，它的否定是 \(\Pi^0_1\) 命题。\(\square\)

命题 2（选择公理对算术命题是多余的）。若 ZFC 证明一个算术命题 \(\varphi\)，则 ZF 也证明 \(\varphi\)。

证明。在 ZF 中，可构成宇宙 \(L\) 满足 ZFC，所以 \(\varphi\) 在 \(L\) 中成立；算术命题只涉及自然数，而自然数在 \(L\) 与全宇宙中相同，所以 \(\varphi\) 在全宇宙中成立。（更一般地，Shoenfield 绝对性对 \(\Sigma^1_2\) 命题给出同样的结论。）\(\square\)

不可达基数则不同。“ZFC 是一致的”也是一个算术命题，ZFC 加一个不可达基数能证明它，而若 ZFC 一致，ZFC 本身不能证明它。所以一般而言，用了宇宙的证明不能机械地改写成 ZFC 中的证明；能不能去掉，要看具体的论证。

## 例子

这份归档确实用到了较高的宇宙。按讨论中的报告，它用到一个层范畴的导出范畴，层取值于 \(\mathrm{Type}\,1\) 中的模，范畴本身在 \(\mathrm{Type}\,2\) 中，定义在全体概形的大平展景上。据第三方的依赖数据，项目自己的常量最高在 \(\mathrm{Type}\,2\)，阐释后实例化的项最高到 \(\mathrm{Type}\,6\) {{status:third-party}}。

讨论中有三种看法。一种认为短期内无法知道宇宙是否被实质地用到，但 Tarski–Grothendieck 集合论显然多于所需，而“ZFC 加几个不可达基数就够”的上界应当不难算出。一种认为，若论证允许改用本质上小的景（例如限制到 Noether 基上有限型的概形），情形就与 Fermat 大定理的形式化及 SGA4 中宇宙的用法相同，ZFC 应当足够。一种认为，对算术命题，几乎可以确定（morally certain）不需要宇宙，RH 若在 Peano 算术中不可证会令人非常意外，但要形式地确认这一点需要大量工作。

## 在本问题中的作用

这个问题不影响证明在 Lean 中的正确性：在 Lean 的基础系统里，五个最终定理已由多个内核检查 {{status:third-party}}，其中官方内核对完整导出的那一遍还在运行（[[independent-checker-results]]、[[official-kernel-pending]]）。它问的是另一件事：这份证明对基础系统的要求是否超出了数学通常默认的 ZFC。由命题 2，选择公理不是问题；宇宙是否可以去掉，要等论证被人读懂之后才能判断（[[open-questions]]）。它也与可信计算基相关：各个独立检查器共同依赖的，是 Lean 类型论的规则本身相对于集合论的一致性（[[independent-checkers]]）。

## 出处

- 讨论：zm-carneiro-universes（2026-11-20 23:53 UTC：短期内难以知道；Tarski–Grothendieck 多于所需；不可达基数个数的上界应可计算）；zm-riou-universes（2026-11-21 00:36 UTC：大平展景上的导出范畴；改用本质上小的景则 ZFC 应足够）；zm-chow-zfc（2026-11-21 02:05 UTC：算术命题不需要选择公理；宇宙不需要在道义上是确定的；形式确认需要大量工作）；zulip-trust 中 2026-11-22 09:52 UTC 的一条（Lean 的类型论约等于 ZFC 加不可达基数）。
- 宇宙的层级：data-shore-dependencies。
- Carneiro 2019（*The Type Theory of Lean*，Lean 类型论在 ZFC 加不可达基数中的模型）；Davis–Matiyasevich–Robinson 1976（RH 等价于一个 \(\Pi^0_1\) 命题）；Shoenfield 1961（绝对性）；Gödel 1938（可构成宇宙）。
