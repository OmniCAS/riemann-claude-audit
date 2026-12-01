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

All lifts of the main line are global theta lifts of this kind, of two sorts. Between definite spaces (the composite lift \(X_0\to\dots\to X_m\)) the integral is the finite sum above and the kernel consists of derivatives at the origin of theta functions of pairs of lattices; the main line takes this algebraic class sum as the definition and proves that the analytic theta lift with a joint harmonic as real datum is a constant (possibly zero), divided by the index of the level, times it ([[definite-theta-kernels]], [[composite-lift]]). From indefinite spaces (the chain of lifts \(Y_0\to\dots\to Y_m\) and the single lifts \(W_j\to V_j\); the last steps, from the definite \(Y_{m-1}\) and \(W_m\), are written in the same way) the lift is \(h\mapsto\int_{[U(S)]}\theta(\omega(g,h)\phi)\,y(g)\,dg\), with a Fock vector at the real places and a Schwartz–Bruhat function at the finite places as datum, and the Weil representation is twisted by characters of \(U(1)\), one of them the twist \(\vartheta\) ([[lift-chain]]). Convergence comes from two facts: forms of a discrete series type decay rapidly in the cusps while the theta kernel has moderate growth; and for data supported on maps of full rank at a split place the theta kernel itself decays rapidly. A lift takes forms of one type to forms of another through an edge between the two types, without Howe duality ([[local-theta-correspondence]]).

## Sources

- Weil 1964; Weil 1965 (the convergence criterion for theta integrals); Rallis 1984; Kudla 1996 (the definition and conventions of global theta lifts); Gross 1999 (forms on definite groups are functions on finite sets).
- Lean (commit `72fead10`): `Lib/Weil/DualPair/ThetaLiftConvergence.lean` (`New.Space.lift`: the theta lift; growth of theta kernels and convergence of lifts); `Lib/Weil/DualPair/KernelDecay.lean` (rapid decay of theta kernels for data supported on maps of full rank); `Lib/Weil/Lift.lean` (`New.formLift`, `New.IsEdge.isArrow`); `Lib/Weil/CompactLift/DefiniteThetaLift.lean` (`New.exists_lift_ofAlgForm_eq_smul`); `New/UpperBound/Objects/RowChain.lean` (`New.Data.liftY`, `New.Data.lowerChain`).
- Liu, *The Rhythm of Primes*, §16, Proposition 16.1, p. 90; §16.4, Proposition 16.9, p. 96; Appendix B.12, p. 468.
