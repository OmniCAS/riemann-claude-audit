# 辅助素数对与扭特征的平方根界

这是第一个承重点 (A)。宿主条件要求一族扭特征在长区间上满足 GRH 强度的界；开发不是对给定的 $q,d$ 证明它，而是**挑选** $q,d$ {{paper}}。

## 要求什么

对 $\xi$ 模 $M=N_\psi$ 与 $(i,j)\in\{0,1\}^2\setminus\{(0,0)\}$，扭特征为 $\chi=\xi\,(\tfrac{\cdot}{q})^i(\tfrac{\cdot}{d})^j$。需要的界是

$$\lvert G_\chi(y)\rvert\le y^{1/2+\varepsilon/2},\qquad \Bigl\lvert\frac{L'}{L}(1,\chi)\Bigr\rvert\le4\log y\qquad(y\in[Y,Y^A]),$$

其中 $G_\chi(y)=\sum_{n\le y}\Lambda(n)\chi(n)(\tfrac yn-1)+y\tfrac{L'}{L}(1,\chi)$ {{paper}}。

## 窗口对与好素数对

**窗口对** $(q,d)$：$q\equiv3\pmod 8$，$\tfrac12Y^{\varepsilon/5}<\log q\le Y^{\varepsilon/5}$；$d\equiv7\pmod{16}$，$\log d\asymp Y^{\varepsilon/5}\log^2Y$；$q\mid d+1$，且每个奇素数 $p\le Y^{\varepsilon/5}$ 都整除 $d+1$。**好素数对**另外要求上面的平方根界，以及零点自由盒：对相关的实本原特征的扭，$L(s,\chi)\neq0$ 当 $\operatorname{Re}s>1-\tfrac1{400}$、$\lvert\operatorname{Im}s\rvert$ 不超过与导子相当的高度 {{paper}}。

**定理（好素数对存在）.** 对每个 $M>0$、$0<\varepsilon<\tfrac1{52}$、$A\ge1$，存在 $Y_1$，使每个 $Y\ge Y_1$ 都有 $(M,\varepsilon,Y,Y^A)$ 的好素数对；事实上规定范围与剩余类中至多一半的候选是坏的。定理没有假设 {{paper}}。

## 为什么不循环

素数非常大：$\log q\asymp Y^{\varepsilon/5}$，所以 $y\le Y^A$ 只是导子的多项式对数。论证对二次扭族取均方，再加一个 $\operatorname{Re}s=1$ 附近的粗零点密度估计，说明绝大多数候选是好的；它不使用被估计的具体特征的零点信息，ψ 只通过导子 $M$ 进入 {{paper}}。用到的经典输入是：带 Landau–Page 的 de la Vallée Poussin 零点自由区域、只用弱形式的 Siegel 定理、带例外零点主项的 Gallagher 型算术级数素数定理、由 mollifier 与对偶不等式得到的零点密度估计。证明不使用 (ZF)、(ZF∗)、RH、Ш 窗口界 (V) 或任何文献输入 {{paper}}。

## 为什么仍是承重点

- 尾项 $y\tfrac{L'}{L}(1,\chi)$ 迫使对 $\sum_{n>y}\Lambda(n)\chi(n)/n$ 有很强的尾部估计，由零点自由盒控制；这正是把一个平均意义的无条件结论变成对**一个**选定素数对的逐点结论的地方 {{paper}}。
- 三个解析输入（带 Deuring–Heilbronn 的算术级数素数定理、跨模数的 Landau–Page、盒内零点密度）的形式证明没有被追踪 {{not-verified}}。
- 常数 4 来自 $1000\cdot\tfrac\varepsilon5<4$，与 $\varepsilon<\tfrac1{52}$ 相耦合；这是真实但无害的耦合 {{paper}}。

结论在单个点 $y=x$ 上用于宿主条件 (E5)；大的 $y$ 另由实盒条件与薄尺度界处理。重构没有发现哪个宿主条件需要中间范围 $y\in(Y^A,e^{x^{\varepsilon/3}})$ 上的平方根抵消，窗口论证是否真的不需要，留给第二、三部检查 {{not-verified}}。
