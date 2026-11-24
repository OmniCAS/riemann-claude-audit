## 定义

[[top-condition]]要的是一个满足 (TC) 的族。路线不是一次造出这样的族，而是先说明：几十条链接条件中的每一条，对“常数足够大”的族都成立；再说明这样的族存在。“常数足够大”有嵌套的结构，下面用闭条件与设计存在的语言写出。族与族类的定义见[[families-of-lattice-data]]。

定义 1（族的常数）。每个族 \(\mathcal F\) 带四组实数常数：前置常数 \(c_{\mathrm{pre}}\)；外层常数列 \(c_{\mathrm{out}}(\mathcal F)\)（十六个，例如记录的常数、宿主的常数、\(\max(C_o,J)\)）；依赖于一个参数 \(C_H\ge0\) 的中层常数列 \(c_{\mathrm{mid}}(\mathcal F,C_H)\)（十个，第一个就是 \(C_H\)）；末层常数列 \(c_{\mathrm{last}}(\mathcal F)\)（三十二个）。

定义 2（传送与充分大）。一个**传送**（transport）\(K\) 由一个实数 \(K_{\mathrm{pre}}\) 与两个函数 \(K_{\mathrm{mid}},K_{\mathrm{last}}\)（从有限实数列到实数）组成。称 \(\mathcal F\) 是 \((K,C_H)\) **大**的，如果
\[
c\ge K_{\mathrm{pre}}\ (c\in c_{\mathrm{pre}}),\qquad c\ge K_{\mathrm{mid}}\bigl(c_{\mathrm{out}}(\mathcal F)\bigr)\ (c\in c_{\mathrm{mid}}(\mathcal F,C_H)),\qquad c\ge K_{\mathrm{last}}\bigl(c_{\mathrm{out}}(\mathcal F)\,c_{\mathrm{mid}}(\mathcal F,C_H)\bigr)\ (c\in c_{\mathrm{last}}(\mathcal F)).
\]
外层常数不受限制；中层常数的阈值可以依赖于外层常数；末层常数的阈值可以依赖于外层与中层常数。两个传送的逐点最大值记作 \(K\sqcup K'\)。

定义 3（闭条件）。设 \(P\) 是关于 \((\mathcal F,C_H)\) 的谓词。称 \(P\) 在族类 \(\mathcal C\) 上**闭**（closed），如果有 \(\varepsilon_1>0\)，使对每个 \(0<\varepsilon\le\varepsilon_1\) 有传送 \(K\)，凡参数为 \(\varepsilon\)、属于 \(\mathcal C\) 且 \((K,C_H)\) 大的族都满足 \(P(\mathcal F,C_H)\)。

定义 4（设计类）。设 \(C_0>0\)。族类 \(\mathcal C\) 的**设计类** \(\mathrm{Des}(\mathcal C,C_0)\) 由 \(\mathcal C\) 中满足下列条件的族组成：\(D_\Gamma\) 光滑，即最终每个 \(D_\Gamma(u)\) 的素因子都不超过 \(2fN_m+1\)；扭是好的，即扭位处的数据满足一组整性条件（[Galois 侧](#/book/part-galois)）；对某个 \(C_H\) 满足选择条件 \(\mathrm{Ch}(C_0,C_H)\)，并满足两条大小条件 (Tu) 与 (Sz)。选择条件是七条最终成立的条件：厚集的下界；\(\tfrac12\delta_1n\le|T|\le2\delta_1n\)；坏顶很少；宿主的三个二阶特征 \(\chi_{-q},\chi_{-d},\chi_{qd}\) 满足 \(|G_\chi(x)|\le x^{1/2+\varepsilon}\)、\(|\tfrac{L'}L(1,\chi)|\le C_5\log x\)；宿主特征在细尺度上的界；\(C_0^{-1}\le d_u\Gamma_P^2/D_*\le C_0\)（\(\Gamma_P\) 是近正交中的常数，[[near-orthogonality-theorem-s]]）；\(C_0\Gamma_P^2x^{C_H}\le|W|\)。(Tu) 说最终 \(\log T_u\le C_{Tu}\,mL\)（并有下界）；(Sz) 说最终 \(\log D_\Gamma(u)\le C\,fN_m\log(fN_m)\)，\(N_m\) 是链顶层的秩。

定义 5（设计存在）。称 \(\mathrm{DE}(\mathcal C,C_0)\) 成立，如果有 \(\varepsilon_0>0\)，使对每个 \(0<\varepsilon\le\varepsilon_0\) 与每个传送 \(K\)，有参数为 \(\varepsilon\) 的族 \(\mathcal F\in\mathcal C\) 与 \(C_H\ge0\)，使 \(\mathcal F\) 是 \((K,C_H)\) 大的，并满足 \(\mathrm{Ch}(C_0,C_H)\)、(Tu) 与 (Sz)。

定义 6（设计选择与 Minkowski 可除性）。**Minkowski 数**是
\[
M(n)=\prod_{p\le n+1}p^{\sum_{k\ge0}\lfloor n/(p^k(p-1))\rfloor}.
\]
**Minkowski 可除性** (MD) 断言：对每个 \(n\)，\(\mathrm{GL}_n(\mathbb Q)\) 的每个有限子群的阶整除 \(M(n)\)；这是[[minkowski-finite-subgroups]]。**设计选择** \(\mathrm{DC}(\mathcal C,C_0,c_T)\) 与 \(\mathrm{DE}\) 形状相同，但所要的不是选择条件本身，而是可以直接选出的数据。它们是：选择条件中的厚集、\(|T|\)、坏顶、三个二阶特征的界与 \(C_0\Gamma_P^2x^{C_H}\le|W|\le C_0\Gamma_P^2x^{C_H}+1\)；辅助素数的条件，即 \(q\equiv3\pmod 8\) 与 \(d\equiv7\pmod{16}\) 是给定范围中的素数，\((\tfrac{-d}q)=1\)，并且 \((\tfrac{-d}p)=1\) 对一切 \(p\le x^{\varepsilon/5}\)（[[good-pair-of-primes]]）；**零点方盒**，即由 \(q\)、\(d\) 与模 \(8\) 的特征组成的辅助特征的 \(L\) 函数在 \(\operatorname{Re}s>1-\tfrac1{400}\)、\(|\operatorname{Im}s|\) 不超过给定高度的方盒中没有零点；\(D_\Gamma(u)\mid M(2fN_m)\)；两个辅助水平素数处的局部类型驯顺且互异；以及常数之间的关系 \(c_T(\varepsilon,C_{YL})\le C_{Tu}\)、族自己的词数指数等于 \(C_H\)、\(C_{YL}\le9\)。

命题 1（闭性的运算）。(a) 若 \(P,Q\) 在 \(\mathcal C\) 上闭，则 \(P\wedge Q\) 闭。(b) 若 \(P\) 闭，且对 \(\varepsilon>0\) 有 \(P\Rightarrow Q\)，则 \(Q\) 闭。(c) 在 \(\mathcal C\) 上闭的谓词在 \(\mathcal C\) 的每个子类上闭。(d) 对 \(\mathcal C\) 的每个族都成立的谓词在 \(\mathcal C\) 上闭。

引理 2。\(\log M(n)\le2n\log(2n)\)；因此对 \(y\ge2\)，\(\log M(2y)\le12\,y\log y\)。

命题 3（由设计选择得到设计存在）。设 \(\mathrm{DC}(\mathcal C,C_0,c_T)\) 成立，并且下面三个条件在 \(\mathcal C\) 上闭：蕴含 \(c_T(\varepsilon,C_{YL})\le C_{Tu}\Rightarrow\)(Tu)；比例条件 \(C_0^{-1}\le d_u\Gamma_P^2/D_*\le C_0\)；蕴含“零点方盒、辅助素数的条件与三个二阶特征的界推出细尺度上的界”。则 \(\mathrm{DE}(\mathcal C,C_0)\) 成立。

## 证明

命题 1。(a) 设 \(P\) 的数据是 \((\varepsilon_1,K)\)，\(Q\) 的是 \((\varepsilon_1',K')\)。对 \(\varepsilon\le\min(\varepsilon_1,\varepsilon_1')\) 取 \(K\sqcup K'\)：一个族是 \((K\sqcup K',C_H)\) 大的，当且仅当它既是 \((K,C_H)\) 大的、又是 \((K',C_H)\) 大的，因为每个不等式 \(c\ge\max(\alpha,\beta)\) 等价于 \(c\ge\alpha\) 且 \(c\ge\beta\)。(b)(c) 用同样的 \(\varepsilon_1\) 与 \(K\)。(d) 任取 \(K\)。∎

引理 2。先证 \(M(n)\mid(2n)!\)。由 Legendre 公式，\(p\) 在 \((2n)!\) 中的指数是 \(\sum_{k\ge0}\lfloor 2n/p^{k+1}\rfloor\)。因为 \(p/(p-1)\le2\)，\(n/(p^k(p-1))=\frac n{p^{k+1}}\cdot\frac p{p-1}\le\frac{2n}{p^{k+1}}\)，取整后逐项比较，\(p\) 在 \(M(n)\) 中的指数 \(\sum_{k\ge0}\lfloor n/(p^k(p-1))\rfloor\) 不超过它在 \((2n)!\) 中的指数。于是 \(\log M(n)\le\log(2n)!\le\log(2n)^{2n}=2n\log(2n)\)。第二个不等式：\(\log M(2y)\le4y\log(4y)=4y(2\log2+\log y)\le12\,y\log y\)，因为 \(y\ge2\) 时 \(\log2\le\log y\)。∎

命题 3。设 \(\mathrm{DC}\) 的阈值是 \(\varepsilon_0\)，三个闭条件的合取（命题 1 (a)）的阈值是 \(\varepsilon_1\)。设 \(0<\varepsilon\le\min(\varepsilon_0,\varepsilon_1)\)，给定传送 \(K\)。三个闭条件给出传送 \(K'\)。把 \(\mathrm{DC}\) 用于 \(K\sqcup K'\)，得到族 \(\mathcal F\in\mathcal C\) 与 \(C_H\ge0\)，\(\mathcal F\) 是 \((K\sqcup K',C_H)\) 大的，并带有全部设计选择。由命题 1 (a) 的证明，\(\mathcal F\) 是 \((K,C_H)\) 大的，也是 \((K',C_H)\) 大的；后者使三个条件对 \(\mathcal F\) 成立。于是：由 \(c_T\le C_{Tu}\) 得 (Tu)；比例条件直接得到；由零点方盒、辅助素数的条件与三个二阶特征的界得细尺度上的界。这样选择条件的七条齐了。最后，\(D_\Gamma(u)\) 是正整数且整除 \(M(2fN_m)\)，所以 \(\log D_\Gamma(u)\le\log M(2fN_m)\le12\,fN_m\log(fN_m)\)（引理 2，\(y=fN_m\ge2\)），这是常数 \(12\) 的 (Sz)。∎

## 例子

Minkowski 数的前几个值：\(M(1)=2\)，\(M(2)=24\)，\(M(3)=48\)，\(M(4)=5760\)。\(\mathrm{GL}_2(\mathbb Q)\) 的有限子群的阶是 \(1,2,3,4,6,8,12\)（循环群与二面体群，最大的是 \(12\) 阶的正六边形对称群），都整除 \(24\)。\(M(4)=2^7\cdot3^2\cdot5\)：\(p=2\) 的指数是 \(4+2+1=7\)，\(p=3\) 的是 \(2\)，\(p=5\) 的是 \(1\)。引理 2 的界在 \(n=4\) 时是 \(2\cdot4\log8=16.64\)，而 \(\log5760=8.66\)。

嵌套的作用。设一条链接条件要求“\(C_H\ge\) 某个依赖于 \(c_{\mathrm{out}}\) 的量”，另一条要求“\(C_{\mathrm{last}}\ge\) 某个依赖于 \(C_H\) 的量”。若把所有常数放在同一层，第二条的阈值会随 \(C_H\) 增大而增大，两条可能永远不能同时满足；分层之后，先定外层常数，再取足够大的中层常数，最后取足够大的末层常数，两条可以同时满足。传送 \(K\) 正是这样一个按层给出阈值的规则，设计存在说：无论规则是什么，都有满足它的族。

## 在本问题中的作用

闭条件与设计存在是[[assembly-theorem]]的语言：链接条件各自在设计类上闭，合取之后仍闭（命题 1），设计存在给出一个足够大的族，于是它同时满足全部链接条件。设计选择是[[master-hypothesis-list]]的一个分量；Minkowski 的定理在这里只用一次，给出 (Sz)。在[[shape-theorem]]中，设计选择对族类 \(\mathcal A\cap C_G(\lambda)\) 给出，宿主的供给在这里进入。

## 出处

- Minkowski 1887（有限子群的阶）；Legendre 公式（\(n!\) 中素数的指数）。
- paper-jaswal-zenodo §4.5（定号一侧的条件由一个族类提供）。
- alpoge-lean-archive：`Formalism/SharpRestriction/ParamsHeightRankConstant.lean`（`FamP.cOut`、`FamP.cMid`、`FamP.cLast`、`TransportedAlt`、`TransportedAlt.sup`、`FamP.Large`、`FamP.large_sup`、`FamClass`、`Closed`、`Closed.and`、`Closed.imp`、`TuSize`、`DGamSize`、`DesignExists`）；`Formalism/SharpRestriction/SmoothDesignExistence/DesignExistsDes.lean`（`Des`、`WithSm`）；`Formalism/SharpRestriction/GlobalSchurBounds/Chosen.lean`（`ChosenE` 及其七个分量）；`Formalism/SharpRestriction/DesignExistsOfChoices.lean`（`MinkDiv`、`DesignChoices`、`log_minkM_fN`、`dGamSize_of_dvd`、`designExists_of_choices`）；`Formalism/SharpRestriction/Divisibility/ZetaProductPairs.lean`（`minkM`）；`Formalism/LocalRingCardinality/MinkMEqMinkowskiNumber.lean`（`minkM_dvd_factorial`、`log_minkM_le_two`）；`Formalism/SharpRestriction/GlobalSchurBounds/MainIn.lean`（`MinkMult`）；`Formalism/PeriodIntegrals/OrbitalBoundsConclusion/MinkowskiQ.lean`（`minkowski_bound_rat`）；`Development/AbelianVarietyTheory/Proofs/GlobalInterpolation/LinkEx.lean`（`GlobalTheory.Top.link_ex`，由设计选择得到设计存在的实例）。
- 数值：\(M(n)\) 与 \(\log M(n)\le2n\log(2n)\) 对 \(n\le6000\) 直接计算。
