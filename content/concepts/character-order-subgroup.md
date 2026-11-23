## 内容

设 \(\psi\) 是模 \(N\) 的 [[dirichlet-character|Dirichlet 特征]]。\(\psi\) 的**阶**（order）\(o=o(\psi)\) 是使 \(\psi^o=\mathbf 1_N\) 的最小正整数。模 \(N\) 的特征群是有限群，所以 \(o\) 存在，并且整除 \((\mathbb Z/N\mathbb Z)^\times\) 的指数，从而整除 \(\varphi(N)\)。\(\psi\) 在单位上的值组成 \(\mathbb C^\times\) 的一个有限子群；有限乘法子群是循环群，它的阶等于 \(\psi\) 的阶，所以这个像恰是 \(o\) 次单位根群 \(\mu_o\)。阶为 \(1\) 的只有主特征，阶为 \(2\) 的恰是非主的实特征。

\(\psi\) 生成的子群是
\[
\langle\psi\rangle=\{\psi^j:\ 0\le j<o\},
\]
它是 \(o\) 阶循环群，其中 \(\psi^0=\mathbf 1_N\)。这个子群在复共轭下封闭，因为 \(\bar\psi=\psi^{o-1}\)。

[[character-orthogonality|正交关系]]在这个子群上有一个简单的形式。对 \(\gcd(n,N)=1\)，令 \(z=\psi(n)\in\mu_o\)，则
\[
\sum_{j=0}^{o-1}\psi^j(n)=\sum_{j=0}^{o-1}z^j=\begin{cases}o,& \psi(n)=1,\\ 0,&\psi(n)\neq1,\end{cases}
\]
因为 \(z\neq1\) 时几何级数的和是 \((z^o-1)/(z-1)=0\)；\(\gcd(n,N)>1\) 时每一项都是 \(0\)。所以 \(o^{-1}\sum_{j}\psi^j\) 是核 \(\ker\psi\subset(\mathbb Z/N\mathbb Z)^\times\) 的指示函数：不加权的平均只检验 \(n\) 是否落在核中。要检验 \(n\) 是否落在一个指定的陪集 \(b\ker\psi\) 中（\(\gcd(b,N)=1\)），就用加权平均
\[
\frac1o\sum_{j=0}^{o-1}\psi^j(n)\,\overline{\psi^j(b)}=\begin{cases}1,&\psi(n)=\psi(b),\\0,&\text{其他}.\end{cases}
\]
反过来看，\(\langle\psi\rangle\) 恰是在 \(\ker\psi\) 上平凡的全部特征，即 \((\mathbb Z/N\mathbb Z)^\times/\ker\psi\) 的特征群，它的阶是指数 \([(\mathbb Z/N\mathbb Z)^\times:\ker\psi]=o\)。

幂的[[primitive-character-conductor|导子]]可以变小。若 \(\psi\) 经过模 \(d\)，则每个 \(\psi^j\) 也经过模 \(d\)，所以 \(\psi^j\) 的导子整除 \(\psi\) 的导子；但即使 \(\psi\) 是本原的，它的幂也未必本原。因此，在只关心本原特征的场合，与 \(\langle\psi\rangle\) 对应的是族
\[
K_\psi=\{\text{诱导 }\psi^j\text{ 的本原特征}:\ 0\le j<o\},
\]
它有 \(o\) 个成员，含模 \(1\) 的特征 \(\mathbf 1_1\)（由 \(j=0\) 给出），并且在复共轭下封闭。

## 例子

模 \(7\)，阶 \(3\)。\(3\) 生成 \((\mathbb Z/7\mathbb Z)^\times\)：\(3^1=3\)，\(3^2\equiv2\)，\(3^3\equiv6\)，\(3^4\equiv4\)，\(3^5\equiv5\)，\(3^6\equiv1\)。令 \(\psi(3)=\omega=e^{2\pi i/3}\)，则
\[
\psi(1)=1,\quad\psi(3)=\omega,\quad\psi(2)=\omega^2,\quad\psi(6)=1,\quad\psi(4)=\omega,\quad\psi(5)=\omega^2 .
\]
阶 \(o=3\)，\(\ker\psi=\{1,6\}\)，正是模 \(7\) 的非零立方。所以 \(\sum_{j=0}^{2}\psi^j(n)\) 在 \(n\equiv\pm1\pmod7\) 时等于 \(3\)，在其余与 \(7\) 互素的 \(n\) 上等于 \(0\)。陪集 \(3\ker\psi=\{3,4\}\) 由加权平均 \(\tfrac13\sum_j\psi^j(n)\bar\omega^j\) 检测：在 \(n=4\) 处三项都是 \(1\)，在 \(n=2\) 处得到 \(\tfrac13(1+\omega+\omega^2)=0\)。

