## 定义

记号同 [[plus-part-to-characters]]：\(\psi\) 本原，导子 \(M\)，阶 \(o\)；\(h=(\psi,e,q,d)\) 是宿主数据，水平 \(N_h\)；\(\eta\) 是模 \(N_h\)、核包含 \(H_h\) 的 Dirichlet 特征。

### 坏素数集 \(B_\psi\)

令 \(p_K\) 为最小的满足 \(p\equiv3\pmod4\)、\(p\ge7\)、\(p\nmid M\) 的素数，\(K^\ast=\mathbb Q(\sqrt{-p_K})\)，\(h^\ast\) 为 \(K^\ast\) 的类数；令 \(p_1\) 为最小的满足 \(p\equiv1\) 模 \(o\) 的奇部、且与 \(2Mp_K\) 互素的素数。定义
\[
B_\psi=\{3\}\cup\{\ell\ \text{奇素数}:\ \ell\mid o\,M\,p_K\,h^\ast\,p_1\}.
\]
\(B_\psi\) 只依赖 \(\psi\)。\(K^\ast\) 是情形 \(\mathrm{I}\) 中使用的虚二次域；\(p_1\) 用于情形 \(\mathrm{III}\) 的辅助构造。

### 特征的分量

对素数 \(r\)，把 \((\mathbb Z/N_h)^\times\) 写成 \((\mathbb Z/r^{v_r(N_h)})^\times\) 与其余素数幂因子的乘积，\(\eta\) 在第一个因子上的限制记为 \(\eta\) 的 **\(r\) 分量** \(\operatorname{comp}_r(\eta)\)；在 Galois 一侧，它就是 \(\eta\) 在 \(r\) 处惯性群上的限制。对奇素数 \(\ell\)，把 \(\eta\) 唯一地写成 \(\eta=\theta_\ell\kappa_\ell\)，\(\kappa_\ell\) 的阶是 \(\ell\) 的幂，\(\theta_\ell\) 的阶与 \(\ell\) 互素，再令
\[
\eta^\circ_\ell=\theta_\ell\cdot\operatorname{comp}_\ell(\theta_\ell)^{-1},
\]
即去掉 \(\ell\) 幂部分并去掉 \(\ell\) 分量后的特征。

### 六种情形

对奇素数 \(\ell\)、\(i\ge1\) 与 \(\eta\in X_i\)，三元组 \((\ell,i,\eta)\) 属于：

| 情形 | 条件 |
|---|---|
| \(\mathrm{I}\) | \(\ell\notin B_\psi\)，\((\ell-1)\nmid2i\) |
| \(\mathrm{Z}\) | \(\ell\notin B_\psi\)，\((\ell-1)\mid2i\)，\(\eta=1\) |
| \(\mathrm{II}\) | \(i\ge2\)，\(\eta^\circ_\ell\) 的阶为偶数，并且 \(\ell\in B_\psi\) 或 \((\ell-1)\mid2i\) |
| \(\mathrm{III}\) | \(\ell\notin B_\psi\)，\((\ell-1)\mid2i\)，\(\eta\) 的阶为奇数，\(\eta\ne1\) |
| \(\mathrm{IV}\) | \(\ell\in B_\psi\)，\(i\ge2\)，\(\eta^\circ_\ell\) 的阶为奇数 |
| \(\mathrm{V}\) | \(\ell\in B_\psi\)，\(i=1\) |

情形可以重叠（\(\mathrm{II}\) 与 \(\mathrm{III}\) 都要求 \((\ell-1)\mid2i\)），计数只需要每个三元组至少落入一种。

引理（分情形）。设宿主数据 \(t\) 大，\(\eta\) 的核包含 \(H_h\)，\(\ell\) 是奇素数，\(0<i<t\)。

(1) 若 \(\ell\notin B_\psi\)，则 \(\ell\nmid\operatorname{ord}\eta\)，从而 \(\kappa_\ell=1\)、\(\theta_\ell=\eta\)；\(\operatorname{comp}_\ell(\eta)^2=1\)；若 \((\ell-1)\mid2i\)，则 \(\ell<\min(q,d)\)、\(\operatorname{comp}_\ell(\eta)=1\)、\(\eta^\circ_\ell=\eta\) 且 \(i\ge2\)。\((\ell,i,\eta)\) 属于情形 \(\mathrm{I}\)、\(\mathrm{Z}\)、\(\mathrm{II}\)、\(\mathrm{III}\) 之一。

