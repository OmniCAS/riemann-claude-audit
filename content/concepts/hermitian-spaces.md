## 定义

设 \(E/F\) 是数域（或局部域）的二次扩张，共轭记作 \(z\mapsto\bar z\)。\(E\) 上的 **Hermite 空间** \((V,h)\) 是有限维 \(E\) 向量空间 \(V\) 与非退化的型 \(h\colon V\times V\to E\)，它对第一个变量 \(E\) 线性，并且 \(h(y,x)=\overline{h(x,y)}\)。若改为 \(h(y,x)=-\overline{h(x,y)}\)，称为**斜 Hermite 空间**。取 \(\delta\in E^\times\) 使 \(\bar\delta=-\delta\)（例如 \(\delta=\sqrt{-d}\)），\(h\mapsto\delta h\) 是两类型之间的双射。\(V\) 的**酉群**是
\[
U(V)=\{g\in\mathrm{GL}_E(V):\ h(gx,gy)=h(x,y)\},
\]
它是 \(F\) 上的约化群；对 \(F\) 的每个位 \(v\) 有局部点 \(U(V)(F_v)\)。

命题。(a)（局部结构）设 \(v\) 是 \(F\) 的位，\(n=\dim V\)。

- \(v\) 在 \(E\) 中分裂：\(E\otimes_FF_v\cong F_v\times F_v\)，\(V_v=V'\oplus V''\)，\(V',V''\) 都是迷向子空间，\(h\) 把 \(V''\) 等同于 \(V'\) 的对偶，\(g\mapsto g|_{V'}\) 给出 \(U(V)(F_v)\cong\mathrm{GL}_n(F_v)\)。
- \(v\) 是有限位且 \(E_v\) 是域：\(U(V)(F_v)\) 是局部 Hermite 空间的酉群；\(n\ge3\) 时它不紧，因为 \(p\) 进域上至少三维的 Hermite 空间都迷向。
- \(v\) 是实位且 \(E_v=\mathbb C\)：\(h\) 在 \(V\otimes_{F,v}\mathbb R\) 上是符号差为 \((p,q)\) 的 Hermite 型，\(U(V)(F_v)\cong U(p,q)\)，它紧当且仅当 \(pq=0\)。

(b)（辛的张量积）设 \((V,h)\) 是 Hermite 空间，\((W,s)\) 是斜 Hermite 空间，两者都对第一个变量线性。则 \(F\) 向量空间 \(V\otimes_EW\) 上的
\[
\langle\!\langle x\otimes y,\,x'\otimes y'\rangle\!\rangle=\operatorname{Tr}_{E/F}\bigl(h(x,x')\,s(y,y')\bigr)
\]
是非退化的辛型，\(U(V)\times U(W)\) 保持它，两个因子在 \(\operatorname{Sp}(V\otimes_EW)\) 中互为中心化子。

## 证明

