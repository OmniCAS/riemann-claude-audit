## Definition

Let \(E/F\) be a quadratic extension, \(V\) a Hermitian space over \(E\), and \(W\subset V\) a non-degenerate subspace whose orthogonal complement \(W^\perp\) has odd dimension \(2r+1\) and Witt index \(r\). Choose a maximal isotropic flag in \(W^\perp\), let \(N\) be the unipotent radical of the parabolic subgroup of \(U(V)\) stabilising this flag and acting trivially on \(W\), and let \(\nu\) be a character of \(N\) in general position, invariant under conjugation by \(U(W)\). \(H=U(W)\ltimes N\) is the **Bessel subgroup**.

Let \(\varphi\) be a cusp form on \(U(V)\) and \(\varphi'\) a cusp form on \(U(W)\) ([[automorphic-forms-adelic]]). The **Bessel period** is
\[
\mathcal P(\varphi,\varphi')=\int_{[U(W)]}\int_{[N]}\varphi(nh)\,\overline{\varphi'(h)}\,\nu(n)^{-1}\,dn\,dh .
\]
In codimension \(1\) (\(r=0\)) \(N\) is trivial and \(\mathcal P(\varphi,\varphi')=\int_{[U(W)]}\varphi(h)\overline{\varphi'(h)}\,dh\) is the **Gan–Gross–Prasad period** of \(U(n)\subset U(n+1)\): the Petersson inner product of the restriction of \(\varphi\) to the smaller group with \(\varphi'\). If \(U(W)\) is totally definite, \([U(W)]\) modulo an open compact subgroup is a finite union of quotients of a compact group, and the integral is a finite sum weighted by reciprocal orders of stabilisers.

Theorem (local multiplicity one). For every place \(v\) and irreducible smooth representations \(\pi_v\), \(\pi'_v\), \(\dim\operatorname{Hom}_{H(F_v)}\bigl(\pi_v\otimes\overline{\pi'_v}\otimes\nu_v^{-1},\mathbb C\bigr)\le1\).

