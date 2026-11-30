## Definition

Let \(\omega_1,\dots,\omega_n\) be an integral basis of the number field \(K\) ([[ring-of-integers]]) and \(\sigma_1,\dots,\sigma_n\) its embeddings. The **discriminant** of \(K\) is
\[
d_K=\det\bigl(\operatorname{Tr}_{K/\mathbb Q}(\omega_i\omega_j)\bigr)_{i,j}=\det\bigl(\sigma_j(\omega_i)\bigr)_{i,j}^{\,2}.
\]
Two integral bases differ by a matrix in \(\mathrm{GL}_n(\mathbb Z)\), of determinant \(\pm1\), so \(d_K\) does not depend on the choice. It is a non-zero integer of sign \((-1)^{r_2}\).

The dual of \(\mathcal O_K\) under the trace form,
\[
\mathfrak D_K^{-1}=\{x\in K:\operatorname{Tr}_{K/\mathbb Q}(x\mathcal O_K)\subset\mathbb Z\},
\]
is a fractional ideal containing \(\mathcal O_K\), the **inverse different**; its inverse \(\mathfrak D_K\) is an integral ideal, the **different**. For an extension \(L/K\) of number fields the relative inverse different is \(\mathfrak D_{L/K}^{-1}=\{x\in L:\operatorname{Tr}_{L/K}(x\mathcal O_L)\subset\mathcal O_K\}\), and the relative discriminant is \(\mathfrak d_{L/K}=N_{L/K}(\mathfrak D_{L/K})\). Differents are transitive: for \(M\supset L\supset K\), \(\mathfrak D_{M/K}=\mathfrak D_{M/L}\,\mathfrak D_{L/K}\mathcal O_M\). The **root discriminant** of \(K\) is \(\mathrm{rd}_K=|d_K|^{1/n_K}\).

Theorem. (a) \(N(\mathfrak D_K)=|d_K|\).

(b) (Dedekind) A prime \(p\) divides \(d_K\) if and only if \(p\) ramifies in \(K\), that is, some \(e_{\mathfrak p}>1\) in \(p\mathcal O_K=\prod\mathfrak p^{e_{\mathfrak p}}\). More precisely, \(\mathfrak p\mid\mathfrak D_K\) if and only if \(e_{\mathfrak p}>1\); then \(v_{\mathfrak p}(\mathfrak D_K)\ge e_{\mathfrak p}-1\), with equality if and only if \(p\nmid e_{\mathfrak p}\) (tame ramification).

(c) In the Minkowski space \(\mathbb R^{r_1}\times\mathbb C^{r_2}\) ([[number-field]]) with the usual Lebesgue measure (\(\mathbb C=\mathbb R^2\)), the covolume of \(\mathcal O_K\) is \(2^{-r_2}\sqrt{|d_K|}\); with the trace metric \(\|x\|^2=\sum_\sigma|\sigma(x)|^2\) it is \(\sqrt{|d_K|}\). A fractional ideal \(\mathfrak a\) has \(N(\mathfrak a)\) times the covolume of \(\mathcal O_K\).

(d) For an extension \(L/K\), \(|d_L|=|d_K|^{[L:K]}\,N_{K/\mathbb Q}(\mathfrak d_{L/K})\); equivalently
\[
\log\mathrm{rd}_L=\log\mathrm{rd}_K+\frac{1}{[L:\mathbb Q]}\log N_{L/\mathbb Q}(\mathfrak D_{L/K}).
\]

## Proof

(a): If \(\omega_i^*\) is the basis dual to \(\omega_i\) under the trace form, then \(\mathfrak D_K^{-1}=\bigoplus\mathbb Z\omega_i^*\) and \(\omega_i=\sum_j\operatorname{Tr}(\omega_i\omega_j)\,\omega_j^*\). So \([\mathfrak D_K^{-1}:\mathcal O_K]=|d_K|\). On the other hand \([\mathfrak a^{-1}:\mathcal O_K]=[\mathcal O_K:\mathfrak a]=N(\mathfrak a)\) for an integral ideal \(\mathfrak a\).

