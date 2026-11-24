## 陈述

记号同 [[plus-part-to-characters]]。

命题。设 \(\ell\) 是奇素数，\(i\ge2\) 是偶数，\((\ell-1)\mid2i\)。则对任意系数环 \(\mathcal O\)，\(\mathrm{Sel}(i,1)=0\)，即 \(V(i,1)=0\)：\(H^1(G_{\mathbb Q},\mathcal D(\chi_{\mathrm{cyc}}^{-i}))\) 中处处不分歧、在 \(\ell\) 处局部平凡的类只有零。

推论 (CZ)。对 \(t\) 大的宿主数据、奇素数 \(\ell\)、\(0<i<t\) 与情形 \(\mathrm{Z}\) 中的 \((\ell,i,\eta)\)（[[case-split]]），\(V(i,\eta)\) 有限且 \(\log\ell\cdot V(i,\eta)=0\)。所以计数陈述 (CZ) 以常数 \(0\) 成立。

推论由命题直接得到：情形 \(\mathrm{Z}\) 中 \(\eta=1\)，而 \(\eta\in X_i\) 要求 \(1=\eta(-1)=(-1)^i\)，所以 \(i\) 是偶数。代码中的陈述要求 \(\ell\ge5\)，这在情形 \(\mathrm{Z}\) 中自动成立，因为 \(3\in B_\psi\)。

## 证明

记 \(M=\mathcal D(\chi_{\mathrm{cyc}}^{-i})\)，\(\pi\) 为 \(\mathcal O\) 的素元，\(k=\mathcal O/\pi\)，\(S=\{\ell,\infty\}\)，\(G_S\) 为在 \(\ell\infty\) 之外不分歧的最大扩张的 Galois 群。\(M\) 在 \(\ell\) 之外不分歧，所以在 \(\ell\) 之外不分歧的类都来自 \(H^1(G_S,M)\)，\(\mathrm{Sel}(i,1)\subseteq H^1(G_S,M)\)。这些群都是 \(\pi\) 准素挠群，只需证 \(\mathrm{Sel}(i,1)[\pi]=0\)。由正合列 \(0\to M[\pi]\to M\xrightarrow{\pi}M\to0\)（\(\mathcal D\) 可除），
\[
H^0(G_S,M)\xrightarrow{\pi}H^0(G_S,M)\xrightarrow{\delta}H^1(G_S,M[\pi])\to H^1(G_S,M)[\pi]\to0 .
\]
由 Kronecker–Weber 定理，\(G_S^{\mathrm{ab}}=\operatorname{Gal}(\mathbb Q(\mu_{\ell^\infty})/\mathbb Q)\cong\mathbb Z_\ell^\times\cong\mu_{\ell-1}\times\mathbb Z_\ell\)，所以 \(H^1(G_S,k)=\operatorname{Hom}(G_S,k)\) 是一维 \(k\) 向量空间。

情形 (a)：\((\ell-1)\mid i\)。此时 \(\chi_{\mathrm{cyc}}^{-i}\equiv1\pmod\ell\)，\(M[\pi]=k\) 是平凡模。元素 \(u^{i}-1\)（\(u\in\mathbb Z_\ell^\times\)）生成理想 \(\ell^a\mathbb Z_\ell\)，\(a=1+v_\ell(i)\ge1\)，所以 \(H^0(G_S,M)=M[\ell^a]\cong\mathcal O/\ell^a\) 是非零循环 \(\mathcal O\) 模，\(H^0/\pi H^0\cong k\)。正合列说明 \(\delta\) 把一维的 \(H^0/\pi H^0\) 单射地映入一维的 \(H^1(G_S,k)\)，所以是满射，于是 \(H^1(G_S,M)[\pi]=0\)，\(H^1(G_S,M)=0\)。

情形 (b)：\((\ell-1)\nmid i\)。此时 \(i\equiv\tfrac{\ell-1}2\pmod{\ell-1}\)，\(\omega^{-i}=\omega^{(\ell-1)/2}\) 是模 \(\ell\) 的 Legendre 符号 \(\varepsilon\)。\(i\) 为偶数而 \(i/\tfrac{\ell-1}2\) 为奇数，所以 \(\tfrac{\ell-1}2\) 是偶数，\(\ell\equiv1\pmod4\)，\(\varepsilon\) 是实二次域 \(F=\mathbb Q(\sqrt\ell)\) 的特征。\(M[\pi]=k(\varepsilon)\) 没有非零不变元，所以 \(H^0(G_S,M)=0\)，\(H^1(G_S,k(\varepsilon))\cong H^1(G_S,M)[\pi]\)。设 \(c\in\mathrm{Sel}(i,1)[\pi]\)，\(c'\in H^1(G_S,k(\varepsilon))\) 是它的原像。\(\varepsilon\) 在 \(\ell\) 处分歧，所以 \(H^0(\mathbb Q_\ell,M)=0\)，\(H^1(\mathbb Q_\ell,M[\pi])\to H^1(\mathbb Q_\ell,M)\) 是单射，\(c'\) 在 \(G_{\mathbb Q_\ell}\) 上也为零。\([F:\mathbb Q]=2\) 与 \(\ell\) 互素，限制 \(H^1(G_S,k(\varepsilon))\to\operatorname{Hom}(G_{F,S},k)\) 是单射。\(c'\) 的限制 \(\varphi\) 在 \(\ell\) 上方唯一素位的分解群上为零，在复共轭上为零（\(k\) 的特征是奇数），在 \(\ell\) 之外不分歧；所以 \(\varphi\) 处处不分歧，并且 \(\ell\) 上方的素位在它的不动域中完全分裂，\(\varphi\) 经 Hilbert 类域分解为 \(\operatorname{Cl}(F)\to k\)。\(F\) 的类数 \(h<\ell\)（见下），所以 \(\operatorname{Hom}(\operatorname{Cl}(F),k)=0\)，\(\varphi=0\)，\(c'=0\)，\(c=0\)。

