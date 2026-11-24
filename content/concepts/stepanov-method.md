## 内容

**Stepanov 方法**（Stepanov's method）用一个辅助多项式数有限域上方程的解：让它在每个要数的点处消失到高阶 \(M\)，再与它的次数比较。消失阶越高，每个点“占用”的次数越多，点数的上界越好；代价是构造这样的多项式需要更多的系数，次数随之增大。两者在 \(M\approx\sqrt p\) 处平衡，误差于是是平方根大小。下面对超椭圆曲线 \(y^2=f(x)\) 给出完整的论证；一般曲线的形式见下一节 [[bombieri-stepanov]]。

设 \(p\) 是奇素数，\(f\in\mathbb F_p[X]\) 的次数为 \(d\ge1\)，并且 \(f\) 不是 \(a\,h(X)^2\)（\(a\in\mathbb F_p\)，\(h\in\mathbb F_p[X]\)）的形式。令 \(c=\tfrac{p-1}2\)，\(g=f^c\)。由 Euler 判别法，当 \(f(x)\neq0\) 时，\(f(x)\) 是平方当且仅当 \(g(x)=1\)。记
\[
S_f=\{x\in\mathbb F_p:\ f(x)\ \text{是非零平方}\},\qquad N=\#\{(x,y)\in\mathbb F_p^2:\ y^2=f(x)\}.
\]

