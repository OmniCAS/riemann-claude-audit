## 陈述

沿用[[guinand-weil-explicit-formula|Guinand–Weil 显式公式]]的记号：零点 \(\rho=\tfrac12+i\gamma_\rho\)，检验函数 \(g\) 与 \(h(r)=\int g(u)e^{iru}\,du\)。定义 **Weil 泛函**
\[
W(g)=\sum_\rho h(\gamma_\rho)=h\bigl(\tfrac i2\bigr)+h\bigl(-\tfrac i2\bigr)-g(0)\log\pi+\frac1{2\pi}\int h(r)\frac{\Gamma'}{\Gamma}\Bigl(\frac14+\frac{ir}2\Bigr)dr-2\sum_n\frac{\Lambda(n)}{\sqrt n}g(\log n),
\]
第二个等号就是显式公式，所以 \(W\) 可以只用素数与 \(\Gamma\) 函数来计算。对 \(k\in C_c^\infty(\mathbb R)\) 令 \(\tilde k(u)=\overline{k(-u)}\)，\(\hat k(t)=\int k(u)e^{itu}\,du\)。

**定理（Weil 1952）。** RH 成立，当且仅当对每个 \(k\in C_c^\infty(\mathbb R)\) 都有 \(W(k*\tilde k)\ge0\)。

**“\(\Rightarrow\)”。** \(g=k*\tilde k\) 的变换是 \(h(t)=\hat k(t)\,\overline{\hat k(\bar t)}\)，对实数 \(t\) 就是 \(|\hat k(t)|^2\ge0\)。RH 下每个 \(\gamma_\rho\) 都是实数，所以 \(W(k*\tilde k)=\sum_\rho|\hat k(\gamma_\rho)|^2\ge0\)。

**“\(\Leftarrow\)”的想法。** 若有零点 \(\rho_0=\beta_0+i\gamma_0\)，\(\beta_0\neq\tfrac12\)，则 \(t_0=-i(\rho_0-\tfrac12)\) 不是实数；由函数方程 \(1-\bar\rho_0\) 也是零点，对应 \(\bar t_0\)。这一对的贡献是 \(\hat k(t_0)\overline{\hat k(\bar t_0)}+\hat k(\bar t_0)\overline{\hat k(t_0)}=2\operatorname{Re}\bigl(\hat k(t_0)\overline{\hat k(\bar t_0)}\bigr)\)，不必非负。Weil 证明可以选 \(k\)，使这一对的负贡献压过其余所有零点的贡献，于是 \(W(k*\tilde k)<0\)。

这是经典结果 {{status:classical}}；它把 RH 变成一个关于素数的二次型的正定性，但不提供证明这种正定性的方法。

## 直观理解

\(k\mapsto W(k*\tilde k)\) 是一个 Hermite 二次型。零点一侧，它是 \(\sum_\rho|\hat k(\gamma_\rho)|^2\) 这种平方和，前提是零点都在直线上；一个偏离直线的零点会贡献一个不定的交叉项。素数一侧，它是素数幂上的一个分布与阿基米德项的组合。所以 RH 等价于“由素数定义的某个分布是正定的”。换一种说法：\(\langle k_1,k_2\rangle_W=W(k_1*\tilde k_2)\) 是检验函数空间上的一个 Hermite 形式，RH 下它就是 \(\sum_\rho\hat k_1(\gamma_\rho)\overline{\hat k_2(\gamma_\rho)}\)，即“在零点处取值”的 \(\ell^2\) 内积；判据说这个形式半正定，于是 Cauchy–Schwarz 一类的不等式都自动成立。

**函数域的类比。** 对有限域上的曲线，Weil 证明 RH 的方法是曲面 \(C\times C\) 上相交配对的正性（Castelnuovo 不等式，Hodge 指标定理的特例）；这里的 \(W\) 是这种正性在数域上的猜想中的对应物。第二部讲的是另一条证明曲线情形的路：Stepanov–Bombieri 的初等方法（[[bombieri-stepanov]]、[[weil-conjectures]]）。

## 例子

**一个可以手算的检验函数。** 取 \(k=\mathbf 1_{[-a,a]}\)（不光滑，但可以用光滑函数逼近）。则 \(k*\tilde k=(2a-|u|)_+\) 是三角形，\(\hat k(t)=2\sin(at)/t\)，\(h(t)=4\sin^2(at)/t^2\)。在实轴上它非负，\(h(0)=4a^2=\bigl(\int k\bigr)^2\)。在虚轴上 \(h(\pm\tfrac i2)=16\sinh^2\tfrac a2>0\)：这两项来自极点，是正的。

取 \(a=\tfrac12\log2\)：素数项为零，
\[
W=\underbrace{12\sqrt2-16}_{\approx0.9706}-\underbrace{\log2\log\pi}_{\approx0.7935}+\underbrace{(\text{阿基米德项})}_{\approx-0.0500}\approx0.1271>0 ,
\]
与零点一侧 \(\sum_\rho4\sin^2(a\gamma_\rho)/\gamma_\rho^2\approx0.127\)（前 600 个零点加尾项）相符。正性在这里是可以直接算出来的；困难在于 \(k\) 的支撑变大、素数项进来以后，对一切 \(k\) 同时成立。

## 在本问题中的作用

- **不在最终路线上。** 主线论文的路线用的是带窗口的 Landau 判据：只要一个函数 \(G_\Lambda\) 在一列窗口上的单侧上界（[[windowed-landau-criterion]]），用到的正性只有实零点处留数的符号（[[which-positivity-is-used]]）{{status:paper}}。两者对比：Weil 判据要求对一切检验函数的正性，窗口判据要求一个函数在稀疏区间上的上界；两者都与 RH（对应的 GRH）同等强度（[[window-inequality-strength]]）。
- **公告的时间线。** 第 4 条写“用行列式得到 \(W(1_S)\ge0\)”，并把它解释为重数一的 Stepanov 论证、再自举；第 6 条写由两个区间指示函数 \(1_{(0,1]}\) 与 \(1_{(0,1/X]}\)（后者带一个约 \(X^\eta\) 的系数）组合成的检验函数的 \(W\ge0\) 推出一个“\(>1-\eta\)”的结论。公告没有给出 \(W\) 的规范化，也没有说明这个结论指什么；在已核对的代码中没有找到对应的行列式（[[stepanov-determinant-idea]]、[[timeline-final-grh]]）{{status:unverified}}。

## 常见误区

- **单个检验函数的正性不说明问题。** 对支撑小的 \(k\)，\(W(k*\tilde k)\ge0\) 可以无条件地验证；判据要求的是对一切 \(k\)。
- **\(h\ge0\) 与 \(g\ge0\) 不同。** 要的是 \(h\) 在实轴上非负（\(g\) 是正定函数），不是 \(g\) 本身非负。三角形恰好两者都满足。
- **不是 Landau 型的正性。** Landau 定理用的是系数（或函数）的非负性，Weil 判据用的是二次型的正定性；窗口判据用的是前者的一个弱化。
- **指示函数要小心。** 公告中的 \(W(1_S)\) 用的是不光滑的检验函数；\(W\) 延拓到这类函数需要处理边界处的跳跃，延拓后的正性与原判据是否等价要另行说明。

## 出处

- Weil 1952（Sur les “formules explicites” de la théorie des nombres premiers）：判据与证明。
- Bombieri 2000（Remarks on Weil's quadratic functional in the theory of prime numbers）：二次型的形式与局部正性。
- Iwaniec–Kowalski 2004（*Analytic Number Theory*）：显式公式与正性。
- 公告（alpoge-remark）第 3–4 页，时间线第 4、6 条。