\(h(\mathbb Q(\sqrt\ell))<\ell\)。由 Minkowski 界，每个理想类含范数不超过 \(B=\tfrac12\sqrt\ell\) 的整理想。范数为 \(j\) 的整理想至多有 \(j\) 的因子个数那么多，不超过 \(j\)。所以 \(h\le\sum_{j\le B}j\le\tfrac12B(B+1)=\tfrac\ell8+\tfrac{\sqrt\ell}4<\ell\)。∎

两种情形对应 \(\mathbb Q(\zeta_\ell)\) 类群的两个平凡的本征分量：\(j\equiv0\) 的分量是 \(\mathbb Q\) 的类群的 \(\ell\) 部分，\(j\equiv\tfrac{\ell-1}2\) 的分量是 \(\mathbb Q(\sqrt\ell)\) 的类群的 \(\ell\) 部分，二者都为零。

## 例子

\(\ell=5\)。\(i=4\)：\(4\mid4\)，情形 (a)。\(i=2\)：\(4\nmid2\) 而 \(4\mid4\)，情形 (b)，\(F=\mathbb Q(\sqrt5)\)，类数 \(1\)。所以 \(\text{Ш}^1_5(\mathbb Q,2)=\text{Ш}^1_5(\mathbb Q,4)=0\)，并且对 \(\mathbb Q(\sqrt{-1})\)，\(h^+_5(\mathbb Q(\sqrt{-1}),2)=V(2,1)=0\)（[[plus-part-to-characters]] 的例子）。

\(\ell=229\)，\(i=114=\tfrac{\ell-1}2\)：情形 (b)，\(F=\mathbb Q(\sqrt{229})\) 的类数是 \(3\)，与 \(229\) 互素；界 \(h<\ell\) 在这里很宽。对 \(\ell=13\)、\(i=6\)，\(F=\mathbb Q(\sqrt{13})\) 的类数是 \(1\)。

## 在本问题中的作用

这是加部界 (P) 中可以完整证明的一种情形（[[plus-part-bound-p]]）：外和对 \((\ell-1)\mid2i\) 的素数要求每个特征的项不超过 \((\ell N_h i)^C\)，平凡特征给出零（[[pointwise-plus-bound]]）。它也说明了分情形的理由（[[case-split]]）：\((\ell-1)\mid2i\) 时剩余特征 \(1,\bar\Psi,\bar\Psi^{-1}\) 不再处于一般位置，平凡特征不能用情形 \(\mathrm{I}\) 的同余论证，只能直接处理；非平凡特征交给秩四的陈述（[[gsp4-automorphy-sp4]]）。命题说的是 Vandiver 猜想（[[vandiver-conjecture]]）在这两个平凡分量上的情形，它们向来是已知的。

## 出处

- Washington 1997（Kronecker–Weber 定理；类群的本征分量与子域的类群）；Neukirch 1999（Minkowski 界）。
- paper-rubinstein-zeta §III.9.5（Lemma G4：\(\mathbb Q(\sqrt\ell)\) 的类数小于 \(\ell\)；Corollary (b)：\(i\ge2\) 偶数、\((\ell-1)\mid2i\) 时 \(\text{Ш}_\ell(\mathbb Q,i)=0\)，经类群证明；它与代码陈述的等同只在定义层面核对过），§III.9.4（分解表中的情形 \(\mathrm{Z}\)）。
- paper-jaswal-zenodo §5.2（\(\eta=1\)、\(\ell\notin B_\psi\)、\((\ell-1)\mid2i\) 的情形由 PropZ 给出）。
- alpoge-lean-archive：`src/Development/AutomorphicArithmetic/AutomorphicVarieties/HeightAndVanishing/Counts.lean`（`PropZ`、`CountZ`）；`HeightAndVanishing/CountZ.lean`（`UpperTheory.V.HV.countZ`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/LevelCohomology/PropZ.lean`（`UpperTheory.V.X.propZ`，分 \((\ell-1)\mid i\) 与二次两种情形证明）。
