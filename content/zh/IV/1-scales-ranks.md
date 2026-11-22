# 尺度、秩与链长 m ≍ √x

第二、三部的机器都作用在一个**数据族**上：对一个无界“窗口”集合中的每个尺度 $x$，给出一组非空的格数据 $D(x,i)$，每个带一个宿主阿贝尔扩张、一条 Hermite 格链和大量数值参数。第四部讲这样的数据族的存在；公告中的迭代 theta 提升在这里以长度 $m\asymp\sqrt x$ 的“列链”出现 {{paper}}。

## 本部的主定理

**定理（带结链的数据族存在）.** 设 (i) $\mathrm{GL}_d(\mathbb F_q)$ 不可约尖点特征的 Green 参数化，(ii) Ш 窗口界 (V)，(iii) 主假设表 $H$ 有一个元素（由 theta 对应的输入与部分局部 Langlands 陈述构造）。则对每个本原特征 ψ，有常数 $e_D,e_L,\varepsilon_1>0$，使每个 $0<\varepsilon<\varepsilon_1$ 都有数据族 $F$，满足：窗口指数为 $3/2$；ψ 的循环层级的宿主条件（常数 4）；以及在充分大的窗口点上的结链条件 (TC)。于是由第二、三部，对每个本原 χ 与 $\operatorname{Re}s>\tfrac12$，$L(s,\chi)\neq0$ {{paper}}。

重构完整追踪了这一推导的逻辑骨架，直到构造 $H$ 的一个元素；构造本身只追踪了一部分 {{paper}}。从 theta 提升的输入到“各尺度上族类非空”的完整路径没有走通 {{not-verified}}。

## 尺度

尺度是三元组 $s=(x,\varepsilon,J)$，$x>1$，$0<\varepsilon<\tfrac1{52}$，$J\ge1$。附带的量有 $L=x^\varepsilon$、$b=e^L$、$a=xb$、$X'=\exp(x^{\varepsilon/3})$、$b'=a/X'$、$\delta_1=x^{-\varepsilon/8}$ 等；$a$ 进入第三部的主项 $\mathrm{MAIN}=a(\log a-1-\gamma+\cdots)$ {{paper}}。

## 秩与链长

一个点的整数参数打包成秩向量：在框架（阶为 $n$ 的阿贝尔群 $A$）之外加上整数 $k,m,t$，满足 $k,m$ 偶、$t$ 奇、$m+3\le k$、$k+m+4\le t$、$m\le2n\le k$ 等。导出的秩有 $N(j)=k+j(t+1)$，每一步增长 $t+1$ {{paper}}。秩与尺度由关系 (RV) 绑定：

$$x^{2+8\varepsilon}\le n\le2x^{2+8\varepsilon},\qquad \sqrt{x\delta_1}\le m\le2\sqrt{x\delta_1},\qquad x^{9/2+10\varepsilon}\le k\le2x^{9/2+10\varepsilon}.$$

因为 $\delta_1=x^{-\varepsilon/8}$，链长 $m\asymp x^{1/2-\varepsilon/16}$。这就是公告中“取 $m$ 约为 $\sqrt X$”的形式版本，$X$ 即第二部中界 $G_\Lambda$ 的那个尺度 $x$ {{paper}}。

## 一个点的数值轮廓

| 量 | 大小（略去常数与 $x^{O(\varepsilon)}$） | 来源 |
|---|---|---|
| 框架阶 $n$，$f=2n$ | $x^{2+8\varepsilon}$ | (RV) |
| 链长 $m$ | $x^{1/2-\varepsilon/16}$ | (RV) |
| 基秩 $k$ | $x^{9/2+10\varepsilon}$ | (RV) |
| 步长 $t+1$ | $t\ge k+m+4$，最终 $t\le x^{400}$ | 秩向量；宿主供给 |
| $a$，$b$ | $x e^{x^\varepsilon}$，$e^{x^\varepsilon}$ | 尺度 |

$k$ 的指数 $9/2$ 来自把字（word）注入 $\{0,1\}^{k-2}$ 的要求：$k-2\ge\log_2\lvert W\rvert$，两边都是 $x^{9/2+O(\varepsilon)}$ {{paper}}。

## 迭代提升的读法

$N(0)=k<N(1)<\cdots<N(m)$ 每步增长 $t+1$；第 $j$ 步的指数 $s_j$ 按重构的读法就是公告中链 $\pi\mapsto\pi\boxplus\mu_j[t]$ 的扭：从秩 $N(j-1)$ 的酉群走到秩 $N(j)$，添上一个 $(t+1)$ 维的 Speh 型块。开发本身不用这套语言，这是解释 {{paper}}。列链的定义见 [IV.2](#ch:IV.2)。
