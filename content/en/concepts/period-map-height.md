## Statement

The inequality (A4) of the [[seven-inequalities]] compares the slope of the target lattice with the height of the period pairing \(B_u\) of a word \(u\). This page proves the two classical estimates on which the height bound rests, the height of an image and the Gaussian size of a derivative at \(0\), and then states the bound the route uses. Slopes and heights are normalised as on [[normalised-slopes]]: for a totally complex field \(K\) with set of infinite places \(P\), \(h(\varphi)=\frac1{|P|}\sum_{v\in P}\log\|\varphi\|_v^2\), and \(\mu(N)=-\frac1{|P|\operatorname{rk}N}\log\operatorname{ht}(N)\) with \(\operatorname{ht}(N)=2^{|P|\operatorname{rk}N}|d_K|^{-\operatorname{rk}N/2}\operatorname{covol}(N)\), the covolume taken in the realisation and \(\operatorname{rk}\) the rank over \(\mathcal O_K\).

### Two classical estimates

Proposition 1 (height of an image). Let \(\varphi\colon V\to W\) be a \(K\)-linear map between spaces with frames, \(A\subset V\) a finitely generated \(\mathcal O_K\)-submodule, \(A_0=A\cap\ker\varphi\) and \(r=\operatorname{rk}\varphi(A)\). Then \(A_0\) is saturated in \(A\), and, giving \(A/A_0\) the quotient metric,
\[
\operatorname{ht}\bigl(\varphi(A)\bigr)\le\Bigl(\prod_{v\in P}\|\varphi\|_v^{2r}\Bigr)\operatorname{ht}(A/A_0),\qquad\text{equivalently}\qquad \mu\bigl(\varphi(A)\bigr)\ge\mu(A/A_0)-h(\varphi).
\]

Proposition 2 (Gaussian size of derivatives at \(0\)). (a) In the Fock space of entire functions with \(\|F\|^2=\pi^{-1}\int_{\mathbb C}|F(z)|^2e^{-|z|^2}\,dA(z)\) the monomials are orthogonal and \(\|z^a\|^2=a!\). (b) If \(|F(z)|\le S\,e^{c|z|^2/2}\) on \(\mathbb C\) with \(c>0\), then \(|F^{(n)}(0)|\le S\,n!\,(ce/n)^{n/2}\). (c) \(\log a!=\operatorname{ph}(a)+\tfrac12\log(2\pi a)+O(1/a)\), where \(\operatorname{ph}(y)=y\log y-y\).

So the natural size of the square of the \(a\)-th derivative at \(0\) of a function of Gaussian growth of type \(c\) is \(a!\,c^a\) (the Taylor coefficient, the derivative divided by \(a!\), has square of size \(c^a/a!\)), with logarithm \(\operatorname{ph}(a)+a\log c\) up to \(O(\log a)\). For a theta function of a lattice \(\Lambda\subset\mathbb C\) the type is \(c=\pi/\operatorname{area}(\Lambda)\), and the mean over the conjugates of the CM curve of \(\log(\pi/\operatorname{area})\), measured in the coordinate of a differential, is \(-\log\Omega\) ([[cm-mean-period]]). This is where \(\operatorname{ph}(a)\) and \(-a\log\Omega\) come from.

### The height of the period map

Proposition 3 (the height of the period map). For the families of the construction, at every large scale \(x\), every member and every word \(u\),
\[
\mu_C+h_u-\Phi\le\sum_{\tau\in T}\Bigl(m\bigl(\operatorname{ph}(a_\tau)-a_\tau\log\Omega\bigr)-a_\tau\log T_u\Bigr)+C\,|T|\,a\,L_a+C\,m\,(B_0+N_c)\,x^{2\varepsilon},
\]
where \(\mu_C\) is the slope of the dual \(R^\vee\) of the target lattice, \(h_u\) the height of \(B_u\), \(\Phi\) the sum over finite places, \(T\) the set of tops with weights \(a_\tau\), \(T_u\) the level of \(u\), \(m\) the length of the chain, and \(a,L_a,B_0,N_c\) the sizes of [[bookkeeping-lemma]]. This is (A4) with the error \(e_4\) of the bookkeeping lemma and the exponent \(e_D=2\).

## Proof

