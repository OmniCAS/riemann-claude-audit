## Statement

Divisibility gives the target lattice of the chain a large slope; geometry must cap it. The cap has two parts: an upper bound for the largest slope of the target lattice \(R\), and lower bounds for the slopes of the lattices \(M_j\) of forms at the intermediate levels of the seesaw. Both are bounds for covolumes of lattices of automorphic forms on unitary Shimura varieties of deep level ([[shimura-varieties]]), measured with the Petersson metric. Notation as in [[seven-inequalities]] and [[normalised-slopes]].

The setting. For \(1\le j\le m\) the Hermitian space \(W_j\) of the seesaw, of rank \(r=k+m-1\) over the host field, has signature \((p_j,q_j)=(k+j-1,\,m-j)\) at every real place of the totally real subfield, that is at every embedding of the CM type ([[seesaw-along-chain]]); the base space of the chain has the signature \((k+\frac m2-1,\frac m2)\) of \(W_{m/2}\). For \(q_j\ge1\) the Shimura variety of \(W_j\) has dimension \(fp_jq_j\) and is not compact ([[shimura-varieties]]), and the integral forms on it, with the Petersson metric, form a Hermitian lattice \(M_j\); for \(j=m\) the group is definite and \(M_m\) is a lattice of functions on a finite set.

Theorem (the covolume bound, as stated in the code). For the families of the construction, at every large scale \(x\), every member and every level \(j=1,\dots,m\),
\[
-\mu(M_j)\le\sum_\rho(p_j-q_j)\,e_j(\rho)\log\Omega+C\,f\,m\,b\,x^{\varepsilon}\log\log x,
\]
the sum running over the embeddings \(\rho\) with multiplicities \(e_j(\rho)\), and the target lattice satisfies
\[
\mu_{\max}(R)\le x^{C_H}b-\operatorname{mean}_v\log\kappa_v ,
\]
where \(\kappa_v\) are the scalars by which the comparison maps act at the infinite places. Both rest on two statements about Shimura varieties of signature \((p,q)\):

(a) **effective arithmetic Hilbert–Samuel**: on a good deep cover, the arithmetic degree of the lattice of sections of a power of the Hodge bundle is at least its arithmetic volume minus an explicit error, with constants independent of the level ([[arithmetic-hilbert-samuel]]);

