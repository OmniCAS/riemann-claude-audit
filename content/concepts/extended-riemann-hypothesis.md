## 陈述

把有理数域换成数域 \(K\) 时，素理想取代素数。记 \(\mathcal O_K\) 为整数环，\(N\mathfrak a=|\mathcal O_K/\mathfrak a|\) 为非零整理想的范数。**数域的泽塔函数**（Dedekind zeta function）在 \(\operatorname{Re}s>1\) 上可写成理想和或素理想乘积。
\[
\zeta_K(s)=\sum_{\mathfrak a\ne0}(N\mathfrak a)^{-s}
=\prod_{\mathfrak p}(1-(N\mathfrak p)^{-s})^{-1}.
\]
乘积遍历非零素理想。同一个有理素数上方可以有多个素理想，它们的范数也可能是该素数的不同次幂。这里的局部因子因此记录了素数在 \(K\) 中的分解信息。

记 \(d_K\) 为判别式，\(r_1\) 为实嵌入个数，\(r_2\) 为共轭复嵌入对数。把 \(\zeta_K\) 乘上
\[
|d_K|^{s/2}\bigl(\pi^{-s/2}\Gamma(s/2)\bigr)^{r_1}
\bigl(2(2\pi)^{-s}\Gamma(s)\bigr)^{r_2}
\]
得到完备函数 \(\Lambda_K(s)\)。它亚纯延拓到全平面，在 \(s=0,1\) 处有单极点，并满足 \(\Lambda_K(s)=\Lambda_K(1-s)\)。其零点就是 \(\zeta_K\) 的非平凡零点，位于 \(0<\operatorname{Re}s<1\)。

**扩展黎曼猜想**（extended Riemann hypothesis，简称 ERH）在数域的泽塔函数这一层次上断言，每个数域 \(K\) 的上述零点都满足 \(\operatorname{Re}s=\tfrac12\)。还可以对 \(K\) 的酉[[hecke-characters|赫克 \(L\) 函数]]提出同样的猜想。平凡特征对应 \(\zeta_K\)。再往外一层，可以对一般线性群上的酉尖[[automorphic-forms-adelic|自守 \(L\) 函数]]的标准非平凡零点提出临界线猜想。各层次的名称在文献中有不同用法，具体的函数族决定了陈述的范围。

## 证明

若 \(K/\mathbb Q\) 是有限阿贝尔扩张，类域论把 \(\operatorname{Gal}(K/\mathbb Q)\) 的一维特征对应到一组本原 Dirichlet 特征 \(\chi^*\)，并给出
\[
\zeta_K(s)=\prod_{\chi^*}L(s,\chi^*).
\]
在未分歧素数处，这可以逐个局部因子理解。若该素数的弗罗贝尼乌斯元阶为 \(f\)，各特征在这个元上的值取遍 \(f\) 次单位根，每个值出现 \([K:\mathbb Q]/f\) 次。将这些值代入 Euler 因子，得到 \((1-p^{-fs})^{-[K:\mathbb Q]/f}\)，正好对应 \([K:\mathbb Q]/f\) 个范数为 \(p^f\) 的素理想。在分歧素数处只取在惯性子群上平凡的特征，同样的计算在惯性商群中进行。等式先在绝对收敛半平面成立，再由亚纯延拓推广。各因子在开临界带内全纯，因此[[grh-dirichlet|Dirichlet 情形的 GRH]]若成立，便推出阿贝尔数域的 ERH。

## 例子

取 \(K=\mathbb Q(i)\)，则 \(\zeta_K(s)=\zeta(s)L(s,\chi_{-4})\)，其中 \(\chi_{-4}\) 在模 \(4\) 的两个可逆类上分别取 \(1\) 与 \(-1\)。素数 \(5\) 分解为两个范数为 \(5\) 的素理想，所以其局部因子为
\[
(1-5^{-s})^{-2}=1+2\cdot 5^{-s}+3\cdot 25^{-s}+\cdots .
\]
范数为 \(25\) 的三个理想正是 \((2+i)^2\)、\((5)\) 和 \((2-i)^2\)。素数 \(3\) 惰性，只有一个范数为 \(9\) 的素理想。两个 Dirichlet 因子相乘也给出 \((1-3^{-s})^{-1}(1+3^{-s})^{-1}=(1-9^{-s})^{-1}\)。在分歧的素数 \(2\) 处，\(\chi_{-4}(2)=0\)，局部因子仅由 \(\zeta\) 提供。

作为对照，取 \(K=\mathbb Q(\sqrt[3]{2})\)。模 \(5\) 时有分解
\[
X^3-2\equiv(X-3)(X^2+3X+4)\pmod5 .
\]
二次因子的判别式是 \(3\) 模 \(5\)，不是平方。由于 \(5\) 不整除多项式的判别式，这两个因子给出范数分别为 \(5,25\) 的素理想。于是该处的局部因子为 \((1-5^{-s})^{-1}(1-25^{-s})^{-1}\)。这个非 Galois 三次域的泽塔函数在除去 \(\zeta\) 后，剩下的是 Galois 闭包的二维表示所对应的因子，恰好在这里留下 \((1-25^{-s})^{-1}\)。

## 在本问题中的作用

阿贝尔分解说明 Dirichlet \(L\) 函数的 GRH 同时约束交换数域的素理想；一般数域的分解中会出现高维表示的因子，需要它们的零点信息来控制[[global-class-field-theory|素数的分解型]]。主线既不用也不声称 ERH：它的定理只涉及 Dirichlet \(L\) 函数（[[endgame-reduction]]）。数域上的 Hecke \(L\) 函数只通过它们的值与在 \(s=1\) 处的性质进入证明：延拓到 \(s=1\)、在那里不为零以及由此得到的素数密度，还有 theta 提升的范数中整数点处的 Hecke \(L\) 值（[定理 C](#/book/part-determinant)），从不涉及它们在临界带中的零点。

## 出处

Neukirch 1999（《Algebraic Number Theory》）。Iwaniec–Kowalski 2004（《Analytic Number Theory》）。有效素数分解估计见 Lagarias–Odlyzko 1977。Lean，commit `72fead10`：`Lib/ClassField/HeckeL/ContinuationAtOne.lean`（Hecke \(L\) 函数在 \(s=1\) 的延拓、素数密度与不为零）；theta 提升的 Hecke \(L\) 值在 `New/OneLift/HeckeValues` 中。
