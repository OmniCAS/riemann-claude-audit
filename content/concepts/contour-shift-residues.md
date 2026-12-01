## 内容

[[perron-formula|竖线反演]]的积分线起初位于绝对收敛半平面内。若被积函数在这条线的左侧有亚纯延拓，就可以用留数定理把积分线向左移。具体地，设 \(a<c\)，\(f\) 在闭带 \(a\le\operatorname{Re}s\le c\) 的一个开邻域上亚纯，两条边界线上都没有极点。取 \(T>0\)，使高度为 \(\pm T\) 的两条水平边也没有极点。沿矩形右边向上、左边向下积分，留数定理给出
\[
\frac{1}{2\pi i}\int_{c-iT}^{c+iT} f(s)\,ds
=\frac{1}{2\pi i}\int_{a-iT}^{a+iT} f(s)\,ds
+\sum_{\substack{a<\operatorname{Re}\rho<c\\|\operatorname{Im}\rho|<T}}
  \operatorname{Res}_{s=\rho}f(s)
+\frac{1}{2\pi i}\sum_{\pm}(\pm 1)
 \int_{a\pm iT}^{c\pm iT} f(s)\,ds .
\]
这里的和遍及矩形内不同的极点，每个极点只取一次留数。

若两条竖线上的积分收敛，并且有一列 \(T\) 趋向无穷，使水平边的积分趋于零，便可沿这一列高度取极限。此时留数和按同一列矩形取极限。若还要任意改变求和顺序，则可另外证明留数和绝对收敛。保留有限高度的恒等式也很有用，此时水平积分和左边界积分可以直接列入误差。

## 例子

对斜坡和 \(S_\zeta(x)=\sum_{n\le x}\Lambda(n)(x/n-1)\)，反演的被积函数为
\[
f(s)=-\frac{\zeta'(s)}{\zeta(s)}\frac{x^s}{s(s-1)}.
\]
在 \(s=1\) 处，令 \(w=s-1\)。对数导数的负值展开为 \(w^{-1}-\gamma+O(w)\)，而 \(x^s/[s(s-1)]=x[w^{-1}+\log x-1+O(w)]\)。相乘可得二阶极点的留数 \(x(\log x-1-\gamma)\)。例如在 \(x=4\) 时，这一项约为 \(-0.7637\)，而斜坡和本身约为 \(1.0594\)。这两个数的差约为 \(1.8230\)，其中还包括 \(s=0\) 处的留数 \(\zeta'(0)/\zeta(0)=\log(2\pi)\)。

若 \(\rho\ne0,1\) 是 \(\zeta\) 的 \(m\) 重零点，则 \(f\) 在那里的留数为 \(mx^\rho/[\rho(1-\rho)]\)。特别地，第一个平凡零点 \(s=-2\) 在 \(x=4\) 时贡献 \(-4^{-2}/6=-1/96\)。这一项的符号与 \(s=0\) 处的常数项相反。

要得到完整的[[explicit-formula|显式公式]]，先把左边界固定在负奇数处。利用单位高度区间内的零点计数，可以选取与所有零点纵坐标相隔至少 \(c_0/\log T\) 的高度，其中 \(c_0>0\)。做法是从一个单位区间中删去各零点纵坐标附近的小区间，取足够小的 \(c_0\)，使删掉的总长度不到整个区间的长度。对数导数在这些水平边上的标准界为 \(O(\log^2 T)\)，分母则是 \(T^2\) 的量级。最后一节的[[borel-caratheodory|实部估计]]给出了在直线 \(\operatorname{Re}s=1\) 附近推导这类对数导数界的方法。非平凡零点的留数按重数求和，绝对收敛性来自 \(\sum_\rho|\rho|^{-2}<\infty\)。

左边界取 \(a=-2N-1\)，就能与每个平凡零点相隔至少一个单位。函数方程的对数导数在该直线上给出 \(O(\log(2+N+|t|))\) 的界，分母的模则不小于 \((2N+1)^2+t^2\)。积分后再乘 \(x^{-2N-1}\)，所得的界在 \(N\to\infty\) 时趋于零，所以左边界的积分在极限中消失。

合在一起，所得公式对每个 \(x>1\) 成立，写成
\[
S_\zeta(x)=x(\log x-1-\gamma)+\log(2\pi)
+\sum_\rho \frac{x^\rho}{\rho(1-\rho)}
-\sum_{j\ge1}\frac{x^{-2j}}{2j(2j+1)}.
\]
这里 \(\rho\) 遍及非平凡零点，按重数计。末尾的级数来自负偶整数处的平凡零点。因 \(x>1\)，末尾各项的模随 \(j\) 至少按几何级数下降。在 \(x=4\) 时，用斜坡和的直接计算减去主项和 \(\log(2\pi)\)，得到两个零点级数的合计约为 \(-0.01484\)。例如，第二个平凡零点还贡献 \(-4^{-4}/20=-1/5120\)，其余平凡零点的贡献依次更小。

## 在本问题中的作用

代码不移动积分路径。它需要的留数是局部的：[[one-sided-criterion]] 的命题 7 在每个点 \(\rho\) 处直接读出素数余项的变换的留数 \(r_q(\rho)\)，它由各 \(L\) 函数在 \(\rho\) 处零点的阶数组成；从变换回到余项则用 Tauber 型定理，它的证明用圆盘上的 Cauchy 估计（[[one-sided-bound]]，定理 4）。代码中唯一的围道积分是 Newman 的，取在无零点圆盘内绕 \(s=1\) 的圆周上，它证明 [[existence-of-data]] 的定理 3，即对数窗口中的素数。本书对这条定理的证明则移动积分路径：它用 [[siegel-walfisz|Siegel–Walfisz 定理]]，后者的证明依赖截断的 [[explicit-formula]]，而截断显式公式由把 Perron 公式的积分线左移得到；在那里，同样的留数变成素数和中的振荡项。

## 出处

- Ahlfors 1979，*Complex Analysis*：留数定理。Davenport 2000，*Multiplicative Number Theory*，第 17 章：显式公式及移线所需的对数导数估计。Titchmarsh 1986，*The Theory of the Riemann Zeta-Function*：零点计数及原点处的值。
- Lean，commit `72fead10`：代码中有一处围道论证，即 `Lib/Analytic/Primes.lean` 用 Newman 的方法证明 \(\log p\) 落在给定区间中的素数 \(p\equiv1\pmod{M_0^k}\) 存在（`New.exists_prime_modEq_one_log_mem`，Liu 定理 8.11，第 33 页）；本书在 [[existence-of-data]] 中改用 Siegel–Walfisz 定理证明同一结论。Tauber 型定理：`New.eventually_abs_le_inv_pow_of_transform`（`Lib/Analytic/PrimeNumberTheorem/Tauberian.lean`，Liu 定理 6.5，第 23 页）。
