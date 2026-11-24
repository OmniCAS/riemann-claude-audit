## 定义

一切嵌入都是实嵌入的数域称为**全实域**（totally real field）。数域 \(E\) 称为 **CM 域**（CM field），如果它是某个全实域 \(F\) 的二次扩张，并且是全复域（[[number-field]]）。这时 \(F\) 是 \(E\) 的最大全实子域，记作 \(E^+\)。等价地，\(E=F(\sqrt{-\delta})\)，其中 \(\delta\in F\) **全正**：对 \(F\) 的每个嵌入 \(\tau\)，\(\tau(\delta)>0\)。\(E\) 的一个 **CM 型**是一半嵌入的集合 \(\Phi\)，使 \(\Phi\) 与它的复共轭 \(\bar\Phi\) 恰好分拆全部嵌入（[[cm-fields]]）。

命题 1（复共轭居中）。设 \(E\) 是 CM 域，\(c\) 是 \(E/E^+\) 的非平凡自同构。则对 \(E\) 的每个嵌入 \(\sigma\colon E\to\mathbb C\) 与每个 \(x\in E\)，
\[
\sigma(c(x))=\overline{\sigma(x)} .
\]
因此 \(c\) 与 \(E\) 的每个自同构交换；CM 域的合成与 Galois 闭包仍是 CM 域。

命题 2。全复的数域 \(E\) 若是 \(\mathbb Q\) 的交换扩张，则 \(E\) 是 CM 域。

CM 域上可以谈 Hermite 型。设 \(a_1,\dots,a_n\in F\)，令 \(h(x,y)=\sum_ia_ix_i\,c(y_i)\)（\(x,y\in E^n\)）。由命题 1，对每个嵌入 \(\sigma\)，\(\sigma(h(x,x))=\sum_i\sigma(a_i)|\sigma(x_i)|^2\)。所以 \(a_i\) 都全正时，\(h\) 在每个嵌入下都是正定 Hermite 型，称为**全正定**的；它的酉群在 \(F\) 的每个实位上都是紧群（[[definite-unitary-groups]]）。

## 证明

命题 1：写 \(E=F(\sqrt{-\delta})\)，\(x=a+b\sqrt{-\delta}\)，\(a,b\in F\)。\(F\) 全实，所以 \(\sigma(a),\sigma(b)\) 是实数；\(\sigma(\sqrt{-\delta})^2=-\sigma(\delta)<0\)，所以 \(\sigma(\sqrt{-\delta})\) 是纯虚数。于是
\[
\sigma(c(x))=\sigma(a)-\sigma(b)\sigma(\sqrt{-\delta})=\overline{\sigma(a)+\sigma(b)\sigma(\sqrt{-\delta})}=\overline{\sigma(x)}.
\]
若 \(g\) 是 \(E\) 的自同构，对 \(\sigma\circ g\) 用同一等式得 \(\sigma gc=\overline{\sigma g}=\sigma cg\)，所以 \(gc=cg\)。合成与 Galois 闭包的结论由同一等式得到，细节见出处所列的教材。

命题 2：对每个嵌入 \(\sigma\)，\(c_\sigma(x)=\sigma^{-1}\bigl(\overline{\sigma(x)}\bigr)\) 定义了 \(E\) 的自同构（\(E/\mathbb Q\) 是 Galois 扩张，\(\sigma(E)\) 在复共轭下不变）。对另一个嵌入 \(\sigma g\)，\(c_{\sigma g}=g^{-1}c_\sigma g=c_\sigma\)，因为 Galois 群交换。所以 \(c=c_\sigma\) 不依赖于 \(\sigma\)。\(E\) 全复，所以 \(c\neq1\)。\(c\) 的固定域 \(F\) 满足：对 \(x\in F\)，\(\overline{\sigma(x)}=\sigma(c(x))=\sigma(x)\)，即每个嵌入把 \(F\) 送进 \(\mathbb R\)，\(F\) 全实，且 \([E:F]=2\)。∎

## 例子

