## Definition

A complex number \(x\) is an **algebraic integer** if it is a root of a monic polynomial with integer coefficients. The **ring of integers** \(\mathcal O_K\) of a number field \(K\) ([[number-field]]) is the set of algebraic integers in \(K\).

Proposition 1. (a) \(x\) is an algebraic integer if and only if \(\mathbb Z[x]\) is a finitely generated \(\mathbb Z\)-module; hence sums and products of algebraic integers are algebraic integers, and \(\mathcal O_K\) is a ring. (b) For every \(x\in K\) there is a positive integer \(m\) with \(mx\in\mathcal O_K\), and \(\mathcal O_K\cap\mathbb Q=\mathbb Z\). (c) \(\mathcal O_K\) is a free \(\mathbb Z\)-module of rank \(n_K\); a \(\mathbb Z\)-basis of it is an **integral basis**.

An integral domain \(R\) is a **Dedekind domain** if it is Noetherian, integrally closed in its field of fractions, and every non-zero prime ideal is maximal.

Theorem 2. \(\mathcal O_K\) is a Dedekind domain. In a Dedekind domain every non-zero ideal is a product of prime ideals in a unique way, and the fractional ideals (non-zero finitely generated \(R\)-submodules of the field of fractions) form, under multiplication, the free abelian group on the non-zero prime ideals.

