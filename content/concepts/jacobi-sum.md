## 定义

设 \(\mathbb F_q\) 是有限域，\(\chi_1,\chi_2\) 是乘法群 \(\mathbb F_q^\times\) 的特征，约定每个特征（包括平凡特征 \(\mathbf 1\)）在 \(0\) 处取 \(0\)。\(\chi_1,\chi_2\) 的 **Jacobi 和**（Jacobi sum）是
\[
J(\chi_1,\chi_2)=\sum_{a\in\mathbb F_q}\chi_1(a)\,\chi_2(1-a).
\]
\(q=p\) 为素数时，\(\mathbb F_p^\times\) 的特征就是模 \(p\) 的 [[dirichlet-character|Dirichlet 特征]]。

下面 \(\chi\) 表示非平凡特征。直接计算给出 \(J(\mathbf 1,\mathbf 1)=q-2\) 与 \(J(\mathbf 1,\chi)=\sum_{a\neq0,1}\chi(1-a)=-1\)。又 \(a\neq0,1\) 时 \(\chi(a)\bar\chi(1-a)=\chi\bigl(a/(1-a)\bigr)\)，而 \(a/(1-a)\) 恰好取遍 \(\mathbb F_q^\times\setminus\{-1\}\)，所以 \(J(\chi,\bar\chi)=-\chi(-1)\)。

主要的结论是 Jacobi 和与 [[gauss-sum|Gauss 和]]的关系。取 \(\mathbb F_q\) 的一个非平凡加法特征 \(\psi\)（\(q=p\) 时取 \(\psi(x)=e^{2\pi ix/p}\)），令 \(\tau(\chi)=\sum_{a\in\mathbb F_q}\chi(a)\psi(a)\)；对非平凡的 \(\chi\) 有 \(|\tau(\chi)|=\sqrt q\)，证明与模 \(p\) 的情形相同。若 \(\chi_1,\chi_2,\chi_1\chi_2\) 都非平凡，则
\[
J(\chi_1,\chi_2)=\frac{\tau(\chi_1)\,\tau(\chi_2)}{\tau(\chi_1\chi_2)},\qquad |J(\chi_1,\chi_2)|=\sqrt q .
\]

## 证明

展开 \(\tau(\chi_1)\tau(\chi_2)=\sum_{a,b}\chi_1(a)\chi_2(b)\psi(a+b)\)，按 \(c=a+b\) 分组。\(c=0\) 的项是 \(\chi_2(-1)\sum_a(\chi_1\chi_2)(a)=0\)，因为 \(\chi_1\chi_2\) 非平凡。\(c\neq0\) 时代换 \(a=cx\)、\(b=c(1-x)\)，这一组的和是 \((\chi_1\chi_2)(c)\psi(c)J(\chi_1,\chi_2)\)。对 \(c\) 求和得 \(\tau(\chi_1)\tau(\chi_2)=J(\chi_1,\chi_2)\,\tau(\chi_1\chi_2)\)。三个 Gauss 和的绝对值都是 \(\sqrt q\)，所以 \(|J|=\sqrt q\)。

## 直观理解

