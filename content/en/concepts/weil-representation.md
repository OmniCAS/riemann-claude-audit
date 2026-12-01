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

The invariance of the theta distribution is the Poisson summation formula; it gives the functional equation of \(\zeta\) and the modularity of all theta series, and the theta correspondence ([[reductive-dual-pairs]], [[global-theta-lift]]) is built on it.

The main line uses an adelic form of this construction. For a Hermitian space with a point, the adelic Heisenberg datum is the product of the Fock datum at the real places and the data at the finite places (the indicator of a self-dual lattice times a semicharacter); the intertwining relation \(\omega(g)\varrho(x)\omega(g)^{-1}=\varrho(gx)\) with the Heisenberg action determines the Weil representation \(\omega\) through Schur's lemma, and the cocycle is shown to be trivial from local facts, without a Schrödinger model. The theta functional is given by the theta series of the vacuum; by Schur's lemma it is unique up to a scalar, and it does not depend on the group element used to move a space to the standard one, because two choices differ by a rational point ([[hermitian-forms-local-global]]). The Weil data of \(E\) are chosen for this construction ([[weil-data-e]], [[integral-vacuum]]). The proposition above is where the jets of the main line come from: for a standard space the series of theta values along the monomials is the Taylor series of the theta function, so the theta value of a datum at a polynomial vector is a derivative \(P(\partial)\vartheta(0)\) of the theta function at the origin ([[jets]], [[definite-theta-kernels]]). The Fock norm gives the unit of size of a derivative: a derivative of order \(j\) is charged \(s_\infty(j)=\log j!+j\log(M/\Omega)\), where \(\log j!=\log\|z^j\|^2\), and the Cauchy–Schwarz inequality above is the model of this charge ([[sizes-of-data]], [[jet-conjugates]]).

## Sources

- Stone 1930; von Neumann 1931; Weil 1964 (the metaplectic group, the Weil representation, invariance of the theta distribution); Shale 1962; Bargmann 1961 (Fock space and the Bargmann transform); Howe 1980 (the role of the Heisenberg group in harmonic analysis); Lion–Vergne 1980; Mœglin–Vignéras–Waldspurger 1987 (the \(p\)-adic Heisenberg group and Weil representation); Folland 1989 (the Bargmann transform and the Fock model); Kudla 1996 (formulas in the notes on the local theta correspondence).
- Lean (commit `72fead10`): `Lib/Weil/Construction/HeisenbergModel.lean`, `Lib/Weil/Construction/WeilOperators.lean` (Heisenberg data and vacua; `New.Heisenberg.IsVacuum.eq_smul_one_of_commute`: Schur's lemma); `Lib/Weil/Construction/AdelicRepresentation.lean` and `Lib/Weil/Construction/CanonicalTheta.lean` (`New.Space.exists_isThetaFunctional`, `New.Space.IsThetaFunctional.eq_smul`, `New.Space.theta_omega_eq_of_mapsTo_ratVectors`); `Lib/Weil/Construction/ThetaDictionary.lean` (the dictionary between the Fock model and classical theta functions); `Lib/Weil/Construction/ThetaJets.lean` (`New.Space.jetSeries`: the series of theta values along the monomials is the Taylor series); `New/Reduction/Data/AdmissibleData.lean` (`New.Data.jetSize`).
- Liu, *The Rhythm of Primes*, Appendix B.10, p. 467; §13.1, p. 59; §12.3, p. 54.
