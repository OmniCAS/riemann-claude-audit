## Content

Lifts need not preserve integral structures. At the places where the local type of the automorphic forms is twisted, the lattices of the chain lose integrality: the image of an integral lattice under a lift is no longer contained in the integral lattice of the target, and has to be multiplied by a denominator to get back into it. As the previous section explained, the periods do not depend on the Hecke characters used for twisting, so part of the denominators can be removed by twisting with a different character; what cannot be removed is measured by Tate–Shafarevich groups of Tate twists.

Let \(F\) be a number field, \(\ell\) a prime, \(S_\ell\) the set of places above \(\ell\) and at infinity, and \(G_{F,S_\ell}\) the Galois group of the maximal extension of \(F\) unramified outside \(S_\ell\). For an integer \(e\), the **Tate–Shafarevich group of the Tate twist** is
\[
\text{Ш}^1_\ell(F,e)=\ker\Bigl(H^1\bigl(G_{F,S_\ell},\mathbb Q_\ell/\mathbb Z_\ell(-e)\bigr)\to\prod_{v\mid\ell}H^1\bigl(F_v,\mathbb Q_\ell/\mathbb Z_\ell(-e)\bigr)\Bigr)
\]
([[sha-of-tate-twist]]). For \(e=0\) it is dual to the \(\ell\)-part of the class group in which the primes above \(\ell\) are made trivial; for \(e\ge1\) it is a higher analogue of that class group. For odd \(\ell\) and a CM field \(F\), complex conjugation splits it into a plus part and a minus part. The minus parts are controlled by Bernoulli numbers. Vandiver's conjecture asserts that \(\ell\) does not divide the class number of the maximal real subfield of \(\mathbb Q(\zeta_\ell)\), that is, that the plus part of the class group of \(\mathbb Q(\zeta_\ell)\) has no \(\ell\)-torsion ([[vandiver-conjecture]]); it is still unproved, and the plus parts of \(\text{Ш}^1_\ell(F,e)\) are its higher analogues.

Statements of Vandiver type concern the plus parts only; the minus parts are in general non-zero, and the example of \(\ell=37\) below is one case. The route needs a statement of a different kind: a bound on windows for a weighted total length of plus and minus parts together ([[sha-window-bound-v]]).

Claim (V). Let \(\psi\) be primitive and \(0<\varepsilon<\tfrac1{52}\). There is \(J\ge1\) such that for every sufficiently large scale \(X\) and every admissible pair of auxiliary primes at the scale \(X^{1/J}\) there is \(Y\) with \(X^{1/J}\le Y\) and \(Y^2\le X\) such that, for all \(x\in[Y,Y^2]\), with \(t=\lfloor x^{401}\rfloor\) and \(E\) the host field at the scale \(x\), the groups \(\text{Ш}^1_\ell(E,e)\) (\(1\le e<t\)) are finite and
\[
\sum_\ell\log\ell\sum_{1\le e<t}\operatorname{len}_{\mathbb Z_\ell}\text{Ш}^1_\ell(E,e)\le\exp\bigl(\tfrac12x^\varepsilon\bigr).
\]

(V) and statements of Vandiver type do not imply each other. (V) bounds a weighted total length by a very large quantity and does not assert that any plus part vanishes; statements of Vandiver type do not control the minus parts and say nothing about the fields and twists needed here: the field \(E\) has degree about \(4x^{2+8\varepsilon}\), and the twists go up to \(x^{401}\). Calling (V) a weak form of Vandiver's conjecture means that what it asks of the plus parts is far less than their vanishing.

The route's argument for (V) has three steps. First, for odd \(\ell\) the length splits under complex conjugation into a plus and a minus part, and the minus parts are bounded by valuations of Bernoulli numbers, polynomially in \([E:\mathbb Q]\) and \(t\); this is a result of the kind that the Iwasawa main conjecture or the Euler system of Gauss sums gives. Second, away from finitely many small primes, the route claims a polynomial bound for the plus parts as well, using congruences between Galois representations of automorphic representations; this is one of the load-bearing points of the whole argument ([[load-bearing-d-sha-plus]]). Third, at the remaining small primes Iwasawa theory allows at most \(R\) exceptional twists; dividing the scales into \(R+1\) blocks, the pigeonhole principle gives a window \([Y,Y^2]\) that avoids all of them. The polynomial bounds are far below \(\exp(\tfrac12x^\varepsilon)\).

