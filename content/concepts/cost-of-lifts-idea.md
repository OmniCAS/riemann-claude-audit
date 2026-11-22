## 内容

**公告第 14 条（11-15）.** 这一条说：精确计算每次提升的“代价”，表明先验地只能停在 \(\tfrac23\)；于是尝试得到一个主项，把常数转移到函数域上，或者用扭把它消去；需要某种“除法” {{status:unverified}}。

**“\(\tfrac23\)”指什么.** [[windowed-landau-criterion|带窗口的 Landau 判据]]把窗口上的单侧上界 \(G_\Lambda(x)\le x^\theta\) 变成 \(\operatorname{Re}s>\theta\) 上无零点。“停在 \(\tfrac23\)”就是只能对 \(\theta=\tfrac23+\varepsilon\) 证明窗口不等式，从而只得到所涉 \(L\) 函数在 \(\operatorname{Re}s>\tfrac23\) 上无零点。作为对照（经典事实）：目前对 \(\zeta\) 不知道任何形如 \(\operatorname{Re}s>\sigma_0\)（\(\sigma_0<1\)）的无零点半平面；已知的零点自由区在 \(|t|\to\infty\) 时向直线 \(\operatorname{Re}s=1\) 收缩。所以即便是 \(\tfrac23\)，也会远远超出已知的结果。

**两份重构的算术.** 这一条在代码中没有直接的对应，两份重构各自给出一种算术来解释它：

- *主线论文 §4.1.* 簿记给出的单个样本误差是 \(x\ell/m+mx^{c\varepsilon}\)（另有一项可以忽略）。若每次提升的代价是 \(x^\delta\) 而不是 \(x^{c\varepsilon}\)，误差变成 \(x/m+mx^\delta\)，在 \(m=x^{(1-\delta)/2}\) 处平衡，大小是 \(x^{(1+\delta)/2}\)；\(\delta=\tfrac13\) 时就是 \(\tfrac23\)。手稿明说这是它自己的算术，没有在归档中找到对应的陈述 {{status:unverified}}。
\(- *\zeta\) 情形导读 §I.8.* 若归一化之后第二项误差是 \(m^2\) 而不是 \(m\)，误差 \(x/m+m^2\) 在 \(m\approx x^{1/3}\) 处平衡，得到 \(\tfrac23\)；导读说，同样的解析论证就只能给出 \(\zeta\) 在 \(\operatorname{Re}s>\tfrac23\) 上无零点，前提是对应的不等式能在其余误差低于 \(x^{2/3+\varepsilon}\) 时证明 {{status:unverified}}。

代码地图导读把这一条标为“按角色”：起这一条作用的是点和界 `StepThmBG`，其中有一个 \(b\,C_B\,m^5f\) 的因子；\(\tfrac23\) 与向函数域的转移都没有找到 {{status:unverified}}。

**“得到一个主项”.** 本站的读法是：要越过 \(\tfrac23\)，素数和一侧与格一侧的主项必须精确相消，余下的才是误差。最终的簿记正是这样：主线论文的 Proposition 4.2 是恒等式 \(\sum_{n\le a/w}\Lambda(n)(a/n-w)=a\bigl(\log\tfrac aw-1-\gamma\bigr)+w\,G(a/w)\)，代入簿记的结论后主项完全抵消，剩下的是 \(G\) 的一个采样和 {{status:paper}}。公告说的“把常数转移到函数域上”，本站没有找到可靠的解释，代码地图导读也没有找到对应 {{status:unverified}}。

**“扭”与“除法”.** 用 Hecke 特征扭可以消去一部分分母；消不掉的部分由 Tate–Shafarevich 群的长度控制，这是第 17 条与 \(\text{Ш}\) 窗口界的来源（[[vandiver-weakening-idea]]）。开发中有一组名为“除法包”的条件（[[division-package]]），它与公告所说的“除法”是否同指，没有哪份重构确认 {{status:unverified}}。

## 直观理解

**代价决定指数.** 设单个样本的误差是“边界代价被链长摊薄”加上“每步代价的累积”：
\[
E(m)=\frac xm+m^{a}x^{\delta}\qquad(a>0,\ \delta\ge0).
\]
最优链长 \(m\asymp x^{(1-\delta)/(1+a)}\)，最小误差 \(E\asymp x^{(a+\delta)/(1+a)}\)。于是：

- \(a=1\)、\(\delta=0\)：指数 \(\tfrac12\)，这是开发中的平衡（\(\delta\) 只是 \(O(\varepsilon)\)）；
- \(a=1\)、\(\delta=\tfrac13\)：指数 \(\tfrac23\)，主线论文的模型；
- \(a=2\)、\(\delta=0\)：指数 \(\tfrac23\)，\(\zeta\) 情形导读的模型。