\(E=\mathbb Q(\zeta_5)\)。\(E^+=\mathbb Q(\zeta_5+\zeta_5^{-1})=\mathbb Q(\sqrt5)\)，因为 \(\zeta_5+\zeta_5^{-1}=\tfrac{-1+\sqrt5}2\)。令 \(t=\zeta_5+\zeta_5^{-1}\)，则 \(t^2+t-1=0\)，\((\zeta_5-\zeta_5^{-1})^2=t^2-4=-3-t=-\tfrac{5+\sqrt5}2\)，所以 \(E=F(\sqrt{-\delta})\)，\(\delta=\tfrac{5+\sqrt5}2\)。\(\delta\) 的两个共轭 \(\tfrac{5\pm\sqrt5}2\approx3.618,\ 1.382\) 都是正数，\(\delta\) 全正。数值核对：嵌入 \(\zeta_5\mapsto e^{2\pi i/5}\) 给出 \((2i\sin72^\circ)^2\approx-3.618034\)，嵌入 \(\zeta_5\mapsto e^{4\pi i/5}\) 给出 \((2i\sin144^\circ)^2\approx-1.381966\)。复共轭是 \(\zeta_5\mapsto\zeta_5^{-1}\)。

\(E=\mathbb Q(\sqrt{-3},\sqrt{-7})\)。它是 \(\mathbb Q\) 的交换扩张，Galois 群为 \((\mathbb Z/2)^2\)，全复，由命题 2 是 CM 域。复共轭同时改变 \(\sqrt{-3}\) 与 \(\sqrt{-7}\) 的符号，固定 \(\sqrt{-3}\sqrt{-7}=-\sqrt{21}\)，所以 \(E^+=\mathbb Q(\sqrt{21})\)。四个嵌入中 \(\sqrt{-7}\mapsto i\sqrt7\) 的两个组成一个 CM 型。这是宿主域在最小参数下的形状：宿主域是含有 \(\sqrt{-q}\) 与 \(\sqrt{-d}\)（\(q,d\equiv3\pmod4\)）的交换 CM 域（[[sha-window-bound-v]]），这里 \(q=3\)，\(d=7\)。

反例：\(\mathbb Q(\sqrt[3]2,\sqrt{-3})\) 是全复的 Galois 扩张，Galois 群为 \(S_3\)。复共轭是一个对换，不在中心里；它的三次子域 \(\mathbb Q(\sqrt[3]2\,\zeta_3^k)\) 都不是全实的，所以它没有指数为 \(2\) 的全实子域，不是 CM 域。

## 在本问题中的作用

这条路线中的 theta 提升在 CM 扩张 \(E/E^+\) 上的 Hermite 空间的酉群之间进行；这些空间是全正定的，所以酉群在每个实位上紧，自守形式只是有限个格类上的函数（[[hermitian-spaces]]、[[definite-unitary-groups]]、[[iterated-theta-lifts]]）。正定性也让格在每个复位上有一个 Hermite 度量，这是斜率的出发点（[[hermitian-lattices]]）。宿主域是交换 CM 域，次数 \(4n\) 随尺度增长（\(n=c\,2^e\)，\(c\) 整除 \(\psi\) 的阶；对 \(\zeta\)，\(c=1\)），复共轭对应 \((\mathbb Z/N)^\times\) 中的 \(-1\)；提升的核是定义在 \(\operatorname{Hom}(\mathbb C^{N_j},\mathbb C^{N_{j+1}})^\Phi\) 上的 theta 函数，\(\Phi\) 是一个 CM 型（[[sha-window-bound-v]]、[[cm-fields]]）。

## 出处

- Washington 1997（CM 域、复共轭居中、单位指数）；Shimura 1998（CM 域与 CM 型）。
- Mathlib：`NumberField.IsCMField`、`NumberField.IsCMField.of_isAbelianGalois`（全复的交换域是 CM 域）。
- paper-adriazola-route §9，Proposition 9.5 (ii)（宿主域是 CM 域，证明即命题 2 的论证）。
