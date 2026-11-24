## Definition

Throughout the chapter fix \(0<\varepsilon<\tfrac1{52}\) and a large \(Y\), and write
\[
z=Y^{\varepsilon/5},\qquad z'=z(\log Y)^2 .
\]

Definition 1 (window pairs). A pair of primes \((q,d)\) is a **window pair** for \((\varepsilon,Y)\) if

(W1) \(q\equiv3\pmod8\) and \(\tfrac12z<\log q\le z\);

(W2) \(d\equiv7\pmod{16}\) and \(\tfrac12z'<\log d\le z'\);

(W3) \(q\mid d+1\), and every odd prime \(p\le z\) divides \(d+1\).

The auxiliary pair carries three layers of conditions, which the route uses separately.

The weakest layer is pure arithmetic: \((q,d)\) satisfies the **host hypothesis** if \(q,d\) are primes, \(q\equiv3\pmod8\), \(d\equiv7\pmod{16}\) and \((\tfrac{-d}q)=1\). It contains no size condition.

The middle layer is the window pair: the host hypothesis strengthened by (W3) and the size windows of (W1), (W2).

The strongest layer is the full data of a host. The raw host data ask for the host hypothesis; an integer \(e\ge2\) and a modulus \(Q_S\) with \(2^{e+2}\mid Q_S\), \(\gcd(Q_S,qd)=1\), and \((\tfrac{-d}l)=1\) for every odd prime factor \(l\) of \(Q_S\); and a field \(E\) in \(\mathbb Q(\zeta_{Q_Sqd})\) with Galois group \((\mathbb Z/2)^2\times H\) and its Artin map ([[host]]). A full host adds: \(\sqrt{-q}\in E\), \(Q_S\le n^2\), \(o^{64}\le2^e\), \(q\ne3\), \(q,d>4tr+1\) (\(t,r\) the ranks), a bound \(B\) with \((\tfrac{-d}p)=1\) for every odd prime \(p\le B\) and \(4l\le B\) for every odd prime factor \(l\) of \(Q_S\), and further data unrelated to \((q,d)\) (two primes for the levels, two primes congruent to \(1\) modulo \(15\), an ideal, the sets of tops and of thick elements).

Proposition 2 (consequences of a window pair). If \((q,d)\) is a window pair for \((\varepsilon,Y)\), then

(i) \((q,d)\) satisfies the host hypothesis;

(ii) \((\tfrac{-d}p)=1\) for every odd prime \(p\le z\), and \(-d\equiv1\pmod8\); so \(2\), \(q\) and all odd primes up to \(z\) split in \(K=\mathbb Q(\sqrt{-d})\), and every odd prime inert in \(K\) exceeds \(z\);

(iii) for every positive odd \(a\), \((\tfrac{-q}a)=(\tfrac aq)\) and \((\tfrac{-d}a)=(\tfrac ad)\);

(iv) \(\log(qd)\le z+z'\le2z'\).

## Proof

(i) and (ii). If an odd prime \(p\) divides \(d+1\), then \(-d\equiv1\pmod p\) is a square modulo \(p\); this covers \(p=q\) and every \(p\le z\). From \(d\equiv7\pmod{16}\), \(-d\equiv9\equiv1\pmod8\), which is exactly the condition for \(2\) to split in \(\mathbb Q(\sqrt{-d})\); an odd prime \(p\nmid d\) splits in \(K\) exactly when \((\tfrac{-d}p)=1\) ([[prime-splitting-ramification]]).

(iii). Let \(n\in\{q,d\}\), \(n\equiv3\pmod4\). By quadratic reciprocity for Jacobi symbols ([[quadratic-reciprocity]]), \((\tfrac na)=(\tfrac an)(-1)^{\frac{a-1}2\cdot\frac{n-1}2}=(\tfrac an)(-1)^{\frac{a-1}2}\), and \((\tfrac{-1}a)=(-1)^{\frac{a-1}2}\); multiply.