模 \(9\)，阶 \(6\)：幂不必本原。\(2\) 生成 \((\mathbb Z/9\mathbb Z)^\times\)（依次为 \(2,4,8,7,5,1\)）。令 \(\psi(2)=e^{2\pi i/6}\)，则 \(\psi\) 的阶是 \(6\)。\(\psi^j\) 经过模 \(3\)，当且仅当它在 \(n\equiv1\pmod3\) 的单位 \(\{1,4,7\}\) 上取 \(1\)，即 \(\psi^j(4)=e^{2\pi i\cdot2j/6}=1\)，即 \(3\mid j\)。所以 \(\psi\) 本原；\(\psi^3\) 由模 \(3\) 的特征 \(\chi_{-3}\) 诱导（\(\psi^3(2)=-1=\chi_{-3}(2)\)），导子为 \(3\)；\(\psi^0\) 的导子为 \(1\)；其余四个幂的导子为 \(9\)：
\[
K_\psi=\{\mathbf 1_1,\ \psi,\ \psi^2,\ \chi_{-3},\ \psi^4,\ \psi^5\},\qquad\text{导子依次为 }1,9,9,3,9,9 .
\]

## 在本问题中的作用

第三编的证明路线对一个本原特征 \(\psi\) 使用[[cyclotomic-level|循环层级]]：它把 \(\zeta\) 与 \(K_\psi\) 中各 \(L\) 函数的[[smoothed-chebyshev-functions|平滑 Chebyshev 函数]]相加，每个非主成员的权重都是 \((3o+1)^{-1}\)（[[weighted-g-lambda]]）。[[windowed-landau-criterion|带窗口的 Landau 判据]]对这个组合一次排除 \(K_\psi\) 中全部 \(L\) 函数在一个半平面中的零点，其中包括 \(L(s,\psi)\) 与 \(\zeta(s)\)。

上面的子群正交关系给出这个组合的系数。对与 \(N\) 互素的 \(n\)，\(\sum_{\xi\in K_\psi,\ \xi\neq\mathbf 1_1}\xi(n)=\sum_{j=1}^{o-1}\psi^j(n)\)，它在 \(\psi(n)=1\) 时等于 \(o-1\)，否则等于 \(-1\)。所以 \(\Lambda(n)(x/n-1)\) 的系数 \(1+(3o+1)^{-1}\sum_{\xi\neq\mathbf 1_1}\operatorname{Re}\xi(n)\) 只取两个值：\(n\in\ker\psi\) 时为 \(\tfrac{4o}{3o+1}\)，其余时为 \(\tfrac{3o}{3o+1}\)。模 \(7\) 的例子中 \(o=3\)，两个值是 \(\tfrac65\) 与 \(\tfrac9{10}\)。

## 常见误区

\(\langle\psi\rangle\) 与 \(K_\psi\) 不是同一个集合。前者的成员都是模 \(N\) 的特征，后者的成员是模各自导子的本原特征。两者在与 \(N\) 互素的整数上取值相同，所以子群上的正交关系可以直接用；在与 \(N\) 有公因子的整数上则可能不同。例如取 \(N=45\)，\(\psi=\psi_9\chi_5\)，其中 \(\psi_9\) 是上面模 \(9\) 的 \(6\) 阶特征，\(\chi_5=(\cdot/5)\)。\(\psi\) 本原且阶为 \(6\)，而 \(\psi^2\) 是由 \(\psi_9^2\) 诱导的模 \(45\) 的特征：作为模 \(45\) 的特征 \(\psi^2(5)=0\)，而 \(K_\psi\) 中的 \(\psi_9^2\) 在 \(5\) 处不为零。

## 出处

- Davenport 2000：特征群的结构。
- paper-adriazola-route §7.4，组合 (7.9) 与权重 \(1/(3o+1)\)。
