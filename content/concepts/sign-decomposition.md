## 陈述

引理 1（对合的特征空间）。设 \(R\) 是交换环，\(2\in R^\times\)，\(f\) 是 \(R\) 模 \(M\) 的自同态，\(f^2=1\)，\(N\subseteq M\) 是 \(f\) 稳定的子模，\(s\in R\) 满足 \(s^2=1\)。则
\[
N=\bigl(N\cap M_{f=s}\bigr)\oplus\bigl(N\cap M_{f=-s}\bigr),\qquad\operatorname{len}_RN=\operatorname{len}_R(N\cap M_{f=s})+\operatorname{len}_R(N\cap M_{f=-s}).
\]

命题 2（符号分解）。设 \(E\) 是 CM 域（[[cm-fields]]），\(c\in\operatorname{Aut}(E)\) 是复共轭，\(\ell\) 是奇素数，\(i\ge1\)。\(c\) 在 \(\text{Ш}^1_\ell(E,i)\) 上作用为对合（[[sha-of-tate-twist]]）。令 \(\text{Ш}^+\)、\(\text{Ш}^-\) 为特征值 \((-1)^i\)、\((-1)^{i+1}\) 的特征子空间，\(h^\pm_\ell(E,i)\) 为其长度。则 \(\text{Ш}^1_\ell(E,i)=\text{Ш}^+\oplus\text{Ш}^-\)，
\[
h_\ell(E,i)=h^+_\ell(E,i)+h^-_\ell(E,i).
\]
\(\text{Ш}^+\) 称为**加部**，\(\text{Ш}^-\) 称为**减部**。

推论 3（三部分的界合成 (V) 的界）。若对 \(1\le i<t\)，\(\ell=2\) 处的长度、奇素数处的减部与加部都有限，并且
\[
\sum_{i<t}h_2(E,i)\le B_2,\qquad\sum_{\ell\ne2}\log\ell\sum_{i<t}h^-_\ell(E,i)\le B^-,\qquad\sum_{\ell\ne2}\log\ell\sum_{i<t}h^+_\ell(E,i)\le B^+,
\]
则 \(h_\ell(E,i)\) 都有限，且 \(\sum_\ell\log\ell\sum_{i<t}h_\ell(E,i)\le B_2\log2+B^-+B^+\)。

命题 4（特征分量）。设又 \(E/\mathbb Q\) 是交换扩张，\(\ell\nmid[E:\mathbb Q]\)，\(\mathcal O\) 是含 \(\operatorname{Gal}(E/\mathbb Q)\) 的特征值的 \(\mathbb Z_\ell\) 的有限扩张环。则 \(\text{Ш}^1_\ell(E,i)\otimes\mathcal O=\bigoplus_\eta\text{Ш}(\eta)\)，\(\eta\) 取遍 \(\operatorname{Gal}(E/\mathbb Q)\) 的特征，\(\text{Ш}(\eta)\) 是 \(\operatorname{Gal}(E/\mathbb Q)\) 经 \(\eta\) 作用的分量；\(\text{Ш}(\eta)\) 落在加部当且仅当 \(\eta(-1)=(-1)^i\)，即“扭过的特征” \(\eta^{-1}\chi_{\mathrm{cyc}}^{-i}\) 是偶的。

## 证明

引理 1。令 \(p=\tfrac12(1+sf)\)，\(q=\tfrac12(1-sf)\)。由 \(f^2=1\)、\(s^2=1\)，\(p+q=1\)，\(p^2=p\)，\(q^2=q\)，\(pq=0\)，并且 \(fp=sp\)、\(fq=-sq\)。\(N\) 在 \(f\) 下稳定，所以 \(pN\subseteq N\cap M_{f=s}\)，\(qN\subseteq N\cap M_{f=-s}\)；反之 \(x\in N\cap M_{f=s}\) 时 \(px=x\)、\(qx=0\)。于是 \(x\mapsto(px,qx)\) 是 \(N\) 到两个交之直和的同构，长度可加。

命题 2。\(c\) 延拓为 \(G_{\mathbb Q}\) 的一个元素 \(\tilde c\)，它在 \(H^1(G_{E,S_\ell},W_i)\) 上的作用是 \((\tilde c\cdot\xi)(g)=\tilde c\,\xi(\tilde c^{-1}g\tilde c)\)，系数上 \(\tilde c\) 作用为 \(\chi_{\mathrm{cyc}}(\tilde c)^{-i}\)。它良定义（与延拓的选取无关，因为差一个 \(G_E\) 中的元素，后者在上同调上平凡地作用），保持“在 \(\ell\) 之外不分歧”，并把 \(\ell\) 上方的位置换，所以保持 \(\text{Ш}^1_\ell(E,i)\)；\(c^2=1\) 给出 \(f^2=1\)。\(\ell\) 是奇数，\(2\in\mathbb Z_\ell^\times\)，对 \(R=\mathbb Z_\ell\)、\(s=(-1)^i\) 用引理 1。

