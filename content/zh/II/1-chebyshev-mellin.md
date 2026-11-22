# 平滑 Chebyshev 函数与 Mellin 变换

论证用的是平滑的 Chebyshev 函数 $G_\zeta(x)=\sum_{n\le x}\Lambda(n)(\tfrac{x}{n}-1)-x\log x+(1+\gamma)x$ 与 $G_\chi(x)=\sum_{n\le x}\Lambda(n)\operatorname{Re}\chi(n)(\tfrac{x}{n}-1)+\operatorname{Re}\tfrac{L'}{L}(1,\chi)\,x$。开发中有这两个函数的三个副本，重构证明它们在用到的范围内一致。关键的计算是 Mellin 恒等式 $\int_1^\infty(\tfrac{y}{n}-1)_+y^{-s-1}\,dy=\tfrac{n^{-s}}{s(s-1)}$：减去的项恰好消去 $s=1$ 处的二重极点，所以在 GRH 下 $G_\chi(x)=O(x^{1/2})$。开发没有证明任何显式公式，只证明了这个 Mellin 恒等式 {{paper}}。

## 计划中的小节

- 定义与三个副本的一致性
- Mellin 变换的计算与逐项积分的依据
- 归一化为什么恰好消去极点（启发式说明）
- 粗增长界 $O(y^2)$ 与共轭关系
