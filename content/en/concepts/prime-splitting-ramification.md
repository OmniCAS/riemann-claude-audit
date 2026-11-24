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

The divisibility of the route lives at the primes \(p\) inert in \(\mathbb Q(\sqrt{-d})\): \(p\mathcal O_K\) is prime, the residue field is \(\mathbb F_{p^2}\), and complex conjugation induces \(x\mapsto x^p\) on it. The credit \(ap/(p^2-1)\) of an inert prime at weight \(a\) comes from this ([[inert-prime-credit]], [[formal-groups-height]]). The only prime ramified in \(\mathbb Q(\sqrt{-d})\) is \(d\) (since \(-d\equiv1\pmod4\), the prime \(2\) is unramified), and it contributes a separate term \(\log d\sum_i(a/d^i-w)_+\) to [[inert-prime-identity|the inert-prime identity]]; split primes have coefficient zero. In a Galois number field such as the host field, by part (b) and the next page, the splitting of an unramified prime depends only on the order of its Frobenius element ([[decomposition-inertia-groups]]). The finite places of the accounting are these prime ideals, and the divisibility at a prime \(\mathfrak P\) enters degrees with the weight \(\log N(\mathfrak P)=f\log p\) ([[arakelov-degree]]).

## Sources

- Neukirch 1999; Marcus 1977 (ramification indices and residue degrees, \(\sum e_if_i=n\), transitivity in the Galois case, the Dedekind–Kummer theorem).
- Mathlib: `Ideal.sum_ramification_inertia`, `Ideal.ramificationIdx`, `Ideal.inertiaDeg`.
- alpoge-lean-archive: `src/Formalism/LocalRingCardinality/DataHost.lean` (`primeClass`: primes classified as split or inert in \(\mathbb Q(\sqrt{-d})\) or as ramified primes of the host field).
