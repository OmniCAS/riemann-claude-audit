## 陈述

设 \(K\) 是数域，带一个对合 \(z\mapsto\bar z\)，使 \(K\) 全复，并且对每个嵌入 \(\varphi\colon K\to\mathbb C\) 有 \(\varphi(\bar z)=\overline{\varphi(z)}\)。于是 \(K\) 是 CM 域（[[cm-fields]]），\(\bar{\ }\) 是它的复共轭，\(F=\{z\in K:\bar z=z\}\) 是全实子域，\([K:F]=2\)。称 \(c\in F\) **全正**，如果对每个嵌入 \(\varphi\)，\(\varphi(c)>0\)。

命题 (HR)。设 \(K/F\) 如上，并设 \(K/F\) 在每个有限位不分歧。若 \(a,b,n\in F\) 全正，则有 \(s,t\in K\) 使
\[
a\,s\bar s+b\,t\bar t=n .
\]
换句话说，二元 Hermite 型 \(\langle a,b\rangle\) 表示每个全正元。证明不用不分歧的假设。

证明用到一个经典的局部–整体定理。

定理（五元型的迷向）。设 \(F\) 是数域，\(c_1,\dots,c_r\in F^\times\)，\(r\ge5\)，并设对 \(F\) 的每个实嵌入 \(\sigma\)，\(\sigma(c_i)\) 中有正有负。则 \(\sum_ic_ix_i^2=0\) 在 \(F\) 中有非零解。

## 证明

定理的证明分三步，最后一步用二次扩张的 Hasse 范数定理（[[hermitian-forms-local-global]] 的定理 2）。在实位上，系数有正有负，取 \(c_i>0>c_j\)，\(x_i=\sqrt{-c_j}\)，\(x_j=\sqrt{c_i}\)，其余为 \(0\)，得到实零点。在有限位 \(v\) 上，\(F_v\) 上至少五元的二次型都迷向（Serre 1973 对 \(\mathbb Q_p\)，O'Meara 1963 对一般的局部域）。由局部迷向推出整体迷向，先看四元型。用到一个经典事实：判别式为 \(d\) 的四元型在 \(F\) 上迷向，当且仅当它在 \(F(\sqrt d)\) 上迷向。把型写成 \(X^2-\alpha Y^2-\beta Z^2+\gamma T^2\)（乘以 \(c_1\) 并令 \(\alpha=-c_1c_2\)，\(\beta=-c_1c_3\)，\(\gamma=c_1c_4\)），判别式是 \(\alpha\beta\gamma\)。在 \(L=F(\sqrt{\alpha\beta\gamma})\) 上判别式是平方，\(\gamma\) 与 \(\alpha\beta\) 相差一个平方，型等价于 \(\langle1,-\alpha\rangle\otimes\langle1,-\beta\rangle\)，它迷向当且仅当 \(\beta\) 是 \(X^2-\alpha Y^2\) 在 \(L\) 上的值。局部迷向给出这件事在 \(L\) 的每个完备化上成立，Hasse 范数定理（对 \(L(\sqrt\alpha)/L\)）给出 \(L\) 上的解，于是型在 \(L\) 上迷向，由上面的经典事实，在 \(F\) 上也迷向（\(\alpha\beta\gamma\) 是平方时 \(L=F\)）。多于四元时，对变量个数归纳：从前两个变量分出一个它们表示的值 \(\mu\)，用逼近定理选 \(\mu\) 使剩下的型在每个位上仍迷向，再用归纳假设。∎

下面证明 (HR)。

第一步，斜元。因为 \(\bar{\ }\) 不是恒等映射，取 \(\theta\in K\setminus F\)，令 \(w=\theta-\bar\theta\)。则 \(w\neq0\)，\(\bar w=-w\)。令 \(\delta=w^2\)。由 \(\overline{w^2}=(-w)^2=w^2\)，\(\delta\in F\)，且 \(\delta\neq0\)。对每个嵌入 \(\varphi\)，\(\varphi(\bar w)=\overline{\varphi(w)}=-\varphi(w)\)，所以 \(\varphi(w)\) 是非零纯虚数，\(\varphi(\delta)=\varphi(w)^2<0\)：\(\delta\) 全负。\(w\notin F\)，所以 \(K=F\oplus Fw\)。对 \(s=x_1+x_2w\)（\(x_1,x_2\in F\)），\(\bar s=x_1-x_2w\)，
\[
s\bar s=x_1^2-\delta x_2^2 .
\]

