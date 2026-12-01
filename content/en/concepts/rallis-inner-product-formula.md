## Statement

### The doubling method

Let \(E/F\) be a CM extension, \(X\) a Hermitian space of dimension \(n\), and \(G=U(X)\). Put \(X^\square=X\oplus(-X)\); it has dimension \(2n\) and the diagonal \(X^\Delta\) is a maximal isotropic subspace, so \(U(X^\square)\) is quasi-split (\(U(n,n)\) at infinity) and \(G\times G\subset U(X^\square)\). Take the stabiliser of \(X^\Delta\) as Siegel parabolic and a section \(\Phi(\cdot,s)\in I(s,\chi)\) ([[siegel-eisenstein-series]]). For \(f_1,f_2\) in a cuspidal automorphic representation \(\pi\) of \(G\), the **doubling integral** is
\[
Z(s,f_1,f_2,\Phi)=\int_{[G\times G]}E\bigl((g_1,g_2),s,\Phi\bigr)\,f_1(g_1)\,\overline{f_2(g_2)}\,\chi^{-1}(\det g_2)\,dg_1\,dg_2 .
\]

Theorem (Piatetski-Shapiro–Rallis). Unfolding the Eisenstein series, only the open orbit contributes:
\[
Z(s,f_1,f_2,\Phi)=\int_{G(\mathbb A)}\Phi\bigl(\delta\,(g,1),s\bigr)\,\langle\pi(g)f_1,f_2\rangle\,dg ,
\]
with \(\delta\) a representative of the open orbit. For factorisable data this is a product of local integrals \(Z_v(s)=\int_{G(F_v)}\Phi_v(\delta(g,1),s)\langle\pi_v(g)v_1,v_2\rangle\,dg\); at every place \(v\) where everything is unramified and the data are spherical, \(Z_v(s)=L_v(s+\tfrac12,\pi_v\times\chi_v)/d_v(s)\), where \(d_v\) is the normalising factor of the Eisenstein series, a product of Hecke \(L\)-factors. Hence
\[
Z(s,f_1,f_2,\Phi)=\frac{L^S(s+\tfrac12,\pi\times\chi)}{d^S(s)}\prod_{v\in S}Z_v(s),
\]
an integral representation of the standard \(L\)-function of \(\pi\) (the \(L\)-function of the base change of \(\pi\) to \(\mathrm{GL}_n(\mathbb A_E)\), twisted by \(\chi\)) ([[base-change-unitary-gl]]).

### The Rallis inner product formula

Let \(W\) be a skew-Hermitian space of dimension \(m\) and consider the theta lift of forms on \(G\) to \(U(W)\) ([[global-theta-lift]]). Expanding \(\langle\theta_{\phi_1}(f_1),\theta_{\phi_2}(f_2)\rangle\), the integral over \([U(W)]\) is a theta integral for the dual pair \((U(W),U(X^\square))\) on the other side of the seesaw ([[reductive-dual-pairs]]); by the Siegel–Weil formula it is the Siegel Eisenstein series at \(s_0=\tfrac{m-n}2\) ([[siegel-weil-formula]]), and what remains is the doubling integral.

Theorem (Rallis inner product formula, convergent range). In the range where the Siegel–Weil formula applies,
\[
\bigl\langle\theta_{\phi_1}(f_1),\theta_{\phi_2}(f_2)\bigr\rangle=\frac1\kappa\cdot\frac{L^S(s_0+\tfrac12,\pi\times\chi)}{d^S(s_0)}\prod_{v\in S}Z_v\bigl(s_0,\Phi_{\phi_1\otimes\bar\phi_2,v},f_{1,v},f_{2,v}\bigr),\qquad s_0=\tfrac{m-n}2 .
\]

