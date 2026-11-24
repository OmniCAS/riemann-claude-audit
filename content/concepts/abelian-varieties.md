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

阿基米德侧的酉 Shimura 簇是带有宿主域整数环作用、极化与水平结构的阿贝尔簇的模空间（[[shimura-varieties]]）；它们的 Hodge 丛承载自守形式，这些形式的格在 [[cusp-form-covolume-bound]] 中被界定。那个界之所以对水平一致，靠的是一个精确的局部恒等式，它在好素数处比较万有阿贝尔概形的 de Rham 格（它的 Lie 代数与余切空间）与相应的 Hodge–Tate 格；那里用到的包含 \(\operatorname{Lie}\subseteq W\subseteq(\zeta_p-1)^{-1}\operatorname{Lie}\) 就是上面的整 Hodge–Tate 陈述，它在代码中的证明属于未读的 PC-1 包（[[package-pc1-local-hodge-tate]]）。Zarhin 技巧与 Dieudonné 理论的一个棱柱形式也在有名字的协体积输入之中。CM 椭圆曲线及其周期经由 [[cm-mean-period]] 进入大小一侧，晶体表示则在 Galois 侧再次出现（[Tate–Shafarevich 群与 Galois 表示](#/book/part-galois)）。

## 出处

- Mumford 1970（阿贝尔簇、Riemann 型、挠点）；Milne 1986（阿贝尔簇）；Shimura–Taniyama 1961、Shimura 1998（阿贝尔簇的复乘）；Grothendieck 1974、Messing 1972（\(p\) 可除群与晶体的形变）；Katz 1981（Serre–Tate 定理）；Fontaine–Messing 1987、Faltings 1989（晶体比较）；Fargues 的整 Hodge–Tate 序列按 paper-adriazola-route §4.6 的引用。
- paper-adriazola-route §4.6（格 \(\mathrm{Lie}_\tau\)、\(W_\tau\)、\(\omega_\tau\)、\(\omega^{\mathrm{HT}}_\tau\) 与夹逼），§1.3（PC-1）。
- paper-jaswal-zenodo §4.6 与 §6（协体积的输入：Dieudonné 理论的一个棱柱形式、Zarhin 技巧）。
- 数值：直接计算。
