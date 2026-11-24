## Definition

This section fixes the normalisation of slopes, heights and Harder–Narasimhan theory used by the route. The upshot is that the route's slopes and heights of maps are exactly twice those of Bost's normalisation, because sizes are measured with squared norms.

### Invariants in a Euclidean space

Let \(E\) be a finite-dimensional real inner product space and \(\Lambda\subset E\) an additive subgroup. If \(\Lambda\) is discrete, take a \(\mathbb Z\)-basis \(e_1,\dots,e_k\) and put \(\operatorname{covol}(\Lambda)=\det(\langle e_i,e_j\rangle)^{1/2}\) ([[covolume-gram-determinant]]) and \(\operatorname{rk}\Lambda=k\); the degree and the slope are
\[
\deg\Lambda=-\log\operatorname{covol}(\Lambda),\qquad\operatorname{slope}(\Lambda)=\frac{\deg\Lambda}{\operatorname{rk}\Lambda} .
\]
\(\mu_{\max}(\Lambda)\) is the supremum of the slopes of non-zero subgroups. A subgroup \(\Lambda'\subset\Lambda\) is saturated if \(\Lambda\cap\operatorname{span}_{\mathbb R}\Lambda'=\Lambda'\) ([[covolume-gram-determinant]]); the quotient \(\Lambda/\Lambda'\) is then realised as the orthogonal projection of \(\Lambda\) to \((\operatorname{span}\Lambda')^\perp\), and \(\mu_{\min}(\Lambda)\) is the infimum of the slopes of these quotients (\(\Lambda'\neq\Lambda\)). The zero subgroup is given covolume 1.

### The normalisation over a number field

Let \(K\) be a totally complex number field, \(n_K=[K:\mathbb Q]\), \(P\) its set of infinite places, and \(V\) a space with a basis and a frame \(X\), with realisation \(\rho_X\) ([[hermitian-frames-realisation]]). For a finitely generated \(\mathcal O_K\)-submodule \(N\), \(\operatorname{slope}_\rho(N)\) is the slope of \(\rho_X(N)\); in \(\mu_{\max}\) and \(\mu_{\min}\) the submodules and quotients are taken among \(\mathcal O_K\)-submodules.

Definition 1. The **normalised slope** of \(N\) is
\[
\mu(N)=2\operatorname{slope}_\rho(N)-\log2+\frac{\log|d_K|}{n_K},
\]
and \(\mu_{\max}(N)\), \(\mu_{\min}(N)\) are defined by the same affine change. For a \(K\)-linear map \(\varphi\colon V\to W\) between spaces with frames, its **height** is
\[
h(\varphi)=\frac1{|P|}\sum_{v\in P}\log\|\varphi\|_v^2 ,
\]
where \(\|\varphi\|_v\) is the operator norm between the two norms at \(v\).

Proposition 1. Let \(r\) be the \(K\)-rank of \(N\), \(\bar N\) the Hermitian \(\mathcal O_K\)-module with the metrics \(\|\cdot\|_v\) (at \(\sigma_v\) and \(\bar\sigma_v\)), \(\widehat\mu(\bar N)=\widehat\deg\,\bar N/(n_Kr)\) its slope in Bost's normalisation ([[arakelov-slope]]), and \(h_\infty(\varphi)=\frac1{n_K}\sum_{\sigma}\log\|\varphi\|_\sigma\) the archimedean part of Bost's height ([[height-of-linear-map]]). Then
\[
\mu(N)=2\,\widehat\mu(\bar N),\qquad \mu_{\max}(N)=2\,\widehat\mu_{\max}(\bar N),\qquad h(\varphi)=2\,h_\infty(\varphi).
\]

