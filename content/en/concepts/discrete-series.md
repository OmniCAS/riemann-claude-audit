## Statement

Let \(G\) be a connected real reductive group with compact centre, \(K\) a maximal compact subgroup ([[unitary-groups-upq]]) and \(\mathfrak g\) the complexified Lie algebra.

Definitions. A **\((\mathfrak g,K)\)-module** is a complex vector space with compatible actions of \(\mathfrak g\) and \(K\), in which every vector lies in a finite-dimensional \(K\)-stable subspace on which \(K\) acts continuously, the derivative of the \(K\)-action being the action of \(\mathfrak k\). It is **admissible** if every irreducible representation of \(K\) (a **\(K\)-type**) occurs with finite multiplicity, and a **Harish-Chandra module** if it is admissible and finitely generated. The centre \(Z(\mathfrak g)\) of the universal enveloping algebra acts on an irreducible admissible module by scalars; the resulting homomorphism \(Z(\mathfrak g)\to\mathbb C\) is its **infinitesimal character**. By Harish-Chandra's isomorphism \(Z(\mathfrak g)\cong S(\mathfrak h)^W\), infinitesimal characters correspond to Weyl group orbits of \(\lambda\in\mathfrak h^*\); the finite-dimensional representation of highest weight \(\mu\) has infinitesimal character \(\mu+\rho\). An irreducible unitary representation \(\pi\) of \(G\) belongs to the **discrete series** if its matrix coefficients \(g\mapsto\langle\pi(g)v,w\rangle\) are square-integrable on \(G\).

Harish-Chandra proved that the \(K\)-finite vectors of an irreducible unitary representation form an irreducible Harish-Chandra module, dense and made of analytic vectors, which determines the representation.

Theorem (Harish-Chandra; Schmid). (a) \(G\) has discrete series if and only if \(\operatorname{rank}G=\operatorname{rank}K\), that is, \(G\) has a compact Cartan subgroup \(T\subset K\). (b) The discrete series are then parametrised by their **Harish-Chandra parameters**: regular \(\lambda\in i\mathfrak t_0^*\) such that \(\lambda+\rho\) is the differential of a character of \(T\), up to the Weyl group of \(K\); the representation \(\pi_\lambda\) has infinitesimal character \(\lambda\). (c) Let \(\Delta^+\) be the positive system for which \(\lambda\) is dominant, and \(\rho_c\), \(\rho_n\) the half sums of its compact and non-compact roots. The \(K\)-type with highest weight \(\Lambda=\lambda+\rho_n-\rho_c\), the **lowest \(K\)-type**, occurs in \(\pi_\lambda\) with multiplicity one; every \(K\)-type of \(\pi_\lambda\) has a highest weight \(\Lambda+\sum n_\beta\beta\) with \(n_\beta\ge0\) and \(\beta\) positive non-compact; and \(\Lambda\) determines \(\pi_\lambda\). (d) There is \(d_\pi>0\), the **formal degree**, depending on the Haar measure \(dg\), with
\[
\int_G\langle\pi(g)v,w\rangle\,\overline{\langle\pi(g)v',w'\rangle}\,dg=d_\pi^{-1}\langle v,v'\rangle\,\overline{\langle w,w'\rangle},\qquad d_{\pi_\lambda}=c_G\prod_{\alpha\in\Delta^+}\frac{|\langle\lambda,\alpha\rangle|}{\langle\rho,\alpha\rangle},
\]
with \(c_G\) depending only on \(dg\).

When \(G/K\) is a Hermitian symmetric domain, the **holomorphic discrete series** are those realised on spaces of holomorphic, vector-valued functions on \(G/K\); their parameters lie in one chamber, and they are lowest weight modules.

## Example

