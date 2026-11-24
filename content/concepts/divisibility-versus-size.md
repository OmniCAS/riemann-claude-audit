## 内容

上一节的四个证明都用同一个不等式。它有三种形式：整数、数域中的代数整数、格之间的映射。

命题 1（整数）。设 \(\Delta\) 是非零整数，对一个素数集合中的每个 \(p\)，\(p^{e_p}\) 整除 \(\Delta\)。则
\[
\sum_pe_p\log p\le\log|\Delta| .
\]
证明：\(\prod_pp^{e_p}\) 整除 \(\Delta\)，而非零整数的绝对值不小于它的任一正因子。

命题 2（数域）。设 \(K\) 是 \(n_K\) 次数域，\(\alpha\in\mathcal O_K\) 非零，对一组素理想 \(\mathfrak p\)，\(v_{\mathfrak p}(\alpha)\ge e_{\mathfrak p}\)。则
\[
\sum_{\mathfrak p}e_{\mathfrak p}\log N\mathfrak p\le\log|N_{K/\mathbb Q}(\alpha)|=\sum_{\sigma\colon K\to\mathbb C}\log|\sigma(\alpha)|\le n_K\log\max_\sigma|\sigma(\alpha)| .
\]
证明：理想 \((\alpha)=\prod\mathfrak p^{v_{\mathfrak p}(\alpha)}\)，它的范数 \(|N_{K/\mathbb Q}(\alpha)|\) 是正整数，等于 \(\prod N\mathfrak p^{v_{\mathfrak p}(\alpha)}\)，至少是 \(\prod N\mathfrak p^{e_{\mathfrak p}}\)。用乘积公式 \(\sum_vn_v\log|\alpha|_v=0\) 来说：有限位上的赋值是负的贡献，阿基米德位上的绝对值必须把它们补回来，所以一个在有限位处高度可除的非零代数整数，它在某个阿基米德位上不能小。

命题 3（格）。设 \(T\colon L\to M\) 是同秩 Euclid 格之间的单射，\(D\) 是正整数，\(T(L)\subset D\cdot M\)。则
\[
\log D\le\log\|T\|+\widehat\mu_{\max}(M)-\widehat\mu(L),
\]
其中 \(\widehat\mu=\widehat\deg/\operatorname{rk}\) 是斜率，\(\widehat\mu_{\max}\) 是子格斜率的最大值（[[arakelov-slope]]）。取 \(L=M=\mathbb Z\)，\(T\) 为乘以 \(\Delta\)，就回到命题 1。证明是比较体积，见 [[bost-slope-inequality]]；在数域上，有限位的可除性进入映射的高度。

三个不等式都只有一个方向：它们给出可除性的上界，从而给出素数和的上界。

### 为什么只有常数精度

对 \(\Delta=n!\)，命题 1 的两边都能精确写出。由 Legendre 公式 \(v_p(n!)=\sum_{i\ge1}\lfloor n/p^i\rfloor\)，
\[
\log n!=\sum_{r\le n}\Lambda(r)\Bigl\lfloor\frac nr\Bigr\rfloor .
\]
左边是 \(n\log n-n+O(\log n)\)。若没有取整，右边是 \(n\sum_{r\le n}\Lambda(r)/r\)，除了主项就是平滑和 \(G(n)\) 加上 \(\psi(n)\)（[[smoothed-chebyshev-functions]]）。取整的代价 \(\sum_{r\le n}\Lambda(r)\{n/r\}\) 介于 \(0\) 与 \(\psi(n)\) 之间，由素数定理等于 \((1-\gamma+o(1))n\)：和 \(-n\) 这一项一样大。所以这个恒等式只在 \(n\) 的精度上决定 \(\psi(n)\)，关于 \(\psi(n)-n\) 的信息全部丢在小数部分里；这就是 Chebyshev 的方法只给出 \(c_1n\le\psi(n)\le c_2n\) 的原因。要越过这个障碍，在尺度 \(x\) 上检验素数时，“整数” \(\Delta\) 需要平滑的指数、精确到线性项的 \(x^{-1/2}\) 倍的大小，以及与全部素数相联系的一组素数，这三条见 [[stepanov-determinant-idea]]。

## 例子

命题 1 中小的非零整数是关键。取 \(\sqrt2\) 的极小多项式 \(P(X)=X^2-2\)。对分数 \(p/q\)，\(q^2P(p/q)=p^2-2q^2\) 是非零整数，所以 \(|p^2-2q^2|\ge1\)；又 \(|P(p/q)|=|\tfrac pq-\sqrt2|\,|\tfrac pq+\sqrt2|\)，于是当 \(|\tfrac pq-\sqrt2|\le1\) 时
\[
\Bigl|\sqrt2-\frac pq\Bigr|\ge\frac1{(2\sqrt2+1)\,q^2} .
\]
这是 Liouville 定理在 \(d=2\) 时的情形。取 \(p/q=99/70\)：\(99^2-2\cdot70^2=9801-9800=1\)，整数已经小到不能再小；\(|\sqrt2-\tfrac{99}{70}|\approx7.22\times10^{-5}\)，下界是 \(1/(3.828\cdot4900)\approx5.33\times10^{-5}\)。

命题 2 的例子：在 \(\mathbb Z[i]\) 中，\(7+i=-i(1+i)(2+i)^2\)，所以 \(7+i\) 被 \((1+i)\) 与 \((2+i)^2\) 整除，\(\log2+2\log5=\log50=\log N(7+i)\)，等号成立；\(\max_\sigma|\sigma(7+i)|=\sqrt{50}\)，\(n_K\log\sqrt{50}=\log50\)，也取等号。只用到一部分素因子时不等式是严格的。

## 在本问题中的作用

这条路线中的上界都是这种形式：可除性一侧是惰性素数处的指数，大小一侧是格的高度与协体积。[链的记账](#/book/part-chain)中的不等式 (A1) 说惰性素数上的和不超过提升链在有限位处的总可除性，(A3) 是命题 3 在一族格映射上的平均形式，(A4) 给出大小一侧的上界（[[seven-inequalities]]、[[frame-theorem]]）；乘积公式迫使有限位的增益不超过阿基米德一侧的大小。在超越数论里，Siegel 的辅助函数方法也是这个比较：构造一个在许多点消失的整系数多项式，它产生的非零代数数既高度可除又不能太小（[[bost-method-transcendence]]）。这种论证相当于只有一阶消失的 Stepanov 方法（[[stepanov-method]]）；这条路线声称沿一条 theta 提升链把消失阶提高到 \(m\)。

## 出处

- Legendre 1808；Liouville 1844；Chebyshev 1852。
- Neukirch 1999，《Algebraic Number Theory》（乘积公式与理想的范数）。
- paper-rubinstein-zeta §I.2（(I.6)、(I.7) 与 (W1)–(W3)）与 §I.7 的 (I.32)；paper-adriazola-route §3.2–§3.3。
