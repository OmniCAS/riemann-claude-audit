## 定义

### Heisenberg 群与 Stone–von Neumann 定理

设 \(k\) 是特征不为 \(2\) 的局部域，\((\mathbb W,\langle\,,\rangle)\) 是 \(k\) 上 \(2N\) 维辛空间。**Heisenberg 群** \(H(\mathbb W)\) 是集合 \(\mathbb W\times k\)，乘法为
\[
(w,t)(w',t')=\bigl(w+w',\,t+t'+\tfrac12\langle w,w'\rangle\bigr),
\]
中心是 \(\{0\}\times k\)。

定理（Stone–von Neumann）。设 \(\psi\) 是 \(k\) 的非平凡加法特征。若 \(k\) 是非阿基米德的，\(H(\mathbb W)\) 恰有一个（在同构意义下）中心特征为 \(\psi\) 的不可约光滑表示 \(\rho_\psi\)；若 \(k=\mathbb R\)，它恰有一个中心特征为 \(\psi\) 的不可约酉表示 \(\rho_\psi\)。

取极化 \(\mathbb W=X\oplus Y\)（\(X,Y\) 是 Lagrange 子空间），\(\rho_\psi\) 可以实现在 Schwartz–Bruhat 空间 \(\mathcal S(Y)\) 上：
\[
\bigl(\rho_\psi(x+y,t)\phi\bigr)(z)=\psi\bigl(t+\langle z,x\rangle+\tfrac12\langle y,x\rangle\bigr)\,\phi(z+y)\qquad(x\in X,\ y,z\in Y),
\]
这称为 **Schrödinger 模型**。

### 亚辛群与 Weil 表示

\(\mathrm{Sp}(\mathbb W)\) 通过 \(g\cdot(w,t)=(gw,t)\) 作用于 \(H(\mathbb W)\) 并固定中心。由唯一性，\(\rho_\psi\circ g\cong\rho_\psi\)，所以有算子 \(\omega(g)\)，在相差一个标量的意义下唯一，使 \(\omega(g)\rho_\psi(h)\omega(g)^{-1}=\rho_\psi(g\cdot h)\)。这给出 \(\mathrm{Sp}(\mathbb W)\) 的一个射影表示。

定理（Weil）。这个射影表示提升为 \(\mathrm{Sp}(\mathbb W)\) 的一个二重覆盖 \(\mathrm{Mp}(\mathbb W)\) 的真表示 \(\omega_\psi\)；当 \(k\ne\mathbb C\) 且 \(\mathbb W\ne0\) 时这个覆盖不分裂。

\(\mathrm{Mp}(\mathbb W)\) 称为**亚辛群**（metaplectic group），\(\omega_\psi\) 称为 **Weil 表示**（也称振荡表示）。最常用的是 \(\mathbb W=V\otimes W_0\)，\(V\) 是二次空间（\(Q(x)=\tfrac12(x,x)\)，\(\dim V=m\)），\(W_0=k^2\) 是二维辛空间。这时 \(\mathrm{SL}_2\times O(V)\) 在 \(\mathcal S(V)\) 上的作用是
\[
\omega\begin{pmatrix}1&b\\0&1\end{pmatrix}\phi(x)=\psi\bigl(bQ(x)\bigr)\phi(x),\qquad
\omega\begin{pmatrix}a&0\\0&a^{-1}\end{pmatrix}\phi(x)=\chi_V(a)|a|^{m/2}\phi(ax),
\]
\[
\omega\begin{pmatrix}0&1\\-1&0\end{pmatrix}\phi=\gamma_V\,\hat\phi,\qquad \omega(h)\phi(x)=\phi(h^{-1}x)\quad(h\in O(V)),
\]
其中 \(\hat\phi(x)=\int_V\phi(y)\psi((x,y))\,dy\)（自对偶测度），\(\gamma_V\) 是一个八次单位根，\(\chi_V\) 是二次特征；\(m\) 为奇数时 \(\mathrm{SL}_2\) 要换成它的二重覆盖。

### 整体的 Weil 表示与 theta 分布

在数域 \(F\) 上取 \(\psi=\bigotimes_v\psi_v\)（在 \(F\) 上平凡），\(\omega=\bigotimes_v\omega_{\psi_v}\) 作用在 \(\mathcal S(Y(\mathbb A))\) 上。二重覆盖在有理点 \(\mathrm{Sp}(\mathbb W)(F)\) 上分裂，并且 **theta 分布** \(\Theta(\phi)=\sum_{y\in Y(F)}\phi(y)\) 在 \(\mathrm{Sp}(\mathbb W)(F)\) 下不变：这是 Poisson 求和公式。于是 \(\theta(g,\phi)=\Theta(\omega(g)\phi)\) 是 \(\mathrm{Mp}(\mathbb W)(\mathbb A)\) 上的自守形式。

### Fock 模型

设 \(k=\mathbb R\)。令 \(\mathcal F_N\) 是 \(\mathbb C^N\) 上满足 \(\|F\|^2=\int|F(z)|^2\pi^{-N}e^{-|z|^2}dz<\infty\) 的整函数构成的 Hilbert 空间。单项式两两正交，并且
\[
\|z^\nu\|^2=\nu!=\nu_1!\cdots\nu_N!,
\]
因为在每个变量上 \(\int_{\mathbb C}|z|^{2a}\pi^{-1}e^{-|z|^2}dz=\int_0^\infty t^ae^{-t}\,dt=a!\)。Bargmann 变换
\[
(Bf)(z)=\pi^{-N/4}\int_{\mathbb R^N}f(x)\exp\bigl(-\tfrac12(z\cdot z+x\cdot x)+\sqrt2\,z\cdot x\bigr)\,dx
\]
是 \(L^2(\mathbb R^N)\) 到 \(\mathcal F_N\) 的酉同构，把 Gauss 函数 \(\pi^{-N/4}e^{-x\cdot x/2}\) 送到 \(1\)，把 Hermite 函数送到 \(z^\nu/\sqrt{\nu!}\)。在 \(\mathcal F_N\) 中 Heisenberg 李代数作为乘以 \(z_j\) 与求导 \(\partial/\partial z_j\) 作用，\(\mathrm{Sp}(2N,\mathbb R)\) 的极大紧子群 \(U(N)\) 通过变量的线性替换再乘以 \(\det^{1/2}\) 作用；\(U(N)\) 有限向量恰好是多项式。这称为 **Fock 模型**。

命题（Fock 模型中的 theta 分布）。设 \(L\subset\mathbb R^N\) 是格，\(\Theta_L(\phi)=\sum_{x\in L}\phi(x)\)。令
\[
\vartheta_L(w)=\pi^{-N/4}\sum_{x\in L}\exp\bigl(-\tfrac12(w\cdot w+x\cdot x)+\sqrt2\,w\cdot x\bigr)\qquad(w\in\mathbb C^N).
\]
则对每个多项式 \(P\)，\(\Theta_L(B^{-1}P)=\bigl(P(\partial)\vartheta_L\bigr)(0)\)。并且 \(\vartheta_L(w+\lambda/\sqrt2)=e^{w\cdot\lambda/\sqrt2+\lambda\cdot\lambda/4}\,\vartheta_L(w)\)（\(\lambda\in L\)），即 \(\vartheta_L\) 是 \(L\) 的一个 theta 函数（[[theta-series]]）。

## 证明

只证命题。\(e_w(z)=e^{z\cdot w}\) 是 \(\mathcal F_N\) 的再生核：对实的 \(w\)，\(\langle F,e_w\rangle=F(w)\)。因为 \(B\) 是酉的，\((Bf)(w)=\langle Bf,e_w\rangle=\langle f,B^{-1}e_w\rangle\)，与 \(B\) 的积分公式比较，得 \((B^{-1}e_w)(x)=\pi^{-N/4}\exp\bigl(-\tfrac12(w\cdot w+x\cdot x)+\sqrt2\,w\cdot x\bigr)\)，于是 \(\Theta_L(B^{-1}e_w)=\vartheta_L(w)\)。把 \(e_w=\sum_\nu w^\nu z^\nu/\nu!\) 代入，比较两边 \(w\) 的 Taylor 系数，得 \(\Theta_L(B^{-1}z^\nu)=\partial^\nu\vartheta_L(0)\)。拟周期性：指数等于 \(-\tfrac12(x-\sqrt2w)\cdot(x-\sqrt2w)+\tfrac12w\cdot w\)，把求和变量换成 \(x-\lambda\) 即得。∎

## 例子

theta 级数的模性。设 \(V=\mathbb R^m\) 正定，\(L\) 是偶幺模格，取 \(\phi=\phi_\infty\otimes\mathbf 1_{\hat L}\)，\(\phi_\infty(x)=e^{-2\pi Q(x)}\)。对 \(g_\tau=\bigl(\begin{smallmatrix}1&u\\0&1\end{smallmatrix}\bigr)\bigl(\begin{smallmatrix}\sqrt v&0\\0&1/\sqrt v\end{smallmatrix}\bigr)\)，\(\tau=u+iv\)，上面的公式给出 \(\omega(g_\tau)\phi_\infty(x)=v^{m/4}e^{2\pi i\tau Q(x)}\)，所以 \(\theta(g_\tau,\phi)=v^{m/4}\theta_L(\tau)\)。Gauss 函数是 \(\mathrm{SO}(2)\) 的权 \(m/2\) 的特征向量，theta 分布在 \(\mathrm{SL}_2(\mathbb Q)\) 下不变，两者合起来就是 \(\theta_L\) 是权 \(m/2\) 的模形式；\(m=1\)、\(L=\mathbb Z\) 时就是 Riemann 用来证明 \(\zeta\) 函数方程的 \(\theta(1/t)=\sqrt t\,\theta(t)\)（[[functional-equation-zeta]]）。

Fock 范数。\(N=1\) 时 \(\|z^3\|^2=\int_0^\infty t^3e^{-t}dt=6\)。一般地 \(\log\|z^a\|^2=\log a!=a\log a-a+O(\log a)\)。若 \(\vartheta=\sum_\nu c_\nu z^\nu\)，Cauchy–Schwarz 不等式给出
\[
\bigl|P(\partial)\vartheta(0)\bigr|^2=\Bigl|\sum_\nu P_\nu\,\nu!\,c_\nu\Bigr|^2\le\|P\|^2\sum_{\nu}\nu!\,|c_\nu|^2 ,
\]
其中 \(P=\sum_\nu P_\nu z^\nu\)，求和限于 \(P\) 中出现的单项式。

## 在本问题中的作用

theta 分布的不变性是 Poisson 求和公式，它给出 \(\zeta\) 的函数方程与一切 theta 级数的模性；theta 对应（[[reductive-dual-pairs]]、[[global-theta-lift]]）就建立在它上面。

主线用的是这里的构造的一个阿代尔形式。对带点的 Hermite 空间，阿代尔的 Heisenberg 数据是实位处的 Fock 数据与有限位处的数据（自对偶格的特征函数乘以一个半特征）之积；与 Heisenberg 作用的交织关系 \(\omega(g)\varrho(x)\omega(g)^{-1}=\varrho(gx)\) 经 Schur 引理定出 Weil 表示 \(\omega\)，余循环的平凡性由局部的事实得到，不用 Schrödinger 模型。theta 泛函由真空的 theta 级数给出，由 Schur 引理在相差标量的意义下唯一，并且不依赖于把空间搬到标准空间所用的群元，因为两种选择相差一个有理点（[[hermitian-forms-local-global]]）。\(E\) 的 Weil 数据就是为这个构造选的（[[weil-data-e]]、[[integral-vacuum]]）。上面的命题是主线中 jet 的来源：对标准空间，theta 值沿单项式的级数就是 theta 函数的 Taylor 级数，所以一个数据在多项式向量上的 theta 值是 theta 函数在原点的导数 \(P(\partial)\vartheta(0)\)（[[jets]]、[[definite-theta-kernels]]）。Fock 范数给出导数大小的单位：一个 \(j\) 阶导数被记的大小是 \(s_\infty(j)=\log j!+j\log(M/\Omega)\)，其中 \(\log j!=\log\|z^j\|^2\)，上面的 Cauchy–Schwarz 不等式是这一记法的原型（[[sizes-of-data]]、[[jet-conjugates]]）。

## 出处

- Stone 1930；von Neumann 1931；Weil 1964（亚辛群、Weil 表示、theta 分布的不变性）；Shale 1962；Bargmann 1961（Fock 空间与 Bargmann 变换）；Howe 1980（Heisenberg 群在调和分析中的作用）；Lion–Vergne 1980；Mœglin–Vignéras–Waldspurger 1987（\(p\) 进 Heisenberg 群与 Weil 表示）；Folland 1989（Bargmann 变换与 Fock 模型）；Kudla 1996（局部 theta 对应讲义中的公式）。
- Lean（提交 `72fead10`）：`Lib/Weil/Construction/HeisenbergModel.lean`、`Lib/Weil/Construction/WeilOperators.lean`（Heisenberg 数据与真空，`New.Heisenberg.IsVacuum.eq_smul_one_of_commute`：Schur 引理）；`Lib/Weil/Construction/AdelicRepresentation.lean` 与 `Lib/Weil/Construction/CanonicalTheta.lean`（`New.Space.exists_isThetaFunctional`、`New.Space.IsThetaFunctional.eq_smul`、`New.Space.theta_omega_eq_of_mapsTo_ratVectors`）；`Lib/Weil/Construction/ThetaDictionary.lean`（Fock 模型与经典 theta 函数之间的对照）；`Lib/Weil/Construction/ThetaJets.lean`（`New.Space.jetSeries`：theta 值沿单项式的级数是 Taylor 级数）；`New/Reduction/Data/AdmissibleData.lean`（`New.Data.jetSize`）。
- Liu，*The Rhythm of Primes*，附录 B.10，第 467 页；§13.1，第 59 页；§12.3，第 54 页。