定理 1（Stepanov）。若 \(p\ge16d^2\)，则 \(\#S_f<\tfrac p2+\tfrac32(d+1)\sqrt p\)，并且 \(|N-p|<3(d+1)\sqrt p+d\)。

误差的指数 \(\tfrac12\) 不能改进：椭圆曲线的 \(|a_p|\) 可以接近 \(2\sqrt p\)（[[hasse-weil-bound]]）。常数不如 Weil 的界 \(|N-p|\le(d-1)\sqrt p\)（\(f\) 无平方因子时，[[weil-bound-character-sums]]），但证明只用多项式的初等性质。

## 证明

取正整数 \(M,K,J\)，满足

(i) \(2(K-1)+d<p\)；(ii) \(M\le c\)；(iii) \(J(2K-M)>M(K-1)+\tfrac12(d-1)M(M-1)\)。

辅助多项式取
\[
F(X)=\sum_{j=0}^{J-1}\bigl(r_j(X)+s_j(X)\,g(X)\bigr)X^{jp},\qquad \deg r_j,\ \deg s_j<K .
\]

### 第一步：\(F\) 不为零

引理 1。在 (i) 下，若 \(F=0\)，则所有 \(r_j,s_j\) 都是零。

证明。记 \(R=\sum_jr_jX^{jp}\)，\(S=\sum_js_jX^{jp}\)。由 \(R=-gS\) 与 \(g^2=f^{p-1}\) 得 \(fR^2=f^pS^2\)，而 \(f\) 的系数在 \(\mathbb F_p\) 中，所以 \(f^p=f(X^p)\)。令 \(r(X,Y)=\sum_jr_j(X)Y^j\)，\(s(X,Y)=\sum_js_j(X)Y^j\)，以及
\[
A(X,Y)=f(X)\,r(X,Y)^2-f(Y)\,s(X,Y)^2 .
\]
则 \(A(X,X^p)=0\)。\(A\) 关于 \(X\) 的次数至多 \(d+2(K-1)<p\)，而 \(i<p\) 时单项式 \(X^iY^j\) 被代成互不相同的 \(X^{i+jp}\)，所以 \(A=0\)，即 \(f(X)r^2=f(Y)s^2\)。因为 \(f\) 不是常数乘平方，有一个不可约多项式 \(\pi(X)\) 在 \(f\) 中的重数是奇数。在唯一分解整环 \(\mathbb F_p[X,Y]\) 中，\(\pi(X)\) 仍不可约，且不整除 \(f(Y)\)。若 \(r\neq0\)，左边被 \(\pi\) 整除的次数是奇数，右边是偶数，矛盾；所以 \(r=0\)，从而 \(s=0\)。

### 第二步：导数

记 \(\partial\) 为对 \(X\) 的形式导数。对 \(k\le c\)，归纳可得 \(\partial^kg=f^{c-k}P_k\)，其中 \(P_0=1\)，\(P_{k+1}=(c-k)f'P_k+fP_k'\)，\(\deg P_k\le k(d-1)\)。于是 \(f^k\partial^kg=g\,P_k\)。又 \(\partial(X^{jp})=0\)，由 Leibniz 公式，对 \(k<M\)
\[
f^k\,\partial^kF=\sum_jX^{jp}\bigl(A_{jk}+g\,B_{jk}\bigr),\qquad A_{jk}=f^k\partial^kr_j,\quad B_{jk}=\sum_{i=0}^k\binom ki f^{k-i}(\partial^{k-i}s_j)P_i ,
\]
\(A_{jk},B_{jk}\) 的次数至多 \(K-1+k(d-1)\)，系数是 \(r_j,s_j\) 的系数的线性函数。

### 第三步：在每个点处高阶消失

要求多项式 \(T_k(X)=\sum_jX^j\bigl(A_{jk}+B_{jk}\bigr)\) 对 \(k=0,\dots,M-1\) 恒等于零。这是至多
\[
\sum_{k<M}\bigl(J+K-1+k(d-1)\bigr)=M(J+K-1)+\tfrac12(d-1)M(M-1)
\]
个齐次线性条件，未知数有 \(2JK\) 个；由 (iii)，条件数少于未知数，有非零解，由引理 1，\(F\neq0\)。对 \(x\in S_f\)，\(x^{jp}=x^j\)，\(g(x)=1\)，所以 \(f(x)^k\,\partial^kF(x)=T_k(x)=0\)；又 \(f(x)\neq0\)，故 \(\partial^kF(x)=0\)（\(k<M\)）。因为 \(M\le c<p\)，\(k!\) 在 \(\mathbb F_p\) 中可逆，由 Taylor 展开，\((X-x)^M\) 整除 \(F\)。

### 第四步：零点对次数

\(F\) 在 \(S_f\) 的每个点处至少有 \(M\) 重零点，所以
\[
M\cdot\#S_f\le\deg F\le K-1+cd+(J-1)p .
\]

### 第五步：参数

取 \(M=\lfloor\sqrt p\rfloor\)，\(K=\lfloor\tfrac{p-d+1}2\rfloor\)，\(J\) 为满足 (iii) 的最小整数。由 \(p\ge16d^2\) 得 \(\sqrt p\ge4d\ge4\)，于是 (i)、(ii) 成立，\(M\ge\tfrac34\sqrt p\)，\(2K-M\ge p-d-\sqrt p\ge\tfrac{11}{16}p\)。由 \(J-1\le\bigl(M(K-1)+\tfrac12(d-1)M(M-1)\bigr)/(2K-M)\)，
\[
\frac{(J-1)p}M\le\frac p2+\frac{p\bigl((M-2)+(d-1)(M-1)\bigr)}{2(2K-M)}<\frac p2+\frac{pd(M-1)}{2(2K-M)}<\frac p2+\frac8{11}d\sqrt p ,
\]
而 \((K-1+cd)/M<p(d+1)/(2M)\le\tfrac23(d+1)\sqrt p\)。两项相加，\(\#S_f<\tfrac p2+\bigl(\tfrac8{11}d+\tfrac23(d+1)\bigr)\sqrt p\)；而 \(\tfrac8{11}d<\tfrac56d<\tfrac56(d+1)\)，所以 \(\tfrac8{11}d+\tfrac23(d+1)<\tfrac32(d+1)\)，即 \(\#S_f<\tfrac p2+\tfrac32(d+1)\sqrt p\)。

对 \(N\)：取非平方 \(a\in\mathbb F_p\)，\(af\) 同样满足假设，\(S_{af}\) 是使 \(f(x)\) 为非平方的 \(x\) 的集合。设 \(f\) 在 \(\mathbb F_p\) 中有 \(r\le d\) 个根，则 \(N=2\#S_f+r\)，\(\#S_f+\#S_{af}+r=p\)，所以 \(N-p=\#S_f-\#S_{af}\)。两个集合的大小都小于 \(\tfrac p2+E\)，\(E=\tfrac32(d+1)\sqrt p\)，因而都大于 \(\tfrac p2-E-r\)，于是 \(|N-p|<2E+d\)。

## 直观理解

第三步里起作用的是 Frobenius：在 \(\mathbb F_p\) 的点上 \(X^{jp}\) 与 \(X^j\) 取同样的值，\(g\) 取值 \(1\)，所以 \(F\) 在 \(S_f\) 上的高阶导数由一个次数小得多的多项式 \(T_k\) 决定。消失阶 \(M\) 的代价因而由条件的个数支付，而不由 \(F\) 的次数支付。误差有两项：\(g\) 的次数 \(cd\approx\tfrac{pd}2\) 是一次性的代价，摊到 \(M\) 重零点上是 \(\tfrac{pd}{2M}\)；条件个数中的 \(\tfrac12(d-1)M^2\) 与 \(J\) 中的余量随 \(M\) 增长，约为 \(\tfrac{dM}2\)。前者随 \(M\) 减小，后者随 \(M\) 增大，在 \(M\asymp\sqrt p\) 处平衡。取 \(M=1\) 时没有重数，\(J=1\)，界是 \(K-1+cd\)；当 \(d\ge2\) 时它至少是 \(\tfrac{(d+1)(p-2)}2\)，比平凡的 \(\#S_f\le p\) 还差（\(d=1\) 时它是 \(p-2\)）。

## 例子

取 \(p=101\)，\(f=X^3+X+1\)（\(d=3\)）。这里 \(p<16d^2\)，定理 1 最后的化简不适用，但条件 (i)–(iii) 对 \(M=10\)，\(K=49\)，\(J=7\) 成立。线性条件有 640 个，未知数 686 个；解出的 \(F\) 不为零，次数是 648（第四步的上界是 804），在 \(S_f\) 的 52 个点上都恰好有 10 重零点，合计 520 重。于是 \(\#S_f\le\lfloor648/10\rfloor=64\)，而 \(\tfrac p2=50.5\)。曲线 \(y^2=x^3+x+1\) 在 \(\mathbb F_{101}\) 上有 \(N=104\) 个仿射点。

平衡可以直接看到。对 \(p=10007\)，\(d=3\)，按第五步的方式选取 \(K,J\)，界 \(\bigl(K-1+cd+(J-1)p\bigr)/M\) 减去 \(\tfrac p2\) 再除以 \(\sqrt p\)，在 \(M=2,10,50,100,200,1000\) 处分别是 \(100.0\)、\(20.0\)、\(4.0\)、\(3.0\)、\(4.0\)、\(16.8\)；整数取整使这个函数有小的起伏，最小值 \(2.5\) 在 \(M=80\) 处，与 \(\sqrt p\approx100\) 同一量级。对 \(144<p<20000\) 的 2228 个素数，同一条曲线的 \((\#S_f-\tfrac p2)/\sqrt p\) 至多 \(0.991\)，第四步的界（参数按第五步选取）相应的量至多 \(3.205\)；定理 1 化简后的界对应 \(\tfrac32(d+1)=6\)。这些数由[计算一栏](#/computations?at=stepanov-count)精确算出；点数与 Hasse–Weil 界的大规模对照见[计算一栏](#/computations?at=hasse-weil)。

## 在本问题中的作用

这是有限域上黎曼猜想的一个初等证明的核心，也是这条路线所模仿的模型：按重数数零点，与大小比较，两项误差在平方根处平衡。在[链的记账](#/book/part-chain)中，\(m\) 次 theta 提升的复合在每个惰性素数处的可除性代替了 \(M\) 重零点，记账得到的误差有 \(x/m\) 与 \(m\) 两种形状，在 \(m\approx\sqrt x\) 处平衡（[[seven-inequalities]]、[[iterated-lifts-multiplicity-idea]]）。整数上为什么难以得到重数，见 [[function-field-analogy]]；这一类比在证明的想法中的位置见 [[stepanov-determinant-idea]]。

## 出处

- stepanov-1969（对 \(y^2=f(x)\) 的原始论证；定理 1 中的显式参数与常数是本页按这个论证推出的）；Iwaniec–Kowalski 2004（超椭圆曲线的 Stepanov 方法）；Schmidt 1976，《Equations over Finite Fields: An Elementary Approach》。
- paper-adriazola-route §3.1（Theorem 3.1 与其后关于平衡的讨论）。
- alpoge-remark 第 1 页（路线是 Stepanov 论证的后代，链长 \(\sqrt X\) 模仿重数）。
- 例子中的数由 Python 在 \(\mathbb F_p\) 上精确计算：解线性方程组，构造 \(F\)，用除法逐点核对重数。
