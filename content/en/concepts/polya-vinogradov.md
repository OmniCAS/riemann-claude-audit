## Statement

Write \(e(x)=e^{2\pi ix}\). For a Dirichlet character \(\chi\) modulo \(q\ge1\) ([[dirichlet-character]]) the **Gauss sum** is
\[
\tau(\chi)=\sum_{a\bmod q}\chi(a)\,e(a/q).
\]

**Theorem 1 (Pólya–Vinogradov).** Let \(\chi\) be a non-principal Dirichlet character modulo \(q\). Then for every integer \(X\ge0\)
\[
\Bigl|\sum_{1\le v\le X}\chi(v)\Bigr|\le2\sqrt q\,(1+\log q).
\]
If \(\chi\) is primitive and \(q\ge2\), the same holds without the factor \(2\).

The trivial bound is \(\min(X,q)\), so the theorem says something as soon as \(X\) and \(q\) exceed \(2\sqrt q(1+\log q)\). The classical statement is \(\sum_{M<v\le M+X}\chi(v)\ll\sqrt q\log q\) for every interval; here it is proved for initial intervals, with an explicit constant.

## Gauss sums

A character \(\chi\) modulo \(q\) is primitive when it is not induced from a proper divisor of \(q\): for every divisor \(q_1<q\) of \(q\) there is an integer \(c\equiv1\pmod{q_1}\), prime to \(q\), with \(\chi(c)\ne1\) ([[primitive-character-conductor]]).

**Lemma 2.** Let \(\chi\) be primitive modulo \(q\). Then for every integer \(k\)
\[
\sum_{a\bmod q}\chi(a)\,e(ak/q)=\overline{\chi}(k)\,\tau(\chi),
\]
and \(|\tau(\chi)|=\sqrt q\).

*Proof.* If \(k\) is prime to \(q\), replace \(a\) by \(a\bar k\), where \(k\bar k\equiv1\pmod q\): the sum becomes \(\chi(\bar k)\tau(\chi)=\overline{\chi}(k)\tau(\chi)\). If \(g=\gcd(k,q)>1\), put \(q_1=q/g<q\) and choose \(c\) as in the definition of primitivity. Since \(q_1\mid c-1\) and \(g\mid k\), the number \((c-1)ak/q=\frac{c-1}{q_1}\,a\,\frac kg\) is an integer, so \(e(cak/q)=e(ak/q)\). Replacing \(a\) by \(ca\) multiplies the sum by \(\chi(c)\ne1\) and does not change it; so the sum is \(0=\overline{\chi}(k)\tau(\chi)\).

For the absolute value, sum the squares of both sides over \(k\bmod q\). On the right, \(|\overline{\chi}(k)|^2\) is \(1\) for the \(\varphi(q)\) classes prime to \(q\) and \(0\) otherwise, which gives \(\varphi(q)|\tau(\chi)|^2\). On the left, orthogonality of the additive characters gives \(\sum_k\bigl|\sum_a\chi(a)e(ak/q)\bigr|^2=q\sum_a|\chi(a)|^2=q\,\varphi(q)\). \(\blacksquare\)

## The primitive case

**Lemma 3.** Let \(q\ge2\), \(1\le k\le q-1\) and \(X\ge0\). Then
\[
\Bigl|\sum_{v=1}^{X}e(kv/q)\Bigr|\le\frac q2\Bigl(\frac1k+\frac1{q-k}\Bigr).
\]

*Proof.* Put \(x=k/q\in(0,1)\) and \(z=e(x)\ne1\). The geometric series gives \(\sum_{v=1}^Xz^v=(z^{X+1}-z)/(z-1)\), whose numerator has absolute value at most \(2\). The chord satisfies \(|z-1|=2\sin\pi x=4\sin\frac{\pi x}2\cos\frac{\pi x}2\ge4x(1-x)\): on \([0,1]\) the functions \(\sin\frac{\pi x}2\) and \(\cos\frac{\pi x}2\) are concave, so they lie above their chords \(x\) and \(1-x\). Hence the sum is at most \(\frac1{2x(1-x)}=\frac12\bigl(\frac1x+\frac1{1-x}\bigr)\), which is the claim. \(\blacksquare\)

**Proposition 4.** Let \(\chi\) be primitive modulo \(q\ge2\) and \(X\ge0\). Then
\[
\Bigl|\sum_{1\le v\le X}\chi(v)\Bigr|\le\sqrt q\,H_{q-1}\le\sqrt q\,(1+\log q),\qquad H_n=\sum_{m=1}^n\frac1m .
\]

*Proof.* The conjugate \(\overline\chi\) is primitive modulo \(q\) as well, and Lemma 2 for \(\overline\chi\) gives \(\chi(v)=\tau(\overline\chi)^{-1}\sum_{k\bmod q}\overline\chi(k)e(kv/q)\), with \(|\tau(\overline\chi)|=\sqrt q\). Sum over \(1\le v\le X\). The term \(k=0\) vanishes because \(\overline\chi(0)=0\) for \(q\ge2\), and \(|\overline\chi(k)|\le1\), so by Lemma 3
\[
\Bigl|\sum_{v\le X}\chi(v)\Bigr|\le\frac1{\sqrt q}\sum_{k=1}^{q-1}\frac q2\Bigl(\frac1k+\frac1{q-k}\Bigr)=\sqrt q\,H_{q-1}.
\]
Finally \(H_{q-1}\le1+\int_1^{q-1}dt/t\le1+\log q\). \(\blacksquare\)

## The general case

**Lemma 5.** A positive integer \(r\) has at most \(2\sqrt r\) divisors.

*Proof.* The divisors come in pairs \(\{d,r/d\}\), and each pair has a member at most \(\sqrt r\). There are at most \(\sqrt r\) such members. \(\blacksquare\)