First sentence of (b): reducing an integral basis modulo \(p\), \(d_K\bmod p\) is the discriminant of the trace form of the \(\mathbb F_p\)-algebra \(A=\mathcal O_K/p\mathcal O_K\), and \(A\cong\prod_{\mathfrak p\mid p}\mathcal O_K/\mathfrak p^{e_{\mathfrak p}}\). If some \(e_{\mathfrak p}>1\), \(A\) has a non-zero nilpotent \(u\); for every \(a\in A\), \(ua\) is nilpotent, multiplication by \(ua\) is nilpotent and has trace \(0\), so \(u\) lies in the kernel of the trace form and the discriminant vanishes. If all \(e_{\mathfrak p}=1\), \(A\) is a product of finite fields, whose extensions are separable, so the trace form is non-degenerate and the discriminant does not vanish. For the precise statement on \(v_{\mathfrak p}(\mathfrak D_K)\) see the textbooks listed in the sources.

(c): Put \(B=(\sigma_j(\omega_i))\). In the trace metric the Gram matrix of the \(\omega_i\) is \(\bigl(\sum_\sigma\sigma(\omega_i)\overline{\sigma(\omega_j)}\bigr)=BB^*\), of determinant \(|\det B|^2=|d_K|\). A pair of conjugate embeddings contributes \(2|\sigma(x)|^2\) to the trace metric, which multiplies the lengths in that complex coordinate by \(\sqrt2\); so the Lebesgue covolume is \(2^{-r_2}\) times the covolume in the trace metric. The last sentence is \([\mathcal O_K:\mathfrak a]=N(\mathfrak a)\).

(d): By transitivity \(\mathfrak D_L=\mathfrak D_{L/K}\mathfrak D_K\mathcal O_L\). Taking \(N_{L/\mathbb Q}\) and using (a), \(|d_L|=N_{L/\mathbb Q}(\mathfrak D_{L/K})\,N_{K/\mathbb Q}(\mathfrak D_K)^{[L:K]}\), and \(N_{L/\mathbb Q}(\mathfrak D_{L/K})=N_{K/\mathbb Q}(\mathfrak d_{L/K})\). Take logarithms and divide by \([L:\mathbb Q]\). ∎

## Examples

\(K=\mathbb Q(i)\) with integral basis \(1,i\). \(\operatorname{Tr}(1)=2\), \(\operatorname{Tr}(i)=0\), \(\operatorname{Tr}(i^2)=-2\), so \(d_K=\det\begin{pmatrix}2&0\\0&-2\end{pmatrix}=-4\). For \(x=a+bi\), \(\operatorname{Tr}(x)=2a\) and \(\operatorname{Tr}(xi)=-2b\), so \(\mathfrak D_K^{-1}=\tfrac12\mathbb Z[i]\) and \(\mathfrak D_K=(2)=(1+i)^2\), of norm \(4=|d_K|\). The only ramified prime is \(2=-i(1+i)^2\); \(v_{(1+i)}(\mathfrak D_K)=2>e-1=1\), wild ramification, since \(p=e=2\). A fundamental domain of \(\mathbb Z[i]\subset\mathbb C\) is the unit square, of area \(1=2^{-1}\sqrt4\).

\(K=\mathbb Q(\sqrt{-7})\), \(\mathcal O_K=\mathbb Z[\alpha]\) with \(\alpha=\tfrac{1+\sqrt{-7}}2\), \(\alpha^2=\alpha-2\). \(\operatorname{Tr}(1)=2\), \(\operatorname{Tr}(\alpha)=1\), \(\operatorname{Tr}(\alpha^2)=1-4=-3\), so \(d_K=\det\begin{pmatrix}2&1\\1&-3\end{pmatrix}=-7\), \(\mathfrak D_K=(\sqrt{-7})\), and \(7\) is tamely ramified (\(v=1=e-1\)). A fundamental domain is the parallelogram on \(1,\alpha\), of area \(\operatorname{Im}\alpha=\tfrac{\sqrt7}2=2^{-1}\sqrt7\).

