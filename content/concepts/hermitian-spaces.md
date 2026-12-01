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

主线的一切空间都是 CM 域 \(E=K(\zeta)\) 在 \(E^+\) 上的 Hermite 空间，带一个点，即在有限位处取定的标准格（[[spaces-x-y-w-v]]）。全定的空间有：源形式所在的 \(X_0\)（秩 \(k\)），复合提升经过的 \(X_1,\dots,X_m\)（秩 \(k+j(t+1)\)），下降对中的 \(V_j\)（秩 \(r+t\)），没有负号的 \(W_m\)（秩 \(r\)），以及链的最后两个空间：\(Y_{m-1}\) 与链顶的 \(Y_m\subset X_m\)（余维 \(1\)）。不定的空间有：\(Y_0\)，即 \(X_0\) 加上 \(\varrho\) 个双曲平面与一条范数为 \(-N\) 的直线（\(m=2\varrho+2\)，秩 \(r=k+m-1\)）；链上 \(j\le m-2\) 的 \(Y_j\)（秩 \(r+jt\)，有 \(\lfloor(m-j)/2\rfloor\) 个负号）；以及 \(j<m\) 的 \(W_j\)（秩 \(r\)，与 \(Y_0\) 只在实位处的符号不同，有 \(m-j\) 个负号）。命题 (a) 的三种局部结构都用到：在分裂位处 \(U\cong\mathrm{GL}_n\)，选定位上的标签、Hecke 算子与 Satake 参数都在这里（[[labels-good-forms]]、[[hecke-operators]]）；在实位处符号决定实群是紧群 \(U(n)\) 还是 \(U(p,q)\)，后者的离散序列给出 \(Y_0\) 上目标形式的类型（[[target-forms]]）。命题 (b) 是 theta 提升的起点：Weil 表示作用在 (b) 中辛空间的一个极化上，主线的每一次提升都是一对这样的 Hermite 空间之间的 theta 提升（[[weil-representation]]、[[lift-chain]]）。

## 出处

- Shimura 1964；Scharlau 1985（Hermite 空间、斜 Hermite 空间、酉群的局部结构）；Kudla 1994（酉对偶对、\(V\otimes_EW\) 上的辛型与分裂）。
- Lean（提交 `72fead10`）：`Lib/Adelic/Unitary/Defs.lean`（`New.Space`：带点的 Hermite 空间，即 \(E\) 上的矩阵 \(J\) 与 \(x\in\mathrm{GL}_n(\mathbb A)\)，\(x^{\mathsf H}Jx\) 在无穷位是符号的对角阵、在有限位是 \(1\)）；`New/UpperBound/Objects/Rows.lean`（`New.Data.spaceY`、`New.Data.spaceY_gram_eq`、`New.Data.spaceW`、`New.Data.negCount_signsW`：\(W_j\) 有 \(m-j\) 个负号）；`New/UpperBound/Objects/Parameters.lean`（`New.Data.negCount_gridSigns`：\(Y_j\) 有 \(\lfloor(m-j)/2\rfloor\) 个负号）；`Lib/Weil/DualPair/Defs.lean`（`New.pairWeil`：一对空间的 Weil 表示）。
- Liu，*The Rhythm of Primes*，§15，第 79–85 页；附录 B.10，第 467 页。
