## Statement

This page extends [[inert-prime-identity|the inert-prime identity]] from one quadratic field to a host field: the nodes vary with the place, and the characters become all characters of the Galois group of the host. The notation is that of [[host]]: \(\mathcal G=(\mathbb Z/2)^2\times H\), \(\Phi=\{e_1=0\}\), \(f=|\Phi|=2|H|\), the partner map \(p_t(g)=g+(1,1,0)+(0,0,t)\), and \(\chi_C(g)=(-1)^{e_1}\), the only non-trivial character trivial on \(\Phi\). Let the arithmetic data \((q,d,I_p,\sigma_p)\) satisfy the host facts \((\mathrm{HF})_S\). \(\mathcal G\) has \(|\mathcal G|=2f\) characters.

Definition 1 (coset means and \(G^\Psi\)). For a character \(\psi\) and a prime power \(p^i\) put
\[
\psi(p^i)=\frac1{|I_p|}\sum_{x\in I_p}\psi(i\sigma_p+x),
\]
and \(\psi(n)=0\) when \(n\) is not a prime power. For every non-trivial \(\psi\) choose any complex number \(\ell(\psi)\) and put
\[
G^\Psi(1,y)=G(y),\qquad G^\Psi(\psi,y)=\sum_{n\le y}\Lambda(n)\,\psi(n)\Bigl(\frac yn-1\Bigr)+y\,\ell(\psi)\quad(\psi\ne1),
\]
where \(G\) is the [[smoothed-chebyshev-functions|smoothed Chebyshev function]].

Definition 2 (local excess, main term, Fourier side). For \(a>0\), \(t\in H\) and \(w\colon\Phi\to(0,\infty)\) put
\[
\begin{aligned}
\mathrm{ASK}(a,t,w)&=2\sum_{\substack{p\notin S\cup\{d\}\\ \sigma_p\notin\Phi}}\log p\sum_{i\ \text{odd}}\Bigl(\frac a{p^i}-w\bigl(p_t(i\sigma_p)\bigr)\Bigr)_++\log d\sum_{i\ge1}\Bigl(\frac a{d^i}-w(p_tg_i)\Bigr)_+,\\
\mathrm{MAIN}(a,w)&=a\Bigl(\log a-1-\gamma+\ell(\chi_C)-\frac1f\sum_{\rho\in\Phi}\log w(\rho)\Bigr),\\
\mathrm{De}(a,t,w)&=\frac1f\sum_{g\notin\Phi}\ \sum_{\psi}\overline{\psi(g)}\;w(p_tg)\;G^\Psi\Bigl(\psi,\frac a{w(p_tg)}\Bigr),
\end{aligned}
\]
where \(g_i\) is the unique element of the coset \(i\sigma_d+I_d\) outside \(\Phi\), and the last inner sum runs over all \(2f\) characters. \(\mathrm{ASK}\) is the **local excess**: each inert prime power \(p^i\) falls in the class \(i\sigma_p\) outside \(\Phi\) and is counted by its truncated credit under the node of the partner place \(p_t(i\sigma_p)\) ([[inert-prime-credit]]). \(\mathrm{MAIN}\) is the **main term**, and \(\mathrm{De}\) the **Fourier side**, a combination of the values of the \(G^\Psi\) of the characters at the nodes.

Theorem (the balance identity). Under \((\mathrm{HF})_S\), for every choice of the constants \(\ell(\psi)\), every \(a>0\), \(t\in H\) and \(w\colon\Phi\to(0,\infty)\),
\[
\mathrm{ASK}(a,t,w)-\mathrm{MAIN}(a,w)=\mathrm{De}(a,t,w).
\]
\(\mathrm{ASK}\) involves only terms with \(p^i<a/\min w\), so truncating the sums over \(p\) and \(i\) at any \(N\ge a/\min w\) leaves the identity unchanged.

The proof uses two lemmas on finite groups.

