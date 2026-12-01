## 陈述

几何弗罗贝尼乌斯在[[etale-cohomology-basics|上同调]]上的作用可以用来计算固定点。设 \(X\) 是 \(\mathbb F_q\) 上分离的有限型概形，\(\bar X\) 是它在代数闭包上的几何纤维，\(F\) 是几何弗罗贝尼乌斯。取一个不同于底域特征的素数 \(\ell\)。对每个整数 \(r\ge1\)，有
\[
\#X(\mathbb F_{q^r})
=\sum_i(-1)^i\operatorname{Tr}\bigl(F^r\mid
H_c^i(\bar X,\mathbb Q_\ell)\bigr).
\]
这就是**弗罗贝尼乌斯迹公式**（Frobenius trace formula）的常值系数情形。若取构造性的 \(\ell\) 进层 \(\mathcal F\)，也有带权版本，此时右边换成 \(\mathcal F\) 的紧支撑上同调，左边每个有理点以该点几何弗罗贝尼乌斯在茎上的迹为权。一点一权的形式允许把特征和放在同一个公式中。

## 证明

在 \(X\) 光滑且固有的情形，公式来自图像与对角线相交。把底域换成 \(\mathbb F_{q^r}\) 后，取相应的坐标弗罗贝尼乌斯映射。它的图像和对角线的交点就是有理点。映射的微分为零，故相交横截，交点各有重数一。将对角线的类通过乘积公式分解到各阶上同调与其对偶空间中，图像一侧诱导对应的拉回算子。每一阶与对角线配对，就是对该阶的一组基及其对偶基求和，得到算子的迹。交换带分次的因子带来符号 \((-1)^i\)。

一般版本把这一配对放到带紧支撑的上同调中，并用局部项记录系数层在各个固定点的作用。紧支撑的正合列允许把开集与闭补集的交替迹相加，对应于点数在同一分解下的可加性。这样处理仿射部分时，无穷远点无需另在公式中补回。

## 例子

在三次曲线 \(E/\mathbb F_5\) 上，第一上同调维数为 \(2\)。零阶与顶阶的迹分别为 \(1\) 与 \(5\)，故从 \(N_1=4\) 读得第一阶迹为 \(2\)。由对偶性，第一阶两个特征值的乘积是 \(5\)。记它们为 \(\alpha,\beta\)，则
\[
\operatorname{Tr}(F^3\mid H^1)
=\alpha^3+\beta^3
=(\alpha+\beta)^3-3\alpha\beta(\alpha+\beta)=8-30=-22.
\]
所以 \(N_3=1+125-(-22)=148\)。这个计算只用迹与行列式，不需要逐点检查 \(\mathbb F_{125}\) 上的仿射方程。结合闭点公式，可再读出次数为三的闭点有 \((148-4)/3=48\) 个。

带权公式也有一个可直接计算的例子。在 \(\mathbb F_5^\times\) 上，对每个点的权取平方根覆盖 \(y\mapsto y^2\) 的符号表示的迹。茎上作用为 \(1\) 或 \(-1\)，取决于弗罗贝尼乌斯是否固定该点的两个平方根。因此权值在 \(1,2,3,4\) 处分别为 \(1,-1,-1,1\)，其和为零。平方根覆盖的总空间仍是乘法群，有四个有理点。其中平凡表示已经贡献了四个，所以符号表示没有净贡献。一般特征和的几何估计正是从这种分解出发。

不同权函数可以放在同一个底空间上，每个权函数各自给出一个交替迹。这里的符号表示就是把覆盖的总点数分解后单独取出的一项。

## 在本问题中的作用

迹公式在有限域上把几何点数转成一个线性算子的谱数据，是[[explicit-formula|显式公式]]在有限域上的形式。主线不用它，而是用一个 Lefschetz 型的不动点公式：Atiyah 与 Bott 的 Woods Hole 公式（全纯 Lefschetz 公式）的一半，用于背景库在它自己的 \(\ell\) 进上同调之外并列构造的 Hodge 上同调（[[woods-hole-fixed-point]]，[[etale-cohomology-basics]]）。在酉群的 Kuga–Sato 型整模型上，Hecke 对应的各不动点（重合点）处的局部项按标记对分组，公式就变成一个只涉及 Hecke 函数的和为零。定理 C 的[同余部分](#/book/part-congruences)所用的 Galois 表示要经过这一步：由此证明定酉群上一个形式的 Hecke 特征值出现在上同调中。

## 出处

- Grothendieck 1977（《Cohomologie \(\ell\)-adique et fonctions \(L\)》，SGA 5）。Milne 1980（《Étale Cohomology》）。Deligne 1977（SGA \(4\frac12\)）。
- Lean，commit `72fead10`：`New.Variety.ellAdicCohom.woods_hole`（`Lib/Cohomology/WoodsHole.lean`）；`New.Variety.Model.isNullHecke_of_isNullFamily`（`Lib/Shimura/Transfer/Lefschetz.lean`），它把局部项的消失变成按标记对求和的消失；`New.Variety.exists_isCoefficientSystem`（`Lib/Shimura/Transfer/WeightOccurs.lean`），特征值系统的出现。全纯 Lefschetz 公式见 Atiyah–Bott 1967–1968。