Proposition 1. The \(K\)-span of \(A_0\) is \(\ker\varphi\cap\operatorname{span}_KA\), so in the realisation \(A\cap\operatorname{span}_{\mathbb R}A_0\subset A\cap\ker\varphi=A_0\), and \(A_0\) is saturated. Let \(U\) be the orthogonal complement of \(\operatorname{span}_KA_0\) in \(\operatorname{span}_KA\) at every place; \(A/A_0\) is realised as the orthogonal projection of \(A\) to \(U\), and \(\varphi\) maps it bijectively onto \(\varphi(A)\), because \(\varphi\) vanishes on \(A_0\). At a place \(v\), \(\varphi_v\) restricted to \(U_v\) is injective on a complex space of dimension \(r\); its singular values are at most \(\|\varphi\|_v\), so its real determinant is at most \(\|\varphi\|_v^{2r}\). Hence \(\operatorname{covol}\varphi(A)\le\prod_v\|\varphi\|_v^{2r}\operatorname{covol}(A/A_0)\). The factors \(2^{|P|r}|d_K|^{-r/2}\) agree on both sides; taking \(-\frac1{|P|r}\log\) gives the form with slopes. ∎

Proposition 2. (a) In polar coordinates \(z=\varrho e^{i\theta}\), \(\int_0^{2\pi}e^{i(a-b)\theta}d\theta=0\) for \(a\ne b\), and \(\pi^{-1}\int|z|^{2a}e^{-|z|^2}dA=2\int_0^\infty\varrho^{2a+1}e^{-\varrho^2}d\varrho=\Gamma(a+1)=a!\). (b) For \(G(w)=F(w/\sqrt c)\), \(|G(w)|\le Se^{|w|^2/2}\). Cauchy's estimate on the circle of radius \(R\) ([[cauchy-estimates]]) gives \(|G^{(n)}(0)|\le n!\,R^{-n}Se^{R^2/2}\); take \(R=\sqrt n\), and use \(F^{(n)}(0)=c^{n/2}G^{(n)}(0)\). (c) is Stirling's formula ([[gamma-function]]). ∎

Proposition 3, the mechanism. The pairing \(B_u\) is the composite of the \(m\) lifts of the chain ([[column-chain]]) followed by a pairing with forms on a second unitary group. Operator norms are submultiplicative at every place, so the height of \(B_u\) is at most the sum of the heights of these \(m+1\) maps (Proposition (b) of [[height-of-linear-map]]). The kernel of a lift is built from derivatives at \(0\) of a theta function on a power of the CM curve, of degrees \(\nu_i\) in its variables; by Proposition 2, applied derivative by derivative, the lift contributes \(\sum_i(\operatorname{ph}(\nu_i)-\nu_i\log\Omega)\) at each embedding, up to lower order. The degrees along the chain are tied to the weights of the tops, so the sum over the \(m\) lifts compares with \(\sum_\tau m(\operatorname{ph}(a_\tau)-a_\tau\log\Omega)\), up to the error \(C|T|aL_a\); the level enters as \(-a_\tau\log T_u\), and the final pairing as the slope \(\mu_C\) of the target. Each lift is paid for once on the size side, so the factor \(m\) in front of \(\operatorname{ph}(a_\tau)\) counts the lifts, as the gain counts them on the side of divisibility ([[inert-prime-credit]]).

What is proved and what is traced. Propositions 1 and 2 are classical {{status:classical}}. The inequality of Proposition 3 is a clause of the divisibility link condition \((L_{\mathrm{DIV}})\) ([[divisibility-link-condition]]) and a theorem in the code for the families of the construction {{status:code-review}}. In the code the height \(h_u\) is given by a closed formula in the degrees of the kernels, the composite bound is a separate lemma, and the comparison with the weights of the tops is an inequality between numbers. The statements have been read; the proofs of the composite bound and of the Fock-space lemmas have not, and the analytic steps are written out only conditionally on four inputs from the code {{status:unverified}}. None of the internal packages PC-1 to PC-7 lies on this side.

## Examples