第二步，五元型。考虑 \(F\) 上的
\[
Q(x)=a\,x_1^2-a\delta\,x_2^2+b\,x_3^2-b\delta\,x_4^2-n\,x_5^2 .
\]
五个系数都非零。在每个实嵌入 \(\sigma\) 下，\(\sigma(a),\sigma(-a\delta),\sigma(b),\sigma(-b\delta)>0\)，\(\sigma(-n)<0\)。由定理，\(Q\) 有非零零点 \(z\in F^5\)。

第三步，使第五个坐标非零。引理：设 \(Q=\sum_kc_kx_k^2\)，各 \(c_k\neq0\)，\(z\neq0\) 且 \(Q(z)=0\)。则对每个下标 \(i\)，有 \(Q\) 的零点 \(y\) 使 \(y_i\neq0\)。证明：若 \(z_i\neq0\)，取 \(y=z\)。否则取 \(j\) 使 \(z_j\neq0\)，令 \(\tau=-(c_i+c_j)/(2c_jz_j)\)，\(y=e_i+e_j+\tau z\)。因为 \(z_i=0\)，\(y_i=1\)，并且
\[
Q(y)=c_i+c_j(1+\tau z_j)^2+\tau^2\sum_{k\ne i,j}c_kz_k^2=c_i+c_j+2\tau c_jz_j+\tau^2Q(z)=0 .
\]
把引理用于 \(i=5\)，得到零点 \(y\)，\(y_5\neq0\)。

第四步，除法。令 \(s=(y_1+y_2w)/y_5\)，\(t=(y_3+y_4w)/y_5\)。由第一步，
\[
a\,s\bar s+b\,t\bar t=\frac{a(y_1^2-\delta y_2^2)+b(y_3^2-\delta y_4^2)}{y_5^2}=\frac{n\,y_5^2}{y_5^2}=n .
\]
∎

第三步也可以用正性代替引理：若 \(y_5=0\)，则 \(a(y_1^2-\delta y_2^2)+b(y_3^2-\delta y_4^2)=0\)；因为 \(a,b,-\delta\) 全正，左边在每个实嵌入下是正系数的平方和，迫使 \(y_1=\dots=y_4=0\)。引理的好处是不用正性。

另一个证明。由 Landherr 定理（[[hermitian-forms-local-global]] 的定理 3），\(K\) 上的 Hermite 空间由维数、判别式在 \(F^\times/N(K^\times)\) 中的类与各实位的符号差决定。\(\langle a,b\rangle\) 与 \(\langle n,abn\rangle\) 的判别式 \(ab\) 与 \(abn^2\) 相差 \(n^2=n\bar n\)，是范数；两者在每个实位上都正定。所以有等距 \(\gamma\colon\langle n,abn\rangle\to\langle a,b\rangle\)，向量 \(\gamma(e_1)=(s,t)\) 的范数是 \(n\)，即 \(a\,s\bar s+b\,t\bar t=n\)。Landherr 定理本身也由 Hasse 范数定理经五元型的迷向推出。形式陈述中两个证明都有，都用来证明 Siegel 质量比：五元型的证明给出质量比的一种形式，供其他引理使用；在最终路线的全局链接中，(HR) 以 Landherr 的证明作为输入，并且只经由相邻秩的质量比进入 {{status:code-review}}。

## 例子

取 \(F=\mathbb Q(\sqrt3)\)，\(K=F(i)=\mathbb Q(\zeta_{12})\)。\(K\) 的判别式是 \(144\)，\(F\) 的是 \(12\)，由 \(d_K=d_F^2\,N(\mathfrak d_{K/F})\) 得 \(N(\mathfrak d_{K/F})=1\)，所以 \(K/F\) 在每个有限位不分歧，满足命题的全部假设。取 \(w=i\)，\(\delta=-1\)；\(a=b=1\)，\(n=3+\sqrt3\)，它在两个实嵌入下是 \(4.732\) 与 \(1.268\)，全正。五元型是
\[
x_1^2+x_2^2+x_3^2+x_4^2-(3+\sqrt3)x_5^2 ,
\]
在第二个实嵌入下最后一个系数是 \(-(3-\sqrt3)<0\)，不定。它的一个零点是 \(y=\bigl(\tfrac{1+\sqrt3}2,\tfrac{1+\sqrt3}2,1,0,1\bigr)\)：\(2\cdot\bigl(\tfrac{1+\sqrt3}2\bigr)^2=2+\sqrt3\)，加 \(1\) 得 \(3+\sqrt3\)。于是 \(s=\tfrac{1+\sqrt3}2(1+i)\)，\(t=1\)，\(s\bar s+t\bar t=(2+\sqrt3)+1=3+\sqrt3\)。

