## 内容

这是一个有限域上的设想：用一个确定的符号代替上同调，证明特征和的 Weil 界。它由一个初等的恒等式 \(qN=M^k+R\)、一个初等的估计与一个没有证明的符号陈述组成。下面依次写出这三部分，再说明有限的 \(k\) 能得到什么。

### 恒等式

设 \(q\) 是奇素数幂，\(f\in\mathbb F_q[x]\) 无平方因子、次数 \(d\) 为奇数，\(\chi\) 是 \(\mathbb F_q^\times\) 的二次特征（\(\chi(0)=0\)），\(t(x)=\chi(f(x))\)，\(e_q\) 是 \(\mathbb F_q\) 上一个非平凡的加法特征。\(M=\sum_xt(x)\) 是要估计的特征和，曲线 \(y^2=f(x)\) 的仿射点数是 \(q+M\)。取 \(k\ge2\)，系数 \(c=(c_1,\dots,c_{k-1})\in(\mathbb F_q^\times)^{k-1}\)，以及**路径二次型**（path quadric）
\[
Q_c(x_1,\dots,x_k)=c_1x_1x_2+c_2x_2x_3+\cdots+c_{k-1}x_{k-1}x_k ,
\]
它的变量排成一条路径，相邻的两个相乘。令
\[
S(h)=\sum_{x\in\mathbb F_q^k}t(x_1)\cdots t(x_k)\,e_q\bigl(hQ_c(x)\bigr),\qquad N=\sum_{Q_c(x)=0}t(x_1)\cdots t(x_k).
\]
对 \(h\) 求和，由 \(\sum_he_q(hQ)=q\cdot[Q=0]\) 得 \(\sum_hS(h)=qN\)；而 \(S(0)=M^k\)。所以
\[
qN=M^k+R,\qquad R=\sum_{h\neq0}S(h).
\]
这是正交性，没有任何深的内容 {{status:classical}}。

### 迭代 Parseval

对 \(h\neq0\) 与 \(a\in\mathbb F_q^\times\)，令 \(A_au(y)=\sum_xu(x)\,e_q(axy)\)，\(u_1=t\)，\(u_{i+1}=t\cdot A_{hc_i}u_i\)。按 \(x_1,x_2,\dots\) 的顺序逐个求和，\(S(h)=\sum_yt(y)\,(A_{hc_{k-1}}u_{k-1})(y)\)。每个 \(A_a/\sqrt q\) 是 \(\ell^2(\mathbb F_q)\) 上的酉算子（Parseval），乘以 \(t\) 的算子的范数不超过 1，而 \(\|t\|_2^2=q-r\)，\(r\) 是 \(f\) 在 \(\mathbb F_q\) 中的根数。由 Cauchy–Schwarz 不等式，\(|S(h)|\le\|t\|_2\,q^{1/2}\|u_{k-1}\|_2\le\|t\|_2^2\,q^{(k-1)/2}\)，所以
\[
|S(h)|\le(q-r)\,q^{(k-1)/2},\qquad |R|<q^{(k+3)/2}.
\]
这一步同样是初等的 {{status:classical}}。

### 符号陈述与它的推论

在 \(\mathbb F_{q^n}\) 上做同样的事，三个量都是 Frobenius 特征值的幂和：\(M_n=-\sum_{j=1}^{2g}\alpha_j^n\)，\(g=\tfrac{d-1}2\)，于是 \(M_n^k\) 中含有 \((-1)^k\alpha^{kn}\)，\(\alpha\) 是模最大的特征值；\(N_n\) 是二次锥 \(\{Q_c=0\}\) 上一个层的 Frobenius 迹之和。需要的陈述是：对适当的系数 \(c\)，这个层的紧支上同调只在中间维数非零，因而 \(N_n\) 的各项有确定的符号，与 \(M_n^k\) 中最大项的符号相反，二者不能相消。

若这个陈述成立，\(\alpha^{kn}\) 留在 \(R_n=q^nN_n-M_n^k\) 中，而 \(|R_n|<q^{n(k+3)/2}\) 对一切 \(n\) 成立；与 [[bombieri-stepanov]] 末尾同样的幂级数论证给出 \(|\alpha|^k\le q^{(k+3)/2}\)，即
\[
|\alpha|\le q^{\frac12+\frac3{2k}} .
\]
令 \(k\to\infty\) 得 \(|\alpha|\le\sqrt q\)。用 \(k\) 次张量幂把误差的指数压到 \(\tfrac12\)，与 Deligne 的张量幂技巧同一类型。

符号陈述在 \(k\ge4\) 时没有证明。它不能对一切系数成立：\(k=4\) 且 \(c_1+c_2+c_3=0\) 时它不成立。证明这类上同调只在中间维数非零的通常办法要用到权的理论，也就是 Weil 型的纯性，用在这里就是循环论证。

## 例子

取 \(f=x^3+x+1\)，全部系数 \(c_i=1\)。\(p=13\)，\(k=4\)：\(M=4\)，\(N=4\)，\(R=13\cdot4-4^4=-204\)；\(\max_{h\neq0}|S(h)|\approx357.8\)，不超过 \((p-r)p^{3/2}=12\cdot13^{3/2}\approx562.5\)（\(f\) 在 \(\mathbb F_{13}\) 中有一个根）。\(p=11\)，\(k=3\)：\(M=2\)，\(N=1\)，\(R=11-8=3\)，\(\max|S(h)|\approx45.6\le110\)。

这些数也说明有限的 \(k\) 能得到什么。指数 \(\tfrac12+\tfrac3{2k}\) 在 \(k=3\) 时是 1，与平凡界 \(|\alpha|\le q\) 相同；\(k=4\) 时是 \(\tfrac78\)；要接近 \(\tfrac12\)，\(k\) 必须趋于无穷，而那一步需要的正是没有证明的符号陈述。计算核对的只是恒等式与 Parseval 界，不涉及符号陈述，见[计算一栏](#/computations?at=toy-finite-field)。

## 在本问题中的作用

这一想法不在路线的最终论证中，它是路线早期的模型之一：左边的确定符号被看作函数域上的全纯性或自守性，而路线后来在数域上寻找的是一个“天然自守的行列式”，由此转向 theta 提升（[[stepanov-determinant-idea]]、[[iterated-lifts-multiplicity-idea]]）。符号在最终论证中仍然起作用，只是换了位置：[[windowed-landau-criterion]] 只需要单侧的界，实极点处留数的符号代替了双侧估计。函数域上的已知证明见 [[weil-conjectures]] 与 [[weil-bound-character-sums]]。

## 出处

- alpoge-remark 第 3 页，时间线第 3 条（2026-10-19 起）与脚注 3：恒等式 \(qN=M^k+R\)、路径二次型与“左边有确定的符号”；第 2 页（“sign-only proof of Weil and Deligne”）。
- paper-rubinstein-zeta §I.9（第 3 条在代码中没有痕迹）；paper-jaswal-zenodo §7 Table 3（只找到不带权的点数恒等式）。
- Devin Watson，rh-weil-bound-toy，https://github.com/DevinWatson/rh-weil-bound-toy（2026-11-20 至 11-22）：恒等式与 Parseval 界的 Lean 证明；符号陈述在 \(k\ge4\) 时缺少证明、在 \(c_1+c_2+c_3=0\) 时不成立的报告（未经本书核对）。
- paper-hexagon-deligne：声称借助 étale 上同调与一个弱 Lefschetz 定理补上符号陈述的短文，AI 生成，未经人审阅；是否用到权的理论尚无人判断。
- Deligne 1974（张量幂技巧与权）。
- 数值见计算 toy-finite-field 第 2b 部分。
