## 定义

设 \(K/\mathbb Q\) 是 Galois 扩张，\(G=\operatorname{Gal}(K/\mathbb Q)\)，\(\mathfrak p\) 是素数 \(p\) 上的素理想，剩余域 \(k(\mathfrak p)=\mathcal O_K/\mathfrak p\cong\mathbb F_{p^f}\)（[[prime-splitting-ramification]]）。\(\mathfrak p\) 的**分解群**（decomposition group）是稳定子
\[
D_{\mathfrak p}=\{\sigma\in G:\sigma(\mathfrak p)=\mathfrak p\}.
\]
\(D_{\mathfrak p}\) 中的元素诱导剩余域的自同构，得到同态 \(D_{\mathfrak p}\to\operatorname{Gal}(k(\mathfrak p)/\mathbb F_p)\)，它的核
\[
I_{\mathfrak p}=\{\sigma\in D_{\mathfrak p}:\sigma(x)\equiv x\pmod{\mathfrak p}\ \text{对一切}\ x\in\mathcal O_K\}
\]
称为**惯性群**（inertia group）。

命题。(a) \(|D_{\mathfrak p}|=ef\)，\(|I_{\mathfrak p}|=e\)，并且 \(D_{\mathfrak p}\to\operatorname{Gal}(k(\mathfrak p)/\mathbb F_p)\) 是满射。于是有正合列 \(1\to I_{\mathfrak p}\to D_{\mathfrak p}\to\operatorname{Gal}(k(\mathfrak p)/\mathbb F_p)\to1\)，右端是由 \(x\mapsto x^p\) 生成的 \(f\) 阶循环群。

(b) \(D_{\sigma\mathfrak p}=\sigma D_{\mathfrak p}\sigma^{-1}\)，\(I_{\sigma\mathfrak p}=\sigma I_{\mathfrak p}\sigma^{-1}\)。

(c) 若 \(p\) 不分歧，则有唯一的 \(\operatorname{Frob}_{\mathfrak p}\in D_{\mathfrak p}\) 使 \(\operatorname{Frob}_{\mathfrak p}(x)\equiv x^p\pmod{\mathfrak p}\) 对一切 \(x\in\mathcal O_K\) 成立，称为 **Frobenius 元**；它的阶是 \(f\)，\(\operatorname{Frob}_{\sigma\mathfrak p}=\sigma\operatorname{Frob}_{\mathfrak p}\sigma^{-1}\)。所以 \(p\) 决定一个共轭类，\(G\) 交换时决定一个元素 \(\operatorname{Frob}_p\)。对子群 \(\Delta\subset G\)，不分歧的 \(p\) 在 \(K^\Delta\) 中完全分裂当且仅当 \(\operatorname{Frob}_p\) 的共轭类含于 \(\Delta\)。

(d)（惯性陪集上的平均）设 \(G\) 交换，\(\psi\) 是 \(G\) 的特征，\(\sigma_p\in D_p\) 是 Frobenius 在 \(D_p/I_p\) 中的任一提升。则
\[
\frac1{|I_p|}\sum_{h\in I_p}\psi(\sigma_p^ih)=\begin{cases}\psi(\sigma_p)^i,&\psi|_{I_p}=1,\\0,&\text{否则}.\end{cases}
\]

## 证明

(a)：由 [[prime-splitting-ramification]] 的命题 (b)，\(G\) 在 \(g\) 个素理想上传递，所以 \(|D_{\mathfrak p}|=n/g=ef\)。满射：取 \(\theta\in\mathcal O_K\)，使 \(\bar\theta\) 生成循环群 \(k(\mathfrak p)^\times\)（特别地 \(\bar\theta\neq0\)），并且（中国剩余定理）\(\theta\in\sigma^{-1}(\mathfrak p)\) 对一切 \(\sigma\notin D_{\mathfrak p}\)。多项式 \(P(X)=\prod_{\sigma\in G}(X-\sigma\theta)\) 有整系数，\(\bar\theta^p\) 是 \(\bar P\) 的根，所以 \(\bar\theta^p\equiv\sigma(\theta)\pmod{\mathfrak p}\) 对某个 \(\sigma\)。若 \(\sigma\notin D_{\mathfrak p}\)，则 \(\sigma\theta\in\mathfrak p\)，\(\bar\theta^p=0\)，不可能。所以这个 \(\sigma\in D_{\mathfrak p}\) 映到 \(x\mapsto x^p\)，像是整个循环群，\(|I_{\mathfrak p}|=ef/f=e\)。(b) 直接验证。(c)：\(e=1\) 时 \(I_{\mathfrak p}\) 平凡，\(D_{\mathfrak p}\) 同构于剩余域的 Galois 群；\(p\) 在 \(K^\Delta\) 中的分解由 \(\Delta\) 在 \(G/D_{\mathfrak p}\) 上的作用读出，细节见出处所列的教材。(d)：\(h\mapsto\psi(h)\) 是 \(I_p\) 的特征，它在 \(I_p\) 上的和是 \(|I_p|\) 或 \(0\)（[[character-orthogonality]]）。∎