So on \(\pi\otimes\overline{\pi'}\) the global period \(\mathcal P\) is a multiple of the product of the unique local functionals; this is the classical reason why such periods are determined only up to a scalar. At an infinite place where both groups are compact this is the multiplicity-free branching from \(U(n+1)\) to \(U(n)\) ([[weyl-character-branching]]).

The Gan–Gross–Prasad conjecture has two forms. In the form with Vogan packets: locally, for a pair of generic \(L\)-parameters of \(U(n+1)\times U(n)\), exactly one pair of representations in the Vogan packets over all relevant pure inner forms \((V,W)\) has a non-zero local Hom space; globally, for tempered cuspidal automorphic representations, there is a relevant pair of inner forms and members of the packets on which \(\mathcal P\) is not identically zero if and only if the central value \(L(\tfrac12,\pi_E\times\pi'_E)\) is non-zero, where \(\pi_E,\pi'_E\) are the base changes to \(\mathrm{GL}\). The pointwise refined form (of Ichino–Ikeda type) is: for factorisable \(\varphi,\varphi'\),
\[
\frac{|\mathcal P(\varphi,\varphi')|^2}{\langle\varphi,\varphi\rangle\langle\varphi',\varphi'\rangle}=C\cdot\frac{L(\tfrac12,\pi_E\times\pi'_E)}{L(1,\pi,\mathrm{Ad})\,L(1,\pi',\mathrm{Ad})}\prod_v\alpha_v(\varphi_v,\varphi'_v),
\]
where \(C\) is an explicit constant and the \(\alpha_v\) are normalised integrals of matrix coefficients, equal to \(1\) for almost all \(v\). For unitary groups in codimension \(1\), both the global conjecture and the refined form have been proved.

## Examples

The compact case. Embed \(U(1)\subset U(2)\) as \(\operatorname{diag}(z,1)\); \(\pi_{(a,0)}=\operatorname{Sym}^a\mathbb C^2\) is the space of homogeneous polynomials of degree \(a\) in \(x_1,x_2\). \(U(1)\) acts on the monomial \(x_1^jx_2^{a-j}\) by \(z^j\), so
\[
\pi_{(a,0)}\big|_{U(1)}=\bigoplus_{j=0}^{a}\pi_{(j)},
\]
where \(j\) runs exactly over the interlacing condition \(a\ge j\ge0\), each once. For each such \(j\) there is only one \(U(1)\)-invariant pairing \(\pi_{(a,0)}\otimes\overline{\pi_{(j)}}\to\mathbb C\) up to a constant, namely taking the coefficient of \(x_1^jx_2^{a-j}\); for \(j>a\) there is no non-zero pairing. This is “periods taking the values \(0\) or \(1\) (as dimensions) correspond to interlacing weights”.

The classical prototype. The case \(\mathrm{SO}(2)\subset\mathrm{SO}(3)\) is Waldspurger's formula: for a form \(\varphi\) on a definite quaternion algebra and a character \(\chi\) of an imaginary quadratic torus, the toric period satisfies \(|\mathcal P_K(\varphi,\chi)|^2/\langle\varphi,\varphi\rangle=C\cdot L(\tfrac12,\pi_K\otimes\chi)/L(1,\pi,\mathrm{Ad})\cdot\prod_v\alpha_v\), again normalised by the adjoint \(L\)-value.

## Role in this problem

For definite groups the local Hom spaces have dimension \(0\) or \(1\), and dimension \(1\) occurs exactly when the weights interlace, as in the example above.

The main line uses neither multiplicity one nor the Gan–Gross–Prasad conjecture, but Bessel subgroups and Bessel periods themselves. The space \(Y_0\) is the definite space \(X_0\) plus \(\varrho\) hyperbolic planes and a line of norm \(-N\), so \(X_0^\perp\) has odd dimension \(2\varrho+1\) and Witt index \(\varrho\): this is the case \(V=Y_0\), \(W=X_0\) of the definition above. The Bessel subgroup is \(R_0=U\rtimes\mathrm U(X_0)\), with a generic character \(\psi_U\) of \(U\) ([[spaces-x-y-w-v]]). For a source form \(\varphi\) (an algebraic modular form on \(\mathrm U(X_0)\)) and a linear form \(t\) on its values, put \(\mathcal W_\varphi(uh)=\psi_U(u)\,t\bigl(\rho(h_\infty^{-1})\varphi(h_{\mathrm f})\bigr)\); the Bessel period \(\int_{[R_0]}\mathcal W_\varphi(r)\overline{y(rg)}\,dr\) of a form \(y\) on \(Y_0\) converges on the compact quotient \([R_0]\), and the Poincaré map \(\mathcal P\) is defined by letting \(\langle y,\mathcal P\varphi\rangle\) be this period ([[source-forms]], [[poincare-map]]). Theorem B writes \(\mathcal P\varphi\) as a Poincaré series of Bessel functions at the real places and unfolds the Petersson products of these series over the double cosets of \(R_0\) ([[bessel-systems]], [[unfolding-second-moment]]). On the side of Theorem A, the seesaw identity unfolds Bessel periods step by step: one theta lift turns a Bessel period on a graded space into a period on the space whose string is one step shorter ([[unfolding-stages]], [[periods-unfolding]]).

## Sources

- Gan–Gross–Prasad 2012 (Bessel subgroups, Bessel periods, the local and global conjectures); Aizenbud–Gourevitch–Rallis–Schiffmann 2010 (\(p\)-adic multiplicity one); Sun–Zhu 2012 (archimedean multiplicity one); Ichino–Ikeda 2010, Harris 2014 (the refined form); Beuzart-Plessis–Liu–Zhang–Zhu 2021, Beuzart-Plessis–Chaudouard–Zydor 2022 (the global conjecture for unitary groups in codimension \(1\)); Waldspurger 1985 (toric periods); Gan–Ichino 2016 (Bessel periods under theta lifts).
- Lean (commit `72fead10`): `Lib/DiscreteSeries/Bruhat/FloorGroups.lean` and `Lib/General/Groups/BesselGroups.lean` (the Bessel subgroup); `New/UpperBound/Objects/PoincareMap.lean` (`New.Data.besselPeriod`, `New.Data.poincareAt`, `New.Data.inner_poincareAt`); `New/Spanning/Unfolding/PoincareSeries.lean` (`New.Filling.Fits.poincareSeries`, `New.Filling.Fits.petersson_poincare`); `Lib/Weil/Periods/Unfolding.lean` (`New.Grading.integral_besselGroup_unfold`: one unfolding step).
- Liu, *The Rhythm of Primes*, §16.5, Definition 16.10 and Proposition 16.11, p. 97; Appendix B.14, p. 470; Appendix B.15, Proposition B.27, p. 471.
