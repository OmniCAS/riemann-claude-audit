## 内容

域 \(k\) 上的**阿贝尔簇**是连通、光滑、真的群簇；它是交换的，并且是射影的。在 \(\mathbb C\) 上它是一个复环面 \(\mathbb C^g/\Lambda\)，带有 **Riemann 型**：正定 Hermite 型 \(H\)，满足 \(\operatorname{Im}H(\Lambda,\Lambda)\subset\mathbb Z\)；选定一个就是选定一个极化，\(\operatorname{Im}H\) 在 \(\Lambda\) 上幺模时称为主极化。对在 \(k\) 中可逆的 \(n\)，\(n\) 挠点 \(A[n](\bar k)\cong(\mathbb Z/n)^{2g}\)，Tate 模 \(T_\ell A=\varprojlim A[\ell^m]\cong\mathbb Z_\ell^{2g}\) 上有 Galois 群的作用。椭圆曲线是 \(g=1\) 的情形（[[elliptic-curves]]）。

### 阿贝尔概形

**阿贝尔概形** \(A\to S\) 是几何纤维连通的光滑真群概形。它沿零截面的余切层 \(\omega_{A/S}\) 是秩 \(g\) 的局部自由层；\(\det\omega_{A/S}\) 称为 **Hodge 丛**。相对 de Rham 上同调 \(H^1_{\mathrm{dR}}(A/S)\) 是秩 \(2g\) 的局部自由层，与基变换交换，带有 Hodge 滤过
\[
0\to\omega_{A/S}\to H^1_{\mathrm{dR}}(A/S)\to\operatorname{Lie}(A^\vee/S)\to0 .
\]

### 复乘

设 \(E\) 是 \(2g\) 次 CM 域，\(\Phi\) 是 CM 型，即从每对复共轭嵌入中各取一个所得的 \(g\) 个嵌入 \(E\to\mathbb C\)。对分式理想 \(\mathfrak a\)，\(\mathbb C^g/\Phi(\mathfrak a)\) 是阿贝尔簇，\(\mathcal O_E\) 经由 \(\Phi\) 作用在其上。按 Shimura 与 Taniyama 的理论，以 \(\mathcal O_E\) 复乘的阿贝尔簇定义在数域上，处处有潜在好约化，Galois 群经由反射域的一个代数 Hecke 特征作用在它的挠点上；\(g=1\) 时这就是复乘的主定理（[[main-theorem-cm]]、[[cm-hecke-characters]]）。

### 形变

设 \(S_0\subset S\) 是由一个带幂零除幂的理想定义的闭浸入，例如 \(p\ge3\) 时的 \(\operatorname{Spec}W_n(k)\subset\operatorname{Spec}W_{n+1}(k)\)。按 Grothendieck–Messing 定理，把阿贝尔概形 \(A_0/S_0\) 提升到 \(S\)，等价于把 Hodge 滤过 \(\omega_{A_0}\) 提升为它的 Dieudonné 晶体在 \(S\) 上的值 \(\mathbb D(A_0)_S\) 的一个直和项。按 Serre–Tate 定理，\(A_0\) 的形变等价于它的 \(p\) 可除群的形变。

### 晶体比较

若 \(A\) 在剩余域为 \(k\) 的 \(p\) 进域的整数环上有好约化 \(A_0\)，则表示 \(V_pA\) 是晶体的，\(H^1_{\text{ét}}(A_{\bar K},\mathbb Q_p)\) 的 \(D_{\mathrm{cris}}\) 就是 \(H^1_{\mathrm{cris}}(A_0/W(k))[1/p]\)，Frobenius 相符，扩张纯量到该域后 Hodge 滤过也相符。在整的层面，\(p\) 可除群的 Hodge–Tate 映射给出序列 \(0\to\operatorname{Lie}(A)\otimes\mathcal O_{\mathbb C_p}(1)\to T_pA\otimes\mathcal O_{\mathbb C_p}\to\omega_{A^\vee}\otimes\mathcal O_{\mathbb C_p}\to0\)，它在相差被 \(p^{1/(p-1)}\) 零化的模的意义下正合。

