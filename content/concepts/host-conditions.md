## 定义

设 \(E\) 是宿主域（[[host]]），\(\operatorname{Gal}(E/\mathbb Q)\cong\mathcal G=(\mathbb Z/2)^2\times H\)，\(A_0\subseteq H\) 是指数为 \(o\) 的循环子群，\(T\subseteq H\) 是顶集；\(N=Q_Sqd\) 是 \(E\) 所在的分圆域的导子，Artin 映射把与 \(N\) 互素的 \(a\) 送到 \(\mathcal G\) 中。\(\mathcal G\) 的特征 \(\theta\) 经 Artin 映射成为模 \(N\) 的 Dirichlet 特征，诱导它的本原特征记为 \(\chi_\theta\)。记 \(\iota_d\in\mathcal G\) 为 \(d\) 处惯性群的生成元，\(\theta_q\) 为 \(\mathcal G\) 在 \(\sqrt{-q}\) 上的作用给出的二次特征。在 \(A_0\) 上平凡的特征分成两类：
\[
X^+=\{\theta:\theta|_{A_0}=1,\ \theta(\iota_d)=1\},\qquad X^-=\{\theta:\theta|_{A_0}=1,\ \theta(\iota_d)=-1\}.
\]
一个[[level|层级]] \(\Lambda\) 给出阶 \(o_\Lambda\) 与一个“保留”的本原特征集合 \(S\)；对 \(\psi\) 的循环层级，\(S\) 由 \(\psi\) 的各次幂的本原化组成。称 \(\theta\) **被保留**，如果 \(\chi_\theta\in S\)；称 \(\theta\) **有界**，如果 \(\theta\in X^+\) 且不被保留，或者 \(\theta\in X^-\)。

定义 1（宿主条件 (E1)–(E6)）。设 \(x\) 是尺度，\(\varepsilon,C>0\)。称宿主与顶集在尺度 \(x\) 满足层级 \(\Lambda\) 的**宿主条件**，如果

(E1) \(o=o_\Lambda\)；

(E2) \(S\) 中的每个特征都是某个 \(\theta\in X^+\) 的 \(\chi_\theta\)；

(E3) 若 \(\Lambda\) 指定了一个例外特征，它就是 \(\chi_{\theta_q}\)；若不指定，\(\theta_q\) 不被保留；

(E4)（**期望份额**，expected shares）对每个 \(\gamma\in H\)，
\[
\Bigl|\#\{\tau\in T:\tau-\gamma\in A_0\}-\lambda(\gamma)|T|\Bigr|\le x^{-1+\varepsilon}|T|,\qquad\lambda(\gamma)=\begin{cases}\frac4{3o+1},&\gamma\in A_0,\\[2pt]\frac3{3o+1},&\gamma\notin A_0;\end{cases}
\]

(E5) 对每个有界的 \(\theta\)，\(|\widehat G_{\chi_\theta}(x)|\le x^{1/2+\varepsilon}\)；

