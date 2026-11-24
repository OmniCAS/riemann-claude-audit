## 陈述

记账中的七个不等式比较格的斜率（[[seven-inequalities]]），所以链中每个自守形式空间都要有整结构，提升与配对都要保持它。塔中的群都是定号的，一个自守形式就是有限个格类上取值于多项式函数空间的向量（[[automorphic-forms-definite-unitary]]），整性可以在 CM 点上检验。这一页讲 CM 点上 theta 核的整性，以及它为什么对水平一致。

### 用 CM 点定义的整性

设 \(\lambda\) 是系数域的一个素理想。在这条路线中，一个截面（链中某一层的形式）称为 **\(\lambda\) 整的**，如果它在每个好的 CM 点处的值是 \(\lambda\) 整的；好的 CM 点是带水平结构的 PEL 型模空间上、对应于具有复乘的阿贝尔簇的点，其中的嵌入满足一组好约化的条件（[[complex-multiplication]]、[[main-theorem-cm]]）。所以“在 CM 点上整”在这里是定义，不是另需证明的定理。要证明的是：这样定义的格具有不等式所要求的斜率，以及提升与配对把整的形式送到整的形式。

### 命题

命题（CM 点上的 theta 核，这条路线的声称）。设 \((V,W)\) 是记录一侧的一对 Hermite 空间，带有 Weil 表示的数据与水平 \(N\)，\(W\) 的秩 \(r\) 为奇数；设 \(\sigma\) 是系数域的一个好嵌入，\(\lambda\) 是位于好素数 \(p\) 之上的素理想，\(\mathcal O\) 是相应的赋值环。则

1. （CM 点上的展开）Weil 表示的 theta 核作用在一个平移和的标准 Schwartz 函数上，在每个点 \(g\) 处等于
\[
\theta(h,g)\,\Phi=\pm\,c_{\mathrm{cls}}\sum_k\beta_k\,\lambda_0\,c(g)\,\mu(g)\,\operatorname{rd}_U(f_k)(g),
\]
其中 \(\beta_k\in\mathcal O\)，\(c_{\mathrm{cls}}\) 是一个类标量，\(\lambda_0\) 是一个固定的因子，\(f_k\) 是模空间上的截面，它们在好的 CM 点处的值被一个显式的整数（由格的指标、水平商的阶、\(E\) 的判别式与 \(N\) 组成）界住；
2. （对水平一致的整性）对每个素数 \(\ell\)，有指数 \(c\ge0\)，使对每个水平与 \(\ell\) 互素的覆叠，测试向量的 theta 级数乘以 \(\ell^c\)、一个模为 \(1\) 的常数与一个扭特征的值之后，是这个覆叠上的一个整形式。指数 \(c\) 在选定覆叠（从而选定水平）之前就已确定。

机制是 Weil 关于 Schwartz 函数与格的陪集之间的对应。在 CM 点处，平移和的 Schwartz 函数是一个格的陪集的特征函数，theta 核就成为这个陪集上经典的短 theta 级数；水平结构的“标记”把各个陪集与水平相容地固定下来。标记好的陪集的短 theta 级数的整性是经典的。

## 证明

按现有的重构，证明分三步。第一，Weil 的对应：把 adèle 上的 theta 函数在 CM 点处写成经典的 theta 函数，平移和的标准函数对应格的一个陪集，theta 核成为这个陪集上的短 theta 级数。第二，第一个标记：由整体格在其完备化中的稠密性与射影提升性质，构造与水平相容的标记，把陪集固定下来。第三，标记好的陪集上短 theta 级数的整性：系数 \(\beta_k\) 是整的，指数 \(c\) 由格的指标与 \(\ell\) 在这些数据中的赋值决定；这些数据在选定水平之前已经给定，所以 \(c\) 对水平一致。

还有两条标记定理（自对偶 Hermite 格的对偶标记，以及标记点沿水平覆叠的提升）与七个整性指数的生成器没有读完，它们属于内部包 PC-7（[[package-pc7-small-leaves]]），预期的输入是初等的格代数与 PEL 模空间上水平结构的存在。

经典的一面可以完整证明一个最小的情形。

命题（\(\tau=i\) 处的 theta 常数）。记 \(\vartheta_2,\vartheta_3,\vartheta_4\) 为 Jacobi theta 常数。则 \(\vartheta_2(i)=\vartheta_4(i)\)，并且
\[
\Bigl(\frac{\vartheta_2(i)}{\vartheta_3(i)}\Bigr)^4=\Bigl(\frac{\vartheta_4(i)}{\vartheta_3(i)}\Bigr)^4=\frac12 .
\]

