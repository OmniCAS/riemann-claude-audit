## 陈述

定理（Behrend）。存在常数 \(c>0\)，使对每个 \(N\ge2\)，\(\{1,\dots,N\}\) 中有一个不含三项等差数列的子集 \(A\)，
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

在[宿主域](#/book/h-hosts)一章，宿主的群 \(H\) 中要选一个“厚集” \(T_2\)：它在 \(H\) 中的密度至少是 \(x^{-\varepsilon}\)，并且对 \(T_2\) 中两两不同的 \(s_1,s_2,s_3\) 与满足 \(0<|i|,|j|\le L\)、\(i\ne j\) 的整数 \(i,j\)，\(j(s_2-s_1)\ne i(s_3-s_1)\)。证明用的正是上面的球面构造，加上一个伸缩参数（[[good-host-conditions]] 引理 1）；做这一构造的模块在最终定理的模块级导入闭包中，这是模块层面的证据，不是声明层面的依赖闭包。窗口的选取不用 Behrend 构造：\(\text{Ш}\) 窗口界的窗口是由鸽笼原理选出的（[[window-lemma]]）。

## 出处

- Behrend 1946（*Proc. Nat. Acad. Sci. USA* 32）；Salem–Spencer 1942（更早的较弱构造）。常数 \(2\sqrt{2\log2}\)：标准的计算，见 Tao–Vu 2006（*Additive Combinatorics*）。
- 厚集的选取用 Mathlib 的 `Behrend.sphere`、`Behrend.map`：paper-jaswal-zenodo，时间线对照表第 19 项（§7）；paper-adriazola-route §9（供给的尺寸引理归结到 Behrend 构造）。
- alpoge-remark，时间线第 11、19 条（Iwasawa 塔的选取用到 Behrend 的构造）与脚注 7。
- alpoge-lean-archive：`src/Formalism/FrobeniusOrbits/FrobeniusOrbitsProofs/ThickExists.lean`（`hostThickExists`，用 Mathlib 的 `Behrend.sphere`、`Behrend.map`、`Behrend.exists_large_sphere`）；`src/Formalism/FrobeniusOrbits/HostThickExists.lean`（`NoRel`）；`src/Formalism/BehrendSets/`（代码自带的 Behrend 集）。两者的模块都在最终定理的模块级导入闭包中。