Jacobi 和数的是曲线上的点。设 \(q\) 为奇数，\(\eta\) 是 \(\mathbb F_q^\times\) 的二次特征，则对一切 \(a\in\mathbb F_q\)，\(\#\{x:x^2=a\}=1+\eta(a)\)。所以
\[
\#\{(x,y)\in\mathbb F_q^2:\ x^2+y^2=1\}=\sum_{a+b=1}\bigl(1+\eta(a)\bigr)\bigl(1+\eta(b)\bigr)=q+J(\eta,\eta)=q-\eta(-1).
\]
同样，若 \(m,n\) 都整除 \(q-1\)，曲线 \(x^m+y^n=1\) 的点数是 \(q\) 加上若干个 \(J(\chi_1,\chi_2)\)，其中 \(\chi_1^m=\chi_2^n=\mathbf 1\) 且 \(\chi_1,\chi_2\) 非平凡。每一项的绝对值是 \(\sqrt q\)（\(\chi_1\chi_2\) 非平凡时）或 \(1\)，所以点数与 \(q\) 之差不超过 \((m-1)(n-1)\sqrt q\)。这是一个上界：各项可能相消，总的偏差可以远小于 \(\sqrt q\)。

这正是有限域上曲线的黎曼猜想在费马曲线上的形式：点数写成 \(q\) 加上 Frobenius 特征值之和，费马曲线的这些特征值就是 Jacobi 和，绝对值为 \(\sqrt q\)（[[hasse-weil-bound]]、[[weil-conjectures]]）。对这类曲线，黎曼猜想由上面的代数恒等式直接得到。

## 例子

\(p=5\)，\(\chi=\chi_1\)（\(\chi_1(2)=i\)，特征表见 [[dirichlet-character]]）。\(a=0,1\) 的项为 \(0\)，所以
\[
J(\chi,\chi)=\chi(2)\chi(4)+\chi(3)\chi(3)+\chi(4)\chi(2)=-i+(-1)+(-i)=-1-2i .
\]
\(|J|^2=1+4=5\)，于是 \(5=1^2+2^2\)：对 \(p\equiv1\pmod4\)，Jacobi 和给出 \(p\) 表成两个平方和的一种构造。用 Gauss 和核对：\(\tau(\chi)\approx-1.175571+1.902113i\)，\(\tau(\chi)^2=\sqrt5\,(-1-2i)\)，而 \(\tau(\chi^2)=\tau\bigl((\cdot/5)\bigr)=\sqrt5\)，比值正是 \(-1-2i\)。另外 \(J(\chi,\bar\chi)=-\chi(-1)=-\chi(4)=1\)。

计数：\(p=5\) 时 \(\eta(-1)=\eta(4)=1\)，所以 \(x^2+y^2=1\) 有 \(5-1=4\) 个解，即 \((\pm1,0)\) 与 \((0,\pm1)\)；\(x=\pm2\) 时 \(y^2=1-4\equiv2\) 不是平方。

\(p=7\)，三次特征。令 \(\chi(3)=\omega=e^{2\pi i/3}\)（即 [[character-order-subgroup]] 例子中的 \(\psi\)）。直接求和得 \(J(\chi,\chi)=-1-3\omega=\tfrac12-\tfrac{3\sqrt3}2i\)，\(|J|^2=\tfrac14+\tfrac{27}4=7\)。写 \(J=\tfrac{L+3\sqrt3\,Mi}2\)，则 \(L=1\)、\(M=-1\)，\(4\cdot7=28=L^2+27M^2\)：这是 Gauss 的定理“素数 \(p\equiv1\pmod3\) 满足 \(4p=L^2+27M^2\)”的一个实例。曲线 \(x^3+y^3=1\) 在 \(\mathbb F_7\) 上的点数：仿照上面，\(\#\{x:x^3=a\}=1+\chi(a)+\bar\chi(a)\)，得
\[
N=p+J(\chi,\chi)+J(\bar\chi,\bar\chi)+2J(\chi,\bar\chi)=7+2\operatorname{Re}J(\chi,\chi)-2\chi(-1)=7+1-2=6 .
\]
直接数：模 \(7\) 的立方是 \(0,1,6\)，所以只能 \(x^3+y^3=0+1\) 或 \(1+0\)，各有 \(3\) 个解，共 \(6\) 个。

## 在本问题中的作用

Jacobi 和是有限域上的黎曼猜想由一个恒等式证明的最简单情形：对 Fermat 曲线，Frobenius 特征值就是 Jacobi 和，\(|J|=\sqrt q\) 就是临界线上的陈述（[[hasse-weil-bound]]）。主线从有限域借来的模型是另一个，即 [[stepanov-method|Stepanov 方法]]：它用一个辅助多项式的零点个数证明 \(y^2=f(x)\) 的平方根界。Jacobi 和本身在主线中只以乘积的形式出现：对 \(\mathbb F_p^\times\) 的特征 \(\chi\)，若 \(1\le k\le c\) 时 \(\chi^k\ne\mathbf 1\)，则
\[
\frac{g(\chi)^c}{g(\chi^c)}=J(\chi,\chi)\,J(\chi,\chi^2)\cdots J(\chi,\chi^{c-1}),
\]
这些商是 \(p\) 单位，Stickelberger 定理给出它们在 \(p\) 之上一个位处的阶（[[gauss-sum]]）。在定理 C 的同余部分，它们是一个显式界的输入：这个界界住取值在 Tate 扭中的一个奇余循环模的长度，这个模是一个 Tate–Shafarevich 群的奇部分的模型（[[odd-class-bound]]）。

## 常见误区

平凡特征在 \(0\) 处的值有两种约定。这里平凡特征在 \(0\) 处取 \(0\)，所以 \(J(\mathbf 1,\mathbf 1)=q-2\)；若约定 \(\mathbf 1(0)=1\)，相应的公式要改变。\(|J(\chi_1,\chi_2)|=\sqrt q\) 要求 \(\chi_1\chi_2\) 非平凡；\(\chi_2=\bar\chi_1\) 时 \(|J|=1\)。

## 出处

- Ireland–Rosen 1990：Jacobi 和、它与 Gauss 和的关系、有限域上方程的计数，\(4p=L^2+27M^2\)。
- Lean，commit `72fead10`：`Lib/Cyclotomic/Stickelberger.lean`（Gauss 和的商 \(g(\chi)^c/g(\chi^c)\) 构成的族，`New.OddPart.exists_isJacobiFamily`），用于 `Lib/Cyclotomic/OddSha.lean`。上面的乘积公式由 \(J(\chi_1,\chi_2)=g(\chi_1)g(\chi_2)/g(\chi_1\chi_2)\) 逐项相乘得到。
