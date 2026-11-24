## Statement

This is the slope inequality the route actually uses. It is written in the units of [[normalised-slopes]]: slopes are twice Bost's normalisation, and the height is the mean over the infinite places of \(\log\|\varphi\|_v^2\).

Let \(K\) be a totally complex number field with set of infinite places \(P\); let \(V,W\) be finite-dimensional \(K\)-vector spaces, each with a basis and a frame \(X\), \(X'\) ([[hermitian-frames-realisation]]); let \(\varphi\colon V\to W\) be \(K\)-linear, and
\[
h(\varphi)=\frac1{|P|}\sum_{v\in P}\log\|\varphi\|_v^2 .
\]

Theorem 1 (the slope inequality averaged over places). Let \(A\subset V\) be a finitely generated \(\mathcal O_K\)-submodule with \(\varphi(A)\neq0\). Then

(a) \(\mu_{\min}(A)-h(\varphi)\le\mu_{\min}(\varphi(A))\);

(b) for every finitely generated \(\mathcal O_K\)-submodule \(B\subset W\) containing \(\varphi(A)\), \(\mu_{\min}(A)\le\mu_{\max}(B)+h(\varphi)\);

(c) if \(\varphi\) is injective on \(A\), then \(\mu_{\max}(A)\le\mu_{\max}(B)+h(\varphi)\).

Divided by 2, (c) is Bost's inequality (Theorem 3 of [[bost-slope-inequality]]) in the case \(\varphi(A)\subset B\): then the contribution of the finite places to the height is non-positive and can be dropped, leaving the archimedean part. (a) and (b) are its forms with minimal slopes.

It is derived from a Euclidean form with a single constant. Let \(\rho,\rho'\) be two realisations, \(\varphi\colon L\to M\) a linear map of lattices, and \(C>0\) with \(\|\rho'(\varphi x)\|\le C\|\rho(x)\|\) for all \(x\).

Proposition 2 (the Euclidean form). In the units of \(\operatorname{slope}_\rho\): if \(\varphi\neq0\), then \(\mu_{\min}(L)-\log C\le\mu_{\min}(\varphi(L))\) and \(\mu_{\min}(L)\le\mu_{\max}(M)+\log C\); if \(\varphi\) is injective and \(L\neq0\), then \(\mu_{\max}(L)\le\mu_{\max}(M)+\log C\).

"Averaged over places" means: the height in Theorem 1 is the mean over the places, while Proposition 2 can only use one constant \(C\) for the whole realisation, which is at least \(\max_v\|\varphi\|_v\).

## Proof

Proposition 2. Let \(Q\) be a saturated submodule of \(\varphi(L)\) with \(Q\neq\varphi(L)\), and \(N=\varphi^{-1}(Q)\cap L\). It is saturated in \(L\), and \(\varphi\) induces a group isomorphism \(L/N\to\varphi(L)/Q\); with quotient norms on both sides (projections to orthogonal complements) this isomorphism has norm at most \(C\), so \(\operatorname{covol}(\varphi(L)/Q)\le C^{\operatorname{rk}}\operatorname{covol}(L/N)\), that is \(\operatorname{slope}(\varphi(L)/Q)\ge\operatorname{slope}(L/N)-\log C\ge\mu_{\min}(L)-\log C\). The infimum over \(Q\) gives the first inequality. From it and \(\mu_{\min}\le\operatorname{slope}\le\mu_{\max}\) (Proposition 2(b) of [[normalised-slopes]]), \(\mu_{\min}(L)-\log C\le\operatorname{slope}(\varphi(L))\le\mu_{\max}(M)\), the second inequality. If \(\varphi\) is injective, for every non-zero submodule \(N\subset L\) the map \(\varphi\colon N\to\varphi(N)\) is an isomorphism of norm at most \(C\), so \(\operatorname{slope}(N)-\log C\le\operatorname{slope}(\varphi(N))\le\mu_{\max}(M)\); take the supremum over \(N\).

Theorem 1. Let \(a_v=\|\varphi\|_v\); \(a_v>0\) because \(\varphi\neq0\) and each \(\sigma_v\) is injective. Replace the frame of the source by \(X_v/a_v\): the norm at \(v\) is multiplied by \(a_v\), the operator norm of \(\varphi\) at every place becomes 1, and so \(\|\rho'(\varphi x)\|^2=\sum_v\|\varphi x\|_v^2\le\sum_va_v^2\|x\|_v^2=\|\rho_{\mathrm{new}}(x)\|^2\): Proposition 2 applies with \(C=1\). On the other hand, multiplying the frames by \(c_v=a_v^{-1}\) adds \(\frac2{|P|}\sum_v\log c_v=-h(\varphi)\) to the normalised slope and to \(\mu_{\max}\), \(\mu_{\min}\) ([[normalised-slopes]]). Translating Proposition 2 with \(C=1\) back to the original frames gives (a), (b) and (c).

## Examples

\(K=\mathbb Q(i)\) has a single infinite place. With \(V=W=K\), the standard frame, and \(\varphi\) multiplication by \(1+2i\), \(h(\varphi)=\log|1+2i|^2=\log5\). Take \(A=\mathbb Z[i]\), \(\mu(A)=0\); \(\varphi(A)=(1+2i)\) is an ideal of norm 5 and \(\mu(\varphi(A))=-2\log5/2=-\log5\). (a) holds with equality: \(0-\log5=-\log5\). (b) with \(B=\mathbb Z[i]\) gives \(0\le0+\log5\); with \(B=\varphi(A)\) itself it gives \(0\le-\log5+\log5\), again with equality: divisibility exactly compensates the archimedean size, which is the product formula.

The effect of averaging shows only with several places. \(K=\mathbb Q(\zeta_8)\) has two complex places, at which \(\sqrt2\) takes the values \(\sqrt2\) and \(-\sqrt2\). Take \(V=W=K\) with the standard frame, \(A=\mathcal O_K\), and \(\varphi\) multiplication by the unit \(u=1+\sqrt2\): \(\|\varphi\|_{v_1}=1+\sqrt2\), \(\|\varphi\|_{v_2}=\sqrt2-1\), so \(h(\varphi)=\tfrac12\bigl(\log(1+\sqrt2)^2+\log(\sqrt2-1)^2\bigr)=0\), and Theorem 1(c) gives \(\mu_{\max}(A)\le\mu_{\max}(uA)\), with equality since \(uA=A\). Proposition 2 has to take \(C=1+\sqrt2\), which in normalised units loses \(2\log(1+\sqrt2)\approx1.763\).

## Role in this problem

The second step of the proof of [[frame-theorem]] is exactly this: the Harder–Narasimhan pieces of the source lattices with slope above \(s-\tau\) are sent by the period pairings into the step of the target lattice \(R^\vee\) of slope at least \(s-\tau\). The frame theorem gives inequality (A3) of [the accounting of the chain](#/book/part-chain) ([[seven-inequalities]]); its application to the actual lattices is [[slope-inequality-actual-lattices]].

## Sources

- bost-1996; paper-jaswal-zenodo §4.1 (the code uses squared norms, \(\mu=2\widehat\mu\); the proof of the classical inequality in the code) and §4.6 (`DescentSlope` in the covolume bound).
- alpoge-remark p. 4, timeline item 13 (Bost's slope inequality); paper-jaswal-zenodo §7, Table 3, item 13 (a clear counterpart in the code).
- alpoge-lean-archive: `src/Formalism/HarderNarasimhan/StatementPl.lean` (`SlopeIneqMean`, `Twist`, `PlLat`, `htMap`, `muMinDef`, `muMaxDef`); `src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/SlopeIneqMean.lean` (`slope_inequality_mean`, derived by `slopeIneqMean_of` from `Twist`, `PlLat` and `SlopeIneq`); `src/Formalism/HarderNarasimhan/Statement.lean` (`SlopeIneq`); `src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/SlopeIneq.lean` (`slope_inequality_general`).
