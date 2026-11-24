## 定义

设 \(L\subset\mathbb R^m\) 是格，\(Q(x)=\tfrac12\,x\cdot x\)，并设 \(Q(L)\subset\mathbb Z\)（偶格）。\(L\) 的 **theta 级数**（theta series）是
\[
\theta_L(\tau)=\sum_{x\in L}q^{Q(x)}=\sum_{n\ge0}r_L(n)\,q^n,\qquad q=e^{2\pi i\tau},\ \tau\in\mathfrak H,
\]
其中 \(r_L(n)=\#\{x\in L:Q(x)=n\}\) 是 \(L\) 表示 \(n\) 的次数。对多项式 \(P\) 还有带权的 theta 级数 \(\theta_{L,P}(\tau)=\sum_{x\in L}P(x)q^{Q(x)}\)。

把系数看成 \(\tau\) 的函数之外，还可以引入向量变量。对 \(w\in\mathbb C^m\) 令
\[
\Theta_L(w)=\sum_{x\in L}\exp\bigl(-\pi\,x\cdot x+2\pi\,x\cdot w\bigr).
\]
它是整函数，并且对 \(\lambda\in L\) 与对偶格中的 \(\mu\in L^\vee\)（[[dual-lattice]]）满足
\[
\Theta_L(w+\lambda)=e^{\pi\lambda\cdot\lambda+2\pi\lambda\cdot w}\,\Theta_L(w),\qquad \Theta_L(w+i\mu)=\Theta_L(w)
\]
（第一式把求和变量换成 \(x-\lambda\) 即得）。所以 \(\Theta_L\) 是复环面 \(\mathbb C^m/(L+iL^\vee)\) 上一个线丛的截面，称为 \(L\) 的 **theta 函数**。它在原点的 Taylor 系数就是带多项式权的 theta 级数在 \(\tau=i\) 处的值：
\[
\partial^\nu\Theta_L(0)=\sum_{x\in L}(2\pi x)^\nu e^{-\pi x\cdot x}.
\]

定理（模性）。设 \(L\) 是秩为 \(m\) 的偶幺模格（\(L=L^\vee\)）。则 \(8\mid m\)，且 \(\theta_L\) 是 \(\mathrm{SL}_2(\mathbb Z)\) 的权 \(m/2\) 模形式（[[modular-forms]]）。一般地，若 \(L\) 是偶格、\(m\) 为偶数、\(N\) 是使 \(N\,Q(L^\vee)\subset\mathbb Z\) 的最小正整数，则 \(\theta_L\in M_{m/2}(\Gamma_0(N),\chi_L)\)，\(\chi_L\) 是判别式 \((-1)^{m/2}\det L\) 的二次特征；若 \(P\) 是 \(d\) 次调和多项式，则 \(\theta_{L,P}\) 的权为 \(m/2+d\)，\(d>0\) 时是尖形式。

## 证明

只证幺模情形的模性。因为 \(Q(L)\subset\mathbb Z\)，\(\theta_L(\tau+1)=\theta_L(\tau)\)。对 \(f(x)=e^{\pi i\tau\,x\cdot x}\)，Fourier 变换是 \(\hat f(\xi)=(-i\tau)^{-m/2}e^{\pi i(-1/\tau)\xi\cdot\xi}\)。Poisson 求和公式 \(\sum_{x\in L}f(x)=\operatorname{covol}(L)^{-1}\sum_{\xi\in L^\vee}\hat f(\xi)\) 在 \(L=L^\vee\)、协体积为 \(1\) 时给出
\[
\theta_L(-1/\tau)=(-i\tau)^{m/2}\,\theta_L(\tau).
\]
若 \(8\mid m\)，则 \((-i)^{m/2}=1\)，而 \(\tau\mapsto\tau+1\) 与 \(\tau\mapsto-1/\tau\) 生成 \(\mathrm{SL}_2(\mathbb Z)\) 的作用，模性得证；\(8\mid m\) 本身由同一公式与 \((ST)^3=-1\) 推出。一般情形的证明相同，只是 Poisson 求和要在 \(L^\vee/L\) 的陪集上做；最自然的说法是 Weil 表示（[[weil-representation]]）。∎

## 例子

\(E_8\) 格是秩 \(8\) 的偶幺模格，\(M_4(\mathrm{SL}_2(\mathbb Z))\) 是一维的，所以 \(\theta_{E_8}=E_4=1+240\sum\sigma_3(n)q^n\)。于是 \(E_8\) 中 \(Q=1,2,3\) 的向量分别有 \(240\)、\(2160\)、\(6720\) 个。

Jacobi 的 \(\theta(\tau)=\sum_{n\in\mathbb Z}q^{n^2}\) 是 \(\mathbb Z\) 的 theta 级数（这里 \(Q(x)=x^2\)），权为 \(\tfrac12\)。\(\theta^2\in M_1(\Gamma_0(4),\chi_{-4})\)，\(\theta^4\in M_2(\Gamma_0(4))\)，这两个空间分别是一维与二维的，比较前几项系数就得到
\[
r_2(n)=4\sum_{d\mid n}\chi_{-4}(d),\qquad r_4(n)=8\sum_{d\mid n,\ 4\nmid d}d .
\]
例如 \(r_2(5)=8\)、\(r_2(25)=12\)、\(r_2(65)=16\)，\(r_4(2)=24\)、\(r_4(3)=32\)，都与直接计数相符。右边是 Eisenstein 级数的系数：\(\mathbb Z^2\) 与 \(\mathbb Z^4\) 的亏格只有一个类，theta 级数等于 Eisenstein 级数，这是 Siegel 公式最简单的情形（[[siegel-weil-formula]]）。

\(\theta^2\) 也是秩 \(1\) 的 Hermite 格 \(\mathbb Z[i]\)（\(h(x,y)=x\bar y\)）的 theta 级数 \(\sum_{x\in\mathbb Z[i]}q^{|x|^2}=1+4q+4q^2+4q^4+8q^5+\cdots\)；按自同构群的阶 \(4\) 加权，\(\tfrac14\theta^2\) 就是定号群 \(U(1)\) 上常值函数的 theta 提升（[[global-theta-lift]]）。

## 在本问题中的作用

Riemann 对 \(\zeta\) 函数方程的证明用的就是 \(\theta(it)\) 的变换公式，即上面 \(m=1\) 的 Poisson 求和（[[functional-equation-zeta]]）。

在证明路线里，theta 级数是 theta 提升的原型：把一个亏格中各个格类上的函数，按自同构群阶的倒数加权，与各类的 theta 级数相加，就得到另一个群上的自守形式（[[global-theta-lift]]）。路线中一次提升的矩阵元是一对 Hermite 格的 theta 函数在原点的导数，它与上面的 \(\Theta_L\) 同类，只是格换成 \(\operatorname{Hom}(L,L')\)，Gauss 函数换成复乘椭圆曲线的规范化 \(\sigma\) 函数（[[elliptic-curves]]、[[iterated-theta-lifts]]）。对经典的 \(\Theta_L\)，Taylor 系数是带多项式权的 theta 级数，也正是 Weil 表示的 Fock 模型中 theta 泛函在多项式向量上的值（[[weil-representation]]）。若路线的核等于 Weil 表示的 theta 核（代码没有写出这一点），则它的矩阵元也有这样的解释（[[global-theta-lift]]）。在记录一侧，提升的核在好的 CM 点处是一个格陪集上的短 theta 级数，整性由此而来（[[cm-point-theta-kernels]]）。

## 出处

- Serre 1973（偶幺模格、\(\theta_L\) 的模性、\(E_8\)）；Iwaniec 1997（二次型的 theta 级数、水平与特征、调和多项式）；Grosswald 1985（\(r_2\)、\(r_4\) 的 Jacobi 公式）；Conway–Sloane 1999（\(E_8\) 的向量数）；Mumford 1983（向量变量的 theta 函数与拟周期性）。
- paper-rubinstein-zeta §I.7（theta 提升作为以 theta 级数为核的积分，矩阵元是格对的 theta 函数在原点的导数）、Part II §6.1（\(\mathbb Z[i]\) 的 theta 级数 (II.27) 与权 \(1/|\operatorname{Aut}|\)）。
- 数值：\(r_2\)、\(r_4\) 与 \(E_8\) 的向量数逐点计数核对。
