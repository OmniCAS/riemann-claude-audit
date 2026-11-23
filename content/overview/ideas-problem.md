黎曼猜想难在哪里，过去的方法走到哪里，有限域上的类比又为什么能证明：这一页从问题本身讲起，为下一页的路线思想做准备。

## 零点与素数

素数的分布由 \(\zeta\) 的零点决定。[[explicit-formula]]把 \(\psi(x)=\sum_{n\le x}\Lambda(n)\) 写成主项 \(x\) 减去对非平凡零点的和 \(\sum_\rho x^\rho/\rho\)：每个零点 \(\rho=\beta+i\gamma\) 贡献一个大小为 \(x^\beta/|\rho|\) 的振荡项。所以素数计数的误差有多大，完全取决于零点的实部能有多大；[[riemann-hypothesis]]说一切 \(\beta=\tfrac12\)，等价于误差是 \(O(\sqrt x\log^2x)\)（[[rh-and-prime-error]]）。反过来看，只要证明某个关于素数的上界在足够多的尺度上成立，就能排除实部大的零点——这正是[[landau-nonnegative-coefficients]]与[[windowed-landau-criterion]]的想法。

## 为什么难

无条件已知的结果都离 \(\tfrac12\) 很远。零点无区域的宽度随高度趋于零（[[zero-free-region-zeta]]），零点密度估计只说偏离临界线的零点很少（[[zero-density-estimates]]），临界线上的零点只证明了占一个正比例（[[critical-line-zeros-proportion]]）。这些方法都在估计 \(\zeta\) 的大小，而黎曼猜想要的是一个精确到指数的结论：误差的指数恰好是 \(\tfrac12\)，不是 \(\tfrac12+\delta\)。解析估计里每一步的损失都会推高指数；需要一种能给出“恰好 \(\tfrac12\)”的机制。

## 有限域上为什么能证明

对有限域上的曲线，类似的猜想是定理（[[hasse-weil-bound]]、[[weil-conjectures]]）。其中最初等的证明是 Stepanov 的方法（[[stepanov-method]]）：构造一个在所有有理点上高阶为零的辅助多项式，用它的次数给点数一个上界。零点的重数 \(M\) 越高，上界越好；但辅助多项式的次数也随 \(M\) 增长，两者在 \(M\approx\sqrt q\) 处平衡，恰好给出误差 \(O(\sqrt q)\)。这里“恰好 \(\tfrac12\)”来自一个平衡，而平衡依赖于一种整数上没有的结构：Frobenius 让 \(x^q=x\)，从而可以对辅助多项式求高阶导数而不增加次数。整数上的类比要回答的问题是：用什么代替这种重数。

## 出处

- 显式公式、零点无区域与零点密度：Davenport 2000；Titchmarsh 1986；Iwaniec–Kowalski 2004。
- 有限域上的证明：Stepanov 1969；Bombieri 1974（Stepanov 方法的精简形式）；Weil 1948；Deligne 1974。
