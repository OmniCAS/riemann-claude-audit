## Definition

Let \(E/F\) be a CM extension and \((G,G')=(U(V),U(W))\) a global unitary dual pair; fix \(\psi\) and splitting characters, and let \(\omega\) be the Weil representation of \(G(\mathbb A)\times G'(\mathbb A)\) on \(\mathcal S(\mathbb X(\mathbb A))\), where \(\mathbb X\) is a Lagrangian subspace over \(F\) of the symplectic space \(\operatorname{Res}_{E/F}(V\otimes_EW)\) ([[reductive-dual-pairs]], [[weil-representation]]). For \(\phi\in\mathcal S(\mathbb X(\mathbb A))\) the **theta kernel** is
\[
\theta_\phi(g,h)=\sum_{x\in\mathbb X(F)}\bigl(\omega(g,h)\phi\bigr)(x),
\]
a function of moderate growth on \([G]\times[G']\). For a cusp form \(f\) on \(G\) ([[automorphic-forms-adelic]]) the **global theta lift** is
\[
\theta_\phi(f)(h)=\int_{[G]}\theta_\phi(g,h)\,\overline{f(g)}\,dg ,
\]
an automorphic form on \(G'\). For a cuspidal automorphic representation \(\pi\), \(\Theta(\pi)\) is the space spanned by all \(\theta_\phi(f)\) with \(f\in\pi\) and arbitrary \(\phi\). Sources differ on whether \(f\) is conjugated, on whether \(\pi\) or its contragredient is used, and on the normalisation of measures.

Convergence. When \(f\) is a cusp form the integral always converges absolutely, since \(f\) decreases rapidly and \(\theta_\phi\) has moderate growth. For the integral of the theta kernel itself, \(\int_{[G]}\theta_\phi(g,h)\,dg\), Weil proved absolute convergence for all \(\phi\) when \(V\) is anisotropic, or when \(\dim V\) minus the Witt index of \(V\) exceeds a bound depending only on \(W\) (in the orthogonal–symplectic case with \(W\) of dimension \(2n\) the bound is \(n+1\)). If \(G(F_\infty)\) is compact, \([G]\) is compact and there is no convergence question at all.

The definite case. Let \(V\) be totally definite and \(\phi=\phi_\infty\otimes\phi_f\) with \(\phi_f\) invariant under an open compact subgroup \(K_f\), for instance the characteristic function of a lattice. Write \([G]/K_f=\bigsqcup_i\Gamma_i\backslash G(F_\infty)\), where the representative \(g_i\) corresponds to a lattice class \(L_i\) of the genus and \(\Gamma_i\) is the (finite) automorphism group of \(L_i\) ([[genus-and-class]], [[definite-unitary-groups]]). The integral becomes the finite sum
\[
\theta_\phi(f)(h)=\operatorname{vol}(K_f)\sum_i\frac1{|\Gamma_i|}\int_{G(F_\infty)}\theta_\phi(g_\infty g_i,h)\,\overline{f(g_\infty g_i)}\,dg_\infty ,
\]
and the weights \(1/|\Gamma_i|\) are exactly those of the Siegel mass formula ([[siegel-mass-formula]]). If \(W\) is also definite and the Fock model is used at the infinite places, the value of \(f\) at \(L_i\) is a polynomial vector \(P_i\), and the integral over the compact group \(G(F_\infty)\) is only a projection onto the corresponding type; by the formula for the theta distribution in the Fock model, the value of the lift at \(L'\) is
\[
\sum_i\frac{c}{|\Gamma_i|}\,\bigl(P_i(\partial)\,\vartheta_{L_i,L'}\bigr)(0),
\]
where \(\vartheta_{L_i,L'}\) is the theta function of the lattice \(\operatorname{Hom}(L_i,L')\) and \(c\) a normalising constant. In other words, a theta lift between definite unitary groups is a matrix whose entries are derivatives at the origin of theta functions of pairs of lattices.

## Example

Take \(E=\mathbb Q(i)\), \(V=E\) with \(h(x,y)=x\bar y\) (rank \(1\), positive definite), and \(W\) the split skew-Hermitian space of dimension \(2\), so \(G'=U(1,1)\). The genus of \(L=\mathbb Z[i]\) has one class and \(\Gamma=\{\pm1,\pm i\}\). The lift of the constant function \(f=1\) (with the Gaussian and \(\mathbf 1_{\hat L}\), evaluated at \(\tau\)) is
\[
\frac14\sum_{x\in\mathbb Z[i]}q^{|x|^2}=\frac14+q+q^2+q^4+2q^5+\cdots ;
\]
the coefficient of \(q^5\) is \(8/4=2\), because \(|x|^2=5\) has the \(8\) solutions \((\pm1\pm2i,\pm2\pm i)\). This is a modular form of weight \(1\) ([[theta-series]]), and by the Siegel–Weil formula it is an Eisenstein series ([[siegel-weil-formula]]).

## Role in this problem

The chain of this route is a composite of maps of the finite-sum shape above ([[column-chain]], [[iterated-theta-lifts]]): the \(j\)-th step sends a form \(\varphi\) on \(U(X_j)\) to
\[
(K\varphi)(L')=\sum_i\frac1{|\operatorname{Stab}(L_i)|}\,\rho\cdot\bigl(P_{\varphi(L_i)}(\partial)\,\Theta_{L_i,L'}\bigr)(0),
\]
where \(\rho\) is a scalar, \(P_{\varphi(L_i)}\) a polynomial in a matrix variable, and the kernel \(\Theta_{L,L'}\) an explicit theta function, quasi-periodic for the lattice pair \((L,L')\), built from the normalised sigma function of an elliptic curve with complex multiplication ([[elliptic-curves]]). What the code writes out are three links: the abstract map of the chain is the derivative operator of this kernel (it holds by construction); the period on the side of the divisibility equals the column pairing on the side of the records (supplied by a lemma of the construction whose proof has not been read); and the stored pairing \(B_u\) equals, up to isometries and a non-zero constant, an inner product with a Poincaré series (derived from an identity of theta integrals that is a theorem in the code and whose proof has not been read, [[bessel-identity]]). No statement says that the kernel \(\Theta_{L,L'}\) or this pairing is the theta kernel of a Weil representation {{status:code-review}}. So “every step of the chain is a global theta lift” is a conditional statement: if \(\Theta_{L,L'}\) equals the theta kernel, in the Fock model, of the Weil representation of the dual pair \((U(X_j),U(X_{j+1}))\), then the matrix above is a theta lift, and Howe duality, the Siegel–Weil formula and the Rallis inner product formula all describe its image. The code also has a Weil representation characterised by axioms and proved to exist, with theta kernels and theta integrals, on the side of the records ([[separation-of-functionals]]).

## Sources

- Weil 1964; Weil 1965 (the convergence criterion for theta integrals); Rallis 1984; Kudla 1996 (the definition and conventions of global theta lifts); Gross 1999 (forms on definite groups are functions on finite sets).
- paper-rubinstein-zeta §I.7 (lifts between definite unitary groups are finite sums weighted by \(1/|\operatorname{Aut}L_i|\), with entries the derivatives at the origin of theta series of lattice pairs), Part II §6.1–§6.2 (the example (II.29) of \(\mathbb Z[i]\) and composition (II.31)); paper-adriazola-route §4.5 (the kernel is a theta function on a power of the CM curve); paper-jaswal-zenodo §4 (the kernels are written as derivatives of theta functions, not as coming from the Weil representation), §4.2 (comparison data match the index sets with lattice classes and the stabilisers with level-preserving stabilisers).
- alpoge-lean-archive: `src/Formalism/LocalToGlobal/KernelLattices/FirstKernelLawReading.lean` (the finite-sum formula in `TiedLift`, `UnfIsAll`, `KerEntTied.UnfAll`); `src/Development/AbelianVarietyTheory/Definitions/LatticeFrames/CxTiesOf.lean` (`DcPtG`); `src/Formalism/SharpRestriction/GlobalTheoremInputs.lean` (`BesselId`); `src/Formalism/LocalToGlobal/IndefiniteReal/LocalNewformFunction.lean` (`IsWeilDatumO`, `thetaKO`).