A tower: \(E=\mathbb Q(\sqrt{-3},\sqrt{-7})\supset K_0=\mathbb Q(\sqrt{-7})\). The three quadratic subfields of \(E\) are \(\mathbb Q(\sqrt{-3})\), \(\mathbb Q(\sqrt{-7})\), \(\mathbb Q(\sqrt{21})\), of discriminants \(-3,-7,21\); by the conductor–discriminant formula \(d_E=(-3)(-7)(21)=441\), and \(\mathrm{rd}_E=\sqrt{21}\approx4.5826\). By (d), \(\tfrac14\log N_{E/\mathbb Q}(\mathfrak D_{E/K_0})=\log\sqrt{21}-\log\sqrt7=\tfrac12\log3\approx0.5493\), that is \(N(\mathfrak d_{E/K_0})=9\): \(E/K_0\) ramifies only above \(3\). Check: \(|d_{K_0}|^2N(\mathfrak d_{E/K_0})=49\cdot9=441\).

The field of the main line. Let \(K=\mathbb Q(\sqrt{-d})\) with \(d\equiv3\pmod4\) prime, let \(\zeta\) be a primitive root of unity of order \(q_1\) with \(d\nmid q_1\), let \(P\) be the cyclotomic polynomial of order \(q_1\), and \(E=K(\zeta)\). The different of \(E/K\) is \((P'(\zeta))\); since \(\mathbb Z[\zeta]\) is the ring of integers of \(\mathbb Q(\zeta)\), \(|N_{\mathbb Q(\zeta)/\mathbb Q}(P'(\zeta))|=|d_{\mathbb Q(\zeta)}|=q_1^{\varphi(q_1)}\prod_{p\mid q_1}p^{-\varphi(q_1)/(p-1)}\), and \([E:\mathbb Q(\zeta)]=2\). By (d),
\[
\mathrm{rd}_E=\sqrt d\cdot\mathrm{rd}_{\mathbb Q(\zeta)}=\sqrt d\cdot q_1\prod_{p\mid q_1}p^{-1/(p-1)} .
\]
For instance \(q_1=16\), \(d=7\): \(E=\mathbb Q(\sqrt{-7},\zeta_{16})\) has degree \(16\), \(\mathrm{rd}_E=\sqrt7\cdot16\cdot2^{-1}=8\sqrt7\approx21.17\), and \(|d_E|=(8\sqrt7)^{16}=2^{48}\cdot7^8\). The conductor–discriminant formula gives the same number: the characters of \(E\) are the eight characters \(\xi\) modulo \(16\) and their products with \(\chi_{-7}\); the conductors of the former multiply to \(1\cdot4\cdot8\cdot8\cdot16^4=2^{24}=|d_{\mathbb Q(\zeta_{16})}|\), and each conductor of the latter has an extra factor \(7\). In the main line \(q_1=q_0T\) and every prime factor of \(T\) divides \(q_0\), so \(\mathrm{rd}_E=T\sqrt d\cdot q_0\prod_{p\mid q_0}p^{-1/(p-1)}\), that is, \(T\sqrt d\) times a constant depending on \(q_0\) only.

## Role in this problem

