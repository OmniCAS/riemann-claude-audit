# Hermite 格与斜率不等式

缺口界的上界来自 Arakelov 几何式的斜率论证。本章讲格的一层：全复数域上的 Hermite 格、它们的斜率与高度，以及开发中证明了的斜率不等式 {{paper}}。

## Hermite 格

设 $K$ 是全复数域，$n_K=[K:\mathbb Q]$，有 $r=n_K/2$ 个复无穷位。$K$-向量空间 $V$ 取一组基；**框架**是每个无穷位上一个复矩阵 $X_v$，给出范数 $\lVert x\rVert_v=\lVert X_v^{-1}\mathrm{vec}_v(x)\rVert$。这就是每个无穷位上一个 Hermite 度量的矩阵形式。把 $V$ 实现到 $\bigoplus_v\mathbb C^\iota\cong\mathbb R^{2r\lvert\iota\rvert}$ 后，$O_K$-格 $N$ 的度数是 $-\log\mathrm{covol}$，斜率是度数除以秩 {{paper}}。

归一化斜率 $\mu(N)$ 是 $2\,\mathrm{slope}-\log2+\tfrac{\log\lvert d_K\rvert}{n_K}$；重构手算核对了 $\mu$ 恰是 Bost 归一化 Arakelov 斜率的 2 倍，映射的高度 $h(\varphi)=\tfrac1r\sum_v\log\lVert\varphi\rVert_v^2$ 也是 Bost 高度的 2 倍，所以下面每个不等式都是经典不等式乘以 2。开发本身没有陈述这一等同 {{paper}}。

## 开发中证明的事实

- **Harder–Narasimhan 理论**：度数超模、秩模；$\mu_{\max}$ 由饱和子格达到；HN 步、斜率表反单调且和为度数；有限个 $\mu_{\min}\ge\theta$ 的子格之和仍有 $\mu_{\min}\ge\theta$ {{paper}}。
- **Bost 型斜率不等式**：$K$ 全复，$\varphi:V\to W$ 为 $K$-线性，$A\subseteq V$ 有限生成且 $\varphi(A)\neq0$，则

$$\mu_{\min}(A)-h(\varphi)\le\mu_{\min}(\varphi(A)),\qquad \mu_{\min}(A)\le\mu_{\max}(B)+h(\varphi)\quad(B\supseteq\varphi(A)),$$

且 $\varphi|_A$ 单射时 $\mu_{\max}(A)\le\mu_{\max}(B)+h(\varphi)$。这里 $h(\varphi)$ 是各位上的平均，因为每个位上的框架可以分别缩放 {{paper}}。

- **像高度不等式**：$A\cap\ker\varphi$ 在 $A$ 中饱和，$\varphi(A)$ 的高度以各位算子范数的幂乘以商高度为界。主链直接用斜率不等式，像高度只通过由它导出的大小不等式进入 {{paper}}。
- **框架定理**：一族映射 $B_i:V_i\to W$ 把满秩格 $N_i$ 送进公共目标格，若加权后的 $B_i^*B_i$ 在 Hilbert–Schmidt 范数下接近恒等（框架偏差 $\le e\le\tfrac14$）且满足迹比条件，则源格的平均归一化斜率减去高度，以目标格的 $\mu$ 加上显式误差为界。证明先做 Markov 型计数，再用 HN 斜率表 {{paper}}。

重构读了斜率不等式、像高度与框架定理的陈述和证明的顶层结构，其余只读到陈述层面 {{paper}}。

## 在论证中的位置

簿记引理（[III.6](#ch:III.6)）的十一条大小假设中，只有斜率不等式 (H9) 在这一层被证明，来源是框架定理加上 Hilbert–Schmidt 输入 {{paper}}。公告把 Bost 斜率不等式列为一步；代码中确实证明了它（代码里不出现 Bost 的名字）{{paper}}。重构还指出，未被结条件绑定的几个自由参数使 (H9) 的误差只需达到 $x^{O(\varepsilon)}n_Ta$ 的量级，所以结论对 Arakelov 输入并不敏感 {{paper}}。
