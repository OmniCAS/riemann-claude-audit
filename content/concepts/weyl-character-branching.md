## 陈述

设 \(T\subset U(n)\) 是对角矩阵构成的极大环面。权是 \(\lambda\in\mathbb Z^n\)，对应 \(T\) 的特征 \(t^\lambda=t_1^{\lambda_1}\cdots t_n^{\lambda_n}\)；\(\lambda\) 称为**支配的**（dominant），如果 \(\lambda_1\ge\lambda_2\ge\dots\ge\lambda_n\)。令 \(\rho_n=\bigl(\tfrac{n-1}2,\tfrac{n-3}2,\dots,-\tfrac{n-1}2\bigr)\)。

定理 1（最高权与 Weyl 特征公式）。紧群 \(U(n)\) 的不可约连续表示与支配权一一对应：对应于 \(\lambda\) 的表示 \(\pi_\lambda\) 有唯一的最高权 \(\lambda\)，它的特征在 \(T\) 上是
\[
\chi_\lambda(t)=\frac{\det\bigl(t_i^{\lambda_j+n-j}\bigr)_{i,j}}{\det\bigl(t_i^{\,n-j}\bigr)_{i,j}},\qquad
\dim\pi_\lambda=\prod_{1\le i<j\le n}\frac{\lambda_i-\lambda_j+j-i}{j-i}.
\]
\(\lambda+\rho_n\) 称为 \(\pi_\lambda\) 的 **Harish-Chandra 参数**；它的坐标严格递减，\(n\) 为偶数时是半整数，\(n\) 为奇数时是整数。它也是 \(\pi_\lambda\) 的无穷小特征在 Harish-Chandra 同构下的参数。

定理 2（分支律）。把 \(U(n-1)\) 嵌为左上角。则
\[
\pi_\lambda\big|_{U(n-1)}\cong\bigoplus_{\mu}\pi_\mu ,
\]
\(\mu\) 遍历满足 \(\lambda_1\ge\mu_1\ge\lambda_2\ge\mu_2\ge\dots\ge\mu_{n-1}\ge\lambda_n\) 的支配权，每个恰好出现一次。用 Harish-Chandra 参数 \(a=\lambda+\rho_n\)、\(b=\mu+\rho_{n-1}\) 写，条件是严格交错 \(a_1>b_1>a_2>\dots>b_{n-1}>a_n\)。特别地 \(\dim\operatorname{Hom}_{U(n-1)}(\pi_\lambda,\pi_\mu)\le1\)：分支是无重数的。

## 证明

定理 1 的关键是 Weyl 积分公式：对类函数 \(f\)，\(\int_{U(n)}f=\tfrac1{n!}\int_Tf(t)\,|\Delta(t)|^2\,dt\)，其中 \(\Delta(t)=\det(t_i^{n-j})=\prod_{i<j}(t_i-t_j)\)。不可约特征在 \(U(n)\) 上标准正交（Schur 正交关系），所以 \(\chi\cdot\Delta\) 在 \(T\) 上是反对称的、标准正交的整系数 Laurent 多项式，只能是 \(\pm\det(t_i^{\lambda_j+n-j})\)；Peter–Weyl 定理说明每个 \(\lambda\) 都出现。令 \(t\to1\) 由 L'Hôpital 法则得到维数公式。

定理 2：乘以 \(\det^{c}\) 可设 \(\lambda_n\ge0\)。这时 \(\chi_\lambda\) 是 Schur 多项式 \(s_\lambda(t_1,\dots,t_n)\)，它等于形状为 \(\lambda\) 的半标准 Young 表的生成函数。去掉填 \(n\) 的格子，剩下形状 \(\mu\) 的半标准表，\(\lambda/\mu\) 是水平带，这恰好是交错条件；于是 \(s_\lambda(t_1,\dots,t_n)=\sum_\mu s_\mu(t_1,\dots,t_{n-1})\,t_n^{|\lambda|-|\mu|}\)，取 \(t_n=1\) 即得。∎

## 例子

