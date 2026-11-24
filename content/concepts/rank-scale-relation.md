## 定义

这一页固定提升链与宿主的全部大小。它们都由一个尺度决定。

定义 1（尺度）。**尺度**（scale）是三元组 \((x,\varepsilon,J)\)，\(x>1\)，\(0<\varepsilon<\tfrac1{52}\)，\(J\ge1\)。由它导出
\[
L=x^{\varepsilon},\qquad b=e^{L},\qquad a=xb,\qquad X'=\exp\bigl(x^{\varepsilon/3}\bigr),\qquad b'=\frac a{X'},\qquad \delta_1=x^{-\varepsilon/8}.
\]
\(x\) 是我们关心素数分布的尺度，\(a\) 是求导的阶的大小，\(b\) 是“厚”节点的大小，\(b'\) 是其余节点的上限，\(X'\) 是其余节点所检验的尺度（[[inert-prime-credit]]）。

定义 2（秩）。设 \(n\) 是宿主的 Galois 群中有限交换部分 \(H\) 的阶（[[host]]），\(f=2n\)。**秩向量**（rank vector）是整数 \(k,m,t\)，\(k,m\) 为偶数，\(t\) 为奇数，满足
\[
2\le m,\quad m+3\le k,\quad k+m+4\le t,\quad 3m<t,\quad m\le2n\le k,\quad m^2\le k+m(t+1).
\]
记 \(r=k+m-1\)，\(N_j=k+j(t+1)\)（\(0\le j\le m\)）：\(N_j\) 是提升链第 \(j\) 层空间的维数，每步增加 \(t+1\)（[[column-chain]]）。

定义 3（秩–尺度关系 (RV)）。在尺度 \(x\) 处要求
\[
x^{2+8\varepsilon}\le n\le2x^{2+8\varepsilon},\qquad \sqrt{x\delta_1}\le m\le2\sqrt{x\delta_1},\qquad x^{9/2+10\varepsilon}\le k\le2x^{9/2+10\varepsilon},
\]
并由 \(r+t=8fr+4+T_On_W\) 定出 \(t\)，其中 \(T_O=\lceil x^{377}\rceil\)，\(n_W=8\bigl\lceil\tfrac{10r}8\bigl(f+f^2(k-1)^3L^2/m\bigr)\bigr\rceil\)。因为 \(\sqrt{x\delta_1}=x^{1/2-\varepsilon/16}\)，链长 \(m\asymp x^{1/2-\varepsilon/16}\)。

命题 1（秩与大小）。设 \(0<\varepsilon<\tfrac1{52}\)。存在 \(x_0\)，使得对 \(x\ge x_0\) 与 \([x^{2+8\varepsilon},2x^{2+8\varepsilon}]\) 中的每个整数 \(n\)：

(i) 有满足定义 2 与定义 3 的偶数 \(m,k\) 与奇数 \(t\)；

(ii) 对每个这样的 \(m,k\)，以及满足 \(N_T\ge\tfrac12\delta_1n\)、\(x^{-\varepsilon}n\le N_2\le n\) 的整数 \(N_T,N_2\)，
\[
a\le2xb,\quad N_T\ge\tfrac12x^{-\varepsilon/8}n,\quad x^{1/2-\varepsilon}\le m\le x^{1/2+\varepsilon/2},\quad xm\le k\le n^2x^{1/2-\varepsilon},\quad x^{3\varepsilon/8}\ge26 .
\]

(ii) 中的不等式正是误差估计所用的全部大小条件（[[three-error-shapes]]）；\(N_T\) 与 \(N_2\) 是顶的集合 \(T\) 与厚集 \(T_2\) 的元素个数。

两个指数 \(2\) 与 \(\tfrac92\) 不是随意的。设词的个数 \(|W|\) 满足 \(\log|W|\ge c\,m^5n\,x^{\varepsilon}\)（\(c>0\) 是常数），词由长度 \(k-2\) 的二进制串单射编码（[[words-and-codes]]），这只给出 \(|W|\le2^{k-2}\)；大小条件另外要求 \(|W|\le2^{k-3}\)。

命题 2（指数是被迫的）。若 \(\log|W|\ge c\,m^5n\,x^\varepsilon\)，\(|W|\le2^{k-3}\)，\(k\le n^2x^{1/2-\varepsilon}\)，且 \(m\ge x^{1/2-\varepsilon}\)，则
\[
n\ge\frac c{\log2}\,x^{2-3\varepsilon},\qquad k\ge\Bigl(\frac c{\log2}\Bigr)^2x^{9/2-7\varepsilon}.
\]

在路线中，\(|W|=\lceil C_0\Gamma_P^2/\sigma\rceil\)，其中 \(x^{-C_F}/C_0^2\le\sigma\le x^{-C_F}\)，阿基米德侧的常数 \(\Gamma_P\) 满足 \(\log\Gamma_P=C_\Gamma\,m^5f\,x^{\varepsilon}\)，所以命题 2 的假设成立。

## 证明

命题 1 (i)。取 \(x_0\) 使 \(\sqrt{x\delta_1}\ge2\)、\(x^{5\varepsilon}\ge2\)、\(x^{3\varepsilon/8}\ge26\)、\(x^{5/2}\ge4\)。区间 \([\sqrt{x\delta_1},2\sqrt{x\delta_1}]\) 与 \([x^{9/2+10\varepsilon},2x^{9/2+10\varepsilon}]\) 的长度都至少为 \(2\)，各含一个偶数，取作 \(m\) 与 \(k\)。由 \(r+t=8fr+4+T_On_W\) 定义 \(t\)：\(r=k+m-1\) 是奇数，\(8fr+4\) 与 \(n_W\) 是偶数，所以 \(t\) 是奇数；又 \(f\ge1\)，所以 \(t\ge7r+4\ge k+m+4\)。由 \(r\ge m\) 得 \(t\ge7m+4\)，于是 \(3m<t\) 且 \(m^2\le m(t+1)\)。\(2\le m\) 与 \(m+3\le k\) 显然；\(m\le2\sqrt x\le2n\)；\(2n\le4x^{2+8\varepsilon}\le x^{9/2+10\varepsilon}\le k\)。

命题 1 (ii)。前两个不等式由 \(a=xb\) 与 \(\delta_1=x^{-\varepsilon/8}\) 得到。\(m\ge x^{1/2-\varepsilon/16}\ge x^{1/2-\varepsilon}\)，\(m\le2x^{1/2-\varepsilon/16}\le x^{1/2+\varepsilon/2}\)。于是 \(xm\le2x^{3/2}\le k\)，而
\[
k\le2x^{9/2+10\varepsilon}\le x^{9/2+15\varepsilon}=\bigl(x^{2+8\varepsilon}\bigr)^2x^{1/2-\varepsilon}\le n^2x^{1/2-\varepsilon}.
\]

命题 2。由假设，\(c\,m^5n\,x^\varepsilon\le\log|W|\le(k-3)\log2<k\log2\le n^2x^{1/2-\varepsilon}\log2\)。两边除以 \(n\log2\)，再用 \(m^5\ge x^{5/2-5\varepsilon}\)，得 \(n\ge\frac c{\log2}x^{5/2-5\varepsilon}x^{2\varepsilon-1/2}=\frac c{\log2}x^{2-3\varepsilon}\)。代回 \(k>\frac c{\log2}m^5n\,x^\varepsilon\) 即得 \(k\) 的下界。

## 例子

取 \(\varepsilon=\tfrac1{100}\)。以 \(x\) 的幂表示，各量的大小是
\[
\begin{array}{lll}
n & x^{2.08}\text{ 到 }2x^{2.08} & \text{宿主次数 }4n\\
m & x^{0.499375}\text{ 到 }2x^{0.499375} & \text{链长}\\
k & x^{4.6}\text{ 到 }2x^{4.6} & \text{基秩}\\
N_T & \ge\tfrac12x^{2.07875} & \text{顶的个数}\\
N_2 & \ge x^{2.07} & \text{厚集的大小}\\
\log b & x^{0.01} & b\text{ 比 }x\text{ 的任何幂都大}
\end{array}
\]
词数的检验：\(m^5f\,x^\varepsilon\le2^5\cdot4\,x^{5/2-5\varepsilon/16+2+8\varepsilon+\varepsilon}=128\,x^{9/2+139\varepsilon/16}\)，与 \(k\ge x^{9/2+10\varepsilon}\) 相比少了因子 \(x^{21\varepsilon/16}/128\)，而 \(\log|W|\le2C_\Gamma m^5f\,x^\varepsilon+C_F\log x+O(1)\)，所以 \(x\) 足够大时 \(\log|W|\le(k-3)\log2\) 成立。条件 \(m^2\le k+m(t+1)\) 自动成立，因为 \(m^2\le4x\le k\)。

这些不等式只在 \(x\) 极大时才有内容。取 \(x=10^4\)：\(\delta_1=10^{-0.005}\approx0.98855\)，\(\sqrt{x\delta_1}\approx99.43\)，所以 \(m\) 是 \([99.43,198.86]\) 中的偶数，例如 \(m=100=\sqrt x\)；\(n\) 在 \([2.09\times10^8,4.18\times10^8]\) 中；\(k\ge10^{18.4}\approx2.5\times10^{18}\)；但 \(b=\exp(10^{0.04})\approx2.99\)，\(X'=\exp(10^{0.0133})\approx2.80\)，离“比 \(x\) 的任何幂都大”还很远。命题 1 中的 \(x_0\) 要大到 \(x^{3\varepsilon/8}\ge26\)，即 \(x\ge26^{800/3}\approx10^{377}\)。

## 在本问题中的作用

链长 \(m\asymp x^{1/2-\varepsilon/16}\) 是这条路线的 Stepanov 平衡：误差中一次性的部分按 \(x/m\) 下降，每步的代价按 \(m\) 累加，两者在 \(m\approx\sqrt x\) 处相等，这就是窗口不等式中指数 \(\tfrac12\) 的来源（[[three-error-shapes]]、[[stepanov-method]]）。基秩 \(k\) 被夹在两个要求之间：误差 \(xm/k\) 要求 \(k\ge xm\)，误差 \(k\,x^{c\varepsilon}/(nN_T)\) 要求 \(k\le n^2x^{1/2-\varepsilon}\)；命题 2 说明词的个数与条件 \(|W|\le2^{k-3}\) 把 \(k\) 推到 \(x^{9/2}\) 附近，从而把宿主的次数推到 \(x^{2}\) 附近。宿主的构造在[宿主域与窗口各尺度上的数据](#/book/h-hosts)一章；这里的 \(n\) 与 \(H\) 的结构见 [[host]]，顶的份额见 [[host-conditions]]。

## 出处

- paper-adriazola-route §9.1（尺度的定义；Proposition 9.1 及其证明，含 \(T_O\)、\(n_W\) 与 \(t\) 的定义方程），Proposition 9.2（节点），Proposition 7.4（大小的算术）。
- paper-rubinstein-zeta §I.4.3（式 (I.20)：\(b=\exp(x^\varepsilon)\)、\(a\approx xb\)），§I.5（\(m=x^{1/2+O(\varepsilon)}\)、\(k=x^{9/2+O(\varepsilon)}\)、\(n\approx x^{2+8\varepsilon}\)），§I.8（四个误差与 \(k\)、\(n\) 的代价）。
- alpoge-lean-archive：`Formalism/LocalRingCardinality/DataParams₂.lean`（`Scale`、`Scale.L`、`Scale.b`、`Scale.a`、`Scale.X'`、`Scale.b'`、`Scale.delta1`、`SizeData₂.Gam_eq`）；`Formalism/LocalRingCardinality/Params.lean`（`Ranks`、`Ranks.N`、`Ranks.r`）；`Development/AbelianVarietyTheory/Definitions/GlobalTwisting/PairRowIffQdRows.lean`（`RankVal`）；`Formalism/SizeWindowBrackets/SChain.lean`（`RestSize`、`SizesTextAt`）；`Formalism/LocalRingCardinality/DataParams.lean`（`ParameterChoice'.words_le`、`ParameterChoice'.SgWin`）；`Formalism/SizeWindowBrackets/MatrixFamilyBoundsOfCardEqCeil.lean`（`WordCount`、`WordLog`）。
