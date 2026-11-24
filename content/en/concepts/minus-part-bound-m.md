## Statement

Notation as on [[sign-decomposition]]: \(h^-_\ell(E,i)\) is the length of the minus part, \(N_E\) the conductor of \(E\), and \(\text{Ш}(\eta)\) the character components. For a Dirichlet character \(\eta\), \(\eta^\ast\) is the primitive character inducing it and \(B_{n,\eta^\ast}\) the generalised Bernoulli number ([[bernoulli-numbers]]).

\((\Psi)\) (the eigenspace bound, a statement of the code). Let \(E\) be an abelian CM field with \(E\subset\mathbb Q(\zeta_N)\), \(\ell\) an odd prime with \(\ell\nmid[E:\mathbb Q]\), \(\mathcal O\) a discrete valuation ring finite over \(\mathbb Z_\ell\) with normalised valuation \(v_{\mathcal O}\), \(i\ge1\), and \(\eta\colon\operatorname{Gal}(E/\mathbb Q)\to\mathcal O^\times\) with \(\eta(-1)=(-1)^{i+1}\). Then
\[
\operatorname{len}_{\mathcal O}\text{Ш}(\eta)\ \le\ v_{\mathcal O}\Bigl(N\prod_{p\le i+2}p\cdot B_{i+1,\eta^\ast}\Bigr).
\]

The prime bound. Under the conditions of \((\Psi)\), for every \(i\ge1\) and every finite set of odd primes not dividing \([E:\mathbb Q]\),
\[
\sum_\ell\log\ell\cdot h^-_\ell(E,i)\ \le\ [E:\mathbb Q]\log\bigl(16N^{i+2}(i+1)!\bigr).
\]

The Stickelberger bound (a statement of the code). There is a constant \(C\ge0\) such that for every CM field \(E\subset\mathbb Q(\zeta_N)\), every odd prime \(\ell\) (or \(\ell=2\) with \(\mu_4\subset E\)) and every \(i\ge1\), \(h^-_\ell(E,i)\) is finite and
\[
h^-_\ell(E,i)\log\ell\ \le\ C\,\ell\,[E:\mathbb Q]^2(i+1)\log^2(i\ell N).
\]

Theorem \((\mathrm M^-)\) (the minus-part bound). There is a constant \(C\) such that for every \(\chi\)-field \(E=E_{\psi,e,q,d}\) ([[sha-window-bound-v]]; \(e\ge2\), \((q,d)\) prime to \(M\)) and every \(t\ge2\),
\[
\sum_{\ell\ne2}\log\ell\sum_{1\le i<t}h^-_\ell(E,i)\ \le\ 3[E:\mathbb Q]\,t^2\log(tN_E)\ +\ C\sum_{2\ne\ell\mid o}\ell\,[E:\mathbb Q]^2t^2\log^2(t\ell N_E),
\]
with \(o\) the order of \(\psi\); for \(\psi=1\) the second term is absent.

## Proof

