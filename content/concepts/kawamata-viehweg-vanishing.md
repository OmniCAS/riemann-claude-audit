## 陈述

设 \(X\) 是 \(\mathbb C\) 上 \(n\) 维光滑射影簇，\(K_X\) 是典范丛，\(L\) 是 \(X\) 上的线丛。

定义。若对每条不可约曲线 \(C\subset X\) 都有 \(L\cdot C=\deg(L|_C)\ge0\)，称 \(L\) 为 **nef**；若有 \(c>0\) 使对所有足够大且足够可除的 \(m\) 有 \(h^0(X,L^{\otimes m})\ge c\,m^n\)，称 \(L\) 为 **big**。对 nef 的 \(L\)，渐近 Riemann–Roch 给出 \(h^0(X,L^{\otimes m})=\frac{(L^n)}{n!}m^n+O(m^{n-1})\)，所以 nef 线丛为 big 当且仅当顶自交数 \((L^n)\) 为正。丰沛线丛是 nef 且 big 的；反之不然。

定理（Kawamata–Viehweg 消没）。若 \(N\) 是 nef 且 big 的，则对一切 \(q>0\) 有 \(H^q(X,K_X\otimes N)=0\)。

\(N\) 丰沛时这就是 Kodaira 消没定理。Nadel 消没定理更进一步：若线丛 \(L\) 带一个奇异 Hermite 度量 \(h\)，其曲率流严格正，则对 \(q>0\) 有 \(H^q(X,K_X\otimes L\otimes\mathcal J(h))=0\)，其中 \(\mathcal J(h)\) 是乘子理想；选取适当的度量即得 Kawamata–Viehweg。

定理（Hironaka；奇点解消）。设 \(X\) 是特征 \(0\) 的域上有限型的约化概形。存在真的双有理态射 \(X'\to X\)，它是一串沿光滑中心的爆破的复合，\(X'\) 光滑，并且在 \(X\) 的光滑部分之上是同构。对光滑簇上的理想层 \(\mathcal I\)，存在这样一串爆破，之后 \(\mathcal I\cdot\mathcal O_{X'}\) 可逆，其零点集是简单正规交叉除子（**主化**）。构造性的、函子式的证明经由导数理想与极大接触超曲面来选取中心（Włodarczyk、Kollár）。

## 例子

在 \(\mathbb P^1\) 上，\(\mathcal O(d)\) 为 nef 当且仅当 \(d\ge0\)，为 big 当且仅当 \(d\ge1\)，\(K=\mathcal O(-2)\)。\(d\ge1\) 时 \(H^1(\mathbb P^1,\mathcal O(d-2))\cong H^0(\mathbb P^1,\mathcal O(-d))^\vee=0\)，与定理一致。\(d=0\) 时 \(\mathcal O\) 是 nef 而不是 big 的，\(H^1(\mathbb P^1,\mathcal O(-2))\cong H^0(\mathbb P^1,\mathcal O)^\vee\cong\mathbb C\neq0\)：big 这个条件不能去掉。

nef 且 big 但不丰沛：设 \(\pi\colon X\to\mathbb P^2\) 是在一点处的爆破，例外曲线为 \(E\)，\(L=\pi^*\mathcal O(1)\)。则 \(L\cdot E=0\)，\((L^2)=1\)。所以 \(L\) 是 nef 且 big 的但不丰沛，Kodaira 定理用不上，而 Kawamata–Viehweg 给出对 \(q>0\) 有 \(H^q(X,K_X\otimes L)=0\)。

尖点 \(y^2=x^3\) 的解消：在原点爆破；在坐标卡 \(y=xy_1\) 中全变换是 \(x^2(y_1^2-x)=0\)，严格变换 \(y_1^2=x\) 是光滑的。

## 在本问题中的作用

这些是阿基米德侧有效算术 Hilbert–Samuel 不等式的工具（[[arithmetic-hilbert-samuel]]、[[cusp-form-covolume-bound]]）。它的 Chow 形式行列式论证需要 Hodge 丛的高次幂的截面，并要控制上同调，这由 Kawamata–Viehweg 消没（代码中由 Nadel 定理得到）与一条 Bertini 定理提供 {{status:code-review}}；在 Shimura 簇上，相关的线丛是 nef 且 big 的，但不一定在每个模型上都丰沛。特征 \(0\) 的解消与主化在有名字的协体积输入之中，协体积界中的平坦次数陈述在路线上由嵌入解消与截面的 GAGA 推出 {{status:code-review}}。这些输入与同名已发表定理的逐条比较见 [[lit-kawamata-viehweg]] 与 [[lit-resolution-char-zero]]：Kawamata–Viehweg 消没（典范丛是代码自己的定义，没有展开）与带简单正规交叉边界的主化是忠实的；代码中的 Nadel 消没与点分离较弱；特征零的解消较弱，不断言中心光滑。

## 出处

- Kawamata 1982、Viehweg 1982（消没定理）；Nadel 1990（乘子理想）；Lazarsfeld 2004（nef 与 big 线丛、渐近 Riemann–Roch、消没定理）；Hironaka 1964（奇点解消）；Włodarczyk 2005、Kollár 2007（构造性的解消与主化）。
- paper-adriazola-route §4.6（Chow 形式论证中的 Kawamata–Viehweg 消没与 Bertini 定理）；paper-jaswal-zenodo §4.6（平坦次数由嵌入解消与截面的 GAGA 推出），§6（协体积的输入：特征零的解消与主化，由 Nadel 定理得到的 Kawamata–Viehweg 消没）。
