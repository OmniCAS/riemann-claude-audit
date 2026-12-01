## Definition

General Eisenstein series are constructed as follows. Let \(G\) be a reductive group over a number field \(F\), \(P=MN\) a parabolic subgroup, \(\sigma\) an automorphic representation of \(M\), and \(\Phi(\cdot,s)\) a section of the normalised induced representation \(\operatorname{Ind}_{P(\mathbb A)}^{G(\mathbb A)}(\sigma\otimes|\cdot|^s)\). The series
\[
E(g,s,\Phi)=\sum_{\gamma\in P(F)\backslash G(F)}\Phi(\gamma g,s)
\]
converges absolutely when the real part of \(s\) is large. Langlands proved that it continues meromorphically to the whole complex plane and satisfies a functional equation, with constant terms given by intertwining operators.

Siegel Eisenstein series are the simplest class among them. Let \(E/F\) be a quadratic extension, \(W_n\) a split skew-Hermitian space of dimension \(2n\) with polarisation \(W_n=Y\oplus Y'\) (\(Y,Y'\) isotropic of dimension \(n\)), and \(G_n=U(W_n)\), which is \(U(n,n)\) at every real place. The **Siegel parabolic** \(P=MN\) is the stabiliser of \(Y'\), with
\[
m(a)=\begin{pmatrix}a&0\\0&{}^t\bar a^{-1}\end{pmatrix}\ (a\in\mathrm{GL}_n(E)),\qquad n(b)=\begin{pmatrix}1&b\\0&1\end{pmatrix}\ (b\ \text{Hermitian of size}\ n).
\]
For a character \(\chi\) of \(\mathbb A_E^\times/E^\times\) and \(s\in\mathbb C\), the **degenerate principal series** \(I(s,\chi)\) consists of the smooth functions with
\[
\Phi\bigl(n(b)m(a)g,s\bigr)=\chi(\det a)\,|\det a|_{\mathbb A_E}^{\,s+n/2}\,\Phi(g,s).
\]
Sections whose restriction to the maximal compact subgroup does not depend on \(s\) are called standard. The **Siegel Eisenstein series** is
\[
E(g,s,\Phi)=\sum_{\gamma\in P(F)\backslash G_n(F)}\Phi(\gamma g,s).
\]

Theorem. \(E(g,s,\Phi)\) converges absolutely for \(\operatorname{Re}s>n/2\), continues meromorphically to \(\mathbb C\), and satisfies the functional equation \(E(g,s,\Phi)=E(g,-s,M(s)\Phi)\), where \(M(s)\) is the intertwining operator. After normalisation it has only finitely many poles in \(\operatorname{Re}s>0\), all simple, at points of an explicit finite set.

Its Fourier expansion is indexed by Hermitian matrices \(\beta\), \(E=\sum_\beta E_\beta\) with \(E_\beta(g)=\int_{N(F)\backslash N(\mathbb A)}E(n(b)g)\,\psi(-\operatorname{tr}\beta b)\,db\); for non-degenerate \(\beta\), \(E_\beta\) factors into local Whittaker integrals, which at the point used by the Siegel–Weil formula are Siegel's local representation densities.

The Siegel–Weil section. Let \(V\) be a Hermitian space of dimension \(m\) and \(\phi\in\mathcal S(V^n(\mathbb A))\). In the Weil representation of \(U(V)\times G_n\) put \(\Phi_\phi(g)=(\omega(g)\phi)(0)\); then \(\Phi_\phi\in I(s_0,\chi_V)\) with \(s_0=\tfrac{m-n}2\) ([[weil-representation]]). It extends to a standard section \(\Phi_\phi(\cdot,s)\), and this is the Eisenstein series of the [[siegel-weil-formula]].

## Examples

The symplectic case \(n=1\) is the classical Eisenstein series. \(\mathrm{Sp}_2=\mathrm{SL}_2\) and the Siegel parabolic is the Borel subgroup. The normalisation here is the one consistent with the unitary case above, with sections satisfying \(\Phi\bigl(n(b)m(a)g,s\bigr)=|a|^{2s+1}\Phi(g,s)\); in Kudla's normalisation \(|a|^{s+1}\) the point below is \(s=k-1\). With a section of weight \(k\) at infinity and spherical sections at the finite places, \(E\) at the point \(s=\tfrac{k-1}2\) corresponds to
\[
E_k(\tau)=\frac12\sum_{\gcd(c,d)=1}(c\tau+d)^{-k}=1-\frac{2k}{B_k}\sum_{n\ge1}\sigma_{k-1}(n)q^n .
\]
For \(k=4\), \(B_4=-\tfrac1{30}\) and the coefficients are \(240\sigma_3(n)\); \(\sigma_3(n)=\prod_p\sum_{j\le v_p(n)}p^{3j}\) has exactly the shape of a product of local densities ([[modular-forms]]).

The unitary case \(n=1\), \(E=\mathbb Q(i)\). The Eisenstein series of weight \(1\) and character \(\chi_{-4}\) on \(U(1,1)\) is
\[
1+4\sum_{n\ge1}\Bigl(\sum_{d\mid n}\chi_{-4}(d)\Bigr)q^n=1+4q+4q^2+4q^4+8q^5+\cdots ,
\]
the same as the theta series of \(\mathbb Z[i]\) ([[theta-series]]). The coefficient \(8=4(1+\chi_{-4}(5))\) of \(q^5\) has a non-trivial local factor only at the split prime \(5\).

## Role in this problem

Siegel Eisenstein series are the other face of theta integrals: the Siegel–Weil formula says that the integral of a theta function over \([U(V)]\) is the value of such a series at \(s_0\) ([[siegel-weil-formula]]); the doubling method restricts it to \(U(V)\times U(V)\) and obtains an integral representation of the standard \(L\)-function, and from it the Rallis inner product formula ([[rallis-inner-product-formula]]).

The main line uses them only in Weil's convergent range, and not as functions of \(s\). \(P(F)\backslash G_n(F)\) is the set of rational Lagrangians (maximal isotropic subspaces) of \(W_n\), so the series \(\sum_{\gamma\in P(F)\backslash G_n(F)}(\omega(\gamma g)\phi)(0)\) of a Siegel–Weil section is the sum of the zero terms of \(\phi\) along the Lagrangians, a zero term being the value at \(0\) in the Schrödinger model of a splitting along the Lagrangian; this is Weil's original way of writing it ([[lit-siegel-weil-convergent]]). Continuation, functional equation and poles do not occur; the doubling identity, too, is used only when twice the rank of the source space is less than the rank of the target space, where only the Lagrangians that are graphs of isometries contribute ([[rallis-sharp-data]]).

## Sources

- Langlands 1976 (continuation and functional equation of Eisenstein series); Mœglin–Waldspurger 1995; Siegel 1939 (Eisenstein series of degree \(n\)); Kudla–Rallis 1988, 1994 (poles of Siegel Eisenstein series and Siegel–Weil sections); Tan 1999 (poles of Siegel Eisenstein series on \(U(n,n)\)); Shimura 1997 (Fourier coefficients and local densities); Weil 1965 (the sum over Lagrangians).
- Lean (commit `72fead10`): `Lib/SiegelWeil/Formula/LagrangianZeroTerms.lean` (`New.SiegelWeil.Lagrangian`, `New.SiegelWeil.Lagrangian.zeroTerm`, `New.SiegelWeil.zeroTerm_lagrangian_eq_theta`); `Lib/SiegelWeil/Formula/WeilRange.lean` (`New.SiegelWeil.siegel_weil`).
- Liu, *The Rhythm of Primes*, Appendix B.18, Theorem B.30, p. 473.
