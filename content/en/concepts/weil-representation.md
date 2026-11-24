## Definition

### The Heisenberg group and the Stone–von Neumann theorem

Let \(k\) be a local field of characteristic not \(2\) and \((\mathbb W,\langle\,,\rangle)\) a symplectic space of dimension \(2N\) over \(k\). The **Heisenberg group** \(H(\mathbb W)\) is the set \(\mathbb W\times k\) with the multiplication
\[
(w,t)(w',t')=\bigl(w+w',\,t+t'+\tfrac12\langle w,w'\rangle\bigr);
\]
its centre is \(\{0\}\times k\).

Theorem (Stone–von Neumann). Let \(\psi\) be a non-trivial additive character of \(k\). If \(k\) is non-archimedean, \(H(\mathbb W)\) has exactly one irreducible smooth representation \(\rho_\psi\) with central character \(\psi\), up to isomorphism; if \(k=\mathbb R\), it has exactly one irreducible unitary representation \(\rho_\psi\) with central character \(\psi\).

Given a polarisation \(\mathbb W=X\oplus Y\) into Lagrangian subspaces, \(\rho_\psi\) can be realised on the Schwartz–Bruhat space \(\mathcal S(Y)\):
\[
\bigl(\rho_\psi(x+y,t)\phi\bigr)(z)=\psi\bigl(t+\langle z,x\rangle+\tfrac12\langle y,x\rangle\bigr)\,\phi(z+y)\qquad(x\in X,\ y,z\in Y);
\]
this is the **Schrödinger model**.

### The metaplectic group and the Weil representation

\(\mathrm{Sp}(\mathbb W)\) acts on \(H(\mathbb W)\) by \(g\cdot(w,t)=(gw,t)\), fixing the centre. By uniqueness \(\rho_\psi\circ g\cong\rho_\psi\), so there is an operator \(\omega(g)\), unique up to a scalar, with \(\omega(g)\rho_\psi(h)\omega(g)^{-1}=\rho_\psi(g\cdot h)\). This gives a projective representation of \(\mathrm{Sp}(\mathbb W)\).

Theorem (Weil). This projective representation lifts to a genuine representation \(\omega_\psi\) of a two-fold cover \(\mathrm{Mp}(\mathbb W)\) of \(\mathrm{Sp}(\mathbb W)\); when \(k\ne\mathbb C\) and \(\mathbb W\ne0\) the cover does not split.

\(\mathrm{Mp}(\mathbb W)\) is the **metaplectic group** and \(\omega_\psi\) the **Weil representation** (also called the oscillator representation). The most common case is \(\mathbb W=V\otimes W_0\), where \(V\) is a quadratic space (\(Q(x)=\tfrac12(x,x)\), \(\dim V=m\)) and \(W_0=k^2\) is the two-dimensional symplectic space. Then \(\mathrm{SL}_2\times O(V)\) acts on \(\mathcal S(V)\) by
\[
\omega\begin{pmatrix}1&b\\0&1\end{pmatrix}\phi(x)=\psi\bigl(bQ(x)\bigr)\phi(x),\qquad
\omega\begin{pmatrix}a&0\\0&a^{-1}\end{pmatrix}\phi(x)=\chi_V(a)|a|^{m/2}\phi(ax),
\]
\[
\omega\begin{pmatrix}0&1\\-1&0\end{pmatrix}\phi=\gamma_V\,\hat\phi,\qquad \omega(h)\phi(x)=\phi(h^{-1}x)\quad(h\in O(V)),
\]
where \(\hat\phi(x)=\int_V\phi(y)\psi((x,y))\,dy\) (self-dual measure), \(\gamma_V\) is an eighth root of unity and \(\chi_V\) a quadratic character; for odd \(m\), \(\mathrm{SL}_2\) must be replaced by its double cover.

### The global Weil representation and the theta distribution

Over a number field \(F\), take \(\psi=\bigotimes_v\psi_v\) trivial on \(F\), and let \(\omega=\bigotimes_v\omega_{\psi_v}\) act on \(\mathcal S(Y(\mathbb A))\). The double cover splits over the rational points \(\mathrm{Sp}(\mathbb W)(F)\), and the **theta distribution** \(\Theta(\phi)=\sum_{y\in Y(F)}\phi(y)\) is invariant under \(\mathrm{Sp}(\mathbb W)(F)\): this is the Poisson summation formula. Hence \(\theta(g,\phi)=\Theta(\omega(g)\phi)\) is an automorphic form on \(\mathrm{Mp}(\mathbb W)(\mathbb A)\).

### The Fock model

Let \(k=\mathbb R\). Let \(\mathcal F_N\) be the Hilbert space of entire functions on \(\mathbb C^N\) with \(\|F\|^2=\int|F(z)|^2\pi^{-N}e^{-|z|^2}dz<\infty\). The monomials are pairwise orthogonal and
\[
\|z^\nu\|^2=\nu!=\nu_1!\cdots\nu_N!,
\]
since in each variable \(\int_{\mathbb C}|z|^{2a}\pi^{-1}e^{-|z|^2}dz=\int_0^\infty t^ae^{-t}\,dt=a!\). The Bargmann transform
\[
(Bf)(z)=\pi^{-N/4}\int_{\mathbb R^N}f(x)\exp\bigl(-\tfrac12(z\cdot z+x\cdot x)+\sqrt2\,z\cdot x\bigr)\,dx
\]
is a unitary isomorphism from \(L^2(\mathbb R^N)\) onto \(\mathcal F_N\); it sends the Gaussian \(\pi^{-N/4}e^{-x\cdot x/2}\) to \(1\) and the Hermite functions to \(z^\nu/\sqrt{\nu!}\). In \(\mathcal F_N\) the Heisenberg Lie algebra acts by multiplication by \(z_j\) and differentiation \(\partial/\partial z_j\), and the maximal compact subgroup \(U(N)\) of \(\mathrm{Sp}(2N,\mathbb R)\) acts by linear substitution of the variables times \(\det^{1/2}\); the \(U(N)\)-finite vectors are exactly the polynomials. This is the **Fock model**.

Proposition (the theta distribution in the Fock model). Let \(L\subset\mathbb R^N\) be a lattice and \(\Theta_L(\phi)=\sum_{x\in L}\phi(x)\). Put
\[
\vartheta_L(w)=\pi^{-N/4}\sum_{x\in L}\exp\bigl(-\tfrac12(w\cdot w+x\cdot x)+\sqrt2\,w\cdot x\bigr)\qquad(w\in\mathbb C^N).
\]
Then \(\Theta_L(B^{-1}P)=\bigl(P(\partial)\vartheta_L\bigr)(0)\) for every polynomial \(P\). Moreover \(\vartheta_L(w+\lambda/\sqrt2)=e^{w\cdot\lambda/\sqrt2+\lambda\cdot\lambda/4}\,\vartheta_L(w)\) for \(\lambda\in L\), that is, \(\vartheta_L\) is a theta function of \(L\) ([[theta-series]]).

## Proof

We prove the proposition. \(e_w(z)=e^{z\cdot w}\) is the reproducing kernel of \(\mathcal F_N\): for real \(w\), \(\langle F,e_w\rangle=F(w)\). Since \(B\) is unitary, \((Bf)(w)=\langle Bf,e_w\rangle=\langle f,B^{-1}e_w\rangle\); comparing with the integral formula for \(B\) gives \((B^{-1}e_w)(x)=\pi^{-N/4}\exp\bigl(-\tfrac12(w\cdot w+x\cdot x)+\sqrt2\,w\cdot x\bigr)\), so \(\Theta_L(B^{-1}e_w)=\vartheta_L(w)\). Substituting \(e_w=\sum_\nu w^\nu z^\nu/\nu!\) and comparing Taylor coefficients in \(w\) on both sides gives \(\Theta_L(B^{-1}z^\nu)=\partial^\nu\vartheta_L(0)\). Quasi-periodicity: the exponent equals \(-\tfrac12(x-\sqrt2w)\cdot(x-\sqrt2w)+\tfrac12w\cdot w\); replace the summation variable by \(x-\lambda\). ∎

## Examples

Modularity of theta series. Let \(V=\mathbb R^m\) be positive definite and \(L\) even unimodular; take \(\phi=\phi_\infty\otimes\mathbf 1_{\hat L}\) with \(\phi_\infty(x)=e^{-2\pi Q(x)}\). For \(g_\tau=\bigl(\begin{smallmatrix}1&u\\0&1\end{smallmatrix}\bigr)\bigl(\begin{smallmatrix}\sqrt v&0\\0&1/\sqrt v\end{smallmatrix}\bigr)\), \(\tau=u+iv\), the formulas above give \(\omega(g_\tau)\phi_\infty(x)=v^{m/4}e^{2\pi i\tau Q(x)}\), so \(\theta(g_\tau,\phi)=v^{m/4}\theta_L(\tau)\). The Gaussian is an eigenvector of \(\mathrm{SO}(2)\) of weight \(m/2\), and the theta distribution is invariant under \(\mathrm{SL}_2(\mathbb Q)\); together these say that \(\theta_L\) is a modular form of weight \(m/2\). For \(m=1\) and \(L=\mathbb Z\) this is \(\theta(1/t)=\sqrt t\,\theta(t)\), which Riemann used to prove the functional equation of \(\zeta\) ([[functional-equation-zeta]]).

The Fock norm. For \(N=1\), \(\|z^3\|^2=\int_0^\infty t^3e^{-t}dt=6\). In general \(\log\|z^a\|^2=\log a!=a\log a-a+O(\log a)\). If \(\vartheta=\sum_\nu c_\nu z^\nu\), the Cauchy–Schwarz inequality gives
\[
\bigl|P(\partial)\vartheta(0)\bigr|^2=\Bigl|\sum_\nu P_\nu\,\nu!\,c_\nu\Bigr|^2\le\|P\|^2\sum_{\nu}\nu!\,|c_\nu|^2 ,
\]
where \(P=\sum_\nu P_\nu z^\nu\) and the sum runs over the monomials occurring in \(P\).

## Role in this problem

The invariance of the theta distribution is the Poisson summation formula; it gives the functional equation of \(\zeta\) and the modularity of all theta series, and the theta correspondence rests on it ([[reductive-dual-pairs]], [[global-theta-lift]]).

On this route the Fock model supplies the unit of “size” of the chain: the squared size of a matrix entry of order \(a\) is at most \(a!\) times a Gaussian norm of the theta function, which is the Cauchy–Schwarz inequality above, so its logarithm is at most \(a\log a+O(a)\): \(\log a!\) gives \(a\log a-a\), and the Gaussian norm can also contribute terms of order \(a\), which the archimedean side has to compute exactly ([[period-map-height]], [[seven-inequalities]]). The proposition shows that Taylor coefficients are exactly the values of the theta distribution on polynomial vectors; so if the kernel of the chain is the theta kernel of the Weil representation of a dual pair, its matrix entries are the theta functional of the Fock model and the chain is a theta lift in the classical sense ([[iterated-theta-lifts]]); the code does not write out this identification {{status:code-review}}. On the side of the records the code characterises a Weil representation by axioms: it acts on functions on \(\operatorname{Mat}(\mathbb A_E)\) that are quasi-periodic under the rational points (theta functions), preserves this class, intertwines the Heisenberg action, leaves the value at the origin invariant under rational points, is unitary, and has a prescribed factor at the split places; its theta kernel is \(\omega(g,h)f(0)\). This is a model of the theta distribution above, and its existence is a theorem of the code {{status:code-review}}; it enters the construction of the records through [[separation-of-functionals]] and related statements.

## Sources

- Stone 1930; von Neumann 1931; Weil 1964 (the metaplectic group, the Weil representation, invariance of the theta distribution); Shale 1962; Bargmann 1961 (Fock space and the Bargmann transform); Howe 1980 (the role of the Heisenberg group in harmonic analysis); Lion–Vergne 1980; Mœglin–Vignéras–Waldspurger 1987 (the \(p\)-adic Heisenberg group and Weil representation); Folland 1989 (the Bargmann transform and the Fock model); Kudla 1996 (formulas in the notes on the local theta correspondence).
- paper-rubinstein-zeta Part II §6.5 (the local expression (6.2) of a matrix entry, the Fock norm (II.38)–(II.39) and the Cauchy–Schwarz inequality (II.40)); paper-adriazola-route §4.7 (the Weil representation and the linear model on the side of the records).
- alpoge-lean-archive: `src/Formalism/LocalToGlobal/IndefiniteReal/LocalNewformFunction.lean` (`IsThetaFunO`, `IsWeilDatumO`, `thetaKO`); `src/Development/AbelianVarietyTheory/Proofs/DecoratedLatticeProofs/ExistsWeilDatumHermitianPair.lean` (`weilDatumExists`).