(2) 若 \(\ell\in B_\psi\)，则 \((\ell,i,\eta)\) 属于情形 \(\mathrm{II}\)、\(\mathrm{IV}\)、\(\mathrm{V}\) 之一。

## 证明

(1) \((\mathbb Z/N_h)^\times/H_h\) 映入 \((\mathbb Z/2^{e+2})^\times/\{\pm1\}\times\psi\bigl((\mathbb Z/M)^\times\bigr)\times\{\pm1\}\times\{\pm1\}\)（后两个因子是模 \(q\)、\(d\) 的 Legendre 符号），这个映射由 \(H_h\) 的定义是单射，所以商群的指数整除 \(\operatorname{lcm}(2^e,o,2)\)，\(\operatorname{ord}\eta\mid2^e\,o\)。\(\ell\) 是奇数且不在 \(B_\psi\) 中，所以 \(\ell\nmid o\)，\(\ell\nmid\operatorname{ord}\eta\)。

\(\ell\) 分量：若 \(\ell\nmid N_h\)，\(\operatorname{comp}_\ell(\eta)=1\)。\(\ell\mid M\) 不可能（\(M\) 的奇素因子在 \(B_\psi\) 中）。若 \(\ell=q\)，由 \(H_h\) 的定义，模 \(q\) 为平方、在其余因子上为 \(1\) 的元素属于 \(H_h\)，所以 \(\operatorname{comp}_q(\eta)\) 在平方元上为 \(1\)，\(\operatorname{comp}_q(\eta)^2=1\)；\(\ell=d\) 同理。

若 \((\ell-1)\mid2i\)，则 \(\ell\le2i+1<2t+1<\min(q,d)\)，所以 \(\ell\ne q,d\)，\(\ell\nmid N_h\)，\(\operatorname{comp}_\ell(\eta)=1\)，\(\eta^\circ_\ell=\eta\)。又 \(3\in B_\psi\)，所以 \(\ell\ge5\)，\(2i\ge\ell-1\ge4\)，\(i\ge2\)。

分类：\((\ell-1)\nmid2i\) 是情形 \(\mathrm{I}\)。否则，\(\eta=1\) 是情形 \(\mathrm{Z}\)；\(\eta\ne1\) 且阶为奇数是情形 \(\mathrm{III}\)；阶为偶数时 \(\eta^\circ_\ell=\eta\) 的阶为偶数，\(i\ge2\)，是情形 \(\mathrm{II}\)。

(2) \(i=1\) 是情形 \(\mathrm{V}\)；\(i\ge2\) 时按 \(\eta^\circ_\ell\) 的阶的奇偶分别是情形 \(\mathrm{II}\) 或 \(\mathrm{IV}\)。∎

### 分界线的含义

情形 \(\mathrm{I}\) 的条件使三个剩余特征彼此不同。记 \(\Psi=\eta\chi_{\mathrm{cyc}}^i\)，\(\bar\Psi\) 为它模 \(\ell\) 的约化，\(\omega\) 为模 \(\ell\) 分圆特征。在 \(\ell\) 处的惯性群上，\(\bar\Psi=\operatorname{comp}_\ell(\eta)\,\omega^i\)，所以 \(\bar\Psi^2=\omega^{2i}\)，它非平凡当且仅当 \((\ell-1)\nmid2i\)。于是在情形 \(\mathrm{I}\) 中，对在 \(\ell\) 处不分歧的虚二次域 \(K\)，\(1,\bar\Psi,\bar\Psi^{-1}\) 作为 \(G_K\) 的特征两两不同，已经在惯性群上可以区分；这正是剩余可约的三维表示 \(1\oplus\Psi\oplus\Psi^{-1}\) 的形变论证需要的“一般位置”（[[one-character-congruence-oc]]）。当 \((\ell-1)\mid2i\) 时 \(\bar\Psi^2\) 在 \(\ell\) 处不分歧，剩余特征可能重合：平凡特征直接处理（[[case-z-trivial]]），其余转到秩四（[[gsp4-automorphy-sp4]]）。\(B_\psi\) 中的素数是那些使辅助对象退化的小素数：它们整除 \(\psi\) 的阶或导子、\(K^\ast\) 的判别式或类数，或者 \(p_1\)。

