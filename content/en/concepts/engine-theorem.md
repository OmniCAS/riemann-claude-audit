## Statement

Fix \(K\ge1\), put \(Z=Y^{400K}\), and keep the definition of "eligible" and \(P=P(m_0,a_0,U)\) of [[jacobi-sums-over-primes]].

Definition (box estimates). A primitive character \(\chi\) satisfies the **box estimate** with parameters \((Q,C,\tau;Y,X)\) if \(\chi\ne1\), its conductor is at most \(Q\), \(L(s,\chi)\) has a zero-free box of height \(Q\), \(|\tfrac{L'}L(1,\chi)|\le C\log Y\), and \(|\widehat G_\chi(y)|\le y^{1/2+\tau}\) for all \(Y\le y\le X\).

Theorem (the engine). There is an absolute constant \(C\) such that for \(0<\varepsilon\le\tfrac14\), \(\tau>0\), \(K\ge1\), \(\eta>0\) and \(R\ge1\) there is \(Y_0\) with the following property. Let \(Y\ge Y_0\), let \((m_0,a_0,U)\) be eligible with each prime factor of \(m_0\) either at most \(Y^{\varepsilon/5}\) or larger than \(Z\), let \(1\le F\le U^{1/2}\), and let \(\Xi\) be a set of at most \(R\) primitive characters of conductor at most \(F\). Then \(P\) is non-empty, and every \(q\in P\) outside a set of at most \(\eta|P|\) elements makes the twists \(\chi=\xi(\tfrac\cdot q)\), for all \(\xi\in\Xi\), satisfy the box estimate with parameters \((FU,C,\tau;Y,Y^K)\).

The engine assembles the earlier parts of the chapter: the number of candidates and the sums of Legendre symbols ([[jacobi-sums-over-primes]]), the mean square ([[mean-square-prime-family]]), zero density for boxes ([[zero-density-box]]) and the tail ([[tail-and-log-derivative]]). The two stages of a good pair are two applications of it ([[existence-of-good-pairs]]).

## Proof

Primitivity. \(q>\sqrt U\ge F\) exceeds the conductor \(f_\xi\) of \(\xi\), so \(q\nmid f_\xi\), and \(\xi(\tfrac\cdot q)\) is a primitive character of conductor \(f_\xi q\le FU\) (a product of primitive characters of coprime conductors is primitive), not the principal one; and \(\chi(n)=\xi(n)(\tfrac nq)\) for every \(n\). Different \(q\) give different characters, since \(q\) is the largest prime factor of the conductor.

Sizes. \(\log F\le\tfrac12\log U\) and \(\log U\le Y^{\varepsilon/5}(\log Y)^2\) give \(Y^{\varepsilon/6}\le\log(FU)\le\tfrac32Y^{\varepsilon/5}(\log Y)^2\le Y^{\varepsilon/4}\) for large \(Y\), which is the range required in Corollary 2 of [[tail-and-log-derivative]].

Two kinds of bad primes. Let \(B_1\) be the set of \(q\) for which some twist has a zero in the box of height \(FU\). By Corollary 2 of [[zero-density-box]], \(|B_1|\le C(FU)^{1/4}\le CU^{3/8}\); by (a) of [[jacobi-sums-over-primes]], \(|P|\ge U^{9/10}\), so \(|B_1|\le\tfrac\eta2|P|\) for large \(Y\). For each \(\xi\in\Xi\), let \(B_2(\xi)\) be the set of \(q\) with \(|S(y,q,\xi)|>\tfrac12y^{1/2+\tau}\) at some \(y\in[Y,Y^K]\), where \(S(y,q,\xi)=\sum_{n\le Z}\Lambda(n)\min(1,y/n)\xi(n)(\tfrac nq)\). By Theorem 2 of [[mean-square-prime-family]] (with \(\kappa=\xi\)), \(|B_2(\xi)|\le\frac\eta{2(R+1)}|P|\), and the union over \(\xi\) has at most \(\tfrac\eta2|P|\) elements.

The other \(q\). For \(q\notin B_1\cup\bigcup_\xi B_2(\xi)\), every twist has a box of height \(FU\); by Corollary 2 (b) of [[tail-and-log-derivative]], \(|\tfrac{L'}L(1,\chi)|\le C\log Y\); and \(S_Z(y)\) for \(\chi\) is \(S(y,q,\xi)\), so by Corollary 3 (which uses \(\varepsilon\le\tfrac14\)) \(|\widehat G_\chi(y)|\le y^{1/2+\tau}\) on \([Y,Y^K]\). The exceptional \(q\) number at most \(\eta|P|\) in all.

## Example

The two instances of the engine with the toy parameters of [[window-pair]] (\(z=5\), \(z'=20\)), looking only at what the quantities are; so small a \(Y\) does not satisfy eligibility. For \(\zeta\) (\(M=1\)) the first stage takes \(m_0=8\), \(a_0=3\), \(U=e^5\) and \(F=8\), with \(\Xi\) the four primitive characters \(1,\chi_{-4},\chi_8,\chi_{-8}\) of conductor dividing \(8\); \(P\) is the eight primes \(19,43,\dots,139\). For \(q=19\) the four twists have conductors \(19,76,152,152\), all at most \(FU=8e^5\approx1187\). The second stage, for \(q=19\), takes \(m_0=4560\), \(a_0=2279\), \(U=e^{20}\) and \(F=8e^5\), with \(\Xi\) the eight primitive characters induced by \(\xi(\tfrac\cdot{19})^a\) (\(a\in\{0,1\}\)), of conductor at most \(152\le F\); the boxes have height \(FU=8e^{25}\).

## Role in this problem

The first stage: \(m_0=8\), \(a_0=3\), \(U=e^z\), \(F=8M\), with \(\Xi\) the primitive characters of conductor dividing \(8M\). The second stage: for each \(q\) of the first set, \(m_0=16q\prod_{3\le p\le z}p\), \(a_0\) given by [[primorial-crt]], \(U=e^{z'}\), \(F=8Me^z\), with \(\Xi\) the primitive characters induced by \(\xi(\tfrac\cdot q)^a\), where \(z'=z(\log Y)^2\), so that the eligibility condition \(\log U\le Y^{\varepsilon/5}(\log Y)^2\) holds with equality. In the second stage the prime factors of \(m_0\) are \(2\), the odd primes up to \(z\), and \(q\), with \(q>e^{z/2}>Z\): this is what the option "larger than \(Z\)" of the prime-factor condition is for.

## Sources

- paper-rubinstein-zeta §III.1, equations (III.7), (III.8) (the triples called admissible there, eligible here), Steps 6 and 7 of the proof of Theorem III.1.1.
- paper-adriazola-route §8.9, the proof of Theorem 8.10, and §8.10, the proof of Theorem 8.12.
- alpoge-lean-archive: `Development/AutomorphicArithmetic/MeanSquareBounds/StagePow.lean` (`stage`); `Development/AutomorphicArithmetic/MeanSquareBounds/PrimeSetTwoBounds.lean` (`admitted`, `Ind`, `GoodC`, `Box`, `BoxAll`); `Development/AutomorphicArithmetic/MeanSquareBounds/TwistPrim.lean` (`twist_prim`); `Development/AutomorphicArithmetic/MeanSquareBounds/IndUnique.lean` (`ind_unique`).
