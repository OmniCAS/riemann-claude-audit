# 框架、宿主与 Fourier 字典

第三部证明窗口不等式

$$G_\Lambda(x)\le x^{1/2+(e_D+e_L+7)\varepsilon},$$

条件是在尺度 $x$ 上有两类输入：宿主数据（满足宿主条件 (E1)–(E6)），以及缺口界（来自簿记引理，[III.6](#ch:III.6)）。本章介绍宿主，并概述整部的结构 {{paper}}。

## 四层结构

| 层 | 内容 | 章节 |
|---|---|---|
| 宿主与 Fourier 字典 | 宿主的 Galois 群等同于 $E_0\times A$，$E_0=(\mathbb Z/2)^2$；惯性群与 Frobenius 由 $(\mathbb Z/N)^\times$ 上的 Artin 映射读出 | 本章 |
| 平衡恒等式 | $\mathrm{ASK}-\mathrm{MAIN}=\mathrm{De}$，一个有限的正交恒等式 | [III.2](#ch:III.2) |
| 特征平均 | 对 $u_0\in A_0$、$t\in T$ 与提升指标 $j$ 平均，分离出 $G_\Lambda$ | [III.3](#ch:III.3) |
| 缺口界与组装 | 顶不等式把簿记引理变成缺口界；用 (E5) 控制有界特征的贡献 | [III.3](#ch:III.3)、[III.6](#ch:III.6) |

重构认为这四层都完整形式化了：每一步要么是有限恒等式，要么是带显式常数的实变量估计 {{paper}}。

## 框架与宿主

**框架**由整数 $e\ge0$、有限阿贝尔群 $A$、满同态 $h:A\to(\mathbb Z/2^{e+2})^\times/\{\pm1\}$ 和元素 $a_0$ 组成，$h$ 在 $A_0=\langle a_0\rangle$ 上单射；记 $o=[A:A_0]$ {{paper}}。

**宿主**是一个阿贝尔扩张 $E/\mathbb Q$，Galois 群为 $\{\pm1\}^2\times A$，只在 2、ψ 的导子和两个辅助素数 $q,d$ 上分歧；另有一个 CM 域与一个全复的 Galois 域，以及一族带高度与斜率的 Hermite 格（[III.5](#ch:III.5)）{{paper}}。

## Fourier 字典

对 $E_0\times A$ 的每个特征 ψ，开发组合地定义一个函数 $G^\Psi(\psi,y)$；字典命题把它等同于与 ψ 对应的本原 Dirichlet 特征 χ 的 $G_\chi(y)$。关键是对所有 $n\ge1$，ψ 在 $n$ 处的值等于本原特征 $\chi$ 在 $n$ 处的值：在 $p\nmid N$ 处两边都是 Frobenius 的像；在 $p\mid N$ 处，本原特征在 $p$ 分歧当且仅当 ψ 在惯性群上非平凡 {{paper}}。平凡特征处的 $\tfrac{L'}{L}(1,1)$ 是任意的约定值，只进入一个无害的常数 {{paper}}。

## 有界特征

宿主中与 $A_0$ 平凡的 $4o$ 个特征是 $\xi\,(\tfrac{\cdot}{q})^i(\tfrac{\cdot}{d})^j$，$\xi\in\langle\psi\rangle$。$i=j=0$ 的 $o$ 个是层级保留的特征；其余 $3o$ 个是真正的扭，称为有界特征。宿主条件 (E5) 要求它们在点 $x$ 处满足 $\lvert G_\chi(x)\rvert\le x^{1/2+\varepsilon}$，这是 GRH 强度的条件，由辅助素数对的选取提供（[III.4](#ch:III.4)）{{paper}}。

## 强度在哪里

追踪各项的大小：$\mathrm{ASK}$ 与 $\mathrm{MAIN}$ 单独都约为 $a\log a$，$a\approx xb$；缺口界要求对 $m\approx x^{1/2}$ 个提升与 $t\in T$ 的平均满足

$$\frac1{\lvert T\rvert m}\sum_{t\in T}\sum_{j\le m}(\mathrm{ASK}-\mathrm{MAIN})\lesssim x^{1/2+O(\varepsilon)}\,b .$$

也就是说，惰性素数上的超出量与主项相比必须有平方根级的节省；通过 $\mathrm{ASK}-\mathrm{MAIN}=\mathrm{De}$，这就是窗口不等式的全部内容。本部严格地（以形式证明为前提）说明了这样的节省加上 (E5) 与大小条件推出窗口不等式，但它本身并不让这种节省更可信 {{paper}}。节省是否真的成立，落在三个承重点上：扭特征的平方根界 (A)、可除性不等式与损失界 (B)、识别假设 (C) {{not-verified}}。
