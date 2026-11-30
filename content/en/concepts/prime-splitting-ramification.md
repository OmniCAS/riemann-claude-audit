## Content

Let \(K\) be a number field of degree \(n\) and \(p\) a prime. In the Dedekind domain \(\mathcal O_K\) ([[ring-of-integers]])
\[
p\mathcal O_K=\mathfrak p_1^{e_1}\cdots\mathfrak p_g^{e_g},
\]
with the \(\mathfrak p_i\) distinct. The exponent \(e_i\) is the **ramification index** of \(\mathfrak p_i\) and \(f_i=[\mathcal O_K/\mathfrak p_i:\mathbb F_p]\) its **residue degree**, so that \(N(\mathfrak p_i)=p^{f_i}\). The prime \(p\) **ramifies** in \(K\) if some \(e_i>1\); it **splits completely** if \(g=n\) (then all \(e_i=f_i=1\)); it is **inert** if \(p\mathcal O_K\) is itself prime (\(g=1\), \(e_1=1\), \(f_1=n\)). By Dedekind's theorem the ramified primes are exactly the prime factors of the discriminant \(d_K\), so there are finitely many ([[discriminant-different]]).

Proposition. (a) \(\sum_{i=1}^ge_if_i=n\).

(b) If \(K/\mathbb Q\) is Galois, then \(\operatorname{Gal}(K/\mathbb Q)\) acts transitively on \(\mathfrak p_1,\dots,\mathfrak p_g\); hence all \(e_i\) are equal and all \(f_i\) are equal, say to \(e\) and \(f\), and \(efg=n\).

(c) (Dedekind–Kummer) Suppose \(\mathcal O_K=\mathbb Z[\alpha]\) (or just \(p\nmid[\mathcal O_K:\mathbb Z[\alpha]]\)), and let the minimal polynomial \(h\) of \(\alpha\) factor modulo \(p\) as \(\bar h=\prod_i\bar h_i^{e_i}\), with distinct monic irreducible \(\bar h_i\) and integer lifts \(h_i\). Then the \(\mathfrak p_i=(p,h_i(\alpha))\) are distinct, \(p\mathcal O_K=\prod\mathfrak p_i^{e_i}\) and \(f_i=\deg\bar h_i\).

## Proof