(b) **mean volume slopes**: for \(q\ge1\), \(p\ge2q+1\), at most \(4f(p+q)^2\) bad primes, a weight \(u\) with a gap and a prime cut-off \(B\ge128\) large in terms of \(u\), the mean over the components \(c\) of the normalised height slopes of the weight \(u\) satisfies
\[
\frac1{\#\mathrm{Comp}}\sum_c\widehat h_{B,c}(u)\ge-C\Bigl[\Bigl(\log(B\operatorname{rd}_E)+\Bigl|\frac{L'}L(1,\chi_{-d})\Bigr|\Bigr)\ell^1(u)+q\,\mathrm{spread}(u)\Bigr],
\]
with \(C\) independent of the field, the level and the weight, \(\ell^1(u)\) the sum of the absolute values of the entries of \(u\) and \(\mathrm{spread}(u)\) the sum over the embeddings of the CM type of the ranges of its entries.

The classical arithmetic Hilbert–Samuel theorem is asymptotic in the power of the line bundle, with an error that depends on the variety; (a) and (b) ask for bounds uniform in the level, which is not a classical theorem.

## Proof

The proof is not given here. This section gives the one elementary step that can be checked by hand, the mechanism of the rest, and the trace.

### The exact local identity

At a good prime \(p\), for an embedding \(\tau\) let \(\mathrm{Lie}_\tau\) and \(\omega_\tau\) be the \(\tau\)-parts of the Lie algebra and the cotangent space of the universal abelian scheme ([[abelian-varieties]]), \(W_\tau\) the Hodge–Tate lattice and \(\omega^{\mathrm{HT}}_\tau\) the image of the Hodge–Tate map, and \(w=\zeta_p-1\). The integral Hodge–Tate sequence gives the sandwich \(\mathrm{Lie}_\tau\subseteq W_\tau\subseteq w^{-1}\mathrm{Lie}_\tau\), and the reconstruction reads off the code the two identities
\[
\mathrm{ck}_k(\mathrm{Lie}_\tau,W_\tau)+\mathrm{ck}_k(\omega_\tau,\omega^{\mathrm{HT}}_\tau)=h_\tau-\frac{\lambda_\tau}{p-1},\qquad p^kh_\tau=h_{\mathrm{Fr}\tau}+\lambda_{\mathrm{Fr}\tau},
\]
where \(\mathrm{ck}_k\) is the change of the \(k\)-th power-sum Chern class between two lattices, intersected with a fixed cycle of the special fibre, \(\lambda_\tau\) is an intersection with the divisor of \(p\), and \(\mathrm{Fr}\) is the Frobenius on the embeddings.

Lemma (the Frobenius recursion). Let \(\mathrm{Fr}\) be a permutation of a finite set, \(p^k>1\), and \((\lambda_\tau)\) real numbers. The system \(p^kh_\tau=h_{\mathrm{Fr}\tau}+\lambda_{\mathrm{Fr}\tau}\) has exactly one solution, \(h_\tau=\sum_{n\ge0}p^{-k(n+1)}\lambda_{\mathrm{Fr}^{n+1}\tau}\).

Proof. The map \((h_\tau)\mapsto\bigl(p^{-k}(h_{\mathrm{Fr}\tau}+\lambda_{\mathrm{Fr}\tau})\bigr)\) is a contraction of ratio \(p^{-k}\) in the maximum norm, so it has exactly one fixed point; iterating it \(N\) times from \(0\) gives the partial sum up to \(n=N-1\), and the series converges. ∎

The identities are exact: nothing in them grows with the level. This is why they survive the limit \(B\to\infty\) below.

### The mechanism

For \(j<m\), \(M_j\) is compared with the lattice of sections of automorphic bundles on integral toroidal models of the Shimura variety at deep level, and Bost's slope inequality, in the form \(\operatorname{rk}A\,(\mu(A)-h(\varphi))+(\operatorname{rk}B-\operatorname{rk}A)\,\mu_{\min}(B)\le\operatorname{rk}B\,\mu(B)\) for an injective \(\varphi\) with \(\varphi(A)\subset B\), moves a lower bound for slopes from a lower weight to a higher one ([[bost-slope-inequality]]); for the definite level \(j=m\) a separate low-defect estimate is used. The flat sections contribute the arithmetic degree \(\tfrac{p-q}2\log\Omega+q(\log d-\log\operatorname{rd}_E)\), whose second term is at most \(3qx^\varepsilon\): this is the source of the term in \(\log\Omega\) ([[cm-mean-period]]). Input (a) is proved by a Chow-form determinant argument of Nesterenko–Philippon type: the determinant of the coordinate polynomials of a well-chosen basis is divisible by a fixed power of the Chow form of the image, and additivity, a Gelfond-type lower bound for Mahler measures, Hadamard's inequality and a count of monomials give a lower bound for the arithmetic degree with explicit constants; the geometric inputs are Kawamata–Viehweg vanishing ([[kawamata-viehweg-vanishing]]), a Bertini theorem and the integrality of Chow forms, and a Bergman sub-mean-value bound for sections. Input (b) is proved on a tower of integral models indexed by the cut-off \(B\): the arithmetic self-intersection \(P_B(u)\) of the Hodge bundle of weight \(u\) is a polynomial in \(u\); Zhang's theorem on successive minima forces it to vanish on the Weyl walls up to \(O(\log B/B)\); antisymmetry reduces it to \(\operatorname{vol}\cdot(h_{\mathrm{Fl}}-\alpha\,\mathrm{Sh}-\beta\,\mathrm{Tot})\); and the exact local identity at the good primes above \(B\), in the limit \(B\to\infty\), removes the constants that depend on the tower and hence on the level. The uniformity in the level therefore comes from the cut-off limit and the good primes, not from an analysis of the bad primes.

### The trace

The statements have been read: the covolume bound as it enters the accounting, the effective Hilbert–Samuel statement, the mean-slope statement, the flat degree, and a theorem deriving the mean-slope statement from ten named statements of arithmetic geometry (an arithmetic intersection system, a Hilbert–Samuel use statement, a bigness statement, resolution of singularities, an extension statement for semi-abelian homomorphisms, Hodge–Tate, GAGA for sections, lines of large degree, quotients by finite flat group schemes, Zarhin's trick). The statement used for the deep covers is derived from the mean-slope statement and these inputs, so the two are stages of one route. The written reconstruction reaches two internal packages, the local Hodge–Tate and finite flat package PC-1 ([[package-pc1-local-hodge-tate]]) and the global tower and covolume package PC-2 ([[package-pc2-tower-covolume]]), and a check of constants between the counting engine PC-5 and the record construction PC-6 is open; nobody has read the proofs of PC-1 and PC-2 {{status:unverified}}. For \(q=1\) exact formulas for such heights are known; for \(q\ge2\) no reference is known. The ten named inputs, and the further covolume inputs (among them resolution and principalisation in characteristic \(0\), Poincaré–Lelong, arithmetic Hilbert–Samuel with Kleiman's criterion, toroidal compactifications, Kawamata–Viehweg vanishing from Nadel's theorem), occur in the code as hypotheses of named theorems; whether each matches the published theorem of the same name has not been checked.

## Examples

The signature condition at the sizes of the route. The hypothesis \(p\ge2q+1\) of (b) reads \(k+j-1\ge2(m-j)+1\), that is \(k\ge2m+2-3j\). The condition is hardest at \(j=1\), where it reads \(k\ge2m-1\). For the smallest rank vector of [[words-and-codes]], \(k=6\), \(m=2\), level \(1\) and the base space have signature \((6,1)\), and \(6\ge3\). For \(k=8\), \(m=4\), the levels \(1,2,3\) have \((8,3)\), \((9,2)\), \((10,1)\) and the base space \((9,2)\); all satisfy the condition, \(8\ge7\) being the tightest. For \(k=10\), \(m=6\), level \(1\) has \((10,5)\) and \(10\ge11\) fails. At the sizes of the route, \(k\approx x^{9/2}\) and \(m\approx x^{1/2}\) ([[rank-scale-relation]]), the condition holds at every level with room to spare.

The Frobenius recursion. \(p=3\), \(k=1\), a Frobenius orbit \(\{\tau_1,\tau_2\}\) of length \(2\) with \(\lambda_{\tau_1}=1\), \(\lambda_{\tau_2}=2\). The series gives \(h_{\tau_1}=\frac{2/3+1/9}{1-1/9}=\frac78\) and \(h_{\tau_2}=\frac{1/3+2/9}{1-1/9}=\frac58\); indeed \(3\cdot\frac78=\frac58+2\) and \(3\cdot\frac58=\frac78+1\).

## Role in this problem

The divisibility link condition \((L_{\mathrm{DIV}})\) ([[divisibility-link-condition]]) contains the clause \(s+\mu_{\max}(R)\le x^{C_H}b\), where \(s\) is the weighted mean of the frame theorem; with \(\mu_{\min}(R^\vee)=-\mu_{\max}(R)\) this is the hypothesis \(s-\mu_{\min}(R^\vee)\le H_F\le x^{C_H}b\) (H10) of the [[frame-theorem]], which turns the slopes of the words into the lower bound (A3) for \(\mu(R^\vee)\). The clause follows from the displayed bound for \(\mu_{\max}(R)\) once the right side of that bound and the mean \(s\) are bounded by the sizes of the scale; this step has not been traced. The bound for the \(M_j\) enters the accounting once, as a field of the accounting data. Of the whole route this is the step that rests most on arithmetic geometry not yet reduced to published theorems ([[package-pc1-local-hodge-tate]], [[package-pc2-tower-covolume]]). The constant \(\Gamma_P=\exp(C_\Gamma m^5fx^\varepsilon)\) of the archimedean side does not occur here: the errors of the covolume bound are \(Cfmb\,x^\varepsilon\log\log x\) and \(x^{C_H}b\); the factor \(m^5\) comes from the orbit count of [[near-orthogonality-theorem-s]].

One item of the announcement asks for the computation of covolumes, of the index of theta series and of congruences between lifts and forms. In the code the first is this bound; theta spanning at minimal level and a non-vanishing level determinant belong to the package PC-2; congruences between lifts and forms appear as the congruence module bounded on the Galois side ([[loss-at-twisted-places]]). This matching is a reading of the names, not a trace.

## Sources

- Gillet–Soulé 1990, 1992 (arithmetic intersection theory, arithmetic Riemann–Roch); Zhang 1995 (successive minima); Nesterenko 1977, Philippon 1986 (Chow forms and determinants in transcendence); Bost 2001 (slope inequality); Raynaud 1974 (\(\mathbb F\)-vector space schemes); Colmez 1993 (heights of CM abelian varieties). Fargues's integral Hodge–Tate sequence as cited in paper-adriazola-route §4.6; the exact formulas for \(q=1\) of Bruinier–Howard (signature \((n-1,1)\)), Howard (signature \((1,1)\)) and Guo (signature \((n,1)\) over a CM extension of \(F\neq\mathbb Q\)) as cited in paper-jaswal-zenodo §4.6.
- paper-adriazola-route §4.6 (the two parts of the bound, the Chow-form argument, the six steps of the mean-slope bound, the exact local identity and its solution; the reconstruction status with PC-1 and PC-2; levels with at most fifteen prime factors), §1.3 (the packages).
- paper-jaswal-zenodo §4.6, Theorem 4.1 (the bound for \(-\mu(M_j)\), \(j=1,\dots,m\), and where it enters the accounting), Theorem 4.2 (the mean-slope statement with at most \(4f(p+q)^2\) bad primes and \(B\ge128\)), the flat degree and the comparison with Colmez's formula; no reference for \(q\ge2\); §6 (the covolume inputs).
- paper-rubinstein-zeta §III.7 (the size inequality from eleven named inputs; only the headers of the covolume statements read; the largest gap).
- alpoge-remark, item 18 (covolumes, the index of theta series and congruences between lifts and forms).
- alpoge-lean-archive: `Formalism/LocalRingCardinality/DataSpaces.lean` (`W_sigval`, `baseSpace_signature_eq`); `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/LiftLambdaBound.lean` (`CovolumeBoundOfX`); `Formalism/SharpRestriction/GlobalTheoremInputs.lean` (`LinkDIV_at`, the clause on `sFrame` and `muMax`); `.../ThirdPlaceSeries/TopCovolSlim2Use.lean` (`topCovolSlim2_use_alt_alt`); `Formalism/LocalToGlobal/IndefiniteForms/IndefSide.lean` (`L3`, `FUN`); `Development/AbelianVarietyTheory/Definitions/Divisors/CovolXOfCovol.lean` (`HSAt`); `Development/AutomorphicSpectrum/Definitions/GlobalGeometry/ModelSmall.lean` (`DeepStR`); `Development/AutomorphicSpectrum/Statements/TowerExistence/GoodTowerExistsX.lean` (`GoodTowerExistsX`, `VolumeTheoremX`); `Development/WeilBound/CoreStatements/AutomorphicKernels/MoriwakiBigness/HilbertSamuelApplications/GoodTowerVolumeTheoremBis.lean` (`good_tower_volume_theorem_bis`) and `DeepStROfUse.lean` (`deepStR_of_use`); `GroundTheory/HeightsAndTheta/Heights/FlatDegree/Statements.lean` (`FlatDegreeBound.Statement`); `Formalism/MeanHeightDescent/MuMaxMinkowski.lean` (`DescentSlope`); `Development/AutomorphicSpectrum/Proofs/GeometryProofs/ExistsGoodRootTower.lean` (`exists_good_tower`).
