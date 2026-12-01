## Statement

Hecke L-functions have the following classical analytic properties ([[hecke-characters]], [[log-derivative-l]]). Write \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\).

**Theorem 1** (the functional equation of Hecke and Tate). Let \(\chi\) be a unitary Hecke character of a number field \(K\). After adding the Gamma factors at the infinite places and powers of the discriminant and the conductor, the completed L-function \(\Lambda(s,\chi)\) continues to a meromorphic function on \(\mathbb C\), with poles only when \(\chi=|\cdot|^{it}\), and satisfies \(\Lambda(s,\chi)=W(\chi)\Lambda(1-s,\bar\chi)\) with \(|W(\chi)|=1\). In particular, if \(E\) is a CM field, \(\Phi\) a CM type and \(\chi\) has infinity type \(n\ne0\) with respect to \(\Phi\), then the completed L-functions of \(\chi\) and \(\chi^{-1}\) are entire, and the factor in the functional equation splits into an archimedean part depending only on \(n\) and a finite part depending on \(\chi\), the conductor and \(s\).

**Theorem 2** (entireness and non-vanishing). Let \(\chi\) be a unitary Hecke character other than \(|\cdot|^{it}\), and \(T\) a finite set of primes. The L-function \(L^T(s,\chi)\) without the Euler factors at \(T\) continues to an entire function with no zeros on \(\operatorname{Re}s\ge1\); \((s-1)\zeta_K^T(s)\) also continues to an entire function with no zeros on \(\operatorname{Re}s\ge1\). In particular, for \(\chi\ne1\), \(L(s,\chi)\) is continuous at \(s=1\) and \(L(1,\chi)\ne0\).

