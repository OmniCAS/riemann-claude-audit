## Statement

Bost's slope inequality for one map bounds the largest slope of the target from below ([[bost-slope-inequality]]); it says nothing about the mean slope. The accounting needs the mean: in (A3) of the [[seven-inequalities]] the slope of the target \(R^\vee\) must not be much below the mean of \(\mu(N_u)-h_u\) over the words. The frame theorem gives this when there are many maps, one for each word, that are jointly almost isometric at one complex place. Slopes and heights are normalised as on [[normalised-slopes]]: \(K\) is a totally complex field, \(\mu\), \(\mu_{\max}\), \(\mu_{\min}\) are normalised slopes of finitely generated \(\mathcal O_K\)-modules with frames, and \(h(\varphi)=\frac1{|P|}\sum_{v\in P}\log\|\varphi\|_v^2\).

Theorem (frame theorem). Let \(\Lambda\) be a lattice of full rank in a \(K\)-space \(W\) of dimension \(D_\Lambda\), \(I\) a non-empty finite set, and for \(i\in I\) let \(N_i\) be a lattice of full rank in a \(K\)-space \(V_i\) of dimension \(d_i\), \(B_i\colon V_i\to W\) a \(K\)-linear map with \(B_i(N_i)\subset\Lambda\), and \(h_i\) a number with \(h(B_i)\le h_i\) when \(B_i\ne0\). Let \(s,u,H,e,\eta,\delta\) be real numbers with

(1) \(s\sum_id_i\le\sum_id_i\bigl(\mu(N_i)-h_i\bigr)\);

(2) \(u\ge0\) and \(\mu_{\max}(N_i)-h_i\le s+u\) for every \(i\);

(3) \(H\ge0\) and \(s-\mu_{\min}(\Lambda)\le H\).

Suppose that at one infinite place \(v\), in orthonormal frames, there are \(D\) and matrices \(\widehat B_i\colon\mathbb C^{d_i}\to\mathbb C^{D}\) whose first \(D_\Lambda\) rows are the matrix of \(B_i\) at \(v\), with \(0\le\delta<1\) and \((1-\delta)D\le D_\Lambda\), and weights \(\gamma_i>0\) such that, with \(Q=\sum_i\gamma_i\widehat B_i\widehat B_i^*\),

(4) \(\sum_i\|\gamma_i\widehat B_i^*\widehat B_i-1\|_{\mathrm{HS}}^2\le e\sum_id_i\), with \(0\le e\le\frac14\);

(5) \(\operatorname{tr}(Q^2)\le(1+\eta)(\operatorname{tr}Q)^2/D\), with \(\eta\ge0\).

Then
\[
s-\frac1{1-\delta}\Bigl(4u\log\Bigl(1+\frac Hu\Bigr)+(\eta+4\sqrt e)\,H\Bigr)\le\mu(\Lambda),
\]
the first term in the bracket being \(0\) when \(u=0\). The inequality holds a fortiori with the further term \(-\log|I|\) on the left, which is the form in which the accounting states it.

The number \(u\) is the spread of the sources above their mean, \(H\) bounds how far below \(s\) the slopes of the target can go, and \(e\), \(\eta\), \(\delta\) measure the distance from a tight frame ([[hilbert-schmidt-frames]]): \(e\) the distance of each Gram block from the identity, \(\eta\) the distance of \(Q\) from a scalar, \(\delta\) the share of the frame space outside the target.

## Proof

Two lemmas come first.

Lemma 1 (minimal slopes under a map). Let \(\varphi\colon V\to W\) be \(K\)-linear and \(A\subset V\) a lattice with \(\varphi(A)\neq0\). Then \(\mu_{\min}(\varphi(A))\ge\mu_{\min}(A)-h(\varphi)\).