The prime bound from \((\Psi)\) (proof). Fix \(i\) and an odd prime \(\ell\) not dividing \([E:\mathbb Q]\), let \(\mathcal O\) be the ring of integers of \(\mathbb Q_\ell(\mu_{[E:\mathbb Q]})\), \(r_{\mathcal O}\) its ramification index, and \(v_\ell\) normalised by \(v_\ell(\ell)=1\), so that \(v_{\mathcal O}=r_{\mathcal O}v_\ell\). Step 1, converting lengths: for a finite \(\mathbb Z_\ell\)-module \(T\), \(\operatorname{len}_{\mathcal O}(T\otimes\mathcal O)=r_{\mathcal O}\operatorname{len}_{\mathbb Z_\ell}T\). By Proposition 4 on [[sign-decomposition]], the minus part \(\otimes\,\mathcal O\) is the direct sum of the character components \(\text{Ш}(\eta)\) with \(\eta(-1)=(-1)^{i+1}\), so \(h^-_\ell(E,i)=r_{\mathcal O}^{-1}\sum_\eta\operatorname{len}_{\mathcal O}\text{Ш}(\eta)\). Step 2, by \((\Psi)\), \(h^-_\ell(E,i)\le\sum_\eta v_\ell(\iota_\ell\alpha_\eta)\), where \(\alpha_\eta=N\prod_{p\le i+2}p\cdot B_{i+1,\eta^\ast}\in\mathbb Q(\eta)\) and \(\iota_\ell\) is a fixed embedding \(\bar{\mathbb Q}\to\bar{\mathbb Q}_\ell\). Step 3, integrality and non-vanishing: by (5) on [[bernoulli-numbers]], \(\alpha_\eta\) is an algebraic integer; \(\eta^\ast(-1)=(-1)^{i+1}\), so by (1) there \(\alpha_\eta\ne0\). Step 4, norms: \(\operatorname{Gal}(\bar{\mathbb Q}/\mathbb Q)\) acts on the values of characters, preserving parity, with \(\sigma(\alpha_\eta)=\alpha_{\sigma\circ\eta}\); the \(\alpha_{\eta'}\) over an orbit are exactly the images of \(\alpha_\eta\) under all embeddings of \(\mathbb Q(\eta)\), so the sum over an orbit is \(v_\ell(N_{\mathbb Q(\eta)/\mathbb Q}\alpha_\eta)\); multiplying by \(\log\ell\) and summing over \(\ell\) gives at most the logarithm of the absolute value of the non-zero integer \(N_{\mathbb Q(\eta)/\mathbb Q}\alpha_\eta\). Step 5, size: by (5), every conjugate of \(\alpha_\eta\) has absolute value at most \(16N^{i+2}(i+1)!\), so this logarithm is at most the size of the orbit times \(\log(16N^{i+2}(i+1)!)\). Summing over all orbits, with at most \([E:\mathbb Q]\) characters, gives the prime bound. The deduction is complete; its only premises are \((\Psi)\) and Proposition 4 {{status:paper}}.

\((\mathrm M^-)\) from the prime bound and the Stickelberger bound (complete proof). Take \(N=N_E\). The degree of \(E\) is \(4c\,2^e\) with \(c\mid o\), so every odd prime dividing \([E:\mathbb Q]\) divides \(o\). For the odd primes not dividing \([E:\mathbb Q]\) use the prime bound and sum over \(1\le i<t\). Since \(t\ge2\), \(16\le(tN)^4\); \(i<t\) gives \(N^{i+2}\le(tN)^{t+1}\) and \((i+1)!\le t^t\le(tN)^t\), so \(\log(16N^{i+2}(i+1)!)\le(2t+5)\log(tN)\), and
\[
\sum_{1\le i<t}[E:\mathbb Q](2t+5)\log(tN)=[E:\mathbb Q](t-1)(2t+5)\log(tN)\le3[E:\mathbb Q]t^2\log(tN),
\]
because \((t-1)(2t+5)=2t^2+3t-5\le3t^2\) for all \(t\). For the odd primes \(\ell\) dividing \(o\) use the Stickelberger bound: \(\sum_{i<t}C\ell[E:\mathbb Q]^2(i+1)\log^2(i\ell N)\le C\ell[E:\mathbb Q]^2t^2\log^2(t\ell N)\). Adding the two parts gives \((\mathrm M^-)\).

\((\Psi)\) and the Stickelberger bound have no readable written proof. In the code \((\Psi)\) is proved from two inputs, Poitou–Tate duality and unramified orthogonality ([[poitou-tate-duality]]). From them one first gets a reciprocity law for a pair of cocycles, and then an Euler-system argument with Gauss and Jacobi sums (Kolyvagin's derivative construction) bounds the character components; this part, about fifty files and seven thousand lines, has not been read. The Stickelberger bound is obtained in the code from a higher Stickelberger element: an element of \(\mathbb Z[G]\) annihilates \(\varphi(N_E)\text{Ш}^-\), the adjugate identity gives a bound for the exponent of the minus part, and a bound for the dimension of its \(\ell\)-torsion completes the length bound; this proof has not been read either.

## Examples

\((\Psi)\) is only an upper bound. \(E=\mathbb Q(\sqrt{-1})\), \(\ell=5\), \(i=4\): \(\chi_4\) is odd, \(\eta(-1)=-1=(-1)^{i+1}\), and \(\text{Ш}(\chi_4)\) lies in the minus part. \(N=4\), \(\prod_{p\le6}p=30\) and \(B_{5,\chi_4}=-\tfrac{25}2\), so the right side of \((\Psi)\) is \(v_5(4\cdot30\cdot(-\tfrac{25}2))=v_5(-1500)=3\); but \(\text{Ш}^1_5(\mathbb Q(\sqrt{-1}),4)=0\). The reason is an Euler factor: \(5\) splits in \(\mathbb Q(\sqrt{-1})\), and the trivial zero of the \(5\)-adic L-function at \(s=0\) makes all the Bernoulli numbers with \(i\equiv0\pmod4\) divisible by \(5\), while the group itself vanishes.

The shape \(t^2\log t\) in \((\mathrm M^-)\) cannot be improved. For \(\psi=1\), by the Mazur–Wiles theorem the sum over the odd twists over \(\mathbb Q\) is \(\sum_{i<t,\ i\ \text{odd}}\log|\text{numerator}(B_{i+1}/(i+1))|\), and it is part of the left side of \((\mathrm M^-)\) (by the injectivity on [[sha-window-bound-v]]); the computation gives \(55241.5\) at \(t=300\), against \(3t^2\log t=1.54\times10^6\), and the ratio tends to \(\tfrac1{12}\) as \(t\) grows ([computations](#/computations?at=sha-bernoulli)).

## Role in this problem

\((\mathrm M^-)\) is the minus part of the \(\text{Ш}\) window bound (V) ([[sha-window-bound-v]]). On the windows, \(\log(N_Et)\le2x^{\varepsilon/4}\) and \([E:\mathbb Q]\le N_E\), so the right side of \((\mathrm M^-)\) is at most \(K\exp(8x^{\varepsilon/4})\), far below \(\exp(\tfrac12x^\varepsilon)\) ([[joint-window-statement]]). That minus parts are controlled by Bernoulli numbers is the kind of result given by the Iwasawa main conjecture (Mazur–Wiles) or by the Euler system of Gauss sums (Kolyvagin, Rubin) ([[euler-systems]]); but the code states a bound for arbitrary abelian CM fields and arbitrary Tate twists \(i\), and gives its own proof.

## Sources

- paper-rubinstein-zeta §III.9.4 (the row “Minus part” of the table and the statement (III.260) of \((\Psi)\); comparison with the earlier claim that the minus part is a Stickelberger index bound; the proof passes through a reciprocity law, with files named after Kolyvagin's derivative and Jacobi sums), §III.9.5 (the example \(\mathbb Q(\sqrt{-1})\), \(\ell=5\), \(i=4\); \(\psi=1\) needs a descent), list (B) (the published counterpart covers less).
- paper-zhang-ihes §5.4 (the summation from the eigenspace bound to \(3n(h')^2\log(h'N_E)\); the argument with a higher Stickelberger element); paper-jaswal-zenodo §5.2.
- Mazur–Wiles 1984; Kolyvagin 1990; Rubin 1990 (appendix to Lang 1990), Rubin 2000 (*Euler Systems*); Washington 1997.
- alpoge-lean-archive: `src/Development/AutomorphicArithmetic/AutomorphicVarieties/OddResidueBounds/ZeroMemUnrHom.lean` (`PsiBound`, `StickBound`, `PrimeBound`); `src/Development/AutomorphicArithmetic/AutomorphicVarieties/OddResidueBounds/ThmBcOfPsiBound.lean` (`thmBc_of`, `stickBound`, `primeBound_of`, `thmBcFree_of`); `src/Development/AutomorphicArithmetic/AutomorphicVarieties/PrimeSetBoundDataOfPrimitiveChar.lean` (`ThmBc`, `ThmBcFree`); `src/Development/AutomorphicArithmetic/AutomorphicVarieties/StmtFields.lean` (`minusBound`); `src/Development/AutomorphicArithmetic/AutomorphicVarieties/PrimitiveFrobeniusFixed/Iv.lean` (`UpperTheory.V.ML.iv`: \((\Psi)\) from Poitou–Tate and unramified orthogonality); `src/Development/AutomorphicArithmetic/AutomorphicVarieties/PrimitiveFrobeniusFixed/IsAdmissiblePrimeListNil.lean` (`Rec`, the reciprocity law).