This gives the local language used later. Every non-zero prime ideal \(\mathfrak p\) lies over a unique prime number \(p\) (\(\mathfrak p\cap\mathbb Z=p\mathbb Z\)), and the residue field \(\mathcal O_K/\mathfrak p\) is finite with \(N(\mathfrak p)=p^{f}\) elements. In general the **norm** \(N(\mathfrak a)=\#(\mathcal O_K/\mathfrak a)\) of a non-zero ideal is multiplicative, and \(N(x\mathcal O_K)=|N_{K/\mathbb Q}(x)|\). The valuation \(v_{\mathfrak p}(x)\) is the exponent of \(\mathfrak p\) in the factorisation of \(x\mathcal O_K\), and the normalised \(\mathfrak p\)-adic absolute value is \(|x|_{\mathfrak p}=N(\mathfrak p)^{-v_{\mathfrak p}(x)}\).

Finitely generated torsion-free \(\mathcal O_K\)-modules are projective, and such a module of rank \(r\) is isomorphic to \(\mathcal O_K^{\,r-1}\oplus\mathfrak a\) for a fractional ideal \(\mathfrak a\), whose class in the ideal class group ([[adeles-ideles]]) determines the module up to isomorphism (Steinitz's theorem). So when the class number exceeds \(1\), projective \(\mathcal O_K\)-modules need not be free.

## Proof

(c): By (b) we may choose a \(\mathbb Q\)-basis \(\omega_1,\dots,\omega_n\) of \(K\) inside \(\mathcal O_K\). The trace form \((x,y)\mapsto\operatorname{Tr}_{K/\mathbb Q}(xy)\) is non-degenerate on \(K\) (\(\operatorname{Tr}(x\cdot x^{-1})=n\neq0\)); let \(\omega_i^*\) be the dual basis. If \(x\in\mathcal O_K\), then \(x\omega_i\) is an algebraic integer, its trace is a sum of algebraic integers (proposition (a) of [[number-field]]) and a rational number, hence an integer. So \(x=\sum_i\operatorname{Tr}(x\omega_i)\,\omega_i^*\in\bigoplus_i\mathbb Z\omega_i^*\). Thus \(\bigoplus\mathbb Z\omega_i\subset\mathcal O_K\subset\bigoplus\mathbb Z\omega_i^*\); a subgroup of a free abelian group of rank \(n\) is free of rank at most \(n\), and this one contains a subgroup of rank \(n\), so its rank is exactly \(n\).

First half of Theorem 2: by (c) every ideal of \(\mathcal O_K\) is finitely generated, so \(\mathcal O_K\) is Noetherian. If \(x\in K\) is integral over \(\mathcal O_K\), it is integral over \(\mathbb Z\) by transitivity of integrality, so \(x\in\mathcal O_K\). A non-zero prime ideal \(\mathfrak p\) contains a non-zero integer (the norm of any non-zero element), so \(\mathcal O_K/\mathfrak p\) is a finite integral domain, hence a field. Unique factorisation of ideals is the general theorem on Dedekind domains; for its proof see the textbooks listed in the sources. ∎

## Example

\(K=\mathbb Q(\sqrt{-5})\), \(\mathcal O_K=\mathbb Z[\sqrt{-5}]\) ([[quadratic-fields]]). The norm of \(a+b\sqrt{-5}\) is \(a^2+5b^2\), which never equals \(2\) or \(3\). So the four factors (of norms \(4,9,6,6\)) in
\[
6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5})
\]
are irreducible and pairwise non-associate: factorisation of elements is not unique. Factorisation of ideals is. Put
\[
\mathfrak p_2=(2,1+\sqrt{-5}),\qquad\mathfrak p_3=(3,1+\sqrt{-5}),\qquad\mathfrak p_3'=(3,1-\sqrt{-5}),
\]
of norms \(2,3,3\). Directly, \(\mathfrak p_2^2\) contains \(4\) and \((2+2\sqrt{-5})-(-4+2\sqrt{-5})=6\), hence \(2\), and all its generators are divisible by \(2\), so \(\mathfrak p_2^2=(2)\); likewise \((3)=\mathfrak p_3\mathfrak p_3'\). The element \(1+\sqrt{-5}\) lies in \(\mathfrak p_2\cap\mathfrak p_3=\mathfrak p_2\mathfrak p_3\), and both have norm \(6\), so \((1+\sqrt{-5})=\mathfrak p_2\mathfrak p_3\); similarly \((1-\sqrt{-5})=\mathfrak p_2\mathfrak p_3'\). Both factorisations refine to \((6)=\mathfrak p_2^2\mathfrak p_3\mathfrak p_3'\).

\(\mathfrak p_2\) is not principal (no element has norm \(2\)), so it is a projective \(\mathcal O_K\)-module of rank \(1\) that is not free. On the other hand, by Steinitz's theorem \(\mathfrak p_2\oplus\mathfrak p_2\cong\mathcal O_K\oplus\mathfrak p_2^2=\mathcal O_K\oplus(2)\cong\mathcal O_K^2\) is free.

## Role in this problem

The main line uses rings of integers in three places. The first is generators: \(\mathcal O_K=\mathbb Z\bigl[\tfrac{1+\sqrt{-d}}2\bigr]\) and \(\mathcal O_E=\mathcal O_K[\zeta]=\mathbb Z\bigl[\tfrac{1+\sqrt{-d}}2,\zeta\bigr]\). So a homomorphism from \(\mathcal O_E\) to a ring of odd characteristic \(p\) is determined by the images of \(\zeta\) and \(\sqrt{-d}\), and the decomposition of primes in \(E\) and the Frobenius elements are computed from this ([[prime-decomposition-e]]). The second is unique factorisation of ideals and the finiteness of the class group: the primes \(p_i\equiv1\pmod{q_2^2}\) of the data split in \(K\), \(p_i\mathcal O_K=I_i\bar I_i\); among \(h_K+1\) such primes two of the \(I_i,I_j\) lie in the same class, so \(I_i\bar I_j\) is principal, and its generator \(\bar\pi_M\) satisfies \(\pi_M\bar\pi_M=p_ip_j\), which is \(M=p_0p_1\) ([[existence-of-data]]). The third is integrality: a linearly independent family with coordinates in the ring of integers has index \(0\), its Gram determinant is a nonzero algebraic integer, and its norm has absolute value at least \(1\) ([[gram-determinant-squeeze]]). The formalised version of the proof reads integrality not at prime ideals but under isomorphisms \(\iota\colon\mathbb C\simeq\overline{\mathbb Q}_\ell\), with the valuation ring of \(\iota\) in place of \(\mathcal O_{\mathfrak p}\) ([[product-formula]]).

## Sources

- Neukirch 1999; Samuel 1970 (rings of integers, Dedekind domains, unique factorisation of ideals, Steinitz's theorem).
- Mathlib: `NumberField.RingOfIntegers`, `IsDedekindDomain`, `Ideal.absNorm`, `NumberField.classNumber`.
- Lean, compared at commit `72fead10`: `New.QuadField.different_eq_span_and_adjoin_betaK` (\(\mathcal O_K=\mathbb Z[\tfrac{1+\sqrt{-d}}2]\), in `Lib/General/NumberTheory/ImaginaryQuadraticField.lean`); `New.Parameters.differentIdeal_eq_span_and_adjoin_eq_top` and `New.Parameters.adjoin_betaKInE_zetaInt_eq_top` (\(\mathcal O_E=\mathcal O_K[\zeta]=\mathbb Z[\beta_K,\zeta]\)), `New.Parameters.ringHom_ext_zetaInt_betaKInE`, in `New/Derivatives/Field/PrimeDecomposition.lean`; `New.Parameters.exists_prime_pair_norm` and `New.exists_ne_isPrincipal_mul` (the pigeonhole argument on classes, in `New/Reduction/Data/Existence.lean`).
- Liu, *The Rhythm of Primes*, §8.5, Lemma 8.12, p. 33; §10.1, Proposition 10.1, p. 40; §10.2, Lemma 10.4, p. 41.
