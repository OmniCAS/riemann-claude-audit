## 陈述

设 \(O\) 是交换环，\(V\) 是 \(O\) 模。

**定义 1.** 设 \(M,N\subseteq V\) 是子模，\(z\in O\)。若对 \(M\) 中每个有限族 \(\Phi_1,\dots,\Phi_n\)，都有矩阵 \(u\in M_n(O)\)，\(\det u\mid z\)，使每个 \(\sum_ku_{ik}\Phi_k\) 属于 \(N\)，就说 **\(N\) 在 \(M\) 中的余长整除 \(z\)**。

这里不要求 \(N\subseteq M\)。在离散赋值环上，这个条件推出 \(M/(M\cap N)\) 的长度至多为 \(z\) 的赋值（定理 5）；在不离散的赋值环上，长度可以是无穷，而这个条件仍有意义（见例子）。

**定义 2.** 设 \(p\in O\)，\(n\ge0\) 是整数，\(f\) 是 \(V\) 的 \(O\) 线性自同态，\(c\in\mathbb R\)。若 \(f(M)\subseteq M\)，并且有整数 \(0\le l\le c\) 使 \(f(M)+p^nM\) 在 \(M\) 中的余长整除 \(p^l\)，就说 \(f\) 在 \(M\) 上**模 \(p^n\) 满射到余长 \(c\) 以内**。

**引理 3**（余长的运算）。

(a) 若 \(M\subseteq N\)，则 \(N\) 在 \(M\) 中的余长整除每个 \(z\)。若 \(N\) 在 \(M\) 中的余长整除 \(z\) 且 \(z\mid z'\)，则它整除 \(z'\)。

(b) 若 \(N\) 在 \(M\) 中的余长整除 \(z\)，\(P\) 在 \(N\) 中的余长整除 \(a\)，则 \(P\) 在 \(M\) 中的余长整除 \(za\)。