The height of an image, with equality. \(K=\mathbb Q(i)\), \(A=\mathbb Z[i]^2\subset K^2\) with the standard metric, \(\varphi(x,y)=x+2y\). Then \(A_0=\mathbb Z[i](-2,1)\) has covolume \(|(-2,1)|^2=5\), so \(\operatorname{covol}(A/A_0)=\tfrac15\); \(\varphi(A)=\mathbb Z[i]\) has covolume \(1\); \(\|\varphi\|^2=5\) and \(r=1\). The inequality reads \(1\le5\cdot\tfrac15\), an equality, because \(\varphi\) is \(\sqrt5\) times an isometry on the complement of its kernel. In slopes: \(\mu(\varphi(A))=0\), \(\mu(A/A_0)=\log5\), \(h(\varphi)=\log5\).

Taylor coefficients. \(\pi^{-1}\int|z|^6e^{-|z|^2}dA=3!=6\). For \(a=100\), \(\log a!=363.739\) and \(\operatorname{ph}(a)=360.517\); the difference \(3.222\) is \(\tfrac12\log(200\pi)=3.222\), the next term of Stirling's formula.

The cost of a lift. Suppose each lift cost a factor \(x^\beta\) in size instead of \(x^{O(\varepsilon)}\). The balance of the errors \(x/m\) and \(m\,x^\beta\) of [[three-error-shapes]] is then at \(m=x^{(1-\beta)/2}\) and gives the exponent \(\frac{1+\beta}2\); \(\beta=\frac13\) gives \(\frac23\) ([the computations](#/computations?at=error-shapes)). The bound of Proposition 3, with its error \(x^{2\varepsilon}\), is what keeps the exponent at \(\tfrac12+O(\varepsilon)\).

## Role in this problem

Proposition 3 is the inequality (A4) in the form of hypothesis (H2) of [[bookkeeping-lemma]], supplied by the divisibility link condition inside the [[global-link-proof]]. Its term \(m\,a_\tau\log\Omega\) is the archimedean half of the cancellation on [[main-term-cancellation]]: the factor \(m\) and the constant \(\frac{L'}L(1,\chi)\) inside \(\log\Omega\) are the same as on the side of divisibility. The upper bound for the slope of the target that (A4) is combined with comes from the covolumes ([[cusp-form-covolume-bound]]) and from the frame theorem ([[frame-theorem]]). The constant \(\Gamma_P=\exp(C_\Gamma m^5fx^\varepsilon)\) of the archimedean side does not occur here: the height bound is linear in \(m\); \(\Gamma_P\) enters the accounting through the number of words in (A3), and its origin is the orbit count of [[near-orthogonality-theorem-s]].

## Sources

- Bost 1996, Bost 2001 (heights of linear maps); Bargmann 1961 (the Fock space); Ahlfors 1979 (Cauchy's estimate); Whittaker–Watson 1927 (Stirling's formula).
- paper-adriazola-route §4.6 (the composite of the \(m\) lifts and the final pairing, the closed formula with \(\sum_i(\operatorname{ph}(\nu_i)-\nu_i\log\Omega)\), the factor \(m\) counts the lifts), §4.1 (the remark on the cost \(x^\beta\) and the exponent \(\frac{1+\beta}2\)).
- paper-rubinstein-zeta §III.4 (the size of the theta kernels in four steps, each conditional on an input from the code), (III.75) (the inequality with \(x^{2\varepsilon}\)).
- paper-jaswal-zenodo §4.1 (the size bound as a clause of LinkDIV; the image height inequality).
- alpoge-lean-archive: `Formalism/RankGapBounds/MeanBoundSecondForm.lean` (`DIV`, `Data.logOm`); `Formalism/SharpRestriction/GlobalTheoremInputs.lean` (`LinkDIV_at`, `LinkDIV`); `Formalism/LocalToGlobal/Divisibility/ConstantGeTwentyEight.lean` (`height_chain_atR`); `Formalism/HarderNarasimhan/StatementPl.lean` (`ht`, `htMap`, `muDef`, `HtImage`, `SizeIneq`); `Formalism/ThetaSupremumBounds/GaussianShiftBounds/FockJet.lean` (`gaussianCoeffIntegral`), `GaussCoord.lean` (`blockBound_of_fockJet`), `PerEmbeddingCoupledBound.lean` (`chain_coupled_bound`) in the same folder; `Development/AbelianVarietyTheory/Proofs/DivisorProofs/FockSubstLe.lean` (`fock_subst_le`).
- Numbers: computed directly.