Hence \(\theta(\pi)\ne0\) if and only if an \(L\)-value is non-zero (poles need separate care) and the local \(Z_v(s_0)\) are non-zero for suitable data, which is equivalent to the local theta lifts being non-zero ([[local-theta-correspondence]]). If \(m\ge2n\), then \(s_0+\tfrac12\ge\tfrac{n+1}2\ge1\), so the \(L\)-value lies where the Euler product converges or on the line \(\operatorname{Re}s=1\) where it does not vanish. In the stable range (the Witt index of \(W\) at every finite place is at least \(n\); for split \(W\) this is \(m\ge2n\)), non-vanishing of the global lift thus reduces to non-vanishing of the local lifts (Li's theorem). For a dual pair that is definite on both sides, stability at the finite places requires \(m\ge2n+2\), and at the infinite places the pair is compact, with a separate weight condition ([[theta-towers-stable-range]]). At the boundary and outside the convergent range there are regularised forms.

## Examples

Local integrals for compact groups. If \(G(F_v)\) is compact, the local integral reduces to an integral of matrix coefficients, and Schur orthogonality gives \(\int_{G(F_v)}|\langle\pi_v(g)u,u\rangle|^2dg=\|u\|^4/\dim\pi_v\): the “formal degree” of a compact group is the dimension. For instance, for the standard representation of \(U(2)\) and \(u=e_1\): \(\langle ge_1,e_1\rangle=g_{11}\), the first column of a Haar-random \(g\) is uniformly distributed on the unit sphere of \(\mathbb C^2\), \(|g_{11}|^2\) is uniform on \([0,1]\), and its mean is \(\tfrac12=1/\dim\).

The smallest case \(n=1\), \(m=2=2n\). \(G=U(1)\), \(\pi\) is a character \(\mu\) whose base change is \(\mu(z/\bar z)\); \(s_0=\tfrac12\), and the \(L\)-value in the inner product formula is the value at \(s=1\) of a Hecke \(L\)-function, \(L^S(1,\tilde\mu\chi)\). That it is non-zero is the classical theorem that \(L\)-functions do not vanish on \(\operatorname{Re}s=1\) ([[l-nonvanishing-re-one]]).

## Role in this problem

The doubling method is one of the main ways to obtain the analytic continuation and functional equation of standard \(L\)-functions of classical groups; the Rallis inner product formula ties the non-vanishing of theta lifts to \(L\)-values.

The main line uses the inner product formula in Weil's convergent range (twice the rank of the source space less than the rank of the target space), for rapidly decreasing forms, and does not evaluate the local integrals at the unramified places as \(L\)-factors but leaves them as a series summed over cosets: for finite data that are "sharp" at a level \(J\), \(\langle\Theta y',\Theta y\rangle\) equals a constant \(A\neq0\) depending only on the spaces and the real data, times the mass \(c\) of the data, times \(\sum_\gamma\mathrm{mc}(\gamma)\langle y',R(\gamma)y\rangle\), where \(\mathrm{mc}(\gamma)\) is the factor by which \(\gamma\) changes the matrix coefficient of the vacuum ([[rallis-sharp-data]]). Three things follow. First, the single lift \(W_j\to V_j\) is injective for every twist, and its Gram form is a non-zero constant independent of the twist, times a count at the level and at the conductor of the twist, times a sum of Hecke operators; this is the norm of one lift in Theorem C, and it also enters the norm of the chain and the comparison operator ([[adjoint-theta-lift]], [[single-lift]], [[triangle-of-lifts]], [[three-exchanges]]). Second, in rank one the coset sum is a partial Hecke \(L\)-value: a character of \(\mathrm U(1)\) lifted to a definite \(\mathrm U(2k)\) (\(k\ge2\)) has squared norm an explicit constant times \(L^D(k,\nu^{-1})\) divided by a partial Euler product ([[character-lift-hecke-l]]). Third, on the Galois side, the theta lift from a definite \(\mathrm U(n)\) to \(\mathrm U(n+s)\) (\(s>n\)) is non-zero ([[theta-lift-nonvanishing]]). How the constant changes when a hyperbolic plane is removed in the exchange identity is computed separately by the tower property, with partial Hecke \(L\)-values as the step factors ([[exchange-identity]]).

## Sources

- Piatetski-Shapiro–Rallis 1987 (the doubling method); Rallis 1984, 1987 (the inner product formula); Li 1990 (local theta lifts in the stable range); Li 1992 (the doubling method for unitary groups and non-vanishing in the stable range); Harris–Kudla–Sweet 1996; Kudla–Rallis 1994; Lapid–Rallis 2005 (local factors of doubling); Gan–Qiu–Takeda 2014, Yamana 2014 (the regularised inner product formula in general); Yang 1997, Harris–Li–Skinner 2005 (Hecke \(L\)-values as norms of theta lifts).
- Lean (commit `72fead10`): `Lib/SiegelWeil/RallisInner/Doubling.lean` (`New.SiegelWeil.integral_conj_theta_mul_theta`: the doubling identity; `New.SiegelWeil.inner_product_formula`); `Lib/SiegelWeil/RallisInner/SharpData.lean` (`New.SiegelWeil.IsSharp.petersson_lift_eq_integral`, `New.SiegelWeil.exists_petersson_formLift_eq_rallisSeries`, `New.vacuumSum_eq_L_div_eulerProd`); `New/Determinant/Norms/AdjointThetaLift.lean` (`New.Data.singleLift_injective`, `New.Data.exists_hasSum_rallisTerm_inner_singleLift`); `New/OneLift/HeckeValues/CharacterLiftNorm.lean` (`New.LValueData.inner_thetaLift_constForm_self`).
- Liu, *The Rhythm of Primes*, Appendix B.21, Theorem B.34, p. 479; §30, pp. 255–259; §35.3, p. 342.