(a) 分裂的情形：设 \(e',e''\) 是 \(E\otimes F_v\) 的两个幂等元，共轭交换它们，\(e'\bar e'=e'e''=0\)。令 \(V'=e'V_v\)，\(V''=e''V_v\)。则 \(h(e'x,e'y)=e'e''h(x,y)=0\)，所以 \(V'\) 迷向，\(V''\) 同理；\(h\) 非退化，所以它把 \(V''\) 与 \(V'\) 完全配对。\(g\in U(V)\) 是 \(E\) 线性的，保持 \(V'\) 与 \(V''\)，\(g|_{V''}\) 由 \(g|_{V'}\) 的逆转置决定，而 \(g|_{V'}\) 可以是 \(\mathrm{GL}(V')\) 的任意元。实位的情形是线性代数中的惯性定理。\(p\) 进域上迷向性的论断见出处。

(b)：两种型都对第一个变量线性、对第二个变量共轭线性，所以表达式在 \(x\otimes\lambda y=\lambda x\otimes y\) 下不变，定义良好。对 \(z=x\otimes y\)，\(h(x,x)\in F\)，而 \(s(y,y)\) 满足 \(\overline{s(y,y)}=-s(y,y)\)，迹为 \(0\)；交换两个变量得到 \(\operatorname{Tr}\bigl(\overline{h(x,x')}\cdot(-\overline{s(y,y')})\bigr)=-\operatorname{Tr}\bigl(h(x,x')s(y,y')\bigr)\)，所以型是交错的。中心化子的论断见 [[reductive-dual-pairs]]。∎

## 例子

\(E=\mathbb Q(i)\)，\(F=\mathbb Q\)。\(V=E^2\)，\(h=x_1\bar y_1+x_2\bar y_2\)：\(U(V)(\mathbb R)=U(2)\) 是紧群；把 \(h\) 换成 \(x_1\bar y_1-x_2\bar y_2\) 得到不紧的 \(U(1,1)\)。在 \(p=5\) 处，\(5=(2+i)(2-i)\) 分裂，\(U(V)(\mathbb Q_5)\cong\mathrm{GL}_2(\mathbb Q_5)\)；在 \(p=3\) 处，\(3\) 惯性，一维的 \(U(1)(\mathbb Q_3)\) 是 \(\mathbb Q_9\) 中范数为 \(1\) 的元素，是紧群。

辛型的最小例子：\(V=E\)，\(h(x,x')=x\bar x'\)；\(W=E\)，\(s(y,y')=i\,y\bar y'\)。则 \(V\otimes_EW=E\)，\(x\otimes y\mapsto xy\)，\(\langle\!\langle z,z'\rangle\!\rangle=\operatorname{Tr}(i\,z\bar z')\)。在 \(\mathbb Q\) 基 \(1,i\) 上，\(\langle\!\langle1,1\rangle\!\rangle=\operatorname{Tr}(i)=0\)，\(\langle\!\langle1,i\rangle\!\rangle=\operatorname{Tr}(i\cdot(-i))=2\)，\(\langle\!\langle i,1\rangle\!\rangle=\operatorname{Tr}(i\cdot i)=-2\)。\(U(V)\times U(W)=U(1)\times U(1)\) 都以乘法作用，落在 \(\operatorname{Sp}_2=\mathrm{SL}_2\) 的同一个环面里，它们互为中心化子。

## 在本问题中的作用

这条路线中的 theta 提升是 CM 扩张 \(E/F\) 上 Hermite 空间的酉群之间的提升（[[iterated-theta-lifts]]）。路线用五族空间：提升链用全定的 \(X_j\)，\(\dim X_j=k+j(t+1)\)；记录的 Weil 数据用 \(Y_j\)（在每个实位上的符号差为 \((r+jt-\lfloor\tfrac{m-j}2\rfloor,\lfloor\tfrac{m-j}2\rfloor)\)，\(r=k+m-1\)）、\(W_j\)（秩 \(r\)，符号差 \((k+j-1,m-j)\)）、全定的 \(V_j\)（秩 \(r+t\)）与 \(\widetilde X\)（秩 \(r+mt\)）；每个空间都带一个幺模格（[[hermitian-lattices]]）。Weil 表示作用在 (b) 中辛空间的极化上，对偶对是 \((Y_j,Y_{j+1})\)、\((Y_{m-1},\widetilde X)\) 与 \((V_j,W_j)\)（[[reductive-dual-pairs]]、[[weil-representation]]）。分裂位处 \(U\cong\mathrm{GL}_n\) 是 Satake 参数与 Hecke 算子所在之处（[[smooth-representations]]）；实位处的符号差决定实群是紧的 \(U(n)\) 还是 \(U(p,q)\)，前者给出[[definite-unitary-groups|全定酉群]]。

## 出处

- Shimura 1964；Scharlau 1985（Hermite 空间、斜 Hermite 空间、酉群的局部结构）；Kudla 1994（酉对偶对、\(V\otimes_EW\) 上的辛型与分裂）。
- alpoge-lean-archive：`src/Formalism/LocalRingCardinality/DataSpaces.lean`（`CMData`、`HSpace`、`HSpace.IsDefinite`、`sigYD`、`Spaces`）。
