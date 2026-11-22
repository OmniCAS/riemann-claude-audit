## 内容

**阶。** 模 \(N\) 的 [[dirichlet-character|Dirichlet 特征]] \(\psi\) 的**阶** \(o=o(\psi)\) 是使 \(\psi^o=\mathbf 1_N\) 的最小正整数。由于模 \(N\) 的特征群有限，\(o\) 存在，并且整除 \((\mathbb Z/N)^\times\) 的指数，从而整除 \(\varphi(N)\)。对 \(\gcd(n,N)=1\)，\(\psi(n)\) 是 \(o\) 次单位根，而且 \(\psi\) 的像恰好是全部 \(o\) 次单位根组成的群 \(\mu_o\)（像是 \(\mathbb C^\times\) 的有限子群，因而是循环群，它的阶就是 \(\psi\) 的阶）。阶为 1 的只有平凡特征；阶为 2 的就是非平凡实特征。

**生成的子群。** \(\langle\psi\rangle=\{\mathbf 1_N,\psi,\psi^2,\dots,\psi^{o-1}\}\) 是 \(o\) 阶循环群，在取逆（即复共轭）下封闭：\(\bar\psi=\psi^{o-1}\)。

**子群上的正交关系。** 对 \(\gcd(n,N)=1\)，令 \(z=\psi(n)\in\mu_o\)，则
\[
\sum_{\xi\in\langle\psi\rangle}\xi(n)=\sum_{j=0}^{o-1}z^j=\begin{cases}o,& \psi(n)=1,\\ 0,&\psi(n)\neq1,\end{cases}
\]
因为 \(z\neq1\) 时几何级数的和是 \((z^o-1)/(z-1)=0\)；\(\gcd(n,N)>1\) 时每一项都是 0。换句话说，\(\tfrac1o\sum_{\xi\in\langle\psi\rangle}\xi\) 是核 \(\ker\psi\) 的指示函数，而 \(\langle\psi\rangle\) 恰是在 \(\ker\psi\) 上平凡的全部特征（\(\ker\psi\) 的零化子，阶为指数 \([(\mathbb Z/N)^\times:\ker\psi]=o\)）。这是[[character-orthogonality|正交关系]]在一个子群上的形式。

**幂的导子。** \(\psi^j\) 的[[primitive-character-conductor|导子]]整除 \(\psi\) 的导子（Mathlib 的 `DirichletCharacter.conductor_pow_dvd`），而且可以严格变小：即使 \(\psi\) 是本原的，它的幂也未必本原。所以第一部用到的不是 \(\langle\psi\rangle\) 本身，而是
\[
K_\psi=\{\text{诱导 }\psi^j\ \text{的本原特征}:\ 0\le j<o\},
\]
它含平凡特征（模 1）并在共轭下封闭。

## 直观理解

\(\langle\psi\rangle\) 是包含 \(\psi\)、对乘法与取逆封闭的最小特征族。对它平均，看到的只是“\(\psi(n)\) 是否为 1”，即 \(n\) 落在 \(\ker\psi\) 的哪个陪集。在 \(L\) 函数一侧，族在共轭下封闭保证 \(\sum_\xi G_\xi\) 是实的：\(L(s,\psi)\) 的零点 \(\rho\) 对应 \(L(s,\bar\psi)\) 的零点 \(\bar\rho\)，二者成对出现。

## 例子

**模 7，阶 3。** 3 生成 \((\mathbb Z/7)^\times\)：\(3^1=3,\,3^2=2,\,3^3=6,\,3^4=4,\,3^5=5,\,3^6=1\)。令 \(\psi(3)=\omega=e^{2\pi i/3}\)，则 \(\psi(n)\) 依次为
\[
\psi(1)=1,\quad\psi(3)=\omega,\quad\psi(2)=\omega^2,\quad\psi(6)=1,\quad\psi(4)=\omega,\quad\psi(5)=\omega^2 .
\]
阶 \(o=3\)，\(\ker\psi=\{1,6\}\)，正是模 7 的非零立方（\(1^3=1,\ 3^3\equiv6\)）。所以 \(\sum_{\xi\in\langle\psi\rangle}\xi(n)=3\) 当 \(n\equiv\pm1\pmod7\)，否则为 0。

由此可以写出[[cyclotomic-level|循环层级]]的系数。权重 \(w=\tfrac1{3o+1}=\tfrac1{10}\)，组合 \(G+w(G_\psi+G_{\psi^2})\) 中 \(\Lambda(n)(x/n-1)\) 的系数是 \(1+w\sum_{\xi\neq1}\operatorname{Re}\xi(n)\)：
\[
1+\tfrac{2}{10}=\tfrac65\ \ (n\equiv\pm1),\qquad 1-\tfrac1{10}=\tfrac9{10}\ \ (\text{其余与 7 互素的 }n),\qquad 1\ \ (n=7^k).
\]
一般地，\(|\sum_{\xi\neq1}\operatorname{Re}\xi(n)|\le o-1\) 而 \(w(o-1)<\tfrac13\)，所以系数总在 \(\tfrac23\) 以上。