(c) 设 \(g\colon U\to V\) 是线性映射，\(M',N'\subseteq U\) 满足 \(g(M')\subseteq M\) 与 \(\{x\in M':g(x)\in N\}\subseteq N'\)。若 \(N\) 在 \(M\) 中的余长整除 \(z\)，则 \(N'\) 在 \(M'\) 中的余长也是如此。

(d) 设 \(g\colon V\to U\) 是线性映射，\(M',N'\subseteq U\) 满足 \(M'\subseteq g(M)+N'\) 与 \(g(N)\subseteq N'\)。若 \(N\) 在 \(M\) 中的余长整除 \(z\)，则 \(N'\) 在 \(M'\) 中的余长也是如此。

(e) 设 \(f\) 是 \(V\) 的自同态，\(f(M)\subseteq M\)，\(a\in O\)。若 \(f(M)+aM\) 在 \(M\) 中的余长整除 \(z\)，\(N+aM\) 在 \(M\) 中的余长整除 \(z'\)，则 \(f(N)+aM\) 在 \(M\) 中的余长整除 \(zz'\)。

(f) 若 \(f_1,\dots,f_r\) 在 \(M\) 上模 \(p^n\) 分别满射到余长 \(c_1,\dots,c_r\) 以内，则 \(f_1\circ\dots\circ f_r\) 在 \(M\) 上模 \(p^n\) 满射到余长 \(c_1+\dots+c_r\) 以内。

**定理 4**（赋值整环上的余长）。设 \(O\) 是赋值整环，即对任意 \(a,b\in O\)，\(a\mid b\) 或 \(b\mid a\)。

(a) 设 \(\lambda\colon V\to O\) 是线性型，\(a\in O\)。则 \(M\cap\lambda^{-1}(aO)\) 在 \(M\) 中的余长整除 \(a\)。

(b) 设 \(I\) 是有限集，\(A\in M_I(O)\)，\(\det A\mid z\)，子模 \(L\subseteq O^I\) 包含 \(A\) 的像。则 \(L\) 在 \(O^I\) 中的余长整除 \(z\)。

(c) 对 \(a\in O\)，\(aO^I\) 在 \(O^I\) 中的余长整除 \(a^{|I|}\)。

(d) 对子模 \(N\subseteq V\) 与有限集 \(s\subseteq V\)，\(N+zV\) 在 \(N+\operatorname{span}_O(s)\) 中的余长整除 \(z^{|s|}\)。

**定理 5**（与长度比较）。设 \(O\) 是离散赋值环，赋值为 \(v\)，\(M\subseteq V\) 有限生成，\(N\subseteq V\) 是子模。

(a) 若 \(N\) 在 \(M\) 中的余长整除 \(z\)，则 \(M/(M\cap N)\) 的长度至多为 \(v(z)\)，即 \(O/zO\) 的长度。

(b) 若 \(f\) 在 \(M\) 上模 \(p^n\) 满射到余长 \(c\) 以内，则有整数 \(0\le l\le c\)，使 \(M/(f(M)+p^nM)\) 的长度至多为 \(l\cdot v(p)\)。

## 证明

*引理 3 的证明。* (a) 单位矩阵把 \(M\) 中的每个族送进 \(N\)，行列式 \(1\) 整除每个 \(z\)；第二句是整除的传递性。

(b) 设 \(\Phi_1,\dots,\Phi_n\in M\)，\(u\) 满足 \(\det u\mid z\) 且 \(\Psi_i=\sum_ku_{ik}\Phi_k\in N\)；设 \(u'\) 满足 \(\det u'\mid a\) 且把 \(\Psi\) 送进 \(P\)。则 \(\sum_k(u'u)_{ik}\Phi_k=\sum_ju'_{ij}\Psi_j\in P\)，而 \(\det(u'u)=\det u'\det u\) 整除 \(az\)。

(c) 设 \(\Phi_1,\dots,\Phi_n\in M'\)。则 \(g(\Phi_k)\in M\)，有 \(u\)，\(\det u\mid z\)，使 \(g\bigl(\sum_ku_{ik}\Phi_k\bigr)=\sum_ku_{ik}g(\Phi_k)\in N\)；又 \(\sum_ku_{ik}\Phi_k\in M'\)，由假设它属于 \(N'\)。

(d) 设 \(\Phi'_1,\dots,\Phi'_n\in M'\)，写 \(\Phi'_k=g(\Phi_k)+\Psi_k\)，\(\Phi_k\in M\)，\(\Psi_k\in N'\)。取 \(u\)，\(\det u\mid z\)，使 \(\sum_ku_{ik}\Phi_k\in N\)。则 \(\sum_ku_{ik}\Phi'_k=g\bigl(\sum_ku_{ik}\Phi_k\bigr)+\sum_ku_{ik}\Psi_k\in g(N)+N'\subseteq N'\)。

(e) 对“\(N+aM\) 在 \(M\) 中的余长整除 \(z'\)”用 (d)，取 \(g=f\)，\(M'=f(M)+aM\)，\(N'=f(N)+aM\)：\(M'\subseteq f(M)+N'\) 显然，而 \(f(N+aM)=f(N)+af(M)\subseteq N'\)，因为 \(f(M)\subseteq M\)。所以 \(f(N)+aM\) 在 \(f(M)+aM\) 中的余长整除 \(z'\)；再由 (b)。

(f) 对 \(r\) 归纳。\(r=0\) 时 \(f\) 是恒等映射，\(f(M)+p^nM=M\)，取 \(l=0\)。设 \(g=f_2\circ\dots\circ f_r\) 满足结论，整数 \(l'\le c_2+\dots+c_r\)；设 \(f_1\) 的整数是 \(l_1\le c_1\)。则 \(f_1(g(M))\subseteq f_1(M)\subseteq M\)；对 \(f=f_1\)、\(N=g(M)\)、\(a=p^n\) 用 (e)，\(f_1(g(M))+p^nM\) 在 \(M\) 中的余长整除 \(p^{l_1+l'}\)。\(\blacksquare\)

*定理 4 的证明。* (a) \(n=0\) 时取空矩阵，行列式为 \(1\)。设 \(n\ge1\)，\(\Phi_1,\dots,\Phi_n\in M\)。在赋值整环中整除是全预序，所以可以取 \(p\) 使 \(\lambda(\Phi_p)\) 整除每个 \(\lambda(\Phi_i)\)，写 \(\lambda(\Phi_i)=c_i\lambda(\Phi_p)\)。令 \(u\) 的第 \(p\) 行为 \(ae_p\)，对 \(i\ne p\)，第 \(i\) 行为 \(e_i-c_ie_p\)。\(u\) 是把单位矩阵的第 \(p\) 列换掉所得的矩阵，所以 \(\det u=u_{pp}=a\)。相应的组合是 \(a\Phi_p\) 与 \(\Phi_i-c_i\Phi_p\)，都在 \(M\) 中，在 \(\lambda\) 下的值分别是 \(a\lambda(\Phi_p)\in aO\) 与 \(0\)。

(b) 先证赋值整环上的 Smith 标准形（主理想整环上的情形见 [[smith-normal-form]]）：\(A=gDg'\)，\(g,g'\in\mathrm{GL}_I(O)\)，\(D=\operatorname{diag}(d_j)\)。若 \(A=0\)，取 \(D=0\)。否则取一个赋值最小的元素，它整除 \(A\) 的所有元素；用置换把它移到左上角，再用初等行列变换消去第一行与第一列的其余元素，然后对右下角的块归纳。令 \(\lambda_j(x)\) 为 \(g^{-1}x\) 的第 \(j\) 个坐标，对 \(J\subseteq I\) 令 \(S_J=\{x\in O^I:\lambda_j(x)\in d_jO,\ j\in J\}\)。由 (a)，\(S_{J\cup\{j\}}=S_J\cap\lambda_j^{-1}(d_jO)\) 在 \(S_J\) 中的余长整除 \(d_j\)；由引理 3 (b)，\(S_I\) 在 \(O^I\) 中的余长整除 \(\prod_jd_j\)。若 \(x\in S_I\)，则 \(g^{-1}x=Dw\)，\(x=gDw=A\,g'^{-1}w\)，所以 \(S_I\subseteq L\)。最后 \(\prod_jd_j=\det A/(\det g\det g')\) 整除 \(\det A\)，从而整除 \(z\)；由引理 3 (a)(b) 得结论。

(c) 对 \(A=a\cdot1_I\) 用 (b)。

(d) 设 \(\mu\colon O^s\to V\)，\((x_v)\mapsto\sum_vx_vv\)。由 (c)，\(zO^s\) 在 \(O^s\) 中的余长整除 \(z^{|s|}\)。对 \(g=\mu\)、\(M'=N+\operatorname{span}_O(s)\)、\(N'=N+zV\) 用引理 3 (d)：\(M'\subseteq\mu(O^s)+N'\)，且 \(\mu(zO^s)\subseteq zV\subseteq N'\)。\(\blacksquare\)

*定理 5 的证明。* (a) 设 \(\Phi_1,\dots,\Phi_n\) 生成 \(M\)，\(u\) 满足 \(\det u\mid z\) 且 \(\sum_ku_{ik}\Phi_k\in N\)。由 Smith 标准形，\(u=QDP\)，\(Q,P\) 可逆，\(D=\operatorname{diag}(a_j)\)。令 \(\Psi=P\Phi\)，即 \(\Psi_i=\sum_kP_{ik}\Phi_k\)；它们也生成 \(M\)。由于 \(D\Psi=Q^{-1}(u\Phi)\) 的每个分量是 \(N\) 中元素的 \(O\) 线性组合，\(a_j\Psi_j\in N\)。所以 \((x_j)\mapsto\sum_jx_j\Psi_j\bmod N\) 给出 \(\bigoplus_jO/a_jO\) 到 \((M+N)/N\cong M/(M\cap N)\) 的满射，于是长度至多为 \(\sum_jv(a_j)=v\bigl(\prod_ja_j\bigr)\le v(z)\)，因为 \(\prod_ja_j\) 与 \(\det u\) 只差一个单位。

(b) 对 \(N=f(M)+p^nM\subseteq M\) 与 \(z=p^l\) 用 (a)。\(\blacksquare\)

## 例子

*离散的情形。* 设 \(O=\mathbb Z_{(p)}\)，\(M=O^2\)，
\[
A=\begin{pmatrix}p&1\\0&p\end{pmatrix},\qquad N=AO^2 ,
\]
\(\det A=p^2\)。对族 \(e_1,e_2\)，取 \(u\) 的两行为 \(A\) 的两列 \((p,0)\) 与 \((1,p)\)，则 \(\sum_ku_{ik}e_k\) 就是这两列，属于 \(N\)，\(\det u=p^2\)；定理 4 (b) 对一切族给出同样的结论。\(A\) 的元素 \(1\) 是单位，所以 \(A\) 的 Smith 标准形是 \(\operatorname{diag}(1,p^2)\)，\(O^2/N\cong O/p^2O\) 的长度是 \(2=v(p^2)\)：定理 5 (a) 在这里取等号，因此 \(N\) 在 \(M\) 中的余长不整除 \(p\)。

*不离散的情形。* 设 \(\iota\mid\ell\) 是素位，\(O=\mathcal O_\iota\) 是在 \(\iota\) 处整的复数之环（[[product-formula]]）。正实数 \(\sqrt\ell\) 满足 \(|\sqrt\ell|_\iota=\ell^{-1/2}\)。令 \(M=O\)，\(N=\sqrt\ell\,O\)。由定理 4 (c)，\(N\) 在 \(M\) 中的余长整除 \(\sqrt\ell\)。另一方面，对有理数 \(0<r<\tfrac12\)，理想 \(\{x:|x|_\iota\le\ell^{-r}\}\) 都在 \(N\) 与 \(M\) 之间，并随 \(r\) 严格递减（\(\ell^r\) 属于第 \(r\) 个而不属于更大的 \(r\) 对应的那个），所以 \(M/N\) 的长度是无穷。长度在这里不提供信息，余长却记下了“赋值 \(\tfrac12\)”。

## 在本问题中的作用

在证明路线里，\(O\) 是 \(\mathcal O_\iota\)，它的赋值不离散，所以用余长代替长度。一族目标形式的指标由同一类矩阵定义，余长的界直接变成指标的界（[[twist-for-each-prime]] 的引理 8 (c)）。定理 A (b) 就是这样得到的：在每个素位 \(\iota\mid\ell\) 处，整源形式中像为整目标形式的那些构成一个余长整除 \(\ell^j\) 的子模，\(j\) 至多为源空间的维数乘以 \(\ell\) 处允许的损失；引理 3 (c)(d) 把这个余长从源一侧搬到目标一侧（[[main-inequality]]，[[proof-of-theorem-a]]）。定义 2、引理 3 (e)(f) 与定理 4 用于上界一侧的可除性估计，那里要控制 Hecke 算子的像的余长；定理 5 (b) 给出用长度写出的形式（[[elementary-divisor-theorem]]）。

## 出处

- Lean，在提交 `72fead10` 处对照，文件 `New/Reduction/Lattices/Colength.lean`：`New.ColengthDvd`（定义 1）；`New.IsOntoUpToColength`（定义 2）；`New.ColengthDvd.of_le` 与 `New.ColengthDvd.of_dvd`（引理 3 (a)）、`New.ColengthDvd.trans`（(b)）、`New.ColengthDvd.comap`（(c)）、`New.ColengthDvd.map`（(d)）、`New.ColengthDvd.comp`（(e)）、`New.IsOntoUpToColength.prod`（(f)）；`New.colengthDvd_inf_comap_span`（定理 4 (a)）、`New.ColengthDvd.of_det_dvd`（(b)，代码对赋值环用 Smith 标准形）、`New.colengthDvd_top_smul_top`（(c)）、`New.colengthDvd_sup_span`（(d)）；`New.ColengthDvd.relLength_le`（定理 5 (a)，\(M/(M\cap N)\) 的长度在代码中是 `relLength M N`）与 `New.IsOntoUpToColength.exists_relLength_le`（(b)）。定义 2 中的整数 \(l\) 在代码中是自然数。
- 用到这些结果的文件：`New/Reduction/Lattices/TwistedLattice.lean`（`New.TwistedLattice.indexLe_of_colengthDvd`）、`New/Reduction/ShortAndEnough.lean`（`New.Data.indexLe_of_mem_image_normalizedPoincare`，定理 A (b)），以及 `New/UpperBound/Divisibility/` 与 `New/UpperBound/ElementaryDivisors/ElementaryDivisorTheorem.lean` 中的可除性与初等因子估计；后者的文件头写明，因为系数环不必离散，用余长代替长度。
- Liu，*The Rhythm of Primes*，§7.2，定义 7.5 与引理 7.6，第 25 页；§7.3，引理 7.9 (c)，第 26 页；§19 开头（模 \(p^j\) 满射到余长以内），第 123 页。
- I. Kaplansky，*Elementary divisors and modules*，Trans. Amer. Math. Soc. 66（1949）（赋值环上矩阵的对角化）。
