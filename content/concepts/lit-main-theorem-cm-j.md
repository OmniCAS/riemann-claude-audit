## 陈述

这一束是虚二次域与 CM 椭圆曲线的复乘理论，六条都是经典定理（[[complex-multiplication]]、[[main-theorem-cm]]）。记 \(K\) 为虚二次域，\(h_K\) 为类数，\(j(\mathfrak a)\) 为格 \(\mathfrak a\subset\mathbb C\) 对应的椭圆曲线 \(\mathbb C/\mathfrak a\) 的 \(j\) 不变量。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L1 Hilbert 类域与 \(j\) | \(K(j(\mathcal O_K))\) 是 Hilbert 类域，\([K(j(\mathcal O_K)):K]=h_K\)；\(j(\mathfrak a)=j(\mathfrak b)\) 当且仅当 \(\mathfrak a,\mathfrak b\) 同类；\(\{j(\mathfrak a)\}\) 恰有 \(h_K\) 个元素，就是 \(j(\mathcal O_K)\) 在 \(\operatorname{Gal}(H/K)\) 下的全部共轭 | 经 L19 | 忠实 | {{status:classical}} |
| L4 \(j\) 的复乘主定理 | 存在 Hilbert 类域 \(H\) 与 Artin 同构 \(\mathrm{Cl}(K)\cong\operatorname{Gal}(H/K)\)，对每个 \(\mathfrak a\) 有 \(K(j(\mathfrak a))=H\)，且 \([\mathfrak b]\) 把 \(j(\mathfrak a)\) 映到 \(j(\mathfrak b^{-1}\mathfrak a)\) | B8 | 忠实 | {{status:classical}} |
| L8 奇异模的 Galois 轨道 | \(j(\mathfrak a)\) 在 \(K\) 上代数，它在 \(\operatorname{Aut}(\mathbb C/K)\) 下的轨道恰是 \(\{j(\mathfrak b)\}\) | B8 | 忠实 | {{status:classical}} |
| L13 由 Weber 函数得到射线类域 | 设 \(d_K<-4\)，\(n\ge1\)。\(K\) 添加 \(j(\mathcal O_K)\) 与 Weber 函数 \(\tfrac{g_2g_3}{\Delta}\wp(z)\) 在 \(\mathcal O_K\) 的 \(n\) 分点（不在格中的 \(z/n\)）处的值，所得的域是 \(K\) 的模 \(n\mathcal O_K\) 的射线类域 | B7 | 特殊情形 | {{status:classical}} |
| L25 椭圆曲线的复乘主定理 | 设 \(\sigma\in\operatorname{Aut}(\mathbb C/K)\)，理想元 \(s\) 满足 \(\sigma|_{K^{\mathrm{ab}}}=\mathrm{art}(s)\)。对复椭圆曲线 \(E\) 与解析同构 \(\xi\colon\mathbb C/\mathfrak a\to E\)，存在唯一的解析同构 \(\xi'\colon\mathbb C/s^{-1}\mathfrak a\to E^{\sigma}\)，使对一切 \(x\in K/\mathfrak a\) 有 \(\xi(x)^{\sigma}=\xi'(s^{-1}x)\) | 经 L19 | 忠实 | {{status:classical}} |
| L26 在 \(p\) 外好约化的 CM 曲线 | 对素数 \(p\equiv3\pmod4\)，\(p>3\)，存在 \(F=\mathbb Q(j(\mathcal O_K))\)（\(K=\mathbb Q(\sqrt{-p})\)）上的椭圆曲线 \(A\)，\(j(A)=j(\mathcal O_K)\)，在 \(p\) 之外处处好约化，极小判别式为 \(-p^3\) | B7 | 忠实 | {{status:classical}} |

### 与原陈述的差别