\(\mathrm{SL}_2(\mathbb R)\), \(K=\mathrm{SO}(2)=T\). Identify the characters \(e^{in\theta}\) of \(K\) with \(n\in\mathbb Z\); the roots are \(\pm2\), both non-compact, so \(\rho_c=0\) and \(\rho_n=\rho=1\). For \(k\ge2\) the holomorphic discrete series \(D_k\) acts on holomorphic functions on the upper half-plane with \(\|f\|^2=\int|f|^2y^k\,\frac{dx\,dy}{y^2}<\infty\) by \((D_k(g^{-1})f)(z)=(cz+d)^{-k}f(gz)\). Its Harish-Chandra parameter is \(\lambda=k-1\), the infinitesimal character of the \((k-1)\)-dimensional representation; its lowest \(K\)-type is \(\lambda+\rho_n=k\), spanned by \((z+i)^{-k}\), and the other \(K\)-types are \(k+2,k+4,\dots\).

The formal degree. Normalise \(dg\) as \(\frac{dx\,dy}{y^2}\) on \(G/K\) times the probability measure on \(K\), and let \(v\) be the unit lowest weight vector. For \(g\cdot i=x+iy\) one has \(|\langle D_k(g)v,v\rangle|^2=\bigl(4y/(x^2+(1+y)^2)\bigr)^k\), and
\[
\int_{\mathbb H}\Bigl(\frac{4y}{x^2+(1+y)^2}\Bigr)^k\frac{dx\,dy}{y^2}=4^k\sqrt\pi\,\frac{\Gamma(k-\frac12)}{\Gamma(k)}\int_0^\infty\frac{y^{k-2}\,dy}{(1+y)^{2k-1}}=\frac{4\pi}{k-1}
\]
(the \(x\)-integral first, then a Beta integral and the duplication formula), so \(d_{D_k}=\frac{k-1}{4\pi}\), proportional to \(|\langle\lambda,\alpha\rangle|=k-1\) as in (d). For \(k=6\) the integral is \(2.5132741=4\pi/5\).

For \(\mathrm U(n)\)-type root systems the product in (d) is a Vandermonde product in the entries of \(\lambda\), so raising one entry \(\lambda_s\) by \(1\) multiplies the formal degree by \(\prod_{s'\neq s}\bigl|\frac{\lambda_s+1-\lambda_{s'}}{\lambda_s-\lambda_{s'}}\bigr|\); the code uses this ratio of formal degrees in this form.

## Role in this problem

The archimedean components of the forms of the route are discrete series of unitary groups. The words of the accounting are Harish-Chandra parameters of the rank vector, interlacing sequences with large gaps ([[words-and-codes]]). The Poincaré series of [[near-orthogonality-theorem-s]] are built from matrix coefficients of discrete series of the top weight, which are integrable because the gaps are large; the expected dimension \(D_*\) contains their formal degrees; and in the main term of the Gram blocks the local masses cancel exactly against the formal degree. The dimension clause of Theorem S is a limit multiplicity statement with a rate: the multiplicity of a discrete series with all gaps at least \(Cr^{19}f^5\log(b\operatorname{rd}_E)\) is \(D_*\) up to a factor \(1+O(e^{-crf\log r})\) ([[pretrace-formula]]).

## Sources

- Harish-Chandra 1965, 1966 (discrete series); Schmid 1975, Hecht–Schmid 1975 (the lowest \(K\)-type and Blattner's formula); Knapp 1986 (an overview with examples; \(\mathrm{SL}_2(\mathbb R)\)); Wallach 1988 (Harish-Chandra modules); Lang 1975 (\(\mathrm{SL}_2(\mathbb R)\)).
- paper-jaswal-zenodo §4.1 (\(D_*\) as a product of a volume, indices and formal degrees); paper-rubinstein-zeta §III.8, (R3) (the limit multiplicity with a rate and the gap condition); paper-adriazola-route §4.6 (square integrability and weighted integrability of matrix coefficients of discrete series in the pre-trace formula).
- alpoge-lean-archive: `Formalism/SharpRestriction/CuspSpanNormBounds/OnePlaceEstimates.lean` (`FormalDegreeRatioAlt`, the ratio of formal degrees).
- Numbers: computed directly.
