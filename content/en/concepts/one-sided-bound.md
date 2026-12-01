## Statement

**Theorem (one-sided bound).** Let \(q_0\) be a positive multiple of \(18480\), let \(d\equiv q_0/2-1\pmod{q_0}\) be a prime, and let \(\varepsilon>0\). Then the prime remainder \(R_{q_0}\) formed with \(\chi_d\) satisfies
\[
R_{q_0}(y)\le y^{-1/2+\varepsilon}\qquad\text{for all sufficiently large real }y .
\]

This is the hypothesis of the [[one-sided-criterion]]. It follows from the [[main-inequality]] \(m\,\mathrm{rem}\le fa\log^5b\) in three steps: an identity that expresses the remainder \(\mathrm{rem}\) through \(R_{q_0}\) at two cut-offs \(x\) and \(x_1\); the prime number theorem at the far cut-off \(x_1\); and the sizes of the data, in which \(m\ge\sqrt x\).

The notation is that of the main inequality: \(a=xb\); the places \(\Phi=(\mathbb Z/q_1)^\times\) with \(f=\#\Phi\); the \(a\)-places \(\Phi_a\), of class \(1\) modulo \(q_0\); the \(b\)-places \(\Phi_b\), of class \(-1\); the weight \(\kappa=a/x\) on \(\Phi_b\) and \(a/x_1\) elsewhere; \(\Lambda_K(n)=\Lambda(n)(1-\chi_d(n))\).

## The two cut-offs

Recall that for an integer \(A\) and \(0<z\le A\),
\[
\sum_{n\le A}\lambda_q(n)\Bigl(\frac An-\frac Az\Bigr)_+=A\Bigl(R_q(z)+\frac{\log z}{\varphi(q)}+c_q\Bigr), \tag{1}
\]
which is the definition of \(R_q\) multiplied by \(A\): the terms with \(n>z\) vanish.

**Lemma 1.** For every \(n\ge1\),
\[
\sum_{\tau\in\Phi_a}\Lambda_K(n)\Bigl(\frac an-\kappa(-n\tau)\Bigr)_+
=\#\Phi_a\,\Lambda_K(n)\Bigl(\frac an-\frac a{x_1}\Bigr)_+
+\#\Phi_b\,\lambda_{q_0}(n)\Bigl[\Bigl(\frac an-\frac ax\Bigr)_+-\Bigl(\frac an-\frac a{x_1}\Bigr)_+\Bigr].
\]

*Proof.* If \(n\) is not prime to \(q_1\) and \(\Lambda(n)\ne0\), then \(n\) is a power of a prime dividing \(q_1\). Such a prime divides \(q_0\) (\(T\) has no prime factors other than 2 and 3), so it splits in \(K\), and \(\Lambda_K(n)=0\) and both sides vanish. Let \(n\) be prime to \(q_1\). The place \(-n\tau\) has weight \(a/x_1\) unless it is a \(b\)-place, when the weight is \(a/x\). For \(\tau\in\Phi_a\) the place \(-n\tau\) has class \(-n\) modulo \(q_0\), so it can be a \(b\)-place only if \(n\equiv1\pmod{q_0}\); and then \(\tau\mapsto-n\tau\) maps \(\Phi_a\) bijectively onto the places of class \(-1\), so exactly \(\#\Phi_b\) of the \(\tau\in\Phi_a\) have \(-n\tau\in\Phi_b\). For \(n\equiv1\pmod{q_0}\), \(\Lambda_K(n)=\lambda_{q_0}(n)\). \(\blacksquare\)

So every prime power is counted at the far cut-off \(x_1\), by all \(a\)-places; and the prime powers \(n\equiv1\pmod{q_0}\) are counted in addition between the cut-offs \(x\) and \(x_1\), by the sparse set of \(b\)-places. This is where the congruence condition and the smoothing weight of the prime remainder come from.

**Proposition 2.** \(\mathrm{rem}=a\bigl(\#\Phi_b\,(R_{q_0}(x)-R_{q_0}(x_1))+\#\Phi_a\,R_1(x_1)\bigr)\).

*Proof.* Sum Lemma 1 over \(n\le a\) and apply (1) with \(A=a\): once with \(q=1\), \(z=x_1\), and with \(q=q_0\) at \(z=x\) and \(z=x_1\). The constants \(c_{q_0}\) cancel, and
\[
\sum_{\tau\in\Phi_a}s_{\mathrm{fin}}(a,\tau)=a\bigl(\#\Phi_b(R_{q_0}(x)-R_{q_0}(x_1))+\#\Phi_aR_1(x_1)\bigr)+a\Bigl(\#\Phi_a(\log x_1+c_1)+\#\Phi_b\frac{\log x-\log x_1}{\varphi(q_0)}\Bigr).
\]
On the other hand \(\sum_{\tau\in\Phi}\log\kappa(\tau)=f(\log a-\log x_1)-\#\Phi_b(\log x-\log x_1)\), so \(\log(a/\bar\kappa)=\log x_1+\#\Phi_b(\log x-\log x_1)/f\). Since \(f=\#\Phi_a\varphi(q_0)\), the expected value \(\#\Phi_a\,s_{\mathrm{main}}=\#\Phi_a\,a(\log(a/\bar\kappa)+c_1)\) is exactly the second bracket. Subtracting gives the claim. \(\blacksquare\)

The main terms \(\log x\), \(\log x_1\) and \(c_1\) of the prime sums are thus removed by the choice of \(s_{\mathrm{main}}\), and what is left is the remainders themselves.

**Proposition 3.** \(R_{q_0}(x)\le\dfrac{\varphi(q_0)\log^6b}{m}+|R_{q_0}(x_1)|+\log b\cdot|R_1(x_1)|\).

*Proof.* By Proposition 2,
\[
R_{q_0}(x)=\frac{\mathrm{rem}}{a\,\#\Phi_b}+R_{q_0}(x_1)-\frac{\#\Phi_a}{\#\Phi_b}R_1(x_1).
\]
By the main inequality, \(\mathrm{rem}/(a\#\Phi_b)\le f\log^5b/(m\,\#\Phi_b)=\varphi(q_0)\log^5b\cdot\#\Phi_a/(m\,\#\Phi_b)\), and \(\#\Phi_a\le\#\Phi_b\log b\). \(\blacksquare\)

## The far cut-off

**Theorem 4 (prime number theorem for the remainders).** Let \(d\) be an odd prime not dividing \(q\). For every integer \(B\ge0\), \(|R_q(y)|\le(\log y)^{-B}\) for all sufficiently large \(y\). In particular \(R_q(y)\to0\).

This is the prime number theorem for the characters modulo \(q\) and \(qd\), with the classical error term, in the smoothed form of the remainder. It follows from the transform of \(R_q\) ([[one-sided-criterion]], Lemma 5), the zero-free region \(\operatorname{Re}s\ge1-(\log|s|)^{-25}\) for the functions \(E_\chi\), with the bound \(|E'_\chi/E_\chi|\le2(\log|s|)^{25}\) there, and a Tauberian theorem for functions that vary slowly; the remainder does, because \(|R_q(z)-R_q(y)|\le13(z-y)/y\) for \(1\le y\le z\). The zero-free region is classical ([[zero-free-region-dirichlet]], [[pnt-arithmetic-progressions]]); the exponents \(25\) are convenient, not optimal.

The slow variation also passes from integers to real arguments: \(R_q(y)\le R_q(\lfloor y\rfloor)+26/y\) for \(y\ge2\).

## Proof of the theorem

It suffices to prove the bound with \(7\eta\) in place of \(\varepsilon\), for \(0<\eta<1/100\). Let \(x\) be a large integer. Admissible data exist with
\[
m\ge\sqrt x,\qquad\log b\le2x^{\eta},\qquad\log x_1\ge x^{\eta/12}
\]
([[existence-of-data]]). By Theorem 4 with \(B\ge24/\eta\), both \(|R_{q_0}(x_1)|\) and \(|R_1(x_1)|\) are at most \((\log x_1)^{-B}\le x^{-2}\) when \(x\) is large. Proposition 3 gives
\[
R_{q_0}(x)\le\varphi(q_0)\frac{(2x^{\eta})^6}{\sqrt x}+x^{-2}+2x^{\eta}x^{-2}\le\bigl(64\varphi(q_0)+3\bigr)\,x^{-1/2+6\eta}.
\]
For real \(y\ge2\), \(R_{q_0}(y)\le R_{q_0}(\lfloor y\rfloor)+26/y\) and \(\lfloor y\rfloor^{-1/2+6\eta}\le2y^{-1/2+6\eta}\). Hence \(R_{q_0}(y)\le(128\varphi(q_0)+32)\,y^{-1/2+6\eta}\le y^{-1/2+7\eta}\) for large \(y\). \(\blacksquare\)

## Where the exponent comes from

In Proposition 3 the right side is \(\log^6b/m\) up to terms that the prime number theorem makes negligible. The factor \(\log^6b\le64x^{6\eta}\) is the whole cost of the construction, after the main amount has cancelled: \(\log^5b\) from the main inequality and one more \(\log b\) from the ratio \(\#\Phi_a/\#\Phi_b\) of the two sets of places. The factor \(1/m\) is the gain: the remainder enters the upper bound of Theorem A once for each of the \(m\) lifts. With \(m\ge\sqrt x\) the bound is \(x^{-1/2+6\eta}\).

Why \(m\) is about \(\sqrt x\) and not larger is a constraint on the admissible data, which fix \(m\in[\sqrt x,2\sqrt x]\) from the start. Three inequalities of the proof involve \(m^2\):

1. the cost of one lift in Theorem C: \(3m^2\le x\log^2b\);
2. the denominators of the twists in Theorem C: \(m^2\le x\log^2b/C\), with \(C=4\cdot10^6e^{180}\);
3. the loss at the level \(N\) in Theorem A, where \(\log N\ge m\log b\): \(m^2\le2x\log b\log x_1\).

For the data of [[existence-of-data]], \(\log x_1\le(\log b)^{1/6}\).

**Proposition 5 (the size of \(m\)).** Let \(m=x^{1/2+\theta}\) with \(\theta\ge0\), and suppose that inequalities 1–3 hold and that \(\log x_1\le(\log b)^{1/6}\). Then \(\log b\ge\sqrt3\,x^{\theta}\) and \(\log b\ge(x^{2\theta}/2)^{6/7}\), and the main term of Proposition 3 satisfies
\[
\frac{\varphi(q_0)\log^6b}{m}\ge27\,\varphi(q_0)\,x^{-1/2+5\theta}.
\]
In particular, taking \(m\) larger than \(\sqrt x\) by a power \(x^{\theta}\) makes the bound of Proposition 3 worse by at least \(x^{5\theta}\).

*Proof.* Inequality 1 gives \(\log^2b\ge3m^2/x=3x^{2\theta}\), so \(\log b\ge\sqrt3\,x^{\theta}\). Inequality 3 and \(\log x_1\le(\log b)^{1/6}\) give \((\log b)^{7/6}\ge m^2/(2x)=x^{2\theta}/2\). By the first bound, \(\log^6b/m\ge27x^{6\theta}/x^{1/2+\theta}=27x^{-1/2+5\theta}\). ∎

In terms of the parameter \(\eta\) of the data (\(\log b\approx x^{\eta}\)), inequalities 1, 2 and 3 require \(\eta\ge\theta\), \(\eta\ge\theta\) and \(\eta\ge12\theta/7\), and the exponent \(-\tfrac12-\theta+6\eta\) of the bound is at least \(-\tfrac12+5\theta\). These three inequalities are necessary for this proof only; they do not show that no other construction could use a larger \(m\).

The condition \(2m^2t\,x_1\le b\), where \(t=5r\), keeps the cost of the scalars that complete a basis in Theorem C at \(b\). It is also quadratic in \(m\), but it is not the limiting one: \(b\) is far larger than \(t\,x_1\) times any power of \(x\). The details, with the declarations, are in the section “Why \(m\) is about \(\sqrt x\)” of [[sizes-of-data]].

## Sources

- Lean: `New.Data.totalRemainder_eq` (Proposition 2), `New.Data.primeRemainder_le` (Proposition 3), `New.eventually_abs_primeRemainder_le` (Theorem 4), `New.eventually_exists_data` (the data), `New.eventually_primeRemainder_natCast_le` (the bound at integers, with the constant \(64\varphi(q_0)+3\)), `New.eventually_primeRemainder_le_rpow` (the theorem). The condition \(2m^2t\,x_1\le b\) is `h_cost` in `New.Data.integral_forms_long`. Statements and constants were compared with these declarations at commit `72fead10`.
- Liu, *The Rhythm of Primes*, §6 (Theorems 6.4–6.6) and §9.1–9.4 (Lemma 9.1, Propositions 9.2 and 9.5, Theorem 9.6); the proofs above follow it. Rubinstein, *An outline of the shortened proof*, Steps 9–10, for the two cut-offs.
- Montgomery–Vaughan 2007, Corollary 11.19 (the prime number theorem in progressions with the classical error term).
