## Which functions are controlled by the zeros of a number field?

After the [assembly argument](#/openai/assembly), Theorem 1.1 places every zero of every number field's Dedekind zeta function in the open strip \(0<\Re s<1\) on the critical line. [Corollary 1.2](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L103-L122) then brings in two families of functions. Finite-order Hecke \(L\)-functions are holomorphic in the open strip and all their zeros there lie on the line. For Artin \(L\)-functions, all **zeros and poles** in the strip lie on the line. Why mention poles in the second statement?

## Reading a Dirichlet character from the Gaussian integers

Take \(K=\mathbb Q(i)\). The character \(\chi_{-4}\) modulo 4 is zero on even integers, 1 on integers congruent to 1 modulo 4, and \(-1\) on those congruent to 3. Put \(u=p^{-s}\). Multiplying the local factors of \(\zeta(s)\) and \(L(s,\chi_{-4})\) at \(p\) gives

\[
 \frac1{(1-u)(1-\chi_{-4}(p)u)}
 =
 \begin{cases}
 (1-u)^{-1} & p=2,\\
 (1-u)^{-2} & p\equiv1\pmod4,\\
 (1-u^2)^{-1} & p\equiv3\pmod4.
 \end{cases}
\]

The three rows correspond to ramified, split and inert primes. At \(p=3\), for instance, the linear terms in \(u\) cancel, leaving a prime ideal of norm 9. Multiply first for \(\Re s>1\), then continue meromorphically to obtain

\[
 \zeta_{\mathbb Q(i)}(s)=\zeta(s)L(s,\chi_{-4}).
\]

Both functions on the right are holomorphic in the open strip. So every zero of \(L(s,\chi_{-4})\) there is a zero of the left side. The point is that **there is no pole to cancel a zero**.

The [proof of the corollary](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L11456-L11473) generalizes this reasoning to any number field \(k\). Class field theory realizes a finite-order Hecke character as a character of a finite abelian extension \(K/k\). The function \(\zeta_K\) factors into primitive Hecke \(L\)-functions. Each factor is holomorphic in the open strip, so the argument still works.

## Controlling cancellation in a nonabelian extension

For a general finite Galois extension \(K/k\), the group \(G\) may be nonabelian. Brauer induction expresses the Artin \(L\)-function of a finite-dimensional complex representation as a product of integral powers of Hecke functions over intermediate fields. Some exponents may be negative. A denominator zero can then produce a pole.

[Proposition 3.4](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1720-L1763) provides finer control. Fix \(\rho\) in the open strip and put \(m=\operatorname{ord}_\rho\zeta_K\). For each irreducible character write \(n_\psi=\operatorname{ord}_\rho L(s,\psi,K/k)\). Zeros have positive order and poles negative order. Combine these integers into the virtual character \(\Theta=\sum_\psi n_\psi\psi\).

For each \(g\in G\), restrict to the cyclic group \(\langle g\rangle\). By Frobenius reciprocity and compatibility with induction, the resulting multiplicities are orders of vanishing of the corresponding Hecke functions for this cyclic extension. They are nonnegative and sum to \(m\). The one-dimensional characters of a cyclic group have absolute value 1, so \(|\Theta(g)|\le m\). Character orthogonality now gives

\[
 \sum_\psi n_\psi^2
 =\frac1{|G|}\sum_{g\in G}|\Theta(g)|^2
 \le m^2.
\]

The [chapter on zeros](#/openai/zeros) used this same inequality to transfer a counterexample. Reading it in the other direction gives three cases.

- **Off the critical line.** Theorem 1.1 gives \(m=0\), hence every \(n_\psi\) vanishes. All Artin functions of this extension are therefore holomorphic and nonzero at that point.
- **A simple zero of the top field's zeta function.** With \(m=1\), at most one coefficient can be \(\pm1\). Since \(\Theta(1)=1\), that coefficient must be \(+1\) and its representation one-dimensional. This also excludes poles.
- **A multiple zero of the top field's zeta function.** The sum of squares bound alone cannot force all coefficients to be nonnegative. This leaves a possibility open without providing any example of a pole.

Try the smallest nonabelian group, \(S_3\). The trivial, sign and standard representations have dimensions \(1,1,2\). Each occurs in the regular representation with multiplicity equal to its dimension. Looking only at the product would give

\[
 m=n_{\rm triv}+n_{\rm sgn}+2n_{\rm std}.
\]

Imagine the orders were \(0,2,-1\) respectively. The linear relation would allow the right side to be zero. But the sum of squares would be 5, exceeding the upper bound \(0^2\). This hypothetical example shows how the extra constraints from cyclic subgroups rule out seemingly possible cancellation.

## Three conditions to check in Lean

The [definition of a Hecke character](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/ComparatorChallenges/HeckeArtin.lean#L33-L62) requires a continuous multiplicative character of the idèle group that is trivial on principal idèles. A single positive integer \(N\) must make the \(N\)-th power of every character value equal to 1. This excludes characters of infinite order.

The [Dirichlet statement](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/ComparatorChallenges/ExtendedRiemannHypothesis.lean#L67-L85) covers every positive modulus and every **primitive** character. It asserts real part \(1/2\) for zeros after the trivial ones have been excluded. For modulus 1 the excluded integers are the negative even ones. Odd characters exclude negative odd integers. The remaining primitive even characters exclude nonpositive even integers including 0. This statement quantifies directly over all complex points.

The [Hecke statement](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/ComparatorChallenges/HeckeArtin.lean#L64-L69) and [Artin statement](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/ComparatorChallenges/HeckeArtin.lean#L79-L108) both allow the omission of any finite set \(S\) of Euler factors. Omitting a factor multiplies the function by its local denominator. For Artin functions this denominator is a determinant on the inertia-invariant subspace. It splits into factors \(1-\omega(Nv)^{-s}\) with \(\omega\) a root of unity. These can vanish only on \(\Re s=0\). Both statements require [analyticity and nonvanishing off the line in the strip](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/ComparatorChallenges/HeckeArtin.lean#L18-L29). The Hecke statement additionally requires holomorphy throughout the open strip.

Return to the character modulo 4 at the start. Inducing it to modulus 12 forces its value on all multiples of 3 to be zero, removing the Euler factor at 3. The new function satisfies

\[
 L(s,\chi_{12}^{\rm ind})=(1+3^{-s})L(s,\chi_{-4}).
\]

Here \(\chi_{12}^{\rm ind}\) denotes specifically the character induced by \(\chi_{-4}\). At \(s=i\pi/\log3\) the parenthesis vanishes. This extra zero is on the boundary of the open strip. Thus a statement over the entire complex plane that excludes only the trivial zeros listed above needs the primitivity assumption.

## A consequence for primes

Substituting the zero locations into the [explicit formula in Section 3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1832-L1872) gives a concrete estimate. Fix a smooth weight \(W\) supported in \([0,\log 2]\). For \(a=1,3\), as \(X\to\infty\),

\[
 \sum_{p\equiv a\ (4)}
 \frac{\log p}{p}W\!\left(\log\frac pX\right)
 =\frac12\int_{\mathbb R}W(u)\,du+O_W(X^{-1/2}).
\]

In the Gaussian field, each residue class corresponds to a [Frobenius class](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1780-L1805). Set \(t=\log X\). Each zero term contains \(X^{\rho-1}\), of absolute value \(X^{-1/2}\), and the fixed smooth weight gives an absolutely convergent zero sum. Removing prime powers fits within the same error. Chebyshev's estimate \(\sum_{p\le y}\log p=O(y)\) controls the squares. For \(X\le p^2\le2X\) the denominator is at least \(X\), while the numerators sum to \(O(\sqrt X)\). For powers of exponent at least three, \(p\le(2X)^{1/3}\) and there are at most \(O(\log X)\) exponents. Hence the higher powers together contribute \(O_W(X^{-2/3}\log X)\).

This weighted estimate has fixed modulus 4 and a fixed smooth weight. A sharp cutoff or a modulus growing with \(X\) would require new error estimates. This example is a deduction from the paper. The next chapter lets you [check the actual Lean statements](#/openai/lean) individually.