**Theorem 3** (partial zeta functions of totally real fields). Let \(F\) be totally real, \(n=[F:\mathbb Q]\), \(\mathfrak d\) the different, and \(C,C'\) wide ideal classes with \(CC'=[\mathfrak d]\). Then the partial zeta functions satisfy
\[
d_F^{s/2}\Gamma_{\mathbb R}(s)^nZ_C(s)=d_F^{(1-s)/2}\Gamma_{\mathbb R}(1-s)^nZ_{C'}(1-s).
\]

**Theorem 4** (the logarithmic derivative at \(s=1\)). There is a \(C\) such that for every primitive Dirichlet character \(\chi\) of modulus \(q>1\),
\[
\Bigl|\frac{L'}{L}(1,\chi)-\sum_{\rho}\frac1{1-\rho}\Bigr|\le C\log(3q),
\]
where \(\rho\) runs over the zeros with \(0<\operatorname{Re}\rho<1\) and \(|\operatorname{Im}\rho|\le1\), with multiplicity. It is the case \(s=1\) of the expansion \(\frac{L'}{L}(s,\chi)=\sum_{|\gamma-t|\le1}\frac1{s-\rho}+O(\log q(|t|+2))\).

### The form used

The main line treats Hecke L-functions only at real \(s\), in forms weaker than Theorems 1 and 2. (a) Let \(\psi\) be a character of the finite ideles of a number field \(K\) that is the finite part of a Hecke character whose infinity type is given by integers, and \(S\) a finite set of primes. If \(\psi\ne1\), the partial L-function \(L^S(s,\psi)\) continues analytically to a neighbourhood of \(s=1\) and is continuous on \([1,\infty)\), and the mean of \(\psi\) over the primes of degree one is minus a non-negative integer; if \(\psi^2\ne1\), \(L^S(s,\psi)\) has no zero on \([1,\infty)\). The continuation does not use Poisson summation; it comes from Tate's integral by a Riemann sum (over \(\mathbb Q\) this is Müntz's formula). (b) The functional equation is written only for one class of characters of a CM field \(E\): the base change \(x\mapsto\nu(x/\bar x)\) of a character \(\nu\) of \(\mathrm U(1)\) of positive weight \(\mu\), tamely ramified exactly at a non-empty set of split places. Tate's argument continues its L-function to real \(x>-\min\mu\) and compares the absolute values at \(z\) and \(1-z\) (\(1\le z<\min\mu+1\)); since \(L\) has no zero at real \(x\ge1\), the continuation has no zero at the integers \(j>-\min\mu\). (c) The L-function of the base change of a character of \(\mathrm U(1)\) of weight \(e\ne0\), without the factors at \(S\cup\bar S\), has no zero at real \(s\ge1\). Theorems 3 and 4 do not occur in the main line; the partial zeta functions it uses are those of the ideal classes of an imaginary quadratic field ([[chowla-selberg-formula]]).

## Example

For \(F=\mathbb Q\), Theorem 3 has a single class, \(\mathfrak d=(1)\), \(C=C'\), \(Z_C=\zeta\), and the identity is Riemann's functional equation \(\Gamma_{\mathbb R}(s)\zeta(s)=\Gamma_{\mathbb R}(1-s)\zeta(1-s)\) ([[functional-equation-zeta]]). Check it at \(s=2\): the left side is \(\pi^{-1}\Gamma(1)\cdot\tfrac{\pi^2}6=\tfrac\pi6\); on the right \(\Gamma_{\mathbb R}(-1)=\pi^{1/2}\Gamma(-\tfrac12)=-2\pi\) and \(\zeta(-1)=-\tfrac1{12}\), whose product is also \(\tfrac\pi6\).

For \(K=\mathbb Q\), \(T=\{2\}\), \(\chi=1\), Theorem 2 says that \((s-1)(1-2^{-s})\zeta(s)\) is entire without zeros on \(\operatorname{Re}s\ge1\); its value at \(s=1\) is \(\tfrac12\).

## Role in this problem

The main line uses Hecke L-functions in three places. The non-vanishing and the densities over primes of degree one in (a) give the second inequality of class field theory, from which Chebotarev's theorem also follows ([[lit-global-artin-reciprocity]], [[lit-chebotarev-degree-one]]). The continuation and the non-vanishing at integers in (b) are used in the descent of the exchange identity along hyperbolic planes ([[exchange-identity]]). The non-vanishing of the Euler product in its region of convergence and the bound for its logarithm are used for the height bound of squared norms of rank-one theta lifts (a Hecke L-value times explicit factors) and in the sieve of the main term of Theorem B ([[twisted-value-heights]], [[global-sieve]]).

## Sources

- Hecke 1918, 1920 (continuation and functional equation of Hecke L-functions); Tate 1967 (the idelic proof, in Cassels–Fröhlich 1967, §2.5 and Main Theorem 4.4.1); Neukirch 1999 (partial zeta functions); Davenport 2000 (ch. 16, the expansion of \(L'/L\) over zeros); Titchmarsh 1986 (§2.11, Müntz's formula).
- Lean (commit `72fead10`): `Lib/ClassField/HeckeL/ContinuationAtOne.lean` (`New.IsHeckeOfType.exists_analyticAt_one_eulerProd`, `New.IsHeckeOfType.exists_hasPrimeDensity`, `New.IsHeckeOfType.eulerProd_ne_zero`: (a)); `Lib/SiegelWeil/Tower/FunctionalEquation.lean` (`New.Exchange.exists_analytic_extension_ne_zero`: (b)); `Lib/ClassField/Avatar/HeckeBaseChange.lean` (`New.AutChar.HasWeight.L_ne_zero`: (c)); `Lib/ClassField/HeckeL/EulerProduct.lean` (`New.eulerProd_ne_zero_and_abs_log_norm_le`, used in `New/OneLift/HeckeValues/AlgebraicPartSize.lean` and `New/Spanning/MainTerm/Frequencies.lean`).
- Liu, *The Rhythm of Primes*, Appendix B.19, Theorem B.32, p. 476; Appendix B.22, p. 479.