取 \(U(3)\) 的 \(\lambda=(2,1,0)\)，它是伴随表示 \((1,0,-1)\) 乘以 \(\det\)。维数公式的三个因子是 \(\tfrac{2}{1},\tfrac{4}{2},\tfrac{2}{1}\)，即 \(\tfrac{2\cdot4\cdot2}{1\cdot2\cdot1}=\tfrac{16}2=8\)。与它交错的 \(\mu\) 是 \((2,1),(2,0),(1,1),(1,0)\)，作为 \(U(2)\) 的表示维数是 \(2,3,1,2\)，和为 \(8\)。Harish-Chandra 参数是 \(a=(3,1,-1)\)，四个 \(\mu\) 对应 \(b=(\tfrac52,\tfrac12),(\tfrac52,-\tfrac12),(\tfrac32,\tfrac12),(\tfrac32,-\tfrac12)\)，每一个都与 \(a\) 严格交错，例如 \(3>\tfrac52>1>\tfrac12>-1\)。同样，\(\lambda=(3,1,0)\) 的维数 \(15\) 等于它的六个分支 \((3,1),(3,0),(2,1),(2,0),(1,1),(1,0)\) 的维数 \(3+4+2+3+1+2\) 之和；\(\lambda=(a,0,0)\) 给出 \(\operatorname{Sym}^a\mathbb C^3\)，维数 \(\tfrac{(a+1)(a+2)}2\)。

## 在本问题中的作用

定号酉群上的自守形式在每个无穷位取值于紧群 \(U(n)\) 的一个不可约表示，这个表示的最高权就是形式的权（[[automorphic-forms-definite-unitary]]）。在这条路线的链里，向量是矩阵变量的多项式，\(U(N_j)\times U(N_{j+1})\) 在多项式上的分解由 \((\mathrm{GL}_n,\mathrm{GL}_m)\) 对偶给出，它的每一块都是这里的 \(\pi_\lambda\)（[[reductive-dual-pairs]]）。

链携带一组参数：\(k\) 个半整数 \(u_1>\dots>u_k\) 与 \(k-1\) 个整数 \(v_1,\dots,v_{k-1}\)，严格交错 \(u_1>v_1>u_2>\dots>v_{k-1}>u_k\)，外加 \(m\) 对间隔至少 \(\tfrac{t+3}2\) 的整数（\(k\) 为偶数，[[words-and-codes]]）。由定理 2，前两组恰好是 \(U(k)\supset U(k-1)\) 的一对在分支中相连的表示 \(\pi_\lambda,\pi_\mu\) 的 Harish-Chandra 参数。记账中顶 \(\tau\) 的权 \(a_\tau\) 绑在这组参数上：首末坐标是 \(a_\tau+\tfrac{k-1}2\) 与 \(-c_\tau-\tfrac{k-1}2\)，即最高权的首末坐标为 \(a_\tau\) 与 \(-c_\tau\)，其中 \(c_\tau\ge b'\) 是整数（[[seven-inequalities]]）。分支的无重数性说明，\(U(n)\supset U(n-1)\) 上的不变泛函在每对不可约表示上唯一到相差一个常数；这是经典上这类周期只能确定到一个标量的原因（[[bessel-periods]]）。代码中沿链的周期恒等式本身是从一条 theta 积分恒等式推出的，同样只精确到非零常数（[[seesaw-along-chain]]）。

## 出处

- Weyl 1925–1926（特征公式与积分公式）；Fulton–Harris 1991（\(U(n)\) 与 \(\mathrm{GL}_n\) 的最高权、维数公式）；Goodman–Wallach 2009（分支律与 Gelfand–Tsetlin 基）；Macdonald 1995（Schur 多项式的表格展开与分支）。
- paper-adriazola-route §4.3（权 \(a_\tau\) 与秩 \(k\) 的酉群上形式的参数，首末坐标 \(a_\tau+\tfrac{k-1}2\)、\(-c_\tau-\tfrac{k-1}2\)，那里记作 \(a_t\)、\(b_t\)）、§4.7（\(U(n+1)\) 到 \(U(n)\) 的无重数分支在 seesaw 中的作用）。
- alpoge-lean-archive：`src/Formalism/LocalRingCardinality/Params.lean`（`HCParam`：半整数 `u`、整数 `v` 的严格交错与 `b`、`e` 的间隔条件）。
