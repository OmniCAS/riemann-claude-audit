## 陈述

**定理（Behrend）。**存在常数 \(c>0\)，使对每个 \(N\ge2\)，\(\{1,\dots,N\}\) 中有一个不含三项等差数列的子集 \(A\)，
\[
|A|\ \ge\ N\exp\bigl(-c\sqrt{\log N}\bigr).
\]
可以取 \(c=2\sqrt{2\log2}+o(1)\approx2.35\)。不含三项等差数列，即 \(x+z=2y\)（\(x,y,z\in A\)）只有平凡解 \(x=y=z\)。

## 证明

取整数 \(d\ge2\)、\(M\ge1\)。对 \(v=(v_0,\dots,v_{d-1})\in\{0,\dots,M-1\}^d\) 令 \(s(v)=\sum_iv_i(2M)^i<(2M)^d\)。因为 \(v_i+w_i<2M\)，\(s(v)+s(w)\) 的计算没有进位，所以 \(s(u)+s(w)=2s(v)\) 推出 \(u+w=2v\)（逐个坐标）。\(|v|^2=\sum v_i^2\) 只取 \(d(M-1)^2+1\le dM^2\) 个值，所以某个球面 \(|v|^2=r\) 上至少有 \(M^d/(dM^2)\) 个格点；令 \(A\) 为它们的像（平移 \(1\) 使之落在 \(\{1,\dots,(2M)^d\}\) 中）。若 \(u+w=2v\) 且 \(|u|=|v|=|w|\)，则 \(|v|^2=|(u+w)/2|^2\le\tfrac12(|u|^2+|w|^2)\)，等号只在 \(u=w\) 时成立，所以 \(u=v=w\)：\(A\) 不含三项等差数列。给定 \(N\)，取 \(d\approx\sqrt{2\log N/\log2}\)、\(M=\lfloor N^{1/d}/2\rfloor\)，则 \((2M)^d\le N\)，并且
\[
|A|\ \ge\ \frac{M^{d-2}}d\ \ge\ N\exp\Bigl(-\frac{2\log N}{d}-d\log2-O(\log\log N)\Bigr)=N\exp\bigl(-(2\sqrt{2\log2}+o(1))\sqrt{\log N}\bigr).
\]

## 例子

\(d=3\)，\(M=3\)：坐标取 \(0,1,2\)，底数 \(6\)。球面 \(|v|^2=5\) 上是 \((0,1,2)\) 的六个排列，像为 \(\{8,13,38,48,73,78\}\subset[0,215]\)。两两之和的一半 \(28,23,43,58,63,\dots\) 都不在集合中，所以它不含三项等差数列。构造的优势只在 \(N\) 很大时显现：\(N\to\infty\) 时 \(|A|/N\) 比 \(N\) 的任何负幂都下降得慢。

## 在本问题中的作用

单侧界的证明要在域\(E\)的无穷位中选一个稀疏的\(b\)-位集合：对不超过\(kt\)的素数\(\ell\)与\(0<i<j<l_0\)，不存在三个\(b\)-位\(\sigma\)、\(\pm\ell^i\sigma\)、\(\pm\ell^j\sigma\)（[[sizes-of-data]]）。这些位取成\(-g^e\)，\(g=1+3l_0q_0\)，指数\(e\)取自上面构造的一个加强形式：数字取在\(BH\)进制，于是所有权和不超过\(B\)的加权平均\((\alpha+\alpha')e_2\equiv\alpha e_1+\alpha'e_3\)同时被避开，而不只是\(x+z=2y\)；证明仍是球面的严格凸性（[[existence-of-data]]，引理 1 与命题 2）。稀疏性随后用于可除性界的可达（[[bound-attained]]）与\(\ell\)之上的局部损失（[[local-loss]]）。用到这一构造的代码文件见出处。

## 出处

- Behrend 1946（*Proc. Nat. Acad. Sci. USA* 32）；Salem–Spencer 1942（更早的较弱构造）。常数\(2\sqrt{2\log2}\)：标准的计算，见 Tao–Vu 2006（*Additive Combinatorics*）。
- 同时对多个方程成立的加强形式：Shapira，*Behrend-type constructions for sets of linear equations*，Acta Arith. 2006；比较 Alon–Shapira 2006，引理 4.1。
- Lean，commit `72fead10`：用到这一构造的是 `grh/src/New/Reduction/Data/Existence.lean`，其中 `New.exists_three_term_free` 是加强形式（用 Mathlib 的 `Behrend.exists_large_sphere`、`Behrend.sphere` 与 `Behrend.map`），`New.eq_of_add_mul_eq_of_sum_sq_eq` 是球面的严格凸性，`New.Parameters.exists_large_isSparse` 与 `New.Parameters.exists_isSparse` 由它构造稀疏的\(b\)-位。
- Liu，*The Rhythm of Primes*，§8.3，引理 8.5（第 30 页）。
