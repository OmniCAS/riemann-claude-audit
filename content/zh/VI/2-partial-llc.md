# 部分局部 Langlands (LLC⁻)

## 陈述

在每个数域的每个有限位 $w$ 上，存在从 $\mathrm{GL}_n(E_w)$ 的不可约光滑表示到 Frobenius 半单 Weil–Deligne 表示的映射 $\mathrm{rc}$，满足规则 (R1)–(R8)。规则只在“好”表示上把 $\mathrm{rc}$ 确定下来；在其余尖点表示上，构造出的 $\mathrm{rc}$ 取有意选定的占位值 {{paper}}。

## 好表示

不可约尖点表示 $y$ 是**好的**，如果它是 $\mathrm{GL}_1(F)$ 的表示（$F^\times$ 的特征），或者 $F\simeq\mathbb Q_p$ 且 $y\simeq y_0\otimes\chi\circ\det$，$y_0$ 深度为零、χ 光滑。不可约表示是好的，如果它的尖点支撑由好尖点表示组成 {{paper}}。所以：

- 若 $F\not\simeq\mathbb Q_p$（分歧或剩余次数大于 1），好表示恰是尖点支撑都是特征的那些，即主系列的子商；
- 若 $F\simeq\mathbb Q_p$，好表示是尖点支撑由深度零尖点表示的任意扭组成的那些。

在 $F\not\simeq\mathbb Q_p$ 上，每个维数至少 2 的尖点表示都被赋予占位值（一个固定的野参数 $J_n$，再加扭）{{paper}}。

## 占位值是惰性的

关键的检查是：占位值从不触发 (LG) 中的任何条件。若 (LG) 中除“维数”之外的某个子句被触发——参数是 $N=0$ 的特征之和，或 $F\simeq\mathbb Q_p$ 且参数驯顺、满足 (Sq)、$N=0$——那么表示一定是好的，于是 $\mathrm{rc}$ 就是真正的局部 Langlands 对应 $\mathrm{rec}$ {{paper}}。证明用 (R3) 把参数写成尖点支撑的像之和，$N=0$ 迫使各段长度为 1；特征之和的情形由 (R1) 推出各尖点支撑是特征；驯顺情形对构造出的 $\mathrm{rc}$ 直接成立，对一般的 $\mathrm{rc}$ 用单射规则 (R7) 与深度零对应的满射性 {{paper}}。后一点用到“$W_{\mathbb Q_p}$ 的每个驯顺不可约表示都由构造的深度零映射达到”，这是经典的，重构没有在开发中找到对应的引理；对证明了的 (LG) 这无关紧要，因为它对所有 $\mathrm{rc}$ 量化 {{paper}}。

## 对使用者的提醒

使用者只能通过规则 (R1)–(R8) 依赖 $\mathrm{rc}$；只有在好表示上它才与局部 Langlands 对应一致 {{paper}}。以局部逆定理、深度零诱导、Brauer 定理、Chevalley 单位定理与 Langlands 分类为名的输入，在产生这条陈述的组合引理中被作为假设接收后又被丢弃，并没有真正进入这里用到的局部 Langlands 陈述（[VII.3](#ch:VII.3)）{{paper}}。