The main line uses the different of \(E=K(\zeta)\). It is principal, generated by \(\delta_E=c\,P'(\zeta)\sqrt{-d}\) with \(c\in\mathcal O_E\), \(c\bar c=1\); \(\delta_E\) is purely imaginary, \(\bar\delta_E=-\delta_E\). By (a), \(\prod_v|\sigma_v(\delta_E)|=\mathrm{rd}_E^{\,f}\), the product over the \(f\) infinite places of \(E\), where \(\sigma_v\) is an embedding at \(v\) and the absolute value is the usual one, not squared; and \(|\sigma_v(\delta_E)|=|\sigma_v(P'(\zeta))|\sqrt d\) ([[prime-decomposition-e]]). The different contains \(q_1d\); by the half of (b) that says "if \(p\in\mathfrak p^2\) then \(\mathfrak p\) divides the different", primes not dividing \(q_1d\) are unramified in \(E\), so among the non-split primes (that is, the inert primes and \(d\)) only \(d\) ramifies. The root discriminant satisfies \(x^{10}\le\mathrm{rd}_E\le x^{12}\), where \(x\) is the length of the prime sum. It enters the number \(\Omega=\exp\bigl(\gamma-\operatorname{Re}\tfrac{L'}L(1,\chi_K)\bigr)\cdot2\pi/\mathrm{rd}_E\), which comes from the Chowla–Selberg formula for the periods of CM elliptic curves ([[chowla-selberg-formula]]); it also enters the lower limit \(N_-=\bar\kappa^m(M\,\mathrm{rd}_E/2\pi)^{m-1}b^{-15/2}\) for the level \(N\), and through Minkowski's bound it gives the class number bound \(\log h_E\le x^{30}\) ([[sizes-of-data]], [[minkowski-convex-body]]). In the proof of Theorem B, the volume \(2^{r_2}/\sqrt{|d_E|}\) of the integral finite adeles (the inverse of the covolume in (c)) and \(|\sigma_v(\delta_E)|\) appear in the computation of volumes and masses ([[proof-of-theorem-b]]).

## Sources

- Neukirch 1999 (discriminant, different, Dedekind's ramification theorem, covolume); Serre 1979 (the exponent of the different and tame ramification); Washington 1997 (the conductor–discriminant formula, discriminants of cyclotomic fields).
- Mathlib: `NumberField.discr`, `differentIdeal`, `NumberField.absNorm_differentIdeal`, `pow_sub_one_dvd_differentIdeal`, `NumberField.abs_discr_gt_two`.
- Lean, compared at commit `72fead10`, file `New/Derivatives/Field/PrimeDecomposition.lean`: `New.Parameters.differentIdeal_eq_span_and_adjoin_eq_top` (the different of \(E/K\) is generated by \(P'(z)\)), `New.Parameters.differentIdeal_eq_span_relDifferentGen_mul`, `New.Parameters.conductor_mem_differentIdeal` (the different contains \(q_1d\)), `New.Parameters.deltaE`, `New.Parameters.star_deltaE`, `New.Parameters.differentIdeal_eq_span_deltaE`, `New.Parameters.prod_deltaE_eq_rootDiscr_pow` (by (a)), `New.Parameters.infinitePlace_apply_deltaE`, `New.Parameters.natCast_notMem_sq` (through `New.dvd_differentIdeal_of_mem_sq`, the consequence of the bound \(v_{\mathfrak p}(\mathfrak D)\ge e_{\mathfrak p}-1\) in (b) that \(e_{\mathfrak p}\ge2\) gives \(v_{\mathfrak p}(\mathfrak D)\ge1\), in `Lib/General/NumberTheory/EmbeddingsAndDifferent.lean`); `New.Data.hasLogBound_deltaE` and `New.Data.rootDisc_mem_Icc` (in `New/Derivatives/Field/ChosenPlaces.lean`); `New.rootDiscr_mem_Icc` (in `New/Reduction/Data/AdmissibleData.lean`: if a positive integer \(c\) lies in the different, then \(1\le\mathrm{rd}\le c\)); `New.Data.log_classNumber_le` and `New.Data.abs_log_M_mul_rootDisc_le` (in `New/Reduction/Data/Sizes.lean`); `New.abs_discr_eq_rootDiscr_pow` and `New.volÔ_eq` (in `Lib/General/NumberTheory/EmbeddingsAndDifferent.lean`; the latter is used in the volume computations of `New/Spanning/`).
- Liu, *The Rhythm of Primes*, §8.2 (\(\Omega\) and \(\mathrm{rd}_E\)), pp. 29–30; §8.4, Proposition 8.9, p. 32; §10.1, Propositions 10.1 and 10.2 and Remark 10.3, pp. 40–41.
