## Definition

This page fixes all the sizes of the chain of lifts and of the host. They are all determined by a scale.

Definition 1 (scale). A **scale** is a triple \((x,\varepsilon,J)\) with \(x>1\), \(0<\varepsilon<\tfrac1{52}\) and \(J\ge1\). It determines
\[
L=x^{\varepsilon},\qquad b=e^{L},\qquad a=xb,\qquad X'=\exp\bigl(x^{\varepsilon/3}\bigr),\qquad b'=\frac a{X'},\qquad \delta_1=x^{-\varepsilon/8}.
\]
Here \(x\) is the scale at which the distribution of primes is studied, \(a\) is the size of the order of differentiation, \(b\) the size of the "thick" nodes, \(b'\) an upper bound for the other nodes, and \(X'\) the scale tested by the other nodes ([[inert-prime-credit]]).

Definition 2 (ranks). Let \(n\) be the order of the finite abelian part \(H\) of the Galois group of the host ([[host]]) and \(f=2n\). A **rank vector** consists of integers \(k,m,t\), with \(k,m\) even and \(t\) odd, such that
\[
2\le m,\quad m+3\le k,\quad k+m+4\le t,\quad 3m<t,\quad m\le2n\le k,\quad m^2\le k+m(t+1).
\]
Write \(r=k+m-1\) and \(N_j=k+j(t+1)\) (\(0\le j\le m\)): \(N_j\) is the dimension of the space at level \(j\) of the chain of lifts, rising by \(t+1\) at each step ([[column-chain]]).

Definition 3 (the rank–scale relation (RV)). At the scale \(x\) one asks for
\[
x^{2+8\varepsilon}\le n\le2x^{2+8\varepsilon},\qquad \sqrt{x\delta_1}\le m\le2\sqrt{x\delta_1},\qquad x^{9/2+10\varepsilon}\le k\le2x^{9/2+10\varepsilon},
\]
and \(t\) is fixed by \(r+t=8fr+4+T_On_W\), with \(T_O=\lceil x^{377}\rceil\) and \(n_W=8\bigl\lceil\tfrac{10r}8\bigl(f+f^2(k-1)^3L^2/m\bigr)\bigr\rceil\). Since \(\sqrt{x\delta_1}=x^{1/2-\varepsilon/16}\), the length of the chain is \(m\asymp x^{1/2-\varepsilon/16}\).

Proposition 1 (ranks and sizes). Let \(0<\varepsilon<\tfrac1{52}\). There is \(x_0\) such that for \(x\ge x_0\) and every integer \(n\) in \([x^{2+8\varepsilon},2x^{2+8\varepsilon}]\):

(i) there are even integers \(m,k\) and an odd integer \(t\) satisfying Definitions 2 and 3;

(ii) for every such \(m,k\), and all integers \(N_T,N_2\) with \(N_T\ge\tfrac12\delta_1n\) and \(x^{-\varepsilon}n\le N_2\le n\),
\[
a\le2xb,\quad N_T\ge\tfrac12x^{-\varepsilon/8}n,\quad x^{1/2-\varepsilon}\le m\le x^{1/2+\varepsilon/2},\quad xm\le k\le n^2x^{1/2-\varepsilon},\quad x^{3\varepsilon/8}\ge26 .
\]

The inequalities of (ii) are exactly the size conditions used in the error estimates ([[three-error-shapes]]); \(N_T\) and \(N_2\) are the numbers of elements of the set \(T\) of tops and of the thick set \(T_2\).

The two exponents \(2\) and \(\tfrac92\) are not arbitrary. Suppose the number \(|W|\) of words satisfies \(\log|W|\ge c\,m^5n\,x^{\varepsilon}\) with a constant \(c>0\), The words are coded injectively by binary strings of length \(k-2\) ([[words-and-codes]]), which only gives \(|W|\le2^{k-2}\); the size conditions require in addition \(|W|\le2^{k-3}\).

Proposition 2 (the exponents are forced). If \(\log|W|\ge c\,m^5n\,x^\varepsilon\), \(|W|\le2^{k-3}\), \(k\le n^2x^{1/2-\varepsilon}\) and \(m\ge x^{1/2-\varepsilon}\), then
\[
n\ge\frac c{\log2}\,x^{2-3\varepsilon},\qquad k\ge\Bigl(\frac c{\log2}\Bigr)^2x^{9/2-7\varepsilon}.
\]

On the route the number of words satisfies the lower bound \(C_0\Gamma_P^2x^{C_H}\le|W|\), and the constant \(\Gamma_P\) of the archimedean side satisfies \(\log\Gamma_P=C_\Gamma\,m^5f\,x^{\varepsilon}\), so the hypothesis of Proposition 2 holds.

## Proof

Proposition 1 (i). Take \(x_0\) with \(\sqrt{x\delta_1}\ge2\), \(x^{5\varepsilon}\ge2\), \(x^{3\varepsilon/8}\ge26\) and \(x^{5/2}\ge4\). The intervals \([\sqrt{x\delta_1},2\sqrt{x\delta_1}]\) and \([x^{9/2+10\varepsilon},2x^{9/2+10\varepsilon}]\) have length at least \(2\) and each contains an even integer; call them \(m\) and \(k\). Define \(t\) by \(r+t=8fr+4+T_On_W\): \(r=k+m-1\) is odd and \(8fr+4\) and \(n_W\) are even, so \(t\) is odd; and \(f\ge1\) gives \(t\ge7r+4\ge k+m+4\). From \(r\ge m\), \(t\ge7m+4\), so \(3m<t\) and \(m^2\le m(t+1)\). The inequalities \(2\le m\) and \(m+3\le k\) are clear, \(m\le2\sqrt x\le2n\), and \(2n\le4x^{2+8\varepsilon}\le x^{9/2+10\varepsilon}\le k\).

Proposition 1 (ii). The first two inequalities follow from \(a=xb\) and \(\delta_1=x^{-\varepsilon/8}\). Next \(m\ge x^{1/2-\varepsilon/16}\ge x^{1/2-\varepsilon}\) and \(m\le2x^{1/2-\varepsilon/16}\le x^{1/2+\varepsilon/2}\). Then \(xm\le2x^{3/2}\le k\), and
\[
k\le2x^{9/2+10\varepsilon}\le x^{9/2+15\varepsilon}=\bigl(x^{2+8\varepsilon}\bigr)^2x^{1/2-\varepsilon}\le n^2x^{1/2-\varepsilon}.
\]

Proposition 2. By the hypotheses, \(c\,m^5n\,x^\varepsilon\le\log|W|\le(k-3)\log2<k\log2\le n^2x^{1/2-\varepsilon}\log2\). Dividing by \(n\log2\) and using \(m^5\ge x^{5/2-5\varepsilon}\) gives \(n\ge\frac c{\log2}x^{5/2-5\varepsilon}x^{2\varepsilon-1/2}=\frac c{\log2}x^{2-3\varepsilon}\). Inserting this into \(k>\frac c{\log2}m^5n\,x^\varepsilon\) gives the lower bound for \(k\).

## Examples

Take \(\varepsilon=\tfrac1{100}\). As powers of \(x\), the sizes are
\[
\begin{array}{lll}
n & x^{2.08}\text{ to }2x^{2.08} & \text{the host has degree }4n\\
m & x^{0.499375}\text{ to }2x^{0.499375} & \text{the length of the chain}\\
k & x^{4.6}\text{ to }2x^{4.6} & \text{the base rank}\\
N_T & \ge\tfrac12x^{2.07875} & \text{the number of tops}\\
N_2 & \ge x^{2.07} & \text{the size of the thick set}\\
\log b & x^{0.01} & b\text{ exceeds every power of }x
\end{array}
\]
The check on the words: \(m^5f\,x^\varepsilon\le2^5\cdot4\,x^{5/2-5\varepsilon/16+2+8\varepsilon+\varepsilon}=128\,x^{9/2+139\varepsilon/16}\), which falls short of \(k\ge x^{9/2+10\varepsilon}\) by a factor \(x^{21\varepsilon/16}/128\); and \(\log|W|\le2C_\Gamma m^5f\,x^\varepsilon+C_H\log x+O(1)\), so \(\log|W|\le(k-3)\log2\) holds once \(x\) is large. The condition \(m^2\le k+m(t+1)\) holds automatically, because \(m^2\le4x\le k\).

These inequalities have content only for enormous \(x\). For \(x=10^4\): \(\delta_1=10^{-0.005}\approx0.98855\) and \(\sqrt{x\delta_1}\approx99.43\), so \(m\) is an even number in \([99.43,198.86]\), for instance \(m=100=\sqrt x\); \(n\) lies in \([2.09\times10^8,4.18\times10^8]\); \(k\ge10^{18.4}\approx2.5\times10^{18}\); but \(b=\exp(10^{0.04})\approx2.99\) and \(X'=\exp(10^{0.0133})\approx2.80\), far from exceeding every power of \(x\). The \(x_0\) of Proposition 1 must be so large that \(x^{3\varepsilon/8}\ge26\), that is \(x\ge26^{800/3}\approx10^{377}\).

## Role in this problem

The length \(m\asymp x^{1/2-\varepsilon/16}\) is the route's Stepanov balance: the part of the error paid once decreases like \(x/m\), the cost of each step accumulates like \(m\), and the two are equal at \(m\approx\sqrt x\), which is where the exponent \(\tfrac12\) of the window inequality comes from ([[three-error-shapes]], [[stepanov-method]]). The base rank \(k\) is squeezed between two requirements: the error \(xm/k\) asks for \(k\ge xm\), and the error \(k\,x^{c\varepsilon}/(nN_T)\) asks for \(k\le n^2x^{1/2-\varepsilon}\); Proposition 2 shows that the number of words, with the condition \(|W|\le2^{k-3}\), pushes \(k\) to about \(x^{9/2}\), and with it \(n=|H|\) to about \(x^{2}\) (the host field has degree \(4n\)). The host is constructed in the chapter on [host fields and the data at every scale of a window](#/book/h-hosts); the structure of \(n\) and \(H\) is on [[host]], and the shares of the tops on [[host-conditions]].

## Sources

- paper-adriazola-route §9.1 (the definition of a scale; Proposition 9.1 and its proof, with \(T_O\), \(n_W\) and the equation for \(t\)), Proposition 9.2 (the nodes), Proposition 7.4 (the arithmetic of the sizes).
- paper-rubinstein-zeta §I.4.3 ((I.20): \(b=\exp(x^\varepsilon)\), \(a\approx xb\)), §I.5 (\(m=x^{1/2+O(\varepsilon)}\), \(k=x^{9/2+O(\varepsilon)}\), \(n\approx x^{2+8\varepsilon}\)), §I.8 (the four errors and the costs of \(k\) and \(n\)).
- alpoge-lean-archive: `Formalism/LocalRingCardinality/DataParams₂.lean` (`Scale`, `Scale.L`, `Scale.b`, `Scale.a`, `Scale.X'`, `Scale.b'`, `Scale.delta1`, `SizeData₂.Gam_eq`); `Formalism/LocalRingCardinality/Params.lean` (`Ranks`, `Ranks.N`, `Ranks.r`); `Development/AbelianVarietyTheory/Definitions/GlobalTwisting/PairRowIffQdRows.lean` (`RankVal`); `Formalism/SizeWindowBrackets/SChain.lean` (`RestSize`, `SizesTextAt`); `Formalism/LocalRingCardinality/DataParams.lean` (`ParameterChoice'.words_le`, `ParameterChoice'.SgWin`); `Formalism/SizeWindowBrackets/MatrixFamilyBoundsOfCardEqCeil.lean` (`WordCount`, `WordLog`).