## 例子

曲线 \(y^2=x^3-x\) 经 \([i](x,y)=(-x,iy)\) 以 \(\mathbb Z[i]\) 复乘。它的 de Rham 上同调有基 \(\omega=dx/y\)、\(\eta=x\,dx/y\)，而
\[
[i]^*\omega=\frac{d(-x)}{iy}=i\,\omega,\qquad [i]^*\eta=\frac{(-x)\,d(-x)}{iy}=-i\,\eta .
\]
所以 \(H^1_{\mathrm{dR}}\) 分解为 \(\mathbb Z[i]\) 的两条特征线，Hodge 滤过 \(\omega_E=\mathbb C\omega\) 是 \(i\) 按恒等嵌入作用的那一条：CM 型在 Hodge 滤过上看得见，而 \(\eta\) 映满 \(\operatorname{Lie}(E^\vee)=H^1(E,\mathcal O)\)。\(\omega\) 的实周期是 \(2\int_1^\infty dx/\sqrt{x^3-x}=\Gamma(\frac14)^2/\sqrt{2\pi}=5.2441\)，与 Chowla–Selberg 公式相符（[[chowla-selberg-formula]]）。这条曲线在 \(2\) 之外有好约化；在 \(\mathbb Q(i)\) 中惰性的素数 \(p\equiv3\pmod4\) 处，约化是超奇异的（[[complex-multiplication]]）。

## 在本问题中的作用

主线在构造定酉群特征形式的 Galois 表示的几何部分用阿贝尔簇（[[shimura-in-lib]]、[[galois-reps-definite-unitary]]）：带 \(\mathcal O_E\) 作用、签名 \((1,n-1)\) 的 PEL 型阿贝尔簇，它们的复一致化（Appell–Humbert 定理与 theta 函数），沿 \(\mathbb C\) 的赋值环的好约化（CM 情形按 Serre–Tate），阿贝尔概形之间拟有限满同态的有限平坦性，以及 theta-null 点的闭包上的阿贝尔概形族。这里不表示模函子，而用 Mumford 的 theta-null 嵌入代替，Kuga–Sato 型的整模型建在这个族上（[[kuga-sato-varieties]]、[[shimura-varieties]]）。形变只用一个切空间的界（[[lit-grothendieck-deformation]]）。上面的晶体比较以真射光滑簇的 \(p\) 进比较定理的形式出现（[[padic-comparison-in-lib]]）；整的 Hodge–Tate 序列不用。

## 出处

- Mumford 1970（阿贝尔簇、Riemann 型、挠点）；Milne 1986（阿贝尔簇）；Shimura–Taniyama 1961、Shimura 1998（阿贝尔簇的复乘）；Serre–Tate 1968（好约化）；Grothendieck 1974、Messing 1972（\(p\) 可除群与晶体的形变）；Katz 1981（Serre–Tate 定理）；Fontaine–Messing 1987、Faltings 1989（晶体比较）；Fargues（整的 Hodge–Tate 序列）；Bosch–Lütkebohmert–Raynaud 1990（Néron 模型）。
- Lean（提交 `72fead10`）：`Lib/Shimura/IntegralModel/TowerExistence.lean`（`New.Variety.exists_model`：签名 \((1,n-1)\) 的 Kuga–Sato 型整模型，带水平覆盖与同余关系）；`Lib/Shimura/Eigenspace.lean`（`New.Variety.Model.exists_galois_rep`：由 Hecke 特征系统切出的 Galois 表示）；`Lib/Shimura/CongruenceRelation/EichlerShimura.lean`（`New.Variety.ellAdicCohom.congruence_relation`）；`Lib/Shimura/Uniformisation/AppellHumbert.lean`（Appell–Humbert 定理）；`Lib/Shimura/GoodReduction/MultiplicativeNorm.lean`（PEL 阿贝尔簇的好约化）；`Lib/Shimura/AbelianScheme/IsogenyFlatness.lean`（有限平坦性）。
- Liu，*The Rhythm of Primes*，附录 B.23，定理 B.36 及其出处说明，第 480 页。
- 数值：直接计算。