(iv) follows from (W1), (W2) and \(z\le z'\).

## Example

Take the toy parameters \(Y=e^2\) and \(\varepsilon=\tfrac52\log5\), so \(z=5\) and \(z'=20\). This is far outside the range of the theorem (there \(\varepsilon<\tfrac1{52}\) and \(Y\) is huge) and serves only to show the congruences. The first set consists of the primes \(q\equiv3\pmod8\) with \(e^{2.5}<q\le e^5\): \(19,43,59,67,83,107,131,139\). For each \(q\), (W2) and (W3) put \(d\) in one class modulo \(m_0=240q\) ([[primorial-crt]]). In \((e^{10},e^{20}]\) there are \(59{,}471\) window pairs; for each \(q\) the ratio of the count to the prediction \((\operatorname{li}(e^{20})-\operatorname{li}(e^{10}))/\varphi(m_0)\) lies between \(0.996\) and \(1.018\), and (i)–(iii) of Proposition 2 were checked for every pair. The first pair when ordered by \(q\) is \((19,43319)\) (the pair with the smallest \(d\) is \((43,25799)\)): \(43319=16\cdot2707+7\), \(43320=2^3\cdot3\cdot5\cdot19^2\), \(\log19\approx2.94\in(2.5,5]\) and \(\log43319\approx10.68\in(10,20]\).

The difference between the layers can be counted too. Among the \(18{,}555\) primes \(d\equiv7\pmod{16}\) in \((e^{10},e^{10}+2\cdot10^6]\), \(9{,}274\), about half, satisfy the host hypothesis \((\tfrac{-d}{19})=1\), while only \(130\) satisfy \(19\cdot15\mid d+1\), in line with \(18555/(18\cdot8)\approx129\). The small example \(q=3\), \(d=23\) of [[host]] satisfies the host hypothesis and \(3\mid24\), but not the condition \(q\ne3\) of a full host. See [the computations](#/computations?at=aux-pairs).

## Role in this problem

Each layer has its use. The host hypothesis fixes the arithmetic of the host field: \(d\equiv3\pmod4\) puts \(K\) inside \(\mathbb Q(\zeta_d)\) and complex conjugation outside \(\Phi=\operatorname{Gal}(E/K)\) (likewise \(q\equiv3\pmod4\) puts \(\sqrt{-q}\) in \(\mathbb Q(\zeta_q)\)), and \((\tfrac{-d}q)=1\) together with \(-d\equiv1\pmod8\) makes \(q\) and \(2\) split in \(K\), so their Frobenius elements lie in \(\Phi\) (Proposition 2 of [[host]]).

Window pairs appear in two places. First, a good pair ([[good-pair-of-primes]]) is first of all a window pair; (W3) gives \((\tfrac{-d}l)=1\) for the odd prime factors of \(Q_S\) (the prime factors of the conductor of \(\psi\), all at most \(z\) once \(Y\) is large), as the raw host data require, and the size windows give \(\log(Q_Sqd)\le2x^{\varepsilon/5}(\log x)^2\), the bound used in [[real-box-thin-scale]]. Second, the \(\text{Ш}\) window bound (V) ([[sha-window-bound-v]]) is stated for every window pair: for every large \(X\) and every window pair \((q,d)\) for \((\varepsilon,X^{1/J})\) there is \(Y\in[X^{1/J},X^{1/2}]\) such that at every scale of \([Y,Y^2]\) the host fields built on \((q,d)\) satisfy the bound on \(\text{Ш}\). The choice of a good pair does not use (V), and (V) does not depend on whether the pair is good; the supply of hosts puts the two together ([[supply-theorem]]).

The bound \(B\) of a full host can be taken to be \(B=z\): by (W3), \((\tfrac{-d}p)=1\) for every odd prime \(p\le z\); and the odd prime factors \(l\) of \(Q_S\) divide \(M\), so \(4l\le B\) as soon as \(4l\le z\) for every prime factor \(l\) of \(M\) (always the case for large \(Y\)). The extra conditions of a full host, \(q\ne3\) and \(q,d>4tr+1\), are used in the local computations of the chain at the finite places {{status:code-review}}. For a window pair they hold by size: \(\log q>\tfrac12z\) is a power of \(Y\), whereas \(t,r\) are polynomials in the scale \(x\le Y^J\).

## Sources

- paper-jaswal-zenodo §3.4 (window pairs and the splitting of the small primes in \(\mathbb Q(\sqrt{-d})\)), §3.8 (pairs and host fields on windows; (V) holds on windows \([Y,Y^2]\) that depend on \((q,d)\)).
- paper-rubinstein-zeta §III.1, Theorem III.1.1 (a)–(c) and remark (3).
- paper-adriazola-route, the opening of §8 (the ranges and congruences of the two primes).
- alpoge-lean-archive: `Development/AutomorphicArithmetic/CharacterBoxes/ExistsPageN.lean` (`WinPair`, `VAt`, `VWinAt`, `IsChiField`); `Formalism/FrobeniusOrbits/Statement.lean` (`HostHyp`); `Development/AutomorphicArithmetic/CharacterBoxes/PairHyp.lean` (`pairHyp`); `Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/ConjEMemHostFIff.lean` (`HostRaw`, `HostDer`, `HostAx`); `Formalism/LocalRingCardinality/DataHost.lean` (`Host`, fields `q_ne_three`, `qd_big`, `split_small`, `small_le`); `Development/AutomorphicArithmetic/CharacterBoxes/WinPairs.lean` (`winPairs`); `Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/AdmissibleTableOfLocalBounds.lean` and `TheoremBOfAdmittedHypotheses.lean` (where `q_ne_three` and `qd_big` are used).