## 例子

\(\psi=1\)（\(\zeta\) 的情形）：\(M=o=1\)，\(p_K=7\)，\(K^\ast=\mathbb Q(\sqrt{-7})\)，\(h^\ast=1\)，\(p_1=3\)，所以 \(B_\psi=\{3,7\}\)。此时 \(\operatorname{ord}\eta\) 整除 \(2^e\)，奇数阶的 \(\eta\) 只有 \(\eta=1\)，所以情形 \(\mathrm{III}\) 是空的。取 \(\ell=5\)：\(i=1\) 时 \(4\nmid2\)，情形 \(\mathrm{I}\)；\(i=2\) 时 \(4\mid4\)，\(\eta=1\) 是情形 \(\mathrm{Z}\)，其余 \(\eta\) 的阶是 \(2\) 的幂、不为 \(1\)，是情形 \(\mathrm{II}\)。取 \(\ell=13\)、\(i=6\)：\(12\mid12\)，同样分成 \(\mathrm{Z}\) 与 \(\mathrm{II}\)。取 \(\ell=7\in B_\psi\)：\(i=1\) 是情形 \(\mathrm{V}\)；\(i\ge2\) 时 \(\eta^\circ_7\) 的阶是 \(2\) 的幂，阶为 \(1\) 时是情形 \(\mathrm{IV}\)，否则是情形 \(\mathrm{II}\)。

对固定的 \(i\)，不属于情形 \(\mathrm{I}\) 的 \(B_\psi\) 外素数满足 \(\ell\le2i+1\)，所以至多有 \(2t\) 个；这是外和中唯一需要的计数（[[pointwise-plus-bound]]）。

## 在本问题中的作用

分情形是加部界 (P) 的骨架（[[plus-part-bound-p]]）：每种情形对应一个计数陈述，情形 \(\mathrm{I}\) 用 (CI)（[[one-character-congruence-oc]]），情形 \(\mathrm{Z}\) 用 (CZ)（[[case-z-trivial]]），情形 \(\mathrm{II}\)、\(\mathrm{III}\) 用 \((\mathrm{CII})\wedge(\mathrm{CIII})\)（[[gsp4-automorphy-sp4]]），情形 \(\mathrm{V}\) 用 (CV) 与 \((\mathrm C'\mathrm V)\)（[[r-equals-t-rt3]]、[[pointwise-plus-bound]]），情形 \(\mathrm{IV}\) 用 (CIV)（[[pointwise-plus-bound]]）。\(B_\psi\) 也是窗口定理 \((\mathrm{Win})\) 中用 Iwasawa 理论处理的那组小素数（[[window-theorem-w]]）。

## 出处

- paper-jaswal-zenodo §5.2（三元组按 \(\ell\in B_\psi\)、\(i=1\) 或 \(i\ge2\)、\((\ell-1)\mid2i\) 以及 \(\eta\) 的阶与分量分情形）。
- paper-rubinstein-zeta §III.9.4（分解表；\(\zeta\) 的情形 \(B=\{3,7\}\)，情形 \(\mathrm{III}\) 为空）。
- alpoge-lean-archive，以下路径都在 `src/Development/AutomorphicArithmetic/AutomorphicVarieties/` 之下：`StmtFields.lean`（`pK`、`hStar`、`pOne`、`Bchi`、`Kstar`）；`HeightAndVanishing/DirichletPrimeToLPartMulLPowerPart.lean`（`comp`、`kap`、`th0`、`chiP`、`EV`、`Host.CaseI`–`Host.CaseV`、`Host.CaseZ`）；`HeightAndVanishing/Cases.lean`（`UpperTheory.V.HV.cases`）；`HeightAndVanishing/BchiFacts.lean`（`bchiFacts`）。