(E6) 对每个有界的 \(\theta\)，\(|\tfrac{L'}L(1,\chi_\theta)|\le C\log x\)。

定义 2（宿主要求）。在 \(\psi\) 的循环层级下，尺度 \(x\) 上的**宿主要求** \(R_\psi\) 是：宿主条件以常数 \(C=4\) 成立，并且 \(E\) 满足参数为 \(t\) 与 \(\sqrt b\) 的 \(\text{Ш}\) 大小条件（[[sha-window-bound-v]]），其中 \(t\) 是秩参数（链的奇数秩，秩与尺度的关系给出 \(t\le x^{400}\)，[[good-host-conditions]]），\(b=e^{x^\varepsilon}\)。\(\text{Ш}\) 窗口界 (V) 中的截断是 \(\lfloor x'^{401}\rfloor\)（\(x'=x/\kappa\) 是缩放后的尺度），不小于 \(x^{400}\)，所以 (V) 由单调性给出这里的条件（[[supply-theorem]] 第二步）。

定义 3（扭形式）。称宿主对 \(\psi\) 有**扭形式**（twist form），如果每个在 \(A_0\) 上平凡的 \(\theta\) 都满足：存在 \(\xi\in\langle\psi\rangle\) 与 \(i,j\in\{0,1\}\)，使 \(\theta(\iota_d)=(-1)^j\)，并且对一切与 \(N\) 互素的 \(a\)，\(\theta(\mathrm{art}(a))=\xi(a)(\tfrac aq)^i(\tfrac ad)^j\)。

(E4) 的份额满足 \(\lambda(A_0)+(o-1)\cdot\tfrac3{3o+1}=1\)；在 \(H/A_0\) 上，这个分布对每个非平凡特征的 Fourier 系数都是 \(\tfrac1{3o+1}\)。而 \(H\) 的在 \(A_0\) 上平凡的特征正是 \(\psi\) 的各次幂，所以对顶集平均之后，\(\psi\) 的每个非平凡次幂得到正权重 \(\tfrac1{3o+1}\)（[[level]]）。

命题 4（有界宿主特征就是扭）。设宿主对 \(\psi\) 有扭形式，\(\psi\) 的导子 \(M\) 整除 \(Q_S\)，并且 \(Q_S\) 的每个素因子都整除 \(2M\)。若 \(\theta\) 对 \(\psi\) 的循环层级有界，则存在模 \(M\) 的特征 \(\xi\) 与 \((i,j)\ne(0,0)\)，使 \(\chi_\theta=\chi(\xi,q,d,i,j)\)（[[good-pair-of-primes]]中的记号）。因此，若 \((q,d)\) 是 \((M,\varepsilon,Y,x)\) 的好素数对且 \(Y\le x\)，则 (E5) 与 (E6)（\(C=4\)）成立。

## 证明

命题 4。由扭形式，\(\theta\circ\mathrm{art}=\operatorname{tw}(\xi,q,d,i,j)\)，\(\xi\in\langle\psi\rangle\)，\(\theta(\iota_d)=(-1)^j\)。若 \((i,j)=(0,0)\)：当 \(\theta\in X^+\) 时，\(\chi_\theta\) 是 \(\xi\) 的本原化，属于 \(S\)，与“不被保留”矛盾；当 \(\theta\in X^-\) 时，\(\theta(\iota_d)=-1\ne(-1)^0\)，也矛盾。所以 \((i,j)\ne(0,0)\)。再看诱导的水平：与 \(2Mqd\) 互素的 \(a\) 也与 \(N\) 互素，因为 \(Q_S\) 的素因子都整除 \(2M\)；所以 \(\chi_\theta\) 在这些 \(a\) 上等于扭，它就是诱导扭的本原特征。最后在 \(y=x\) 处用 (P2)：\(|\widehat G_{\chi_\theta}(x)|\le x^{1/2+\varepsilon/2}\le x^{1/2+\varepsilon}\)，\(|\tfrac{L'}L(1,\chi_\theta)|\le4\log x\)。

另一种写法是“解析宿主条件”：它要求 (E2)、(E3)、(E5)、细尺度的界（[[real-box-thin-scale]]）与 \(L'/L(1,\cdot)\) 的界，其中 (E6) 写成 \(C\log X\)，\(X\le x^J\)；再加上 (E4)，由 \(C\log X\le CJ\log x\) 即推出定义 1（常数换成 \(CJ\)）。

## 例子

取 \(\zeta\) 的宿主（\(\psi=1\)，\(o=1\)）。此时 \(A_0=H\)，在 \(A_0\) 上平凡的特征只是 \(\mathcal G/H\cong(\mathbb Z/2)^2\) 的四个特征：平凡特征（被保留），\(\theta\) 只在 \(\iota_d\) 上为 \(-1\) 的那个（对应 \((\tfrac\cdot d)\)），\(\theta_q\)（对应 \((\tfrac\cdot q)\)），以及两者之积。扭形式给出 \(\xi=1\)，有界的三个特征正是 \(\chi(1,q,d,i,j)\)，\((i,j)\in\{(1,0),(0,1),(1,1)\}\)：(E5)、(E6) 恰好是对 \(\zeta\) 情形的三个扭特征的要求。\(o=1\) 时 (E4) 中 \(\lambda\equiv\tfrac44=1\)，条件自动成立。

再取 \(o=3\)（\(\psi\) 是三阶特征）：\(\lambda(A_0)=\tfrac4{10}\)，另两个陪集各 \(\tfrac3{10}\)；\(H/A_0\) 的两个非平凡特征 \(\omega,\omega^2\)（\(\omega\) 是三次单位根取值的特征）上的 Fourier 系数是 \(\tfrac4{10}+\tfrac3{10}(\omega+\omega^2)=\tfrac1{10}=\tfrac1{3o+1}\)。

## 在本问题中的作用

宿主条件是[[core-inequality]]的输入：对顶集平均需要 (E4) 的份额，非保留特征由 (E5)、(E6) 控制，保留特征 \(\psi\) 的各次幂留在不等式的左边，权重 \(\tfrac1{3o+1}\)。宿主要求 \(R_\psi\) 把这些条件与 \(\text{Ш}\) 的界放在一起，是宿主供给所要的东西（[[supply-theorem]]）。(E5)、(E6) 的唯一来源是好素数对（[[existence-of-good-pairs]]），经由命题 4；它在单点 \(x\) 上的强度与 GRH 相当，这一点为何不循环见[[load-bearing-a-twisted-bounds]]。

## 出处

- paper-adriazola-route §6（接口陈述 R5、R7：(7.1)–(7.3)），§9.3（宿主数据的清单）。
- paper-jaswal-zenodo §3.7（条件 EAtH），§3.8（PairGood 如何给出 EAtH）。
- alpoge-lean-archive：`Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/ExplicitFormulaErrorOfHostConditions.lean`（`Frame.lam`、`Frame.Shares`、`EAtH`、`EAtH.explicit_formula_error_of_host_conditions`，名称说“显式公式误差”，但这一步只是 \(C\log X\le CJ\log x\)，其中没有显式公式，见[[fourier-dictionary]]）；`Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/Analytic.lean`（`Frame.Xp`、`Frame.Xm`、`HostRaw.Kept`、`HostRaw.Bounded`、`HostRaw.BoundedCharsPointwise`、`HostRaw.LogDerivativeBound`、`HostRaw.ExceptionalCharacterKept`、`HostConditions`）；`Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/TopDefs.lean`（`EAt`）；`Development/AutomorphicArithmetic/CharacterBoxes/Supply.lean`（`GChi`）；`Development/AutomorphicArithmetic/CharacterBoxes/TwistForm.lean`（`TwistForm`）；`Development/AutomorphicArithmetic/CharacterBoxes/BoundedTw.lean`（`boundedTw`）。
