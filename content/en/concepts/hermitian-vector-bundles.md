## Definition

Let \(K\) be a number field with ring of integers \(\mathcal O_K\) ([[ring-of-integers]]). A **Hermitian vector bundle** over \(\operatorname{Spec}\mathcal O_K\) is a pair
\[
\overline E=\bigl(E,(\|\cdot\|_\sigma)_{\sigma\colon K\to\mathbb C}\bigr),
\]
where \(E\) is a finitely generated projective \(\mathcal O_K\)-module of rank \(r\), and for each embedding \(\sigma\), \(\|\cdot\|_\sigma\) is a Hermitian norm on the complex vector space \(E_\sigma=E\otimes_{\mathcal O_K,\sigma}\mathbb C\); the family is invariant under complex conjugation: the conjugate-linear isomorphism \(E_\sigma\to E_{\bar\sigma}\), \(x\otimes a\mapsto x\otimes\bar a\), is an isometry. A Hermitian vector bundle of rank \(1\) is a Hermitian line bundle.

Morphisms are \(\mathcal O_K\)-linear maps. The usual constructions are these. A submodule \(F\subset E\) is saturated if \(E/F\) is torsion-free; with the restricted norms it is a sub-bundle, and \(E/F\) with the quotient norms is a quotient bundle. There are direct sums, the dual \(E^\vee=\operatorname{Hom}_{\mathcal O_K}(E,\mathcal O_K)\) with the dual norms, tensor products, exterior powers and the determinant \(\det\overline E=\Lambda^r\overline E\), and base change to an extension \(L/K\). The **restriction of scalars** \(\pi_*\overline E\) is \(E\) viewed as a \(\mathbb Z\)-module with the inner product \(\langle x,y\rangle=\sum_\sigma\operatorname{Re}h_\sigma(x,y)\), where \(h_\sigma\) is the Hermitian form of \(\|\cdot\|_\sigma\); it is a Euclidean lattice of rank \(rn_K\).

Examples. For \(K=\mathbb Q\) there is one embedding, and a Hermitian norm invariant under complex conjugation is the complexification of a Euclidean norm on \(E_{\mathbb R}\); so the Hermitian vector bundles over \(\mathbb Z\) are the Euclidean lattices ([[euclidean-lattice]]). The trivial line bundle \(\overline{\mathcal O}_K\) has \(\|x\|_\sigma=|\sigma(x)|\); a fractional ideal \(\mathfrak a\) with the same norms is also a Hermitian line bundle. Totally positive definite Hermitian lattices are Hermitian vector bundles over the ring of integers of a CM field ([[hermitian-lattices]]).

Proposition (Poisson formula). For a Euclidean lattice \(\overline E\) put \(h^0_\theta(\overline E)=\log\sum_{v\in E}e^{-\pi\|v\|^2}\). Then
\[
h^0_\theta(\overline E)-h^0_\theta(\overline{E^\vee})=\widehat{\deg}\,\overline E ,
\]
where \(\widehat{\deg}\,\overline E=-\log\operatorname{covol}(\overline E)\) ([[covolume-gram-determinant]]) and \(E^\vee\) is the dual lattice ([[dual-lattice]]).

## Proof

The Fourier transform of \(f(x)=e^{-\pi\|x\|^2}\) on \(E_{\mathbb R}\) is \(f\) itself. Poisson summation gives \(\sum_{v\in E}f(v)=\operatorname{covol}(\overline E)^{-1}\sum_{w\in E^\vee}\hat f(w)=\operatorname{covol}(\overline E)^{-1}\sum_{w\in E^\vee}f(w)\). Take logarithms. ∎

## Intuition

Hermitian vector bundles are the arithmetic analogue of vector bundles on curves. Let \(X\) be a smooth projective curve of genus \(g\) over a field \(k\) and \(\mathcal E\) a vector bundle (locally free sheaf) of rank \(r\). Its degree is \(\deg\mathcal E=\deg\det\mathcal E\) and its slope \(\mu(\mathcal E)=\deg\mathcal E/r\); \(\mathcal E\) is semistable if every sub-bundle has slope at most \(\mu(\mathcal E)\). Every vector bundle has a unique filtration whose successive quotients are semistable with strictly decreasing slopes; this is the prototype of [[harder-narasimhan-filtration]]. The Riemann–Roch theorem and Serre duality give \(h^0(\mathcal E)-h^0(\mathcal E^\vee\otimes\omega_X)=\deg\mathcal E+r(1-g)\) ([[riemann-roch-curves]]).

