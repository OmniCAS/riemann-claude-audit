## Definition

For every character \(\psi\) of the Galois group \(\mathcal G\) of a host, [[balance-identity|the balance identity]] introduces the function
\[
G^\Psi(\psi,y)=\sum_{n\le y}\Lambda(n)\,\psi(n)\Bigl(\frac yn-1\Bigr)+y\,\ell(\psi)\qquad(\psi\ne1),
\]
where \(\psi(p^i)=|I_p|^{-1}\sum_{x\in I_p}\psi(i\sigma_p+x)\) is a coset mean and \(\ell(\psi)\) an arbitrary constant. This page explains when these functions are the smoothed Chebyshev functions of Dirichlet L-functions.

Let the host satisfy (HR1)–(HR4) of [[host-field-existence]], with \(N=Q_Sqd\) and \(\mathrm{art}\colon(\mathbb Z/N)^\times\to\mathcal G\). For a character \(\psi\) of \(\mathcal G\), \(\psi\circ\mathrm{art}\) is a Dirichlet character modulo \(N\); let \(\chi_\psi\) be the unique primitive character inducing it ([[primitive-character-conductor]], [[induced-character]]).

Definition (compatibility of \(\ell\)). The family of constants \(\ell\) is **compatible** with the host if for every non-trivial character \(\psi\)
\[
\ell(\psi)=\frac{L'}{L}(1,\chi_\psi).
\]

Multiplying the coset means over the factorisation into prime powers, put \(\psi(n)=\prod_{p^i\Vert n}\psi(p^i)\) for \(n\ge1\); since \(\Lambda(n)\psi(n)\) vanishes except at prime powers, this gives the same \(G^\Psi\) as the convention "\(0\) away from prime powers" of [[balance-identity]].

## Statement

Proposition (the Fourier dictionary). Let the host satisfy (HR1)–(HR4), and let \(I_p\) and \(\sigma_p\) be the inertia groups and Frobenius elements (\(\sigma_p\) determined modulo \(I_p\)). For every character \(\psi\) of \(\mathcal G\):

(a) \(\psi(n)=\chi_\psi(n)\) for every \(n\ge1\); in particular \(p\) divides the conductor of \(\chi_\psi\) if and only if \(\psi\) is non-trivial on \(I_p\);

(b) \(\chi_\psi\) is trivial if and only if \(\psi\) is trivial;

(c) if \(\ell\) is compatible with the host, then \(G^\Psi(\psi,y)=\widehat G_{\chi_\psi}(y)\) for all \(y\), hence \(\operatorname{Re}G^\Psi(\psi,y)=G_{\chi_\psi}(y)\) ([[smoothed-chebyshev-functions]]);

(d) the characters trivial on \(\{0\}\times\{0\}\times A_0\) are the \(\psi_{\alpha,\beta,j}=(\alpha,\ \beta+\varepsilon_j,\ \psi_0^j)\) (\(\psi_0\) the target character, \(\varepsilon_j\) the parity of \(\psi_0^j\), second component modulo \(2\); Proposition 1 (v) of [[host-field-existence]]), and \(\chi_{\psi_{\alpha,\beta,j}}\) is the primitive character inducing \((\tfrac\cdot d)^\alpha(\tfrac\cdot q)^\beta\psi_0^j\), whose conductor is \(d^\alpha q^\beta\) times the conductor of \(\psi_0^j\).

## Proof

Put \(\chi'=\psi\circ\mathrm{art}\) and let \(f\) be its conductor; by definition \(f\mid m\) if and only if \(\chi'\) is trivial on \(\{u\equiv1\ (\mathrm{mod}\ m)\}\). Both sides are completely multiplicative (the right side because \(\chi_\psi\) is a Dirichlet character, the left side because \(\psi(p^i)=\psi(p)^i\), as shown below), so it suffices to compare them at primes.

(a) Let \(p\nmid N\). Then \(I_p=0\), \(\sigma_p=\mathrm{art}(p)\), and \(\psi(p^i)=\psi(\mathrm{art}\,p)^i=\chi'(p)^i=\chi_\psi(p)^i\).

Let \(p\mid N\) with \(p^v\Vert N\). By the description of inertia and Frobenius in cyclotomic fields (the proof of Proposition 2 of [[host]]), \(I_p=\mathrm{art}\{u\equiv1\ (\mathrm{mod}\ N/p^v)\}\) and \(\sigma_p=\mathrm{art}(u_p)\) with \(u_p\equiv p\ (\mathrm{mod}\ N/p^v)\) and \(u_p\equiv1\ (\mathrm{mod}\ p^v)\). The coset mean is \(\psi(i\sigma_p)\cdot|I_p|^{-1}\sum_{x\in I_p}\psi(x)\), which by [[character-orthogonality|orthogonality]] is \(0\) when \(\psi|_{I_p}\) is non-trivial and \(\psi(\sigma_p)^i\) when it is trivial.

If \(\psi|_{I_p}\) is non-trivial, \(\chi'\) is non-trivial on \(\{u\equiv1\ (\mathrm{mod}\ N/p^v)\}\), so \(f\nmid N/p^v\), that is \(p\mid f\), and \(\chi_\psi(p)=0\): the two sides agree. If \(\psi|_{I_p}\) is trivial, then \(f\mid N/p^v\) and \(p\nmid f\); \(u_p\) is prime to \(N\) and \(u_p\equiv p\ (\mathrm{mod}\ f)\), so \(\chi_\psi(p)=\chi_\psi(u_p)=\chi'(u_p)=\psi(\sigma_p)\), and the two sides agree again. This also proves the description of the conductor.

(b) \(E\subset\mathbb Q(\zeta_N)\), and restriction \(\operatorname{Gal}(\mathbb Q(\zeta_N)/\mathbb Q)\to\operatorname{Gal}(E/\mathbb Q)\) is surjective, so \(\mathrm{art}\) is surjective; \(\chi_\psi\) is trivial if and only if \(\chi'\) is, if and only if \(\psi\) is.

(c) By (a), \(\sum_{n\le y}\Lambda(n)\psi(n)(y/n-1)=\sum_{n\le y}\Lambda(n)\chi_\psi(n)(y/n-1)\); by (b), a non-trivial \(\psi\) gives a non-principal \(\chi_\psi\), so \(L(1,\chi_\psi)\ne0\), and compatibility gives the linear term \(y\frac{L'}L(1,\chi_\psi)\). Together this is \(\widehat G_{\chi_\psi}(y)\). For the trivial character \(G^\Psi\) is \(G\) by definition.

(d) By Proposition 1 (i)(v) of [[host-field-existence]], for \(\psi=\psi_{\alpha,\beta,j}\) we have \(\chi'(a)=(\tfrac ad)^\alpha(\tfrac aq)^\beta\psi_0(a)^j\); the moduli of the three factors are pairwise coprime, so they can be made primitive one at a time, and the conductors multiply.

## Examples

[The computations](#/computations?at=host-averaging) check (a) for two hosts: the character of order three modulo \(7\) with \((q,d,e)=(3,167,3)\) (\(|\mathcal G|=96\)), and the host of \(\zeta\) with \((3,23,2)\) (\(|\mathcal G|=16\)). For all characters and all \(p^i\le10^5\), the coset means computed from the inertia groups and Frobenius elements and the values \(\chi_\psi(p^i)\) computed independently from the local components differ by at most \(1.3\times10^{-15}\). The \(12\) characters trivial on \(A_0\) have conductors \(1,7,7,3,21,21,167,1169,1169,501,3507,3507\); for example \(\frac{L'}L(1,\psi_0)=0.689970+0.072253\,i\) and \(\frac{L'}L(1,(\tfrac\cdot{167}))=-0.953436\). For the host of \(\zeta\), \(\chi_C\) corresponds to \((\tfrac\cdot{23})\), with \(\frac{L'}L(1,(\tfrac\cdot{23}))=-0.422121\), the value on [[main-term-cancellation]]; \((1,1,0)\) corresponds to the real character of conductor \(69\), with \(\frac{L'}L=0.056523\).

## Role in this problem

The balance identity holds for arbitrary constants \(\ell\); only under compatibility is \(G^\Psi(\psi,\cdot)\) on the Fourier side the function \(\widehat G_{\chi_\psi}\) of a Dirichlet L-function, and only here do L-functions enter the argument. The combination that the core inequality reads off at \(x\) is therefore \(G_{\operatorname{cyc}\psi}(x)\) plus the terms of the bounded twists ([[kept-and-bounded-characters]], [[core-inequality]]), and the windowed Landau criterion relates it to the zeros ([[windowed-landau-criterion]]). Compatibility is used once more in the accounting: (Id4) asks for \(\lambda_1=\operatorname{Re}\ell(\chi_C)\), which under compatibility is \(\operatorname{Re}\frac{L'}L(1,(\tfrac\cdot d))\), exactly the constant in the CM period ([[main-term-cancellation]], [[gap-bound-top-inequality]]). In the formalization compatibility is one of the core hypotheses, met by taking \(\ell(\psi)=\frac{L'}L(1,\chi_\psi)\).

The dictionary is Fourier analysis on a finite group plus the explicit class field theory of cyclotomic fields; it involves no information about zeros.

## Common pitfalls

The balance identity is not an explicit formula in the analytic sense: it contains no sum over zeros and holds for arbitrary \(\ell\) ([[explicit-formula]], [[balance-identity]]). Passing from the analytic form of the host conditions to the host conditions involves no explicit formula either: it only replaces \(C\log X\) by \(CJ\log x\) when \(X\le x^J\) ([[host-conditions]]). The whole derivation from the accounting to the upper bound for \(G_{\operatorname{cyc}\psi}(x)\) uses no explicit formula; zeros appear only in the Landau criterion.

## Sources

- paper-adriazola-route §7.2 (\(G_\psi\) is the analog for the attached Dirichlet character), §7.3 (the identity holds for any constants), §9.3 item 8 (\(\theta\) gives a primitive character \(\chi_\theta\) through the Artin map).
- paper-jaswal-zenodo §3.6 (the balance identity and the choice of \(\frac{L'}L(1)\)), Table 1.
- Washington 1997: inertia groups and Frobenius elements in cyclotomic fields; Davenport 2000: primitive characters and conductors.
- alpoge-lean-archive: `Development/AutomorphicArithmetic/PrimitiveCosets/CoreAtH.lean` (`HostAddCharCompatible`, the compatibility); `Development/AutomorphicArithmetic/PrimitiveCosets/PrimRead.lean` (`UpperTheory.Comparison₂.prim_read`, that is (a)–(c)); `Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/Analytic.lean` (`HostRaw.dir`, `HostRaw.prim`, `IsPrimOf`); `Formalism/SizeWindowBrackets/FirstPrimeNeSecondPrime.lean` (`cosetMean`, `primVal`, `GPsi`); `Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/ExplicitFormulaErrorOfHostConditions.lean` (`EAtH.explicit_formula_error_of_host_conditions`, the one-line rewrite above; in the formalization it and the balance identity both carry analytic names without analytic content); `Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/ChBalance.lean` (`Deduction.ch_balance`).
