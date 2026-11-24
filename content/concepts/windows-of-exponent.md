## 定义

设 \(\lambda>1\)。称集合 \(S\subset\mathbb R\) **有指数 \(\lambda\) 的窗口**（has windows of exponent \(\lambda\)），如果对每个 \(y\) 都有 \(Y\ge y\) 使
\[
[Y,Y^\lambda]\subset S .
\]
区间 \([Y,Y^\lambda]\) 称为一个**窗口**（window）。说一个关于 \(x\) 的命题 \(P(x)\) 在指数 \(\lambda\) 的窗口上成立，就是说集合 \(\{x:P(x)\}\) 有指数 \(\lambda\) 的窗口。换到对数尺度 \(u=\log x\)，窗口是区间 \([U,\lambda U]\)，\(U=\log Y\)；它的长度 \((\lambda-1)U\) 随 \(U\) 趋于无穷。

命题。设 \(\lambda>1\)。

(i) 若 \(S\) 有指数 \(\lambda\) 的窗口，且对某个 \(x_0\)，\(S\cap[x_0,\infty)\subset S'\)，则 \(S'\) 有指数 \(\lambda\) 的窗口。

(ii) 若 \([x_0,\infty)\subset S\)，则 \(S\) 有任意指数的窗口。

(iii) 若 \(S\) 有指数 \(\lambda\) 的窗口，则对每个 \(1<\lambda'\le\lambda\)，\(S\) 也有指数 \(\lambda'\) 的窗口。指数越大，要求越强。

(iv) 两个都有指数 \(\lambda\) 窗口的集合，交集可以是空的。

## 证明

(i) 给定 \(y\)，对 \(\max(y,x_0)\) 取窗口 \([Y,Y^\lambda]\subset S\)，则 \(Y\ge x_0\)，窗口落在 \(S\cap[x_0,\infty)\subset S'\) 中。(ii) 取 \(Y=\max(y,x_0)\)。(iii) 对 \(\max(y,1)\) 取窗口；\(Y\ge1\) 时 \(Y^{\lambda'}\le Y^\lambda\)，所以 \([Y,Y^{\lambda'}]\subset[Y,Y^\lambda]\)。(iv) 见下面的例子。

## 例子

令
\[
S_1=\bigcup_{k\ge1}\bigl[2^{4^k},\,2^{\frac32\cdot4^k}\bigr],\qquad S_2=\bigcup_{k\ge1}\bigl[2^{2\cdot4^k},\,2^{3\cdot4^k}\bigr].
\]
\(S_1\) 由窗口 \([Y,Y^{3/2}]\)（\(Y=2^{4^k}\)）组成：\([16,64]\)、\([65536,\,16777216]\)、\([2^{64},2^{96}]\)，……；\(S_2\) 由窗口 \([Y,Y^{3/2}]\)（\(Y=2^{2\cdot4^k}\)）组成。两者都有指数 \(\tfrac32\) 的窗口。在 \(\log_2x\) 的尺度上，\(S_1\) 在每一段 \([4^k,4^{k+1}]\) 中只占 \([4^k,1.5\cdot4^k]\)，即这一段长度的六分之一，\(S_2\) 占 \([2\cdot4^k,3\cdot4^k]\)；两者不相交。所以“在窗口上成立”的两个命题不能直接合并：要在同一个窗口上同时用两个界，必须在构造时就让它们共用窗口。

与此对照，固定比例的区间不构成窗口。集合 \(\bigcup_j\bigl[e^{\pi/2+2\pi j},e^{3\pi/2+2\pi j}\bigr]\) 在对数尺度上由长度为 \(\pi\)、间隔为 \(\pi\) 的区间组成，端点之比固定为 \(e^\pi\approx23.1\)；对任何 \(\lambda>1\)，当 \((\lambda-1)\log Y>\pi\) 时 \([Y,Y^\lambda]\) 必然跨过一个间隔，所以这个集合没有任何指数的窗口。[[windowed-landau-pole-data]] 的例子说明，在这样的区间上成立的上界确实推不出任何关于零点的结论。

## 在本问题中的作用

窗口是[证明路线](#/book/part-statement)中“上界只在一部分尺度上成立”的精确说法。带窗口的 Landau 定理（[[windowed-landau-pole-data]]、[[windowed-landau-criterion]]）说，加权平滑 Chebyshev 函数在指数为任意 \(\lambda>1\) 的窗口上的单侧上界，已经和在一切大 \(x\) 上的上界一样排除零点；由 (iii)，指数越小，判据越强。路线需要这一点，因为它的算术数据——宿主域、辅助素数与格的链——只在依赖于这些选择的尺度上存在：[[window-inequality]] 在指数 \(\tfrac32\) 的窗口上陈述，这个指数来自 Tate–Shafarevich 群的窗口界（[[sha-window-bound-v]]、[[window-exponent-three-halves]]）。由 (iv)，窗口不等式与宿主的供给必须在同一族窗口上成立；路线把窗口集做成数据族本身的一部分，不等式就在这个集合上陈述。

## 出处

- paper-adriazola-route §1.1（Result 1 中的窗口 \(Y\le x\le Y^\lambda\)）、§2.3。
- paper-jaswal-zenodo §3.3、§3.8（窗口 \([Y,Y^{3/2}]\) 上的族）。
- paper-zhang-ihes Proposition 2.1（窗口 \([Y,Y^{1+\delta}]\)）。
- alpoge-lean-archive：`Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/Window.lean`（`HasWindows`、`HasWindows.mono`、`hasWindows_of_large`、`Level.FormBAt.mono`）；`TopWin.lean`（`windows_iff`、`WinAll.windows`）。
