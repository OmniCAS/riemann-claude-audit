## Definition

Let \(\chi\) be a [[dirichlet-character|Dirichlet character]] modulo \(N\). Since \(\chi(-1)^2=\chi(1)=1\), we have \(\chi(-1)\in\{1,-1\}\). If \(\chi(-1)=1\), \(\chi\) is called an **even character**; if \(\chi(-1)=-1\), an **odd character**. Let \(\mathfrak a=\mathfrak a(\chi)\in\{0,1\}\) be the **parity index** determined by \(\chi(-1)=(-1)^{\mathfrak a}\); then for all integers \(n\),
\[
\chi(-n)=(-1)^{\mathfrak a}\chi(n).
\]

Parity is a homomorphism \(\chi\mapsto\chi(-1)\) from the character group to \(\{\pm1\}\): \((\chi\psi)(-1)=\chi(-1)\psi(-1)\), \(\bar\chi\) has the same parity as \(\chi\), and the principal character is even. For \(N\ge3\) we have \(-1\not\equiv1\pmod N\), so \(\sum_\chi\chi(-1)=0\) by the [[character-orthogonality|orthogonality relations]], and there are \(\varphi(N)/2\) odd and \(\varphi(N)/2\) even characters; for \(N=1,2\) there is only one character, and it is even. If the order \(o\) of \(\chi\) is odd, then \(\chi(-1)^o=\chi^o(-1)=1\), which together with \(\chi(-1)=\pm1\) gives \(\chi(-1)=1\): characters of odd order are always even. Since \(-1\) is prime to every modulus, an [[induced-character|induced character]] has the same parity as the primitive character inducing it.

Parity determines the gamma factor of the [[completed-dirichlet-l-function|completed L-function]]:
\[
\gamma_\chi(s)=\Gamma_{\mathbb R}(s+\mathfrak a),\qquad \Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2).
\]

## Intuition

Why the gamma factor is determined by \(\chi(-1)\) can be seen from the proof of the functional equation. For an even character the theta series \(\theta_\chi(t)=\sum_{n\in\mathbb Z}\chi(n)e^{-\pi n^2t/N}\) is not identically zero: as \(t\to\infty\) it is dominated by the two terms \(n=\pm1\), which give \(2e^{-\pi t/N}\). Its Mellin transform yields \(\Gamma(s/2)L(s,\chi)\). For an odd character the terms \(n\) and \(-n\) cancel, the series vanishes identically, and it has to be replaced by \(\sum_{n}\chi(n)\,n\,e^{-\pi n^2t/N}\). The extra factor \(n\) turns \(\Gamma(s/2)\) in the Mellin transform into \(\Gamma((s+1)/2)\); this is the \(\mathfrak a\) in \(\gamma_\chi\) ([[functional-equation-dirichlet]]).

Parity therefore also determines where the trivial zeros are. Let \(\chi\) be a non-principal primitive character. The completed \(L\)-function is entire, so the simple poles of \(\gamma_\chi\) at \(s=-\mathfrak a-2k\) (\(k\ge0\)) must be cancelled by zeros of \(L(s,\chi)\): an even character vanishes at \(s=0,-2,-4,\dots\), an odd one at \(s=-1,-3,-5,\dots\). The character of modulus \(1\) is the exception: \(\zeta(0)=-\tfrac12\neq0\), the pole of \(\Gamma_{\mathbb R}(s)\) at \(s=0\) is not cancelled, and the completed zeta function has a pole there ([[completed-zeta]]).

On the Galois side, \(\chi(-1)\) is the action of complex conjugation on the abelian field attached to \(\chi\). Even characters correspond to real fields and odd characters to imaginary fields; for the character \(\chi_D\) of a quadratic field, \(\chi_D(-1)\) is the sign of the discriminant \(D\) ([[quadratic-character-field]]).

## Examples

Modulus \(5\). Here \(-1\equiv4=2^2\), so \(\chi(-1)=\chi(2)^2\). In the notation \(\chi_k(2)=i^k\) of [[dirichlet-character]], \(\chi_k(-1)=(-1)^k\): \(\chi_0\) and \(\chi_2=(\cdot/5)\) are even, \(\chi_1,\chi_3\) are odd, two of each, as \(\varphi(5)/2=2\).

