## Definition

Let \(\lambda>1\). A set \(S\subset\mathbb R\) **has windows of exponent \(\lambda\)** if for every \(y\) there is \(Y\ge y\) with
\[
[Y,Y^\lambda]\subset S .
\]
An interval \([Y,Y^\lambda]\) is called a **window**. To say that a statement \(P(x)\) about \(x\) holds on windows of exponent \(\lambda\) means that the set \(\{x:P(x)\}\) has windows of exponent \(\lambda\). On the logarithmic scale \(u=\log x\) a window is the interval \([U,\lambda U]\), \(U=\log Y\); its length \((\lambda-1)U\) tends to infinity with \(U\).

Proposition. Let \(\lambda>1\).

(i) If \(S\) has windows of exponent \(\lambda\) and \(S\cap[x_0,\infty)\subset S'\) for some \(x_0\), then \(S'\) has windows of exponent \(\lambda\).

(ii) If \([x_0,\infty)\subset S\), then \(S\) has windows of every exponent.

(iii) If \(S\) has windows of exponent \(\lambda\), then it has windows of exponent \(\lambda'\) for every \(1<\lambda'\le\lambda\). A larger exponent is a stronger requirement.

(iv) Two sets that both have windows of exponent \(\lambda\) can have an empty intersection.

## Proof

(i) Given \(y\), take a window \([Y,Y^\lambda]\subset S\) for \(\max(y,x_0)\); then \(Y\ge x_0\), and the window lies in \(S\cap[x_0,\infty)\subset S'\). (ii) Take \(Y=\max(y,x_0)\). (iii) Take a window for \(\max(y,1)\); for \(Y\ge1\), \(Y^{\lambda'}\le Y^\lambda\), so \([Y,Y^{\lambda'}]\subset[Y,Y^\lambda]\). (iv) See the example below.

## Examples

Let
\[
S_1=\bigcup_{k\ge1}\bigl[2^{4^k},\,2^{\frac32\cdot4^k}\bigr],\qquad S_2=\bigcup_{k\ge1}\bigl[2^{2\cdot4^k},\,2^{3\cdot4^k}\bigr].
\]
\(S_1\) consists of the windows \([Y,Y^{3/2}]\) with \(Y=2^{4^k}\): \([16,64]\), \([65536,\,16777216]\), \([2^{64},2^{96}]\), …; \(S_2\) consists of the windows \([Y,Y^{3/2}]\) with \(Y=2^{2\cdot4^k}\). Both have windows of exponent \(\tfrac32\). On the scale of \(\log_2x\), \(S_1\) occupies only \([4^k,1.5\cdot4^k]\) of each stretch \([4^k,4^{k+1}]\), one sixth of its length, and \(S_2\) occupies \([2\cdot4^k,3\cdot4^k]\); the two sets are disjoint. So two statements that each hold on windows cannot simply be combined: to use two bounds on the same window, they must share their windows by construction.

By contrast, intervals with a fixed ratio do not form windows. The set \(\bigcup_j\bigl[e^{\pi/2+2\pi j},e^{3\pi/2+2\pi j}\bigr]\) consists, on the logarithmic scale, of intervals of length \(\pi\) separated by gaps of length \(\pi\), and the ratio of the endpoints is fixed at \(e^\pi\approx23.1\); for any \(\lambda>1\), as soon as \((\lambda-1)\log Y>\pi\), \([Y,Y^\lambda]\) must cross a gap, so this set has no windows of any exponent. An example in [[windowed-landau-pole-data]] shows that an upper bound on such intervals indeed implies nothing about zeros.

## Role in this problem

Windows are the precise form of "the upper bound holds only at some of the scales" in [the proof route](#/book/part-statement). The windowed Landau theorem ([[windowed-landau-pole-data]], [[windowed-landau-criterion]]) says that a one-sided upper bound for a weighted smoothed Chebyshev function on windows of any exponent \(\lambda>1\) excludes zeros just as a bound for all large \(x\) would; by (iii), the smaller the exponent, the stronger the criterion. The route needs this, because its arithmetic data (host fields, auxiliary primes and chains of lattices) exist only at scales that depend on these choices: [[window-inequality|the window inequality]] is stated on windows of exponent \(\tfrac32\), and this exponent comes from the window bound for Tate–Shafarevich groups ([[sha-window-bound-v]], [[window-exponent-three-halves]]). By (iv), the window inequality and the supply of hosts must hold on the same windows; the route makes the set of windows part of the data family itself, and the inequality is stated on that set.

## Sources

- paper-adriazola-route §1.1 (the windows \(Y\le x\le Y^\lambda\) in Result 1), §2.3.
- paper-jaswal-zenodo §3.3, §3.8 (families on windows \([Y,Y^{3/2}]\)).
- paper-zhang-ihes Proposition 2.1 (windows \([Y,Y^{1+\delta}]\)).
- alpoge-lean-archive: `Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/Window.lean` (`HasWindows`, `HasWindows.mono`, `hasWindows_of_large`, `Level.FormBAt.mono`); `TopWin.lean` (`windows_iff`, `WinAll.windows`).
