# 弱局部–整体陈述 (LG)

第六部讲最终组装喂给其余部分的三个“深部自守输入”：弱局部–整体陈述 (LG)、部分局部 Langlands 陈述 (LLC⁻)（[VI.2](#ch:VI.2)）与等基变换 (BC)（[VI.4](#ch:VI.4)）。最终一步的形状是：(LG) 推出 [(LG) ∧ (LLC⁻) ∧ (LG) 与 (V)]，再推出 (ZF∗)；(LG) 两次作为开放文献陈述出现，一次用于推出 Ш 窗口界 {{paper}}。

## 陈述

对每个 CM 域 $E$、素数 ℓ、同构 $\iota:\overline{\mathbb Q}_\ell\simeq\mathbb C$，以及 $\mathrm{GL}_a(\mathbb A_E)$ 的每个正则代数、极化的尖点自守表示 π，存在连续半单的 $r:G_E\to\mathrm{GL}_a(\overline{\mathbb Q}_\ell)$：Hodge–Tate 权符合预期，在 π 球型的 ℓ 进位上是晶体的，并且对每个满足部分局部 Langlands 规则的映射 $\mathrm{rc}$ 满足**受限的**局部–整体相容性 {{paper}}。

## 对象是真的

尖点自守表示是满足中度增长的尖点形式空间中不可约的 $(\mathfrak g,K_\infty)\times\mathrm{GL}_a(\mathbb A_f)$-稳定子空间；Hecke 特征是连续的理想类特征；$r|_{G_{E_w}}$ 的 Weil–Deligne 表示经 Grothendieck 单值定理定义；p 进 Hodge 条件用周期环。少数函数在自然定义域之外取任意（“垃圾”）值：无穷小特征与两个 Weil–Deligne 函子，重构逐一列出 {{paper}}。对 $a\ge2$，垃圾值 $\{0,\dots,0\}$ 不是无重复的，所以正则代数性迫使 π 有真正的无穷小特征；对 $a=1$ 这一点依赖中心上的 Schur 引理，重构没有在开发中找到它的证明，影响只限于 Hecke 特征的陈述 {{paper}}。

## 相容性比文献弱得多

| 局部参数 $\mathrm{rc}(\pi_w\lvert\det\rvert^{(1-a)/2})$ | (LG) 断言的 |
|---|---|
| 特征之和且 $N=0$ | Weil–Deligne 表示相等 |
| $E_w\simeq\mathbb Q_p$、$p>16a^2$，驯顺、满足无平方条件 (Sq)、$N=0$ | 只有惯性的特征多项式相等 |
| 其他情形 | 只有维数 $a$ |

没有断言极化 $r^c\simeq r^\vee\otimes\epsilon^{1-a}\chi$，也没有纯性；纯性作为单独的输入出现在第五部的自守记录里 {{paper}}。需要单值、分歧位上的 Frobenius 特征值、或 $E_w\not\simeq\mathbb Q_p$ 处非主系列信息的使用者，只能得到维数 {{paper}}。

## 两条同样的陈述

开放文献陈述中，以 Caraiani 的局部–整体相容性命名的一条，与以“极化对的 Galois 表示”命名的一条，是同一个陈述 (LG)，由同一个证明供给 {{paper}}。p 进 Hodge 子句对所有与具体周期环等同的抽象周期环模型量化；这样的模型存在，所以子句不是空的 {{paper}}。