The values at \(s=0\) show the trivial zeros. For a non-principal character, \(L(0,\chi)=-\frac1N\sum_{a=1}^{N}a\,\chi(a)\) (from \(\zeta(0,x)=\tfrac12-x\) for the [[hurwitz-zeta|Hurwitz zeta function]]). For the even character \(\chi_2\), \(\sum a\chi_2(a)=1-2-3+4=0\), so \(L(0,\chi_2)=0\): this is the trivial zero at \(s=0\). For the odd character \(\chi_1\), \(\sum a\chi_1(a)=1+2i-3i-4=-3-i\), so \(L(0,\chi_1)=\tfrac{3+i}5\neq0\); its trivial zeros are at \(s=-1,-3,\dots\).

Modulus \(8\). We have \(\chi_{-4}(7)=-1\), \(\chi_{-8}(7)=-1\), \(\chi_8(7)=1\): \(\chi_{-4}\) and \(\chi_{-8}\) are odd and correspond to the imaginary quadratic fields \(\mathbb Q(i)\) and \(\mathbb Q(\sqrt{-2})\); \(\chi_8\) is even and corresponds to the real quadratic field \(\mathbb Q(\sqrt2)\).

Modulus \(7\). The residue \(3\) generates \((\mathbb Z/7\mathbb Z)^\times\) and \(-1\equiv6\equiv3^3\), so \(\chi(-1)=\chi(3)^3\). Taking \(\chi(3)=e^{2\pi ik/6}\) (\(k=0,\dots,5\)) gives \(\chi(-1)=(-1)^k\). The three characters with \(k=1,3,5\) are odd, and \(k=3\) gives \((\cdot/7)\), in accordance with \((-1/7)=(-1)^{(7-1)/2}=-1\); the three with \(k=0,2,4\) are even, and \(k=2,4\) are the two characters of order \(3\), as "characters of odd order are even" predicts.

## Role in this problem

For \(\operatorname{Re}s>0\) the argument \((s+\mathfrak a)/2\) of \(\Gamma\) in \(\Gamma_{\mathbb R}(s+\mathfrak a)\) has positive real part, so it is not a pole of \(\Gamma\); since \(\Gamma\) has no zeros, \(\gamma_\chi(s)\) is finite and non-zero (Lemma 2 of [[endgame-reduction]]). Hence in the critical strip \(L(s,\chi)\) and the completed \(L\)-function have the same zeros, and the functional equation reflects zeros with \(\operatorname{Re}s<\tfrac12\) to zeros with \(\operatorname{Re}s>\tfrac12\); this is how the main line passes from the half-plane statement (S2) to the critical line (Proposition 6 of [[endgame-reduction]]), where Lemma 4 also uses that an induced character has the parity of the primitive character inducing it.

Parity also fixes the weight of the theta series in the [[choice-of-d]]. The character \(\chi_d=(\cdot/d)\) of \(K=\mathbb Q(\sqrt{-d})\), \(d\equiv3\pmod4\), is odd, since \((-1/d)=-1\); so the twist \(\psi\chi_d\) of a character \(\psi\) has the parity opposite to that of \(\psi\), and \(\Gamma_j(s)L(s,\psi\chi_d)\) is represented by the theta series with weight \(z^je^{-\pi z^2}\), \(j\) the parity of the twist ([[dirichlet-theta-series]]; Lemma 7 of [[choice-of-d]]). Each \(\psi\) fixes one parity for all \(d\), so only the two values of \(j\) occur.

## Common pitfalls

"Even" refers to \(\chi(-1)=1\) and has nothing to do with the parity of \(n\); an even character can be non-zero at odd integers. Also, for \(N>1\) the principal character has \(L(0,\mathbf 1_N)=0\); this zero comes from the Euler factors \(1-p^{-s}\) (\(p\mid N\)) at \(s=0\), not from the gamma factor ([[l-function-imprimitive-factors]]).

## Sources

- Davenport 2000: parity, theta series and the \(\mathfrak a\) in the functional equation.
- Washington 1997: \(L(0,\chi)\) and generalised Bernoulli numbers; even characters and real abelian fields.
- Lean, commit `72fead10`: `New.gammaFactor_changeLevel` in `Lib/Analytic/ZeroSymmetry.lean` (Mathlib's `DirichletCharacter.gammaFactor` is \(\Gamma_{\mathbb R}(s)\) for even and \(\Gamma_{\mathbb R}(s+1)\) for odd characters); `New.gaussianMonomial` and `New.hasMellin_thetaSeries_char` in `Lib/Analytic/DirichletTheta.lean` (with the hypothesis \(\chi(-1)=(-1)^j\)).