证明。由变换公式 \(\vartheta_4(-1/\tau)=\sqrt{-i\tau}\,\vartheta_2(\tau)\)，在 \(\tau=i\) 处 \(-1/\tau=i\)，\(\sqrt{-i\cdot i}=1\)，得 \(\vartheta_4(i)=\vartheta_2(i)\)。再由 Jacobi 恒等式 \(\vartheta_3^4=\vartheta_2^4+\vartheta_4^4\) 得 \(2\vartheta_2(i)^4=\vartheta_3(i)^4\)。∎

## 例子

数值上 \(\vartheta_3(i)=1.0864348\)，\(\vartheta_2(i)=\vartheta_4(i)=0.9135791\)，\(\vartheta_3(i)=\pi^{1/4}/\Gamma(\tfrac34)\)。三个 theta 常数本身都含有周期 \(\pi^{1/4}/\Gamma(\tfrac34)\)，但用同一个周期 \(\vartheta_3(i)\) 规范化之后，它们的四次方是 \(1,\tfrac12,\tfrac12\)：在 CM 点 \(i\) 处取值是代数的，乘以 \(2^1\) 之后在每个素数处都是整的，在奇素数 \(\ell\) 处本来就是整的。这就是命题第 2 条“乘以 \(\ell^c\) 之后整”的最小形式：\(c\) 只依赖于 \(\ell\) 与格的数据（这里 \(\ell=2\) 时 \(c=1\)，\(\ell\) 为奇数时 \(c=0\)）。

短 theta 级数的系数本身是整数。对格 \(\mathbb Z[i]\) 的陪集 \(\mathbb Z[i]+\tfrac12\)，
\[
\sum_{x\in\mathbb Z[i]+\frac12}q^{|x|^2}=q^{1/4}\bigl(2+4q+2q^2+4q^3+\cdots\bigr),
\]
例如 \(|x|^2=\tfrac54\) 的四个点是 \(\pm\tfrac12\pm i\)。陪集只影响指数的分母（这里是 \(4\)，即水平），不影响系数的整性。

## 在本问题中的作用

记录中的格 \(R\) 与 \(N_u\) 都用这种整性定义，记账中的斜率因此有意义（[[seven-inequalities]]）。一致性是关键：水平随尺度增长，若 \(c\) 依赖于水平，\(\ell^c\) 的损失就会进入斜率并随尺度变大。这是 Weil 表示（[[weil-representation]]）与整结构相遇的地方：命题中的 theta 核正是记录一侧公理化 Weil 表示的 theta 核。系数随后从大的 Galois 域下降到定义域（[[descent-integral-forms]]）。

不要把它与[惰性素数处的增益](#/book/i-gain)中的整性混淆：那里讲的是可除性一侧的核在惰性素数 \(p\) 处修正之后的 \(p\) 整性（[[theta-kernel-integrality-inert]]），核不同，素数也不同。

## 出处

- paper-adriazola-route §4.7（CM 点上的 theta 核是格陪集上经典的短 theta 级数；Weil 的对应与标记；\(\ell^c\theta=\sum_k\beta_k\lambda^cc\mu\operatorname{rd}_U(f_k)\)，\(c\) 在水平之前选定；\(\lambda\) 整性按 CM 点处的值定义；两条标记定理与七个生成器在 PC-7 中未读）。
- Weil 1964（Schwartz 函数与 theta 函数）；Mumford 1983（theta 常数、变换公式与 Jacobi 恒等式）；Shimura 1998（复乘阿贝尔簇与 CM 值的代数性）。
- alpoge-lean-archive：`Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/ExistsFormsThetaShortSeriesIdentity.lean`（`exists_forms_of_transSum`）；`Development/AbelianVarietyTheory/BlockTheory/NonGaloisCusps/IntegralSeries.lean`（`SerIntAt`、`SerInt`）；`Development/AbelianVarietyTheory/Proofs/SiegelThetaTransformation/DualHalfLevelMarkingExistsAndMatch.lean`（`dual_marking`）；`Formalism/LocalToGlobal/IndefiniteReal/LocalNewformFunction.lean`（`thetaKO`、`IsWeilDatumO`）。
- 数值：theta 常数由 \(q=e^{-\pi}\) 处的级数计算。