Lemma 1 (coset orthogonality). For \(g\in\mathcal G\) and a prime power \(p^i\),
\[
\frac1{|\mathcal G|}\sum_\psi\overline{\psi(g)}\,\psi(p^i)=\frac1{|I_p|}\,\mathbf 1\bigl[g\in i\sigma_p+I_p\bigr].
\]

Lemma 2 (the colour sum). \(\displaystyle\sum_{g\notin\Phi}\overline{\psi(g)}\) equals \(f\) for \(\psi=1\), \(-f\) for \(\psi=\chi_C\), and \(0\) for every other character.

## Proof

Lemma 1. By definition the left side is \(\frac1{|I_p|}\sum_{x\in I_p}\frac1{|\mathcal G|}\sum_\psi\psi(i\sigma_p+x-g)\). By the [[character-orthogonality|orthogonality of characters]] the inner average is \(1\) when \(i\sigma_p+x=g\) and \(0\) otherwise; summing over \(x\in I_p\), at most one \(x\) qualifies, and one does if and only if \(g\in i\sigma_p+I_p\).

Lemma 2. \(\mathcal G\setminus\Phi=g_0+\Phi\) with \(g_0=(1,0,0)\), so \(\sum_{g\notin\Phi}\overline{\psi(g)}=\overline{\psi(g_0)}\sum_{\rho\in\Phi}\overline{\psi(\rho)}\). By orthogonality on the subgroup \(\Phi\), the last sum is \(f\) when \(\psi|_\Phi\) is trivial and \(0\) otherwise. The characters trivial on \(\Phi\) are \(1\) and \(\chi_C\), and \(\chi_C(g_0)=-1\).

Theorem. For \(g\notin\Phi\) write \(w_g=w(p_tg)\), \(y_g=a/w_g\), and put
\[
c_g(n)=\frac1{|\mathcal G|}\sum_\psi\overline{\psi(g)}\,\psi(n),\qquad A_g=\sum_{n\ge1}\Lambda(n)\,c_g(n)\Bigl(\frac an-w_g\Bigr)_+ .
\]

Step 1: \(\mathrm{ASK}=2\sum_{g\notin\Phi}A_g\). By Lemma 1, \(c_g(p^i)=|I_p|^{-1}\) when \(g\in i\sigma_p+I_p\) and \(0\) otherwise. There are three cases for \(p\). If \(p\in S\), the coset \(i\sigma_p+I_p\) lies entirely in the subgroup \(\Phi\) by \((\mathrm{HF})_S\), misses every \(g\notin\Phi\), and contributes nothing. If \(p\notin S\cup\{d\}\), then \(I_p=0\) and the coset is the point \(i\sigma_p\), which lies outside \(\Phi\) exactly when \(\sigma_p\notin\Phi\) and \(i\) is odd (\(\Phi\) has index \(2\)); it then contributes \(2\cdot1\cdot\log p\,(a/p^i-w(p_t(i\sigma_p)))_+\). If \(p=d\), then \(I_d=\{0,(1,0,0)\}\) and exactly one element \(g_i\) of the coset is outside \(\Phi\); it contributes \(2\cdot\tfrac12\log d\,(a/d^i-w(p_tg_i))_+\). Together these give \(\mathrm{ASK}\).

Step 2: expanding \(A_g\). Since \(|\mathcal G|=2f\), \((a/n-w_g)_+=w_g(y_g/n-1)_+\), and the terms with \(n>y_g\) vanish,
\[
2A_g=\frac1f\sum_\psi\overline{\psi(g)}\;w_g\sum_{n\le y_g}\Lambda(n)\psi(n)\Bigl(\frac{y_g}n-1\Bigr).
\]
For \(\psi\ne1\) the inner sum is \(G^\Psi(\psi,y_g)-\ell(\psi)y_g\). For \(\psi=1\) every coset mean is \(1\), and by the definition of \(G\) the inner sum is \(G(y_g)+y_g\log y_g-(1+\gamma)y_g\). With \(w_gy_g=a\),
\[
2A_g=\frac1f\sum_\psi\overline{\psi(g)}\,w_g\,G^\Psi(\psi,y_g)+\frac af\Bigl(\log\frac a{w_g}-1-\gamma\Bigr)-\frac af\sum_{\psi\ne1}\overline{\psi(g)}\,\ell(\psi).
\]