*Proof of Theorem 1.* Let \(\psi\) be the primitive character modulo \(M\mid q\) that induces \(\chi\) ([[induced-character]]), and write \(q=Mr\). Since \(\chi\) is not principal, \(\psi\) is not the trivial character modulo \(1\), so \(M\ge2\). For \(v\ge1\), \(\chi(v)=\psi(v)\) if \(\gcd(v,q)=1\) and \(\chi(v)=0\) otherwise. As \(\gcd(v,q)=1\) exactly when \(\gcd(v,M)=1\) and \(\gcd(v,r)=1\), and \(\psi(v)=0\) when \(\gcd(v,M)>1\),
\[
\chi(v)=\psi(v)\sum_{d\mid\gcd(v,r)}\mu(d),
\]
where \(\mu\) is the Möbius function. Summing over \(v\le X\) and writing \(v=de\),
\[
\sum_{v\le X}\chi(v)=\sum_{d\mid r}\mu(d)\,\psi(d)\sum_{e\le X/d}\psi(e).
\]
By Proposition 4 each inner sum is at most \(\sqrt M(1+\log M)\le\sqrt M(1+\log q)\), and \(|\mu(d)\psi(d)|\le1\). By Lemma 5 there are at most \(2\sqrt r\) terms, so the sum is at most \(2\sqrt r\sqrt M(1+\log q)=2\sqrt q(1+\log q)\). \(\blacksquare\)

## Examples

Take the Legendre symbol \(\chi=(\cdot/7)\). Its values at \(1,\dots,6\) are \(1,1,-1,1,-1,-1\), and its partial sums \(1,2,1,2,1,0\) repeat with period \(7\); the largest is \(2\), while Proposition 4 gives \(\sqrt7\,H_6=6.48\). The Gauss sum is \(\tau(\chi)=i\sqrt7\), so \(|\tau|^2=7\). In Lemma 3 with \(q=7\), \(k=1\), the largest value of \(|\sum_{v\le X}e(v/7)|\) is \(2.247\), against the bound \(\tfrac72(1+\tfrac16)=4.08\); the estimate \(2/|z-1|=1/\sin(\pi/7)=2.305\) before the chord inequality is almost sharp.

Let \(\chi\) be the character modulo \(21\) induced by \(\psi=(\cdot/7)\), so \(M=7\), \(r=3\). Since \(\mu(3)\psi(3)=(-1)(-1)=1\), the proof gives \(\sum_{v\le X}\chi(v)=S(X)+S(\lfloor X/3\rfloor)\) with \(S(Y)=\sum_{v\le Y}\psi(v)\). For \(X=4\) the integers prime to \(21\) are \(1,2,4\), all quadratic residues modulo \(7\), and the left side is \(3=S(4)+S(1)=2+1\). Over \(X\le21\) the partial sums never exceed \(3\) in absolute value, against \(2\sqrt{21}(1+\log21)=37.1\).

## Role in this problem

Theorem 1 is the only bound for character sums that the proof of the [[choice-of-d]] needs; that proof supplies the prime \(d\) of the [[one-sided-criterion]]. It is used in the mean square of theta series over the quadratic family, Step 3 of that proof ([[quadratic-twist-families]]): for an odd integer \(m\) that is not a square, \(v\mapsto(-v/m)\) is \(\pm\) a non-principal character modulo \(m\), so its partial sums are at most \(2\sqrt m(1+\log m)\). The route uses the theorem in exactly the form above, for initial intervals and with this constant. Lemma 2, through \(|\tau(\chi)|=\sqrt q\), is also used for the transformation of theta series ([[dirichlet-theta-series]]), which bounds the completed L-function on the line \(\operatorname{Re}s=\tfrac12\) in the same proof. Where a large sieve inequality for real characters would usually be applied, the theta series keep every sum short enough for this bound to suffice.

## Sources

- Lean, compared at commit `72fead10`, file `Lib/Analytic/PolyaVinogradov.lean`: `New.norm_gaussSum_of_isPrimitive` (\(|\tau(\chi)|=\sqrt q\)), `New.four_mul_le_norm_stdAddChar_sub_one` (the chord inequality), `New.norm_sum_stdAddChar_pow_le` (Lemma 3), `New.norm_sum_le_of_isPrimitive` (Proposition 4), `New.card_divisors_le_two_mul_sqrt` (Lemma 5), `New.apply_eq_sum_moebius_smul_of_changeLevel_eq` and `New.sum_eq_sum_divisors_of_changeLevel_eq` (the Möbius sieve), `New.polya_vinogradov` (Theorem 1). The code writes \(\chi\) through Fourier inversion, \(\chi(v)=q^{-1}\sum_ke(kv/q)\,\overline\chi(-k)\tau(\chi)\), using Mathlib's `DirichletCharacter.IsPrimitive.fourierTransform_eq_inv_mul_gaussSum` for the first identity of Lemma 2; the version with \(\tau(\overline\chi)\) above is equivalent.
- Used in: `Lib/Analytic/QuadraticTwist.lean` (`New.norm_sum_jacobiSym_le`, `New.norm_sum_jacobiSym_ordCompl_le`, inside `New.sum_sq_thetaSeries_jacobiSym_le`); `Lib/Analytic/DirichletTheta.lean` (`New.norm_thetaSeries_inv` uses `New.norm_gaussSum_of_isPrimitive`).
- Liu, *The Rhythm of Primes*, Appendix B, Lemma B.9 (p. 461); the proof above follows it.
- Pólya 1918; Vinogradov 1918; Davenport 2000, Chapters 9 and 23 (Gauss sums of primitive characters and the inequality); Montgomery–Vaughan 2007, Theorem 9.18.
