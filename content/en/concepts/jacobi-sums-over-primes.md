## Statement

Fix \(\varepsilon>0\). A triple \((m_0,a_0,U)\) is **eligible** for \(Y\) if
\[
8\mid m_0,\qquad(a_0,m_0)=1,\qquad\tfrac14(\log Y)^2\log m_0\le\log U,\qquad Y^{\varepsilon/6}\le\log U\le Y^{\varepsilon/5}(\log Y)^2 ,
\]
and \(P=P(m_0,a_0,U)\) denotes the set of primes in \((\sqrt U,U]\) congruent to \(a_0\) modulo \(m_0\).

Theorem. For every \(\ell,B>0\) there is \(Y_0\) such that for \(Y\ge Y_0\) and every eligible \((m_0,a_0,U)\):

(a) \(|P|\ge U^{9/10}\);

(b) there is an odd squarefree \(n^*\) prime to \(m_0\) such that every odd squarefree \(s\) prime to \(m_0\) with \(1<s\le Y^{\ell}\) and \(s\ne n^*\) satisfies
\[
\Bigl|\sum_{q\in P}\Bigl(\frac qs\Bigr)\Bigr|\le Y^{-B}|P| .
\]
In other words, at most one such \(s\) fails the bound.

All primes \(q\in P\) lie in one class modulo \(8\), so by quadratic reciprocity \((\tfrac sq)=\pm(\tfrac qs)\) for odd \(s\) prime to \(m_0\), with a sign independent of \(q\in P\); for a prime factor \(p\) of \(m_0\), \((\tfrac pq)\) is constant on \(P\). So (b) is exactly the hypothesis of Proposition 1 of [[quadratic-twist-families]], with the exceptional class made of the numbers \(rt\) with \(r\) composed of prime factors of \(m_0\) and \(t\in\{1,n^*\}\).

## Proof

(a) is Corollary 2 of [[dev-pnt-relative-error]].

Sizes in (b). Let \(s\) be as above and \(m=m_0s\). Eligibility gives \(\log m_0\le4\log U/(\log Y)^2\), and \(\log U\ge Y^{\varepsilon/6}\) gives \(\ell\log Y\le\log U/(\log Y)^2\) for large \(Y\), so \(\log U/\log m\ge(\log Y)^2/5\). Hence Theorem 1 of [[dev-pnt-relative-error]] applies to the modulus \(m\) at \(X=U\) and at \(X=\sqrt U\), with relative error
\[
\delta\le A_0\Bigl(e^{-c(\log Y)^2/10}+e^{-\sqrt{cY^{\varepsilon/6}/2}}\Bigr)\le Y^{-B-1}.
\]

Splitting into classes. Split \(P\) along the classes \(b\) modulo \(m\) (\(b\equiv a_0\bmod m_0\), \((b,s)=1\)); \((\tfrac qs)=(\tfrac bs)\) is constant on each. Let \(M_b\) be the main term of the class on \((\sqrt U,U]\); the class contains \(M_b(1+O(\delta))\) primes, and \(\sum_bM_b\le2|P|\) once \(\delta\le\tfrac12\). So
\[
\sum_{q\in P}\Bigl(\frac qs\Bigr)=\sum_b\Bigl(\frac bs\Bigr)M_b+O(\delta|P|).
\]
The relative error is indispensable here: if \(m_0\) itself has an exceptional character, \(P\) may be much smaller than \(U/(\varphi(m_0)\log U)\), and an additive error could exceed \(|P|\).

The main terms. By the Chinese remainder theorem the classes \(b\equiv a_0\bmod m_0\) correspond to \((\mathbb Z/s)^\times\), and for squarefree \(s>1\), \(b\mapsto(\tfrac bs)\) is a non-principal character modulo \(s\); so the part of \(M_b\) independent of \(b\) (the part without \(\chi_1\)) sums to zero. The part with \(\chi_1\) has the form \(-\chi_1(b)\cdot(\text{a quantity independent of }b)\), and its sum over \(b\) vanishes unless \(\chi_1(b)(\tfrac bs)\) is constant on these classes, that is, unless the component of \(\chi_1\) modulo \(s\) is exactly \((\tfrac\cdot s)\). In that case, if \(\beta_1\le1-c/(3\log(m_0Y^{\ell}))\), then \(t^{\beta_1-1}\le U^{-(1-\beta_1)/2}\le Y^{-B-1}\) on \([\sqrt U,U]\) and this part is at most \(2Y^{-B-1}M_b\); if \(\beta_1\) is closer to \(1\), call \(s\) **bad**.