This is where the windows come from: the argument gives a bound only at scales that avoid the exceptions. Rescaling \([Y,Y^2]\) as the hosts require gives the windows \([Z,Z^{3/2}]\) used in the earlier sections; to use the bound at the rescaled point, the twists must go up to \(x^{400}\), and both the exponent \(401\) and the condition \(\varepsilon<\tfrac1{52}\) come from here.

## Examples

The link between minus parts and Bernoulli numbers can be seen at \(\ell=37\). From \(t/(e^t-1)=\sum_nB_nt^n/n!\) one computes
\[
B_{32}=-\frac{7709321041217}{510},\qquad7709321041217=37\cdot208360028141 .
\]
Among the even \(2\le n\le34\), \(37\) divides only the numerator of \(B_{32}\); the irregular primes below \(100\) are \(37\), \(59\) and \(67\). By Herbrand's theorem and Ribet's converse, the component of the class group of \(\mathbb Q(\zeta_{37})\) on the character \(\omega^{1-32}=\omega^5\) is non-zero, where \(\omega\) is the Teichmüller character modulo \(37\). Since \(\omega^5\) is odd, this component lies in the minus part, as the control of minus parts by Bernoulli numbers predicts. Vandiver's conjecture says the plus part has no \(37\)-torsion, which has been verified for \(\ell=37\).

The quantities in (V) are enormous. For \(\varepsilon=0.01\) the bound \(\exp(\tfrac12x^\varepsilon)\) is only \(e^5\approx150\) at \(x=10^{100}\), and about \(e^{5\times10^9}\) at \(x=10^{1000}\), while the polynomial bound for the minus parts is about \([E:\mathbb Q]\,t^2\log(tN_E)\), of the order of \(x^{802+O(1)}\). The exponential eventually beats every polynomial, but only for very large \(x\): all the arguments here are asymptotic existence arguments.

## Role in this problem

(V) is used along a single line of the argument: the theorem on the supply of hosts takes it as its only hypothesis and gives, at every scale of the windows of exponent \(\tfrac32\), a host together with the length bound above ([[supply-theorem]]); that bound then controls the loss of integrality at the twisted places and so enters the size inequality (A4) of the accounting. The statement and the structure of the proof are in the chapter [the window bound for Tate–Shafarevich groups](#/book/gal-sha), the plus parts in [the plus parts and automorphic congruences](#/book/gal-plus), the loss at the twisted places in [the loss at the twisted places and Wach modules](#/book/gal-wach), and the background in [cyclotomic fields and Iwasawa theory](#/book/gal-bg-iwasawa) and [Galois cohomology and duality](#/book/gal-bg-cohomology). It is one of the three ingredients of the route that have no known precedent in the literature.

## Common pitfalls

The Tate–Shafarevich groups here belong to the cyclotomic Tate twists \(\mathbb Q_\ell/\mathbb Z_\ell(-e)\); they are not Tate–Shafarevich groups of elliptic curves. And "a weakening of Vandiver's conjecture" does not mean that any instance of Vandiver's conjecture is proved.

## Sources

- Vandiver's conjecture and Kummer's work: Washington 1997; Herbrand 1932; Ribet 1976; Mazur–Wiles 1984 (the main conjecture); Kolyvagin 1990, Rubin 1990 (the Euler system of Gauss sums). The verification up to \(2^{31}\): Hart–Harvey–Ong 2017.
- paper-jaswal-zenodo §5.1, §5.2, Table 1 (the reconstruction of (V), no reference).
- paper-rubinstein-zeta §III.9 (the statement of Theorem G and the explanation of the exponent \(401\)), §I.7 ("Denominators").
- paper-kramer-unpacking Ch. 9 (Lemma 9.4, the rescaling).
- paper-adriazola-route §6 (R4), §9.
- alpoge-remark, item 17 of the timeline and the remark on page 4.
- alpoge-lean-archive: `src/Development/AutomorphicArithmetic/CharacterBoxes/ExistsPageN.lean` (`VVle`, `VAt`, `VWinAt`, `VWin`).
- Numerics: Bernoulli numbers computed exactly in rationals in Python.