L1、L4、L8 是关于奇异模的同一组经典事实的三种写法，用 \(\mathrm{Cl}(K)\) 在 \(\{j(\mathfrak a)\}\) 上的作用 \([\mathfrak b]\colon j(\mathfrak a)\mapsto j(\mathfrak b^{-1}\mathfrak a)\) 表述。L25 是复乘主定理的理想元形式，连同 \(\xi'\) 的唯一性；其中的 Artin 映射按代码自己的定义取，这个定义的五条刻画见 [[lit-global-artin-reciprocity]]。

L13 只对 \(d_K<-4\) 陈述，即排除了 \(\mathbb Q(i)\) 与 \(\mathbb Q(\sqrt{-3})\)：这两个域的单位群更大，经典定理要把 \(\wp\) 换成 \(\wp^2\) 或 \(\wp^3\)。所以它是特殊情形。

L26 是曲线 \(A(p)\)：它定义在 \(\mathbb Q(j)\) 上而不是在 \(K(j)\) 上，这正是路线需要的有理性。

## 例子

\(K=\mathbb Q(\sqrt{-15})\)，\(h_K=2\)。两个理想类的代表格是 \(\mathbb Z+\mathbb Z\tau_1\) 与 \(\mathbb Z+\mathbb Z\tau_2\)，\(\tau_1=\tfrac{1+\sqrt{-15}}2\)，\(\tau_2=\tfrac{-1+\sqrt{-15}}4\)（对应二次型 \(x^2+xy+4y^2\) 与 \(2x^2+xy+2y^2\)）。用 \(j=1728E_4^3/(E_4^3-E_6^2)\) 的 \(q\) 展开算得
\[
j(\tau_1)=-191657.8328\ldots,\qquad j(\tau_2)=632.8328\ldots,
\]
它们是 \(x^2+191025x-121287375\) 的两个根 \(\tfrac{-191025\mp85995\sqrt5}2\)。所以 \(H=K(j(\mathcal O_K))=K(\sqrt5)\)，这就是 L1。素数 \(2\) 在 \(K\) 中分裂（\(-15\equiv1\pmod8\)），它之上的素理想不是主理想（\(x^2+xy+4y^2\) 表不出 \(2\)），所以按 L4 它的 Frobenius 交换两个根；相应地 \(2\) 在 \(\mathbb Q(\sqrt5)\) 中惰性（\(5\equiv5\pmod8\)）。

L26 在 \(p=7\) 时：\(K=\mathbb Q(\sqrt{-7})\)，\(h_K=1\)，\(j(\mathcal O_K)=-3375\)，\(A(7)\colon y^2+xy=x^3-x^2-2x-1\) 的判别式是 \(-343=-7^3\)，导子 \(49\)。

## 在本问题中的作用

复乘给出路线里的 CM 点与宿主域上的显式类域论：有限位上的可除性用到 CM 椭圆曲线与它们的约化（[[complex-multiplication]]、[[main-theorem-cm]]），theta 核在 CM 点上的值用到 \(j\) 与 Weber 函数（[[cm-point-theta-kernels]]）。L4 与 L8 是 theta 局部输入束 B8 的字段，L13 与 L26 是酉群假设束 B7 的字段；L1 与 L25 不直接进入任何束，只用来证明 L19 这条定制陈述（[[lit-siegel-klingen-deligne-ribet]]）。六条都在代码中无条件地证明，不用 \(O\)（[[literature-module]]）{{status:code-review}}。

## 出处

- Deuring 1958，Shimura 1971（主定理、Hilbert 类域与射线类域），Silverman 1994（\(j\) 的 Galois 作用与主定理），Cox 1989（例子中的类多项式）；Gross 1980（曲线 \(A(p)\)）。
- alpoge-lean-archive，文献模块（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`）：
  - L1 `hilbertClassFieldJ'`；`GlobalTheory.Published.HilbertClassFieldJ`（`src/Development/AbelianVarietyTheory/PublishedTheorems/Divisors₂/ExistsEqOfNatCastMulMem.lean`）。
  - L4 `complex_multiplication_j_st_of_literature`；`GlobalTheory.Published.ComplexMultiplicationJSt`（`…/PublishedTheorems/PublishedFoundations/ComplexMultiplicationJPremises.lean`）。
  - L8 `ideal_invariants_one_orbit_st_of_literature`；`GlobalTheory.Published.IdealInvariantsOneOrbitSt`（`…/PublishedTheorems/GlobalTheta/ExistsMemIdealInvariants.lean`）。
  - L13 `weber_ray_field_st_of_literature`；`GlobalTheory.Published.WeberRayFieldSt`（`…/PublishedTheorems/WeberRayClassFields/WeberRayFieldSt.lean`），`weberSet` 与 `IsRay`（`src/Development/AbelianVarietyTheory/Definitions/HeightFunctions/FiniteDimensionalOfSz.lean`）。
  - L25 `ellipticMainTheoremCM'`；`GlobalTheory.Published.EllipticMainTheoremCM` 与 `Transports`（`…/Divisors₂/ExistsEqOfNatCastMulMem.lean`）。
  - L26 `cm_curve_good_outside_prime_st_of_literature`；`GlobalTheory.Published.CMCurveGoodOutsidePrimeSt` 与 `IsGoodCMCurve`（`…/Divisors₂/CmCurveGoodOutsidePrimePremises.lean`）。
- 例子中的 \(j\) 值由 \(E_4,E_6\) 的 \(q\) 展开（取 60 项）用标准库计算。