At most one bad \(s\). Suppose \(s_1\ne s_2\) are both bad, and induce the corresponding exceptional characters \(\chi^{(1)},\chi^{(2)}\) to the modulus \(m_0s_1s_2\); both real zeros exceed \(1-c/(3\log(m_0Y^{\ell}))\ge1-c/\log(2m_0s_1s_2)\). By the Landau–Page theorem ([[exceptional-zero-landau-page]]) at most one character of a given modulus has a zero in this range, so the two induced characters coincide; comparing their values at \(u\equiv1\bmod m_0\) gives \((\tfrac u{s_1})=(\tfrac u{s_2})\) for every \(u\) prime to \(s_1s_2\), so \(s_1=s_2\), a contradiction. If there is a bad \(s\), let \(n^*\) be it; otherwise \(n^*\) is arbitrary.

Altogether, for \(s\ne n^*\), \(|\sum_{q\in P}(\tfrac qs)|\le(2\delta+4Y^{-B-1})|P|\le Y^{-B}|P|\).

## Example

With the toy parameters of [[window-pair]], the eight candidates of the first stage are \(19,43,59,67,83,107,131,139\), all with \(q\equiv3\pmod8\).

\(s=5\): the residues \(q\bmod5\) are \(4,3,4,2,3,2,1,4\), the symbols \((\tfrac q5)\) are \(+,-,+,-,-,-,+,+\), and the sum is \(0\). Since \(5\equiv1\pmod4\), \((\tfrac5q)=(\tfrac q5)\); for instance \((\tfrac5{19})=(\tfrac45)=1\), and indeed \(9^2=81\equiv5\pmod{19}\).

\(s=3\): the residues \(q\bmod3\) are \(1,1,2,1,2,2,2,1\), and the sum is again \(0\). Since \(3\) and \(q\) are both \(3\) modulo \(4\), \((\tfrac3q)=-(\tfrac q3)\); for instance \((\tfrac3{19})=-1\): the squares modulo \(19\) are \(1,4,5,6,7,9,11,16,17\), and \(3\) is not among them.

\(s=2\): \((\tfrac2q)=-1\) for all eight \(q\), and the sum is \(-8\). This is why \(s\) must be prime to \(m_0\): the prime factors of \(m_0\) are fixed by the congruence and belong to the exceptional class.

## Role in this problem

This is the input of [[mean-square-prime-family]]: after expanding the mean square, the off-diagonal terms are \(\sum_{q\in P}(\tfrac{nn'}q)\), which quadratic reciprocity turns into the sums of this page. The first stage takes \(m_0=8\), \(a_0=3\), \(U=e^z\); the second takes \(m_0=16q\prod_{3\le p\le z}p\), \(U=e^{z'}\) ([[existence-of-good-pairs]]). The proof uses only the prime number theorem in progressions (in the relative form containing the exceptional zero), the Landau–Page theorem and an effective lower bound for \(1-\beta\); it involves no zero of any character near \(\operatorname{Re}s=\tfrac12\).

## Sources

- paper-adriazola-route §8.6 Proposition 8.7 (the first candidates, by the prime number theorem for single characters and Page's theorem) and §8.10 Proposition 8.11 (the second candidates, by (C7)).
- paper-rubinstein-zeta §III.1, Step 1 of the proof of Theorem III.1.1 (equations (III.9), (III.10), "at most one \(s\) is bad").
- alpoge-lean-archive: `Development/AutomorphicArithmetic/MeanSquareBounds/twistK.lean` (`twistK`); `Development/AutomorphicArithmetic/MeanSquareBounds/PrimeSetTwoBounds.lean` (`admitted`); `Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/MSqPage.lean` (`page_across`); `Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/MSqCount.lean` (`count_a`); `Formalism/LandauZeroFreeBounds/Statement.lean` (`ZFRDirichlet`).