**模 9，阶 6：幂不必本原。** 2 生成 \((\mathbb Z/9)^\times\)（\(2,4,8,7,5,1\)）。令 \(\psi(2)=e^{2\pi i/6}\)，阶 6，本原。\(\psi^j\) 在核 \(\{1,4,7\}\)（\(n\equiv1\pmod3\)）上平凡当且仅当 \(\psi^j(4)=e^{2\pi i\cdot2j/6}=1\)，即 \(3\mid j\)。所以 \(\psi^3\) 是由模 3 的特征 \(\chi_{-3}\) 诱导的（导子 3），\(\psi^0\) 的导子是 1，其余四个幂的导子是 9：
\[
K_\psi=\{\mathbf 1_1,\ \psi,\ \psi^2,\ \chi_{-3},\ \psi^4,\ \psi^5\},\qquad\text{导子 }1,9,9,3,9,9 .
\]

## 在本问题中的作用

- **循环层级。** 对本原特征 \(\psi\)，开发的 `Level.cyc` 取 \(K\) 为 \(\langle\chi_\psi\rangle\) 中各特征诱导的本原特征，\(o=|\langle\psi\rangle|\)，没有特殊特征，每个非平凡特征的权重都是 \((3o+1)^{-1}\)（[[cyclotomic-level]]、[[level]]）{{status:code-review}}。带窗口的 Landau 判据对这个组合同时排除 \(K_\psi\) 中全部 \(L\) 函数在 \(\operatorname{Re}s>\theta\) 中的零点，其中包括 \(\psi\) 本身与 \(\zeta\)（[[windowed-landau-criterion]]）{{status:paper}}。
- **权重中的 \(o\)。** 宿主域 \(E\) 的 Galois 群含有一个与 \(\langle\psi\rangle\) 同阶的部分：主线论文 Proposition 9.5 构造的 \(E\)，在 2 幂分圆部分上平凡的特征恰为 \(4o\) 个 \(\xi(\cdot/q)^i(\cdot/d)^j\)（\(\xi\in\langle\psi\rangle\)，\(i,j\in\{0,1\}\)）（[[host-field-existence]]、[[twist-form]]）{{status:paper}}；权重 \(\tfrac1{3o+1}\) 是这个群上一个分布的 Fourier 系数（[[character-orthogonality]]）。
- **为什么不只用 \(\psi\)。** 窗口判据的输入是宿主域上的平均，平均自动带出 \(\langle\psi\rangle\) 的全部成员；只有把它们一起放进层级，才能得到一个可以被上界控制的组合（[[weighted-g-lambda]]）。

## 常见误区

- **\(\langle\psi\rangle\) 与 \(K_\psi\) 不同。** \(\langle\psi\rangle\) 的成员都是模 \(N\) 的特征，\(K_\psi\) 的成员是模各自导子的本原特征。在与 \(N\) 互素的 \(n\) 上两者取值相同，子群上的正交关系可以直接用；在与 \(N\) 有公因子的 \(n\) 上则可能不同。例如 \(N=45\)、\(\psi=\psi_9\chi_5\)（\(\psi_9\) 是上面模 9 的 6 阶特征，\(\chi_5=(\cdot/5)\)），\(\psi\) 本原且阶为 6，而 \(\psi^2=\psi_9^2\mathbf 1_5\) 诱导自模 9：作为模 45 的特征 \(\psi^2(5)=0\)，而 \(K_\psi\) 中的 \(\psi_9^2\) 在 5 处不为零。
- **系数为正不是判据所需要的。** 上面算出的系数总大于 \(\tfrac23\)，但带窗口的 Landau 判据只用实零点处留数为正，不用系数的符号（[[which-positivity-is-used]]）。

## 出处

- Davenport 2000（*Multiplicative Number Theory*）：特征群的结构。
- Mathlib（固定版本 tag v4.33.1）：`Mathlib/NumberTheory/MulChar/Basic.lean`（`MulChar.orderOf_pos`、`MulChar.pow_card_eq_one`）；`Mathlib/NumberTheory/DirichletCharacter/Basic.lean`（`DirichletCharacter.conductor_pow_dvd`）。
- 主线论文（paper-adriazola-route）§7.4（组合 (7.9) 与权重 \(1/(3o+1)\)）、Proposition 9.5（宿主域的 \(4o\) 个特征）。
- 代码地图导读（paper-jaswal-zenodo）§3.2（`Level.cyc`、`Level.wt`）。
- 归档：`src/Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/ExplicitFormulaErrorOfHostConditions.lean`（`Level`、`Level.wt`、`Level.ofSub`、`Level.cyc`）；`src/Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/PrimePairSizeCondition.lean`（`PChar`、`PChar.of`）。
