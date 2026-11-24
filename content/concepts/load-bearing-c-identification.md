## 陈述

承重点 (C) 是格数据与素数和之间的识别。抽象地看，[[seven-inequalities]]与[[bookkeeping-lemma]]讨论的是一个记录中的实数；只有当这些数是一条链的格不变量、记录中的和是宿主的惰性素数上的和时，它们才说出关于素数的事。下面说明这件事在哪里被假设、在哪里被使用、在哪里被声称兑现、还有什么没有读完。

假设的是什么。在[[window-inequality-on-families]]中，(TC)（[[tied-chain-condition]]）是假设，其中三部分合起来构成识别：

1. 局部联系：记录中每个词的秩、水平、斜率、高度、局部项，以及 \(\mu(R^\vee)\)、增益 \(\Gamma\)、有限位上的和 \(\Phi\)、缺陷 \(\delta\)，是成员的实际格 \(N_u,M_u,R\) 的不变量；
2. 节点的等同：系数域中代码为 \(g\in\{\pm1\}^2\times A\) 的位上的记录节点，等于成员 \(pt(u_0)\) 在同一代码处的节点 \(w_{u_0,j}\)，也就是把位与宿主的 Galois 群元素等同起来；
3. 识别 (Id)（[[gap-bound-top-inequality]]）：记录的顶权重与节点就是算术联系中的 \(a\) 与 \(w\)，\(\gamma_{\mathcal D}=\gamma\)，\(\lambda_1=\operatorname{Re}\ell(\chi_C)\)，并且对每个平移 \(u_0\)，
\[
\mathrm{ASK}_{\mathcal D}(u_0)=\sum_{\tau\in T}\sum_{j=1}^m\mathrm{ASK}\bigl(a_\tau,\tau,w_{u_0,j}\bigr).
\]