## 例子

\(K=\mathbb Q(\sqrt{-3},\sqrt{-23})\)，\(G\cong\{\pm1\}^2\)，一个元素记作它在 \(\sqrt{-3}\) 与 \(\sqrt{-23}\) 上的符号 \((s_1,s_2)\)。对 \(p\nmid2\cdot3\cdot23\)，\(\operatorname{Frob}_p\) 在 \(\sqrt{-3}\) 上的作用是 \(\chi_{-3}(p)=(p/3)\)，在 \(\sqrt{-23}\) 上是 \(\chi_{-23}(p)=(p/23)\)（[[quadratic-reciprocity]]）。于是 \(\operatorname{Frob}_{13}=(1,1)\)，\(13\) 完全分裂；\(\operatorname{Frob}_{7}=(1,-1)\)；\(\operatorname{Frob}_5=\operatorname{Frob}_{11}=\operatorname{Frob}_{17}=(-1,-1)\) 是复共轭。素数 \(2\) 在 \(K\) 中不分歧（\(-3\equiv-23\equiv1\pmod4\)），\(\operatorname{Frob}_2=(-1,1)\)，因为 \(-3\equiv5\)、\(-23\equiv1\pmod8\)。

分歧素数：\(I_{23}=\{(1,\pm1)\}\)，即 \(\operatorname{Gal}(K/\mathbb Q(\sqrt{-3}))\)；\(23\) 在 \(\mathbb Q(\sqrt{-3})\) 中惯性，所以 \(D_{23}=G\)，\(f=2\)，Frobenius 模 \(I_{23}\) 在 \(\sqrt{-3}\) 上取 \(-1\)。由 (d)，特征 \(\psi(s_1,s_2)=s_1\) 在 \(I_{23}\) 上平凡，平均值是 \(-1=\chi_{-3}(23)\)；\(\psi=s_2\) 与 \(\psi=s_1s_2\) 在 \(I_{23}\) 上不平凡，平均值是 \(0=\chi_{-23}(23)=\chi_{69}(23)\)。平均值恰好就是相应本原 Dirichlet 特征的值。

## 在本问题中的作用

宿主域 \(E\) 是交换数域，Galois 群写成 \(\{\pm1\}^2\times H\)。取定一个嵌入 \(E\to\mathbb C\) 后，\(E\) 的嵌入与群元素一一对应；固定 \(\sqrt{-d}\) 的元素组成指数为 \(2\) 的子群 \(\Phi\)，它是一个 CM 型，\(E\) 的复位与 \(\Phi\) 的元素一一对应（[[host]]）。对 \(p\neq d\)，\(p\) 在 \(\mathbb Q(\sqrt{-d})\) 中不分歧，\(\sigma_p\) 在 \(\mathbb Q(\sqrt{-d})\) 上的限制就是那里的 Frobenius，所以 \(\sigma_p^i\notin\Phi\) 当且仅当 \(p\) 在 \(\mathbb Q(\sqrt{-d})\) 中惯性且 \(i\) 为奇数；这时素数幂 \(p^i\) 遇到的位由 \(\sigma_p^i\) 决定（[[balance-identity]]）。路线对每个素数只用惯性群 \(I_p\) 与一个 Frobenius 提升 \(\sigma_p\)，并要求有一个含 \(2\) 与 \(q\) 的有限素数集 \(S\)，使 \(S\cup\{d\}\) 以外的素数处 \(I_p\) 平凡，\(I_d\) 是 \(2\) 阶群，而 \(p\in S\) 时 \(I_p\) 与 \(\sigma_p\) 都在 \(\Phi\) 中，也就是说 \(S\) 中的素数在 \(\mathbb Q(\sqrt{-d})\) 中分裂。超出量恒等式中对 \(\psi(p^i)\) 的定义正是 (d) 的平均；由特征的正交性，\(\sum_\psi\overline{\psi(g)}\psi(p^i)\) 只在 \(g\) 落在陪集 \(\sigma_p^iI_p\) 中时非零。无限扩张的分解群与惯性群出现在 Galois 表示一侧（[[absolute-galois-group]]）。

## 出处

- Neukirch 1999；Marcus 1977；Serre 1979（分解群、惯性群、Frobenius 元，正合列与满射的证明）。
- paper-adriazola-route §7.3（超出量恒等式：\(\psi(p^i)\) 定义为惯性陪集上的平均，\(I_d\) 为二阶群，\(p\in S\) 时陪集落在 \(\Phi\) 中）。
- alpoge-lean-archive：`src/Formalism/SizeWindowBrackets/FirstPrimeNeSecondPrime.lean`（`ArithData`、`HostFacts`、`cosetMean`、`primVal`）；`src/Development/AutomorphicArithmetic/DedekindLFunctions/SplitInertia.lean`（`HostFactsS`）。