推论 3。\(\ell=2\) 的项是 \(\log2\sum_ih_2\le B_2\log2\)；奇素数的项由命题 2 分成减部与加部两个和。有限性也由命题 2 得到。

命题 4。\(|\operatorname{Gal}(E/\mathbb Q)|\) 在 \(\mathcal O\) 中可逆，幂等元 \(e_\eta=|G|^{-1}\sum_\sigma\eta(\sigma)^{-1}\sigma\) 给出分解（[[continuous-group-cohomology]] 的 (d)）。复共轭是 \(\sigma_{-1}\)，在 \(\text{Ш}(\eta)\) 上作用为 \(\eta(-1)\)，所以 \(\text{Ш}(\eta)\) 在特征值 \((-1)^i\) 的部分当且仅当 \(\eta(-1)=(-1)^i\)。因为 \(\chi_{\mathrm{cyc}}(c)=-1\)，这等价于 \(\eta^{-1}\chi_{\mathrm{cyc}}^{-i}\) 在复共轭处取 \(1\)。

## 例子

\(E=\mathbb Q(\sqrt{-1})\)，\(\ell\) 为奇素数。\(\operatorname{Gal}(E/\mathbb Q)\) 的特征是 \(1\) 与 \(\chi_4\)，\(\chi_4(-1)=-1\)。\(\text{Ш}(1)\) 就是 \(\text{Ш}^1_\ell(\mathbb Q,i)\)。理由如下（\(G_{E,S_\ell}\) 不是 \(G_{\mathbb Q,S_\ell}\) 的子群，所以经过 \(G_{\mathbb Q}\) 与 \(G_E\)）：\(\ell\) 为奇数而 \([E:\mathbb Q]=2\)，由限制–余限制，\(H^1(G_{\mathbb Q},W_i)\cong H^1(G_E,W_i)^{\operatorname{Gal}(E/\mathbb Q)}\)；限制保持“在 \(\ell\) 之外不分歧”与“在 \(\ell\) 上方局部平凡”；反过来，一个不变类在 \(G_{\mathbb Q}\) 上的原像在 \(2\) 处不分歧，因为它在 \(I_2\cap G_E\) 上平凡，而这个子群在 \(I_2\) 中的指数 \(2\) 与 \(\ell\) 互素；在 \(\ell\) 处同理。\(\text{Ш}(\chi_4)\) 是 \(\chi_4\) 的分量。\(i\) 为奇数时，\(\text{Ш}(1)\) 在减部，由 \(B_{i+1}\) 控制，例如 \(\text{Ш}(1)\ne0\) 对 \(\ell=691\)、\(i=11\)；\(\text{Ш}(\chi_4)\) 在加部。\(i\) 为偶数时反过来：\(\text{Ш}(1)\) 在加部，由 Vandiver 猜想预言为零；\(\text{Ш}(\chi_4)\) 在减部，由 \(B_{i+1,\chi_4}\) 控制，例如 \(5\) 整除 \(B_{5,\chi_4}/5=-\tfrac52\)，但 \(\text{Ш}^1_5(\mathbb Q(\sqrt{-1}),4)=0\)：Bernoulli 数只给出上界（[[minus-part-bound-m]] 的例子）。

## 在本问题中的作用

这是 \(\text{Ш}\) 窗口界 (V) 的证明的第一步（[[sha-window-bound-v]]）：由推论 3，(V) 化为 \(\ell=2\) 的界、减部界 \((\mathrm M^-)\) 与加部界 (P)（[[window-theorem-w]]、[[minus-part-bound-m]]、[[plus-part-bound-p]]），合成在 [[joint-window-statement]] 中。命题 4 是减部的 Bernoulli 界与加部化为 \(\mathbb Q\) 上的特征分量的出发点；它是 [[cyclotomic-class-groups-plus-minus]] 中类群的加减部分解的带扭版本。代码证明了引理 1、命题 2 与推论 3；对命题 4，代码证明的是一个不等式而不是分解：\(\ell\nmid[E:\mathbb Q]\) 时加部的长度不超过偶特征分量（在 \(\mathbb Q\) 上，系数扭过）的长度之和 {{status:code-review}}。

## 出处

- paper-rubinstein-zeta §III.9.3（复共轭的作用、加部与减部、代码中加部的不等式 (III.259)），§III.9.5（\(\mathbb Q(\sqrt{-1})\) 的例子与 Bernoulli 数表）。
- paper-jaswal-zenodo §5.2（加部用特征表示：扭过的特征 \(\eta^{-1}\chi_{\mathrm{cyc}}^{-i}\)）；paper-zhang-ihes §5.4。
- alpoge-lean-archive：`src/Development/AutomorphicArithmetic/AutomorphicVarieties/LengthEqAddEigen.lean`（`length_eq_add_eigen`、`ShaPlus`、`ShaMinus`、`shaLen_eq_add`、`VVminusLe`、`VVplusLe`、`vvle_of_parts`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/HeightAndVanishing/RedPrime.lean`（`UpperTheory.V.HV.redPrime`，加部的不等式）。