\(\operatorname{Spec}\mathcal O_K\) is like an affine curve, the infinite places are the "missing points", and metrics there compactify the curve. The dictionary: the function field \(k(X)\) corresponds to \(K\); vector bundles to Hermitian vector bundles; \(\deg\) to the Arakelov degree \(\widehat{\deg}\) ([[arakelov-degree]]); the dimension \(h^0\) of global sections to the abundance of short vectors, for example \(h^0_\theta\) above; Riemann–Roch to the Poisson formula above, and also to Minkowski's theorem ([[minkowski-convex-body]]). One difference is worth remembering: on the projective line every vector bundle is a direct sum of line bundles \(\mathcal O(a_i)\), so a semistable bundle is \(\mathcal O(a)^r\); but the hexagonal lattice \(A_2\) is semistable without being an orthogonal sum of two rank-one lattices of the same slope (it has \(6\) shortest vectors, a square lattice only \(4\)).

## Examples

\(t\mathbb Z\subset\mathbb R\) (generator of length \(t\)) has dual \(t^{-1}\mathbb Z\) and degree \(-\log t\). For \(t=\tfrac12\): \(h^0_\theta(\tfrac12\mathbb Z)=\log\sum_ne^{-\pi n^2/4}\approx0.693154\) and \(h^0_\theta(2\mathbb Z)\approx0.000007\), with difference \(0.693147\approx\log2\). When the degree is large the dual has no short vectors and \(h^0_\theta\) is almost the degree, just as \(h^1=0\) on a curve once the degree exceeds \(2g-2\).

The hexagonal lattice \(A_2\): \(h^0_\theta(A_2)\approx0.230944\) and \(h^0_\theta(A_2^\vee)\approx0.087103\), with difference \(0.143841\), which is exactly \(\widehat{\deg}\,A_2=\log\tfrac2{\sqrt3}\).

The trivial line bundle over \(\mathbb Q(i)\): \(\pi_*\overline{\mathcal O}_K\) is \(\mathbb Z[i]\) with \(\|x\|^2=2|x|^2\), the square lattice enlarged by \(\sqrt2\), of covolume \(2=\sqrt{|d_K|}\) ([[discriminant-different]]).

## Role in this problem

The lattices \(N_u\), \(R\) and \(R^\vee\) compared in the accounting are Hermitian vector bundles over the ring of integers of a totally complex Galois number field \(K\): they are \(\mathcal O_K\)-lattices in spaces of automorphic forms, with metrics at the complex places coming from Petersson products ([[seven-inequalities]], [[seven-inequalities]], [[petersson-inner-product]]). The route records the metric by one frame matrix per complex place, and turns the lattices into Euclidean lattices through a realisation that takes each complex place once; this realisation is \(\pi_*\overline E\) scaled down by \(\sqrt2\) ([[hermitian-frames-realisation]]). The analogy above is also the analogy of the whole route: the space of auxiliary functions in Stepanov's method corresponds to the lattice \(N_u\), and the many sections given by Riemann–Roch correspond to the many short vectors of the lattice ([[stepanov-method]], [[function-field-analogy]]).

## Sources

- Bost 1996; Gaudron 2008 (Hermitian vector bundles and their operations); Bost 2020 (the theta invariant \(h^0_\theta\) and the Poisson formula); van der Geer–Schoof 2000 (effectivity of Arakelov divisors and \(h^0\)).
- Harder–Narasimhan 1975; Grothendieck 1957 (vector bundles on the projective line).
- paper-adriazola-route §3.2 (comparison with Stepanov's method), §4.3 (the Hermitian lattices of the accounting).
- alpoge-lean-archive: `src/Formalism/HermitianLattices/StatementMaj.lean` (`majAt`, `realize`).