Step 3: summing over \(g\notin\Phi\). The first terms add up to \(\mathrm{De}(a,t,w)\) by definition. For the second: \(\mathcal G\setminus\Phi\) has \(f\) elements and, by the partner bijection (Lemma 1 of [[host]]), \(g\mapsto p_tg\) maps it one-to-one onto \(\Phi\), so \(\sum_{g\notin\Phi}\log w_g=\sum_{\rho\in\Phi}\log w(\rho)\), and the second terms add up to \(a(\log a-1-\gamma)-\frac af\sum_{\rho\in\Phi}\log w(\rho)\). For the third, exchange the sums: \(-\frac af\sum_{\psi\ne1}\ell(\psi)\sum_{g\notin\Phi}\overline{\psi(g)}\), and by Lemma 2 only \(\psi=\chi_C\) remains, giving \(-\frac af\ell(\chi_C)(-f)=a\,\ell(\chi_C)\). The second and third parts add up to \(\mathrm{MAIN}(a,w)\). By Step 1, \(\mathrm{ASK}=\mathrm{De}+\mathrm{MAIN}\).

## Examples

Trivial \(H\) gives back the inert-prime identity. Then \(\mathcal G=(\mathbb Z/2)^2\), \(f=2\), the four characters are \(\psi_{\alpha\beta}(e_1,e_2)=(-1)^{\alpha e_1+\beta e_2}\), and \(\chi_C=\psi_{10}\). If \(w\) is constant, \(\mathrm{De}=\tfrac w2\sum_\psi\bigl(\sum_{g\notin\Phi}\overline{\psi(g)}\bigr)G^\Psi(\psi,a/w)\), and by Lemma 2 the characters \(\psi_{01}\) and \(\psi_{11}\) drop out:
\[
\mathrm{De}=w\Bigl(G\bigl(\tfrac aw\bigr)-G^\Psi\bigl(\chi_C,\tfrac aw\bigr)\Bigr).
\]
For the host \(\mathbb Q(\sqrt{-q},\sqrt{-d})\), \(\chi_C(p^i)=(p^i/d)\) for \(p\ne d\) and the coset mean at \(d\) is \(0\); with \(\ell(\chi_C)=\frac{L'}L(1,(\tfrac\cdot d))\), \(G^\Psi(\chi_C,\cdot)\) is \(G_\chi\), and the theorem becomes the inert-prime identity (\(2\) and \(q\) split in \(\mathbb Q(\sqrt{-d})\) and occur on neither side).

The table for \(\zeta\). Take the host of the example of [[host]]: \(q=3\), \(d=23\), \(H=(\mathbb Z/16)^\times/\{\pm1\}\), \(f=8\). The places \((0,v,[c])\) form a table with two rows and four columns; take \(a=10^4\), the node \(10\) at the place \((0,1,[1])\) and \(0.05\) at the other seven places, and \(t=0\). Summing directly over prime powers gives
\[
\mathrm{ASK}=95461.616,\qquad\mathrm{MAIN}=95444.464\quad\Bigl(\ell(\chi_C)=\tfrac{L'}L\bigl(1,(\tfrac\cdot{23})\bigr)=-0.42212\Bigr),
\]
so \(\mathrm{De}=17.152\), against a main term of almost \(10^5\). Moving the node \(10\) to the columns \([3],[5],[7]\) gives \(\mathrm{De}=368.208\), \(-129.255\), \(-204.653\), and the mean of the four is \(12.863\). The place with node \(10\) tests primes at the scale \(a/10=1000\), the places with node \(0.05\) at the scale \(2\times10^5\).

A numerical check. For five actual hosts (\(|H|=2,4,6,8,8\), two of them with non-trivial \(\psi\)), the inertia groups and Frobenius elements were computed from the cyclotomic description, and the two sides were compared for random positive nodes, random \(t\) and random complex constants \(\ell(\psi)\); over fifteen cases the largest relative difference is \(2.6\times10^{-15}\) ([the computations](#/computations?at=balance-identity)).

## Role in this problem

The balance identity connects the bound produced by the chain with the averaging over characters. The sum over primes of the accounting ([[seven-inequalities]]) is \(S=\sum_{\tau\in T}\sum_j\mathrm{ASK}(a_\tau,\tau,w_{u_0,j})\), and its main term is \(\sum_{\tau,j}\operatorname{Re}\mathrm{MAIN}(a_\tau,w_{u_0,j})\); so the conclusion of the accounting, "\(S\) is at most the main term plus errors", is equivalent to \(\sum_{\tau,j}\operatorname{Re}\mathrm{De}(a_\tau,\tau,w_{u_0,j})\) being at most the errors ([[main-term-cancellation]]). The core inequality then averages over the translates \(u_0\in A_0\) and sums over the tops \(\tau\), which removes the characters not trivial on \(A_0\) and gives the kept characters positive weights, and yields an upper bound for \(G_{\operatorname{cyc}\psi}(x)\) ([[core-inequality]], [[level]]).

The identity holds for every choice of the constants \(\ell(\psi)\); the values of L-functions at \(s=1\) do not appear in it. Only with \(\ell(\psi)=\frac{L'}L(1,\chi_\psi)\) ([[compatibility-of-ell]]) is \(G^\Psi(\psi,\cdot)\) the function \(G_{\chi_\psi}\) of the induced primitive Dirichlet character \(\chi_\psi\) ([[fourier-dictionary]]), and only then does the identity touch the zeros; that connection is made by [[windowed-landau-criterion|the windowed Landau criterion]], not by the identity. So it is an orthogonality relation on a finite abelian group, not an analytic explicit formula ([[explicit-formula-naming]]). The arithmetic it really uses is that prime powers are distributed by Frobenius class, with coefficients \(\Lambda(n)\psi(n)\) given by coset means: the shape of an Euler product. The identity is exact and neither creates nor loses anything; all the weight lies in the upper bound for \(\mathrm{ASK}\) ([[three-error-shapes]]).

## Sources

- paper-adriazola-route §7.2 (the group \(\mathcal G\), \(\Phi\), \(p_t\), the definition of \(\mathrm{De}\)), §7.3 Proposition 7.3 and its proof (the excess identity), §7.4 (the three statements of the assembly).
- paper-jaswal-zenodo §3.6 Proposition 3.3 and the sketch of proof, Table 1 (listed among the statements without a reference).
- paper-rubinstein-zeta §I.5 ((I.25)–(I.27): \(P\), \(M\) and the table for \(q=3\), \(d=23\) with its numbers), §I.6 (c)–(d) (averaging over translates).
- alpoge-lean-archive: `Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/ChBalance.lean` (`Deduction.ch_balance`); `Formalism/SizeWindowBrackets/FirstPrimeNeSecondPrime.lean` (`ArithData`, `cosetMean`, `primVal`, `GPsi`, `IsInert`, `askP`, `askD`, `ASK`, `MAIN`, `De`, `AskMainBalance`, `OrthoUnram`, `OrthoRam`, `ColourSum`, `PartnerBij`, `DCosetSingle`, `AskExpansion`); `Development/AutomorphicArithmetic/DedekindLFunctions/SplitInertia.lean` (`HostFactsS`).
- Mathlib: `Mathlib/Analysis/Fourier/FiniteAbelian/PontryaginDuality.lean` (orthogonality of characters of finite abelian groups).