(a): The norm of ideals is multiplicative, \(N(p\mathcal O_K)=\#(\mathcal O_K/p\mathcal O_K)=p^n\), and the right side is \(\prod_iN(\mathfrak p_i)^{e_i}=p^{\sum e_if_i}\).

(b): Let \(\mathfrak q\) be a prime over \(p\) that is not any \(\sigma(\mathfrak p_1)\). By the Chinese remainder theorem take \(x\in\mathcal O_K\) with \(x\in\mathfrak q\) and \(x\equiv1\) modulo every \(\sigma(\mathfrak p_1)\). Then \(N_{K/\mathbb Q}(x)=\prod_\sigma\sigma(x)\) lies in \(\mathfrak q\cap\mathbb Z=p\mathbb Z\subset\mathfrak p_1\), so some \(\sigma(x)\in\mathfrak p_1\), that is \(x\in\sigma^{-1}(\mathfrak p_1)\), contradicting the choice of \(x\). Since \(\sigma\) preserves \(p\mathcal O_K\), it carries the exponent and the residue field of \(\mathfrak p_i\) to \(\sigma(\mathfrak p_i)\); with (a) this gives \(efg=n\). For the proof of (c) see the textbooks in the sources. ∎

## Examples

\(K=\mathbb Q(\sqrt{-23})\), \(\mathcal O_K=\mathbb Z[\alpha]\) with \(\alpha^2-\alpha+6=0\) ([[quadratic-fields]]). Modulo \(2\), \(x^2+x=x(x+1)\), so \(2=\mathfrak p\bar{\mathfrak p}\) splits, with \(\mathfrak p=(2,\alpha)\); modulo \(3\), \(x^2-x=x(x-1)\), and \(3\) splits as well. Modulo \(5\), \(x^2-x+1\) has discriminant \(-3\equiv2\), a non-square, so the polynomial is irreducible, \(5\) is inert and \(\mathcal O_K/5\mathcal O_K\cong\mathbb F_{25}\). Modulo \(23\), \(x^2-x+6\equiv(x-12)^2\) (since \(144=6\cdot23+6\)), and \(23=\mathfrak p_{23}^2\) ramifies. All of this is read off from \(\chi_{-23}(p)\) ([[quadratic-character-field]]).

A Galois example: \(K=\mathbb Q(\sqrt{-3},\sqrt{-23})\), \(n=4\), with the three quadratic subfields \(\mathbb Q(\sqrt{-3})\), \(\mathbb Q(\sqrt{-23})\), \(\mathbb Q(\sqrt{69})\). The prime \(13\) splits in all three, so \(e=f=1\), \(g=4\). The prime \(5\) is inert in \(\mathbb Q(\sqrt{-3})\) and in \(\mathbb Q(\sqrt{-23})\) and splits in \(\mathbb Q(\sqrt{69})\) (\((69/5)=(4/5)=1\)), so \(e=1\), \(f=2\), \(g=2\). The prime \(3\) ramifies in \(\mathbb Q(\sqrt{-3})\) and splits in \(\mathbb Q(\sqrt{-23})\), so \(e=2\), \(f=1\), \(g=2\). The prime \(23\) ramifies in \(\mathbb Q(\sqrt{-23})\) and is inert in \(\mathbb Q(\sqrt{-3})\) (\((-3/23)=-1\)), so \(e=2\), \(f=2\), \(g=1\). In each case \(efg=4\).

## Role in this problem

The main line applies this page to \(K=\mathbb Q(\sqrt{-d})\) and \(E=K(\zeta)\). In \(K\), an odd prime \(p\neq d\) splits or is inert according as \((p/d)=1\) or \(-1\), \(2\) splits and \(d\) ramifies; the residue field of an inert prime is \(\mathbb F_{p^2}\). The weight \(1-\chi_K(p^i)\) of the prime sums is \(2\) when \(p\) is inert and \(i\) odd, \(1\) when \(p=d\), and \(0\) otherwise: only the non-split primes (that is, the inert primes and \(d\)) count ([[quadratic-fields]], [[total-remainder]]). In the Galois extension \(E/\mathbb Q\), primes not dividing \(q_1d\) are unramified, and by Proposition (b) the number of primes above such a prime times the residue degree is \([E:\mathbb Q]\), the residue degree being the order of the Frobenius element; for an inert prime \(p\) the residue field has \(p^{\operatorname{lcm}(o,2)}\) elements, where \(o\) is the order of \(-p\) in \((\mathbb Z/q_1)^\times\) ([[decomposition-inertia-groups]], [[prime-decomposition-e]]). The primes \(p_0,p_1,N\equiv1\pmod{q_2^2}\) of the data are \(\equiv1\pmod{q_1d}\) and split completely in \(E\); of the \(2f\) primes above \(p_i\), exactly half contain \(\pi_M\), and these are the chosen places ([[chosen-places]]). The divisibility of the composite lift at the non-split primes is obtained at the primes above them ([[valuation-non-split]]).

## Sources

- Neukirch 1999; Marcus 1977 (ramification index and residue degree, \(\sum e_if_i=n\), transitivity in the Galois case, the Dedekind–Kummer theorem).
- Mathlib: `Ideal.sum_ramification_inertia`, `Ideal.ramificationIdx`, `Ideal.inertiaDeg`.
- Lean, compared at commit `72fead10`: `New.FinPlace.q_eq_pow_inertiaDeg`, `New.QuadField.span_eq_or_exists_span_eq_mul` and `New.QuadField.prime_inert_or_eq_mul` (in \(K\), \(p\) is inert or a product of two primes of degree \(1\)), in `Lib/General/NumberTheory/ImaginaryQuadraticField.lean`; `New.Parameters.exists_gal_smul_mem_iff` (\(\operatorname{Gal}(E/\mathbb Q)\) is transitive on the primes above \(p\)), `New.Parameters.exists_smul_eq_or_star`, `New.Parameters.q_eq_pow_orderOf_frobElem`, `New.Parameters.intValuation_natCast_eq_exp_neg_one`, `New.Parameters.q_eq_pow_lcm_of_inert`, in `New/Derivatives/Field/PrimeDecomposition.lean`; `New.Parameters.q_eq_of_modEq_one` and `New.Parameters.nonempty_infinitePlace_equiv_finPlace` (in `New/Derivatives/Field/WeilData.lean`); `New.Data.IsChosen` (in `New/Derivatives/Field/ChosenPlaces.lean`).
- Liu, *The Rhythm of Primes*, §10.2, Proposition 10.5, Corollary 10.6 and Proposition 10.7, p. 42; §10.4, Lemma 10.13, p. 44.