Proof. Let \(Q'\) be a non-zero quotient of \(\varphi(A)\) by a saturated submodule. The composite \(A\to\varphi(A)\to Q'\) is surjective; its kernel \(A'\) is saturated in \(A\), so \(\mu(A/A')\ge\mu_{\min}(A)\). The induced map \(A/A'\to Q'\) is bijective, and with the quotient metrics its norm at every place is at most that of \(\varphi\). Proposition 1 of [[period-map-height]] gives \(\mu(Q')\ge\mu(A/A')-h(\varphi)\ge\mu_{\min}(A)-h(\varphi)\). Take the infimum over \(Q'\). ∎

Lemma 2 (Harder–Narasimhan steps). For a lattice \(L\) and \(\theta\in\mathbb R\), let \(L_\theta\) be the sum of all non-zero submodules \(N\) with \(\mu_{\min}(N)\ge\theta\). Then \(L_\theta\) is saturated and contains every such \(N\); and if the slopes of the Harder–Narasimhan quotients of \(L\) are listed with multiplicity equal to their ranks, their mean is \(\mu(L)\), they lie between \(\mu_{\min}(L)\) and \(\mu_{\max}(L)\), and the number of them that are at least \(\theta\) is \(\operatorname{rk}L_\theta\). This is Proposition 2 (c), (d) of [[normalised-slopes]] ([[harder-narasimhan-filtration]]).

Proof of the theorem. Put \(S=\sum_id_i\).

Step 1, Markov's inequality. Choose a source \(i\) with probability \(d_i/S\) and then one of the \(d_i\) Harder–Narasimhan slopes of \(N_i\) uniformly, and let \(X\) be that slope minus \(h_i\). By Lemma 2 and (1), \(\mathbb E[X]\ge s\); by (2), \(X\le s+u\). So \(Y=s+u-X\ge0\) has \(\mathbb E[Y]\le u\), and for \(\tau\ge0\), \(\mathbb P(X<s-\tau)=\mathbb P(Y>u+\tau)\le\frac u{u+\tau}\) (and \(=0\) for \(\tau>0\) when \(u=0\)).

Step 2, Bost. Fix \(\tau\in[0,H]\) and put \(\theta=s-\tau\). Let \(U_i=(N_i)_{\theta+h_i}\) be the step of Lemma 2. If \(B_i(U_i)\neq0\), Lemma 1 gives \(\mu_{\min}(B_i(U_i))\ge\theta+h_i-h(B_i)\ge\theta\), so \(B_i(U_i)\subset\Lambda_\theta\) by Lemma 2.

Step 3, the rank at the place \(v\). The complex span of \(U_i\) at \(v\) has dimension \(\operatorname{rk}U_i\), and \(\sum_i(d_i-\operatorname{rk}U_i)=S\,\mathbb P(X<\theta)\le\alpha S\) with \(\alpha=\min\bigl(1,\frac u{u+\tau}\bigr)\). By the rank lemma of [[hilbert-schmidt-frames]], applied to the \(\widehat B_i\) with (4) and (5), the span of the \(\widehat B_iU_i\) has codimension at most \((\eta+4\alpha+4\sqrt e)D\) in \(\mathbb C^{D}\). Projecting to the first \(D_\Lambda\) coordinates does not increase the codimension, and the projection lies in the span of \(\Lambda_\theta\) at \(v\) by Step 2. So \(D_\Lambda-\operatorname{rk}\Lambda_\theta\le(\eta+4\alpha+4\sqrt e)D\), and the share of the Harder–Narasimhan slopes of \(\Lambda\) below \(\theta\) is at most \((\eta+4\alpha+4\sqrt e)/(1-\delta)\).

Step 4, the layer-cake formula. Let \(Z\) be a Harder–Narasimhan slope of \(\Lambda\) chosen uniformly with multiplicity. Then \(\mathbb E[Z]=\mu(\Lambda)\) and \(Z\ge\mu_{\min}(\Lambda)\ge s-H\), so
\[
s-\mu(\Lambda)\le\mathbb E[(s-Z)^+]=\int_0^H\mathbb P(Z<s-\tau)\,d\tau\le\frac1{1-\delta}\int_0^H\Bigl(\eta+4\sqrt e+\frac{4u}{u+\tau}\Bigr)d\tau,
\]
and \(\int_0^H\frac{u\,d\tau}{u+\tau}=u\log(1+\frac Hu)\). ∎

The proof uses slope theory and linear algebra at one place, nothing about the lifts. It gives the inequality without the term \(-\log|I|\); in the code too the form without this term is proved first and the other derived from it.

### The frame inequality for the actual lattices

The accounting applies the theorem at every large scale \(x\), to every member of the family, with the words as index set. The statement in the code is the frame condition: there is \(x_0\) such that for every \(x\ge x_0\) there are \(\bar\eta,\bar e\ge0\) with \(\bar e\le\frac14\) and \((\bar\eta+4\sqrt{\bar e})x^{C_H}\le6\), and every member at the scale \(x\) has \(\eta\le\bar\eta\), \(e\le\bar e\) such that for every \(H>0\) with \(s-\mu_{\min}(R^\vee)\le H\),
\[
s-\log|W|-\frac1{1-\delta}\Bigl(4u\log\Bigl(1+\frac Hu\Bigr)+(\eta+4\sqrt e)H\Bigr)\le\mu(R^\vee),
\]
where \(s\) and \(u\) are formed from the divided lattices \(N_u\) of the words and the heights \(h_u\) of their period pairings, and \(\delta\) is the defect of (LIRR). For the families of the construction it is a theorem in the code {{status:code-review}}.

The mechanism. The target is \(R^\vee\), the sources are the \(N_u\), and the maps are the period pairings \(B_u\); their integrality \(B_u(N_u)\subset R^\vee\) and the height bounds \(h(B_u)\le h_u\) are clauses of the divisibility link condition ([[divisibility-link-condition]]). At one complex place the code proves that \(B_u(\varphi,F)=\lambda_u\langle s\Psi F,P_u\Psi_u\varphi\rangle\), with unitary \(\Psi,\Psi_u\), a conjugate-linear isometry \(s\) and \(\lambda_u\neq0\): \(B_u\) is a non-zero constant times an inner product with a Poincaré series ([[bessel-identity]]); reading this inner product as a Bessel period is conditional on the identification of kernels (W). So the matrices \(\widehat B_u\) are the Poincaré-series maps of [[near-orthogonality-theorem-s]] with \(\gamma_u=1/c_0(u)\); the extra rows are the directions of the frame space outside the row space, and \(\delta\) is the defect bounded by (LIRR). Theorem S and its proposition give (4) and (5) with \(e\) of the size of \(e_0\) and \(\eta\) of the size of the overfilling ratio \(x^{-C_H}\). The lattices of the words live in subspaces that miss a share \(\alpha_{\mathrm{ram}}\le2f/b\) of the dimension at the level primes, and this share is absorbed into \(\eta\); one reading gives \(\eta=5x^{-C_H}+3\sqrt{\alpha_{\mathrm{ram}}}\), and with \(H\le x^{C_H}b\) the error \((\eta+4\sqrt e)H\) is at most \(6b\).

The trace. The abstract theorem is proved in the code along the lines above (Harder–Narasimhan steps, the minimal-slope form of Bost's inequality, a linear-algebra lemma at one place, the layer-cake formula), and a complete proof is written here. The application has been read at the level of statements: the frame condition, the frame inequality of the accounting, and their derivation from the ratio condition, the code condition, (LS), (LIRR) and \((L_{\mathrm{DIV}})\) ([[global-link-proof]]). It is only as good as its inputs, Theorem S with the counting package PC-5 and the Bessel identity with the seesaw packages, which are not fully traced {{status:unverified}}. A consequence used by the construction: at every large scale every member has a word whose period matrix is not zero, because the frame estimates force the columns to span at least \(\frac4{11}\) of the target.

## Examples

What the spread costs. Take \(K=\mathbb Q(i)\). A rank-one lattice \(\mathcal O_Ke\) with \(|e|^2=c\) has normalised slope \(-\log c\). Let \(\Lambda=\mathcal O_Ke_1\oplus\mathcal O_Ke_2\) be an orthogonal sum with \(|e_1|^2=e^{-a}\), \(|e_2|^2=e^{a}\), \(a>0\): its Harder–Narasimhan slopes are \(a\) and \(-a\), and \(\mu(\Lambda)=0\). With the single source \(N_1=\mathcal O_Ke_1\) and the inclusion, Bost's inequality gives \(\mu_{\max}(\Lambda)\ge a\) and nothing about \(\mu(\Lambda)\); the frame hypotheses hold only with \(\eta=1\), since \(Q=\operatorname{diag}(1,0)\) has \(\operatorname{tr}(Q^2)=1=2\,(\operatorname{tr}Q)^2/D\), and then the theorem, with \(s=a\), \(u=0\) and \(H=2a\), gives only \(\mu(\Lambda)\ge-a=\mu_{\min}(\Lambda)\), which says nothing new. With the two sources \(N_1=\mathcal O_Ke_1\), \(N_2=\mathcal O_Ke_2\) and the inclusions, \(h_i=0\), the frame is tight (\(e=\eta=\delta=0\)), \(s=0\), \(u=a\) and \(H=a\); the theorem gives \(-4a\log2\le\mu(\Lambda)=0\). The loss \(4a\log2\) is the price of the spread \(u=a\): the sources are not semistable at a common slope. With sources of a common slope (\(u=0\)) and a tight frame the theorem gives \(s\le\mu(\Lambda)\) exactly.

The errors at the route's scale. With \((\eta+4\sqrt e)x^{C_H}\le6\) and \(H\le x^{C_H}b\) the second error is at most \(6b\), and \(\delta\le\exp(-x^{\varepsilon_z/7})\) makes the factor \(\frac1{1-\delta}\) equal to \(1\) up to a doubly exponentially small amount. The term \(\log|W|\approx2\log\Gamma_P=2C_\Gamma m^5fx^\varepsilon\) is at most \(k\le a\), which the bookkeeping absorbs ([[three-error-shapes]]).

## Role in this problem

The theorem turns many maps into a bound for the mean slope of the target, and this is (A3), hypothesis (H9) with (H11), of [[bookkeeping-lemma]]. With (A4) ([[period-map-height]]) it squeezes the slope of the target between the gains of divisibility and the sizes of the lifts; the upper end is capped by the covolume bound ([[cusp-form-covolume-bound]]), which supplies (H10). The near-frame hypotheses come from Theorem S and (LIRR) ([[near-orthogonality-theorem-s]]), and the number of words, through \(\Gamma_P\), from the same place.

## Sources

- Stuhler 1976, Grayson 1984 (Harder–Narasimhan filtrations of lattices); Bost 2001 (slope inequalities).
- paper-adriazola-route §4.6 (the archive derives FrameF from a theorem on a family of integral maps, proved by slope theory with the Harder–Narasimhan filtration, Bost's inequality and a rank count at one place, not using the lifts; the order of the identities), §10 (the statement of FrameF).
- paper-jaswal-zenodo §4.1 (SlopeIneq and its hypotheses; the consequence with \(\frac4{11}\)).
- paper-rubinstein-zeta Part II §6.9–6.10, (II.47)–(II.53) (the rank lemma and the layer-cake argument, with \(2\eta\) in the display and \(\eta\) in the proof; the error term \((\eta+4\sqrt e)H\le6b\) with \(\eta=5x^{-C_H}+3\sqrt{\alpha_{\mathrm{ram}}}\)); §III.8, Lemma T1 (d) and Corollary T2 (the chain of names from `frame_at_of` to the linear-algebra lemma followed; proof terms not read).
- alpoge-lean-archive: `Formalism/HarderNarasimhan/StatementFrameF.lean` (`FrameLA1`, `TheoremF`, `TheoremFSharp`); `Formalism/HarderNarasimhan/HarderNarasimhanProofs/TheoremFSharp.lean` (`frame_theorem_sharp`, `theoremF_of_sharp`, `frame_theorem_log_ideal`); `Formalism/HarderNarasimhan/HarderNarasimhanProofs/FrameLinearAlgebraFirst.lean` (`frame_linear_algebra_first`); `Formalism/HarderNarasimhan/HarderNarasimhanProofs/SlopeIneqMean.lean` (`slope_inequality_mean`); `Formalism/HarderNarasimhan/StatementPl.lean` (`SlopeIneqMean`, `HtImage`); `Formalism/CorankShare/CorankShareProofs/LayerCakeFormula.lean` (`layer_cake_formula`); `Formalism/RankGapBounds/MeanBoundSecondForm.lean` (`SlopeIneq`, `HHBound`, `FParams`); `Formalism/SharpRestriction/GlobalSchurBounds/QuadraticLogDerivCongr.lean` (`Lat_at`, `Frame_at`, `FrameF`, `Win_at`); `Formalism/SharpRestriction/GlobalSchurBounds/TopDensityNGeSixteen.lean` (`frame_at_of`); `Formalism/CorankShare/StatementFR.lean` (`FrameLA`, `FrameLast`, not on the final route).