两个模型来源不同，却给出同一个最优链长 \(m\asymp x^{1/3}\)。要得到 \(\tfrac12\)，每次提升的代价必须既是 \(x^{O(\varepsilon)}\)，又不随链长增长。这就是“精确计算每次提升的代价”的意义：格之间比较的精度决定了最后的指数，簿记中每一项都要算到正确的量级（[[three-error-shapes]]、[[engine-square-root-saving]]）。

## 例子

**数值.** 取 \(x=10^{12}\)：

| 模型 | 最优 \(m\) | 最小误差 | 对照 |
|---|---|---|---|
| \(x/m+m\) | \(10^6\) | \(2\times10^6\) | \(x^{1/2}=10^6\) |
| \(x/m+mx^{0.01}\) | \(8.7\times10^5\) | \(2.3\times10^6\) | \(x^{0.505}=1.15\times10^6\) |
| \(x/m+mx^{1/3}\) | \(10^4\) | \(2\times10^8\) | \(x^{2/3}=10^8\) |
| \(x/m+m^2\) | \((x/2)^{1/3}\approx7.9\times10^3\) | \(1.9\times10^8\) | \(x^{2/3}=10^8\) |

第二行显示 \(x^{c\varepsilon}\) 这样的小代价只把指数抬高 \(O(\varepsilon)\)，在判据中令 \(\varepsilon\to0\) 即可吸收；后两行的代价改变了指数本身。

**\(\tfrac23\) 在素数上意味着什么.** 对 \(\zeta\)，\(\operatorname{Re}s>\tfrac23\) 上无零点等价于 \(\psi(x)-x=O(x^{2/3+\varepsilon})\)（对每个 \(\varepsilon>0\)）。已知的无条件结果只是 \(\psi(x)-x=O\bigl(x\exp(-c(\log x)^{3/5}(\log\log x)^{-1/5})\bigr)\)，比任何 \(x^{1-\delta}\) 都弱。

## 在本问题中的作用

这一条说明第三部的簿记为什么是决定性的：链的长度、每步的预算与链两端的代价必须同时控制在正确的量级上，指数才是 \(\tfrac12\)（[[iterated-lifts-multiplicity-idea]]、[[seven-inequalities]]）。第五部的阿基米德大小与第六部的分母控制，都是为了让每次提升的代价保持在 \(x^{O(\varepsilon)}\)：每次提升在扭位处的整性损失由 \(\text{Ш}\) 窗口界控制（接口陈述 R4 中的 \(V\le\sqrt b\)），每次提升的高度由 CM 周期与余体积界控制。这些量中只要有一项随链长多增长一个 \(m\)，或者多出一个 \(x^{\delta}\)，指数就会离开 \(\tfrac12\)。主线论文的接口陈述 R3 把链长限制在 \(x^{1/2-\varepsilon}\le m\le x^{1/2+\varepsilon/2}\) 之间（[[number-of-lifts-scrutiny]]），这一窄窗口本身就记录了“代价为 \(x^{O(\varepsilon)}\)”这一要求 {{status:unverified}}。

## 常见误区

- **以为 \(\tfrac23\) 在代码里.** 它只出现在公告中；两份重构给出的是各自的解释性算术。
- **以为停在 \(\tfrac23\) 的论证没有价值.** 它仍会给出一个远超已知结果的无零点半平面。
- **以为把链拉长就能越过 \(\tfrac23\).** 在 \(x/m+m^2\) 的模型里，链长超过 \(x^{1/3}\) 只会让误差变大；越过 \(\tfrac23\) 要降低每步代价的阶，而不是增加步数。
- **以为两种模型是同一件事.** 一个是每步代价变大，一个是代价随链长二次累积；它们碰巧在同一个链长处给出同一个指数。

## 出处

- 公告（alpoge-remark）第 4 页，时间线第 14 条与第 17 条。
- 主线论文（paper-adriazola-route）§4.1（Proposition 4.1 之后的误差形状与 \(\tfrac23\) 的算术；Proposition 4.2）。
\(- \zeta\) 情形导读（paper-rubinstein-zeta）§I.8（误差 \(x/m+m^2\) 的模型）、§I.9（第 14 条）。
- 代码地图导读（paper-jaswal-zenodo）§7 Table 3 第 14 条（`StepThmBG`）。
- Davenport 2000、Montgomery–Vaughan 2007：零点自由区与素数定理的误差项；\(\operatorname{Re}s>\sigma_0\) 上无零点与 \(\psi(x)-x=O(x^{\sigma_0+\varepsilon})\) 的等价。