引理的例子：\(\mathbb Q\) 上的 \(x^2-y^2+z^2\) 有零点 \(z=(1,1,0)\)，第三个坐标为零。取 \(i=3\)，\(j=1\)，\(\tau=-(1+1)/2=-1\)，\(y=e_3+e_1-z=(0,-1,1)\)，\(Q(y)=0-1+1=0\)，\(y_3=1\)。

局部条件不可省：\(\mathbb Q\) 上 \(x^2+y^2-3z^2\) 在实数上不定，但在 \(\mathbb Q_3\) 上不迷向（见[[hermitian-forms-local-global]]的例子）；这是三元型，五元型不会出现这种情况。

## 在本问题中的作用

(HR) 是 Hermite 格质量计算中的一个局部–整体输入：它是相邻秩的幺模定号格的质量比（Siegel 质量比，[[siegel-mass-formula]]）的证明的输入，在对秩的归纳中用来在全定空间里找到范数为给定全正元的向量。在[[global-link-proof]]中，相邻秩的质量比对每个族成立，就是由 (HR) 得到的；它是十一条闭条件之一，从那里进入联系链条件的见证。体积之下的质量比 (MV) 与秩 \(2\) 的亏格质量 (GM) 只用于“基础体积等于质量”，与 (HR) 无关。(HR) 只依赖二次扩张的 Hasse 范数定理，是这条路线中少数可以完整写出的局部–整体论证之一。

## 出处

- Serre 1973（\(\mathbb Q_p\) 上五元型迷向，\(\mathbb Q\) 上的 Hasse–Minkowski 定理）；O'Meara 1963（数域与局部域上的二次型）；Cassels 1978（有理二次型）；Lam 2005（四元型的迷向与判别式）；Landherr 1936；Washington 1997（分圆域的判别式）。
- alpoge-lean-archive：`src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/BinaryHermitianRepresents.lean`（`GlobalTheory.Mass.binary_hermitian_represents`，五元型的证明）；`src/Development/AbelianVarietyTheory/Proofs/AdelicLatticeProofs/ExistsCongrIffTraceFormsIsometricCm.lean`（`isotropic_adicCompletion_of_five_le`、`exists_norm_over_extension`、`isotropic_four`、`isotropic_add_four`、`isotropic_of_locally_isotropic`、`isotropic_of_indefinite`、`landherr_of_hasseNormSt`）；`src/Development/AbelianVarietyTheory/Proofs/AdelicLatticeProofs/ExistsZeroCoordNeZero.lean`（`GlobalTheory.LocalQuad.HermClass.exists_zero_coord_ne_zero`）；`src/Development/AbelianVarietyTheory/PublishedTheorems/Landherr₂/ExistsNormTensor.lean`（`HasseNormSt`）；`src/Formalism/GL3MeanSquares/GenusMeanAsymptotics/UnimodularClassRepresentatives/MassLandSt.lean`（`HermRepUnram`、`TotPos`）；`src/Formalism/GL3MeanSquares/GenusMeanAsymptotics/UnimodularClassRepresentatives/MassLandA.lean`（`exists_skew`）；`src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/SiegelMassRatioUnimodularDefinite.lean`（`siegelMassRatio_holds` 用五元型的证明）；`src/Formalism/GL3MeanSquares/GenusMeanAsymptotics/UnimodularClassRepresentatives/SiegelMassRatioOfLI.lean`（`massConst_all`、`siegelMassRatio_of_LI`）；第二个证明：`src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/BinaryHermitianFormRepresentsTotallyPositive.lean`（`GlobalTheory.BinaryRep.represents_totallyPositive`）、`HermRepUnram.lean`（`GlobalTheory.hermRepUnram`），在 `src/Development/AbelianVarietyTheory/Proofs/GlobalInterpolation/LinkGl.lean` 中使用。
- 数值：例子中的等式在两个实嵌入下直接验证。