此外，算术联系还说 \(T\) 是宿主的顶集、\(T_2\) 由 \(A_0\) 中的“数字”组成、\(\ell(\psi)=\tfrac{L'}L(1,\chi)\)；它们不属于识别，但 (Id) 通过 \(T\) 与 \(\ell\) 用到它们。

命题（识别在哪里被使用）。(I) 的证明丢掉局部联系、节点的等同、点联系、全局联系、整值权重与 \(x\) 处的值，保留 \(T\)、\(T_2\) 与 \(\ell\) 的上述描述、(Id) 与其余数的条件（[[window-inequality-on-families]]的引理）。(Id) 恰好用在一步：簿记引理给出 \(\mathrm{ASK}_{\mathcal D}(u_0)\le\mathrm{Main}_{\mathcal D}(u_0)+\mathcal R\)，(Id) 把左边换成宿主的惰性素数上的和、把 \(\mathrm{Main}_{\mathcal D}\) 换成算术的主项，于是由[[balance-identity]]，左右之差就是间隙 \(\sum_{\tau,j}\operatorname{Re}\mathrm{De}(a_\tau,\tau,w_{u_0,j})\)（[[gap-bound-top-inequality]]）。此后只用到宿主的算术。

证明：在单点处的窗口不等式中，簿记引理只涉及记录的数，平衡恒等式只涉及宿主的数；两者之间的连接是 (Id)，以及它所用的 \(T\) 与 \(\ell\) 与宿主一致。局部联系与节点的等同在这里都不出现。∎

两件事都不能少。没有 (Id)，簿记引理界住的是一个与素数无关的数。有了 (Id) 而没有局部联系，由数据补全，只要惰性素数上的和满足 \(\mathrm{ASK}\le\mathrm{Main}+\)误差，就有满足全部十一条假设的记录，(I) 的假设就与它的结论一样强 {{status:code-review}}。论证的内容在于两者同时成立：满足十一条假设的数是实际格的不变量，而记录的和是实际的素数和。

在哪里被声称兑现。路线在[[global-link-proof]]中构造 (TC) 的见证：记录取基成员自己的格与宿主的数，所以局部联系由构造成立；记录中的和取为惰性位处局部二次部分之和，归档对每个族证明了它等于宿主的惰性素数上的和；算术联系来自宿主框架的编码。识别真正起作用的地方是损失 (A1)：它把记录的和与格的增益 \(\Gamma\) 比较，需要增益在每个惰性位处支配局部的 von Mangoldt 类和，这是链接条件 \((L_G)\) 与小份额损失论证（[[link-condition-lg]]）。

## 例子

二次情形：宿主取 \(\mathbb Q(\sqrt{-7})\)，\(a=10\)，节点 \(w=1\)。由[[inert-prime-identity]]的例子，左边的和（惰性素数，连同分歧素数 \(7\) 处的一项）是 \(S=9.1797\)，主项是 \(7.4101\)，两者之差 \(1.7696=w\,(G-G_\chi)(10)\)。若一个记录把自己的和写成 \(S_{\mathcal D}=7.4101\)，簿记引理的结论 \(S_{\mathcal D}\le\mathrm{Main}+\mathcal R\) 对任何 \(\mathcal R\ge0\) 都成立，什么也没说。(Id) 迫使 \(S_{\mathcal D}=9.1797\)，结论变成 \(w\,(G-G_\chi)(a/w)\le\mathcal R\)：这是一个关于素数的不等式，在这个例子里左边是 \(1.7696\)。路线中节点与顶有很多个，同一机制给出 \(G-G_\chi\) 在许多点 \(a_\tau/w\) 处取值的加权和的上界。

## 证据与范围

已经核对的：(TC) 的定义，以及 (I) 的证明中哪些联系被丢掉、(Id) 用在哪一步；数据补全定理说明抽象假设与结论等价；不满足全局联系的另一种记录构造确实被排除（[[tied-chain-condition]]）。

没有读完的有三处。第一，(TC) 见证的构造只读到陈述与结构，没有逐条追踪到六组条件。第二，可除性包中关于格已联系、已切分的两条假设，以及“局部形式经由周期分解”的那个分量，在最终定理的路线上是否被兑现，尚未判定。第三，记录中扭位缺陷 \(\eta_j(w)\) 的含义：它应当是扭位处两个格之商的长度，但把记录的这个分量与格的长度联系起来的陈述还没有找到；先前引用的两个声明不在最终定理的依赖集中。各份重构对识别的描述也不一样：有的把它读作把位与 Galois 群元素等同的算术联系，有的报告上面第二、三处仍然开放。

将来核验要回答的问题：

1. 从族条件出发，(TC) 的见证是否逐条满足六组条件，特别是记录的和是否就是实际宿主的惰性素数上的和，权重是否是奇次幂处的 \(2\log p\) 与分歧处的 \(\log d\)；
2. 可除性包的联系假设在最终路线上由什么兑现；
3. \(\eta_j(w)\) 与扭位处格长度的等式在哪里证明，最终定理是否依赖它；
4. (A1) 所用的节点与 (Id) 中的节点是否同一组。

## 在本问题中的作用

识别是格与素数之间唯一的桥：前面各部的不等式都是关于格的，[[balance-identity]]与特征平均都是关于素数的，(Id) 把两者接起来。它与扭特征的平方根界、可除性与损失界、\(\text{Ш}\) 窗口界的加部并列为论证的承重点（[[load-bearing-a-twisted-bounds]]、[[load-bearing-b-divisibility]]、[[load-bearing-d-sha-plus]]）。在 Lean 内核的意义下，整个依赖闭包已由他人检查；这里的“未追踪”指的是还没有一份可读的完整证明说明实际构造的数据满足识别。

## 出处

- paper-adriazola-route §5（惰性素数上的和），§6（接口陈述），§9.2（TieArith 把位上的节点与 Galois 群的元素等同起来；厚位与代码）。
- paper-rubinstein-zeta §III.6（`Tied`、`CutUp` 与 `l1b` 是否在最终路线上兑现，未判定），§III.9（\(\eta_j(w)\) 的含义未确立；`TieEta` 与 `etaN_eq_etaJ` 不在最终定理的依赖集中）。
- paper-jaswal-zenodo §4.1（`ch_top` 由 `SizeData₂`、误差窗口、`BNBoundsU` 与 `IdentU` 推出不等式 \((\star)\)）。
- alpoge-lean-archive：`Formalism/SizeWindowBrackets/SChain.lean`（`Ident`、`DataCompletion`、`ChainCoreOfTop`）；`Formalism/SharpRestriction/GlobalSchurBounds/TieGlobal.lean`（`TieLocal`、`TieArith`、`ChainTied`）；`Formalism/SharpRestriction/GlobalSchurBounds/FrameCodeOfAdditive.lean`（`AskIsF`、`askIsF`、`losses_family_of_division_side`）；`Formalism/SharpRestriction/GlobalSchurBounds/LinkMin.lean`（`linkGLOBAL7_min`）；`Formalism/SharpRestriction/GlobalTheoremInputs.lean`（`etaSum`、`LinkN`）。
- 数值：[[inert-prime-identity]]的例子（\(d=7\)，\(a=10\)，\(w=1\)）。