Proof. View \(N\) as a lattice in \(E=N\otimes_{\mathbb Z}\mathbb R\) with the inner product \(\sum_\sigma\langle\cdot,\cdot\rangle_\sigma\), summed over all \(n_K\) embeddings. The Arakelov degree is related to this covolume by \(\widehat\deg\,\bar N=-\log\operatorname{covol}+\tfrac r2\log|d_K|\) (for \(N=\mathcal O_K\) Minkowski's computation gives covolume \(\sqrt{|d_K|}\), and both sides are 0; the general case reduces to rank 1 through determinants). The realisation counts each complex place once, \(\|\rho(x)\|^2=\tfrac12\sum_\sigma\|x\|_\sigma^2\), so the covolume of \(\rho(N)\) is \(2^{-n_Kr/2}\) times the one above, and
\[
\operatorname{slope}_\rho(N)=\frac{\widehat\deg\,\bar N}{n_Kr}-\frac{\log|d_K|}{2n_K}+\frac{\log2}2 .
\]
Multiplying by 2 and adding \(-\log2+\log|d_K|/n_K\) gives \(\mu=2\widehat\mu\). The submodules run over the same family, so the same holds for \(\mu_{\max}\) and \(\mu_{\min}\). For the height, \(\sum_\sigma\log\|\varphi\|_\sigma=2\sum_{v\in P}\log\|\varphi\|_v\) and \(n_K=2|P|\).

In particular \(\mu(\mathcal O_K)=0\) for the standard frame, and \(\mu(\mathfrak a)=-2\log N\mathfrak a/n_K\) for an integral ideal \(\mathfrak a\). Replacing every frame by \(c_vX_v\) adds \(\frac2{|P|}\sum_v\log c_v\) to \(\mu\), \(\mu_{\max}\) and \(\mu_{\min}\).

### Harder–Narasimhan theory in this normalisation

\(\mu\) is an affine function of \(\operatorname{slope}_\rho\), so the classical theory ([[harder-narasimhan-filtration]]) holds unchanged. The route uses the following.

Proposition 2. Let \(L\) be a finitely generated \(\mathcal O_K\)-module and \(A,B\subset L\) submodules; \(\deg\), \(\operatorname{rk}\) and the slopes in (a)–(d) are the degree, \(\mathbb Z\)-rank and slope of \(\rho(\cdot)\), and passing to normalised slopes is the same affine change.

(a) Supermodularity: \(\operatorname{rk}(A+B)+\operatorname{rk}(A\cap B)=\operatorname{rk}A+\operatorname{rk}B\) and \(\deg A+\deg B\le\deg(A+B)+\deg(A\cap B)\).

(b) Characterisations: \(\mu_{\max}(L)\le\theta\) if and only if \(\deg N\le\theta\operatorname{rk}N\) for all \(N\subset L\); \(\theta\le\mu_{\min}(L)\) if and only if \(\theta(\operatorname{rk}L-\operatorname{rk}N)\le\deg L-\deg N\) for all \(N\subset L\); \(\mu_{\max}\) is attained by a saturated submodule; \(\mu_{\min}\le\mu\le\mu_{\max}\).

(c) Steps: let \(L_\theta\) be the sum of all non-zero submodules \(N\) with \(\mu_{\min}(N)\ge\theta\). Then \(L_\theta\) is saturated, \(\mu_{\min}(L_\theta)\ge\theta\), and \(L_\theta\) contains every such \(N\); as \(\theta\) varies, \(L_\theta\) runs through the terms of the Harder–Narasimhan filtration.

(d) The sequence of slopes: repeating the slope of each Harder–Narasimhan quotient as many times as its \(\mathbb Z\)-rank gives a decreasing sequence \(\mu_1\ge\cdots\ge\mu_t\), \(t=\operatorname{rk}\rho(L)=n_K\operatorname{rk}_KL\), with \(\mu_1=\mu_{\max}\), \(\mu_t=\mu_{\min}\) and \(\sum_j\mu_j=\deg L\), and every submodule satisfies \(\deg N\le\mu_1+\cdots+\mu_{\operatorname{rk}N}\) (the polygon inequality). This is the convention on the realisation; [[harder-narasimhan-filtration]] repeats each slope according to its \(\mathcal O_K\)-rank, so that the sequence has \(\operatorname{rk}_KL\) terms with sum \(\widehat\deg\,\bar L/n_K\). The two conventions must not be mixed.

(e) Duality and direct sums (in normalised slopes): the dual module \(L^\vee=\operatorname{Hom}_{\mathcal O_K}(L,\mathcal O_K)\) with the dual metrics satisfies \(\mu_{\max}(L^\vee)=-\mu_{\min}(L)\); an orthogonal direct sum satisfies \(\mu_{\max}(A\oplus B)=\max\) and \(\mu_{\min}(A\oplus B)=\min\).

Proof. (a) The equality of ranks is linear algebra. Let \(U=\operatorname{span}_{\mathbb R}\rho(B)\) and \(\pi\) the orthogonal projection to \(U^\perp\). The degree is additive over a saturated submodule and its quotient (Gram–Schmidt), the quotient being the projection to the orthogonal complement of the span of the submodule. \((A+B)\cap U\) is saturated in \(A+B\) and spans \(U\), so \(\deg(A+B)=\deg\bigl((A+B)\cap U\bigr)+\deg\pi(A+B)\), and \(\pi(A+B)=\pi(A)\). For \(A\) the quotient is the projection to \(W^\perp\), \(W=\operatorname{span}(A\cap U)\subset U\); with \(\pi_W\) the orthogonal projection to \(W^\perp\), \(\deg A=\deg(A\cap U)+\deg\pi_W(A)\). Since \(U^\perp\subset W^\perp\), \(\pi=\pi\circ\pi_W\); the part of \(A\) killed by \(\pi\) is exactly \(A\cap U\), already killed by \(\pi_W\), so \(\pi\) is injective on \(\pi_W(A)\). A projection does not increase lengths, hence \(\operatorname{covol}\pi(A)\le\operatorname{covol}\pi_W(A)\), that is \(\deg\pi(A)\ge\deg\pi_W(A)\). (For \(L=\mathbb Z^2\), \(B=\mathbb Ze_1\), \(A=\mathbb Z(1,1)\) the inequality is strict: \(\deg A=-\log\sqrt2\), \(\deg\pi(A)=0\).) Therefore
\[
\deg(A+B)-\deg A\ge\deg\bigl((A+B)\cap U\bigr)-\deg(A\cap U).
\]
Since \(\rho(L)\) is discrete and \(\rho(B)\) has full rank in \(U\), every element of \(L\cap U\) has a multiple in \(B\); hence \(A\cap U\) has the same rank as \(A\cap B\), and \((A+B)\cap U\) the same rank as \(B\), and the degrees of lattices of equal rank differ by the logarithm of the index. Inclusion induces an injection \((A\cap U)/(A\cap B)\to((A+B)\cap U)/B\), so \(\deg(A\cap U)-\deg(A\cap B)\le\deg((A+B)\cap U)-\deg B\). Adding the two inequalities gives the claim. (b)–(d) follow from (a) in the classical way: (a) shows that the sum of two submodules with \(\mu_{\min}\ge\theta\) again has this property, which gives (c), and (d) is the counting form of (c). The duality in (e) does not come from (a): for a saturated submodule \(N\subset L\), \((L/N)^\vee\) is a saturated submodule of \(L^\vee\), every saturated submodule of \(L^\vee\) arises in this way, and with the dual metrics \(\widehat\deg\,\overline{E^\vee}=-\widehat\deg\,\bar E\); so the slopes of submodules of \(L^\vee\) are exactly the negatives of the slopes of quotients of \(L\). This step needs Bost's normalisation: the constant term of \(\operatorname{slope}_\rho\) does not change sign under duality. For direct sums, \(\ge\) is clear; for \(N\subset A\oplus B\), as above the orthogonal projection to \(B\) does not increase lengths, so \(\deg N\le\deg(N\cap A)+\deg\pi_B(N)\), and the right side is at most the two ranks times \(\mu_{\max}(A)\) and \(\mu_{\max}(B)\); \(\mu_{\min}\) follows by duality.

## Examples

\(K=\mathbb Q(\sqrt{-5})\), \(n_K=2\), \(|d_K|=20\). By the example in [[hermitian-frames-realisation]], \(\operatorname{covol}\rho(\mathcal O_K)=\sqrt5\), so \(\operatorname{slope}_\rho=-\tfrac12\log\sqrt5\) and \(\mu(\mathcal O_K)=-\log\sqrt5-\log2+\tfrac12\log20=0\). For \(\mathfrak p=(2,1+\sqrt{-5})\), the covolume is \(2\sqrt5\) and \(\mu(\mathfrak p)=-\log(2\sqrt5)-\log2+\tfrac12\log20=-\log2\), exactly twice Bost's slope \(-\tfrac12\log N\mathfrak p\).

A Harder–Narasimhan filtration: the lattice \(L=\mathbb Ze_0+\mathbb Z\cdot2e_1\) in \(\mathbb R^2\). The sublattice \(\mathbb Ze_0\) has slope 0, \(L\) has slope \(-\tfrac12\log2\), and the quotient \(L/\mathbb Ze_0\) is \(\mathbb Z\cdot2e_1\), of slope \(-\log2\). So the filtration is \(0\subset\mathbb Ze_0\subset L\), the sequence of slopes is \((0,-\log2)\) with sum \(\deg L=-\log2\), \(\mu_{\max}=0\) and \(\mu_{\min}=-\log2\). The step \(L_\theta\) is \(\mathbb Ze_0\) for \(-\log2<\theta\le0\) and \(L\) for \(\theta\le-\log2\).

Numerical checks of slopes of small lattices and of the slope inequality are in [the computations](#/computations?at=bost-slopes).

## Role in this problem

The inequalities (A1)–(A7) of [the accounting of the chain](#/book/part-chain) and [[frame-theorem]] are stated in these units ([[seven-inequalities]]). The reason for squared norms lies on the side of size: Taylor coefficients are measured by squared Gaussian norms, \(\|z^a\|^2=a!\) ([[bost-slope-idea]]), so \(2e\log p\) is compared with \(\log\|T\|^2\). The same factor 2 appears in the local terms: an exponent \(y\) at a finite place \(w\) contributes \(2\ell_we_wy\) to a slope, with \(\ell_w=\log N(w)/n_K\) ([[slope-modification-finite-places]]). The proof of the frame theorem applies Markov's inequality to the Harder–Narasimhan slopes of the source lattices and sends each piece into the corresponding step of the target, which uses exactly (c) and (d) of Proposition 2 together with [[bost-type-slope-inequality]].

## Common pitfalls

When comparing with the literature, divide by 2: \(\mu\) and \(h\) here are twice Bost's \(\widehat\mu\) and archimedean height, while \(\operatorname{slope}_\rho\) differs from both, by a further constant depending on \(d_K\). \(\mu_{\max}\) is a supremum over \(\mathcal O_K\)-submodules; regarding \(\rho(N)\) merely as a \(\mathbb Z\)-lattice allows more sublattices and can give a larger supremum.

## Sources

- bost-1996; Bost 2001 (normalised degrees, slopes and heights); Stuhler 1976; Grayson 1984 (Harder–Narasimhan theory for lattices).
- paper-jaswal-zenodo §4.1 (the code computes slopes with squared norms, \(\mu=2\widehat\mu\)); paper-rubinstein-zeta §I.7 ((I.32) doubled for squared norms).
- alpoge-lean-archive: `src/Formalism/LatticeSlopes/Statement.lean` (`covol`, `deg`, `slope`, `muMax`, `IsSaturated`, `quot`); `src/Formalism/HarderNarasimhan/Statement.lean` (`muMin`, `hnStep`, `slopeList`, `DegSupermod`, `MuChar`, `HNStep`, `HNSlopes`, `HNExtreme`, `HNSum`, `Example`; `Duality` is duality for \(\mathbb Z\)-lattices); `src/Formalism/HarderNarasimhan/StatementPl.lean` (`muDef`, `muMaxDef`, `muMinDef`, `htMap`, `ht`, `size`, `SizeMu`, `Twist`); `src/Formalism/LocalRingCardinality/DataArith.lean` (`HLat`, `lw`, and the duality statement at the level of \(\mathcal O_K\), `bridge_dual_mu`).
