## Statement

[[bookkeeping-lemma|The bookkeeping lemma]] is an inequality between real numbers attached to an abstract slope record: its "sum over primes" \(S_u\) is just a number in the record. To make it a sum over inert primes, the quantities of the record must be identified with the arithmetic data of the host. This page states this identification (Id) and derives from the bookkeeping lemma and the absorption of the errors the bound for the gap at every translate.

Notation as on [[balance-identity]] and [[bookkeeping-lemma]]: the arithmetic data \((q,d,I_p,\sigma_p)\) satisfy the host facts \((\mathrm{HF})_S\), \(\ell\) is a family of constants on the non-trivial characters, \(T\subseteq H\) is the set of tops, \(a_\tau>0\) are the weights of the tops, and \(w(u_0,j,\cdot)\colon\Phi\to(0,\infty)\) are the nodes of the \(j\)-th lift at the translate \(u_0\). The slope record is indexed by base indices \(u\); each \(u\) has a translate \(\operatorname{tr}(u)\in H\), a set of words, weights \(a_\iota\) of the tops \(\iota\), nodes \(w_{u,j,\rho}\) of the \(m\) lifts at the \(f\) places, a number \(\gamma_D\) in the place of Euler's constant, a constant \(\lambda_1\) and a sum over primes \(S_u\).

Definition (the identification hypothesis (Id)). The record and the arithmetic data are linked by the **identification hypothesis** if there are bijections \(e_T\colon\{\text{tops}\}\to T\) and \(e_P\colon\{1,\dots,f\}\to\Phi\) such that

(Id1) \(a_\iota=a_{e_T(\iota)}\);

(Id2) \(w_{u,j,\rho}=w\bigl(\operatorname{tr}(u),j,e_P(\rho)\bigr)\);

(Id3) \(\gamma_D=\gamma\);

(Id4) \(\lambda_1=\operatorname{Re}\ell(\chi_C)\);

(Id5) \(S_u=\sum_{\tau\in T}\sum_{j=1}^m\mathrm{ASK}\bigl(a_\tau,\tau,w(\operatorname{tr}(u),j)\bigr)\).

The **gap** at the translate \(u_0\) is
\[
\operatorname{gap}(u_0)=\sum_{\tau\in T}\sum_{j=1}^m\bigl(\mathrm{ASK}-\operatorname{Re}\mathrm{MAIN}\bigr)\bigl(a_\tau,\tau,w(u_0,j)\bigr)=\sum_{\tau\in T}\sum_{j=1}^m\operatorname{Re}\mathrm{De}\bigl(a_\tau,\tau,w(u_0,j)\bigr),
\]
the second equality being the balance identity.

Theorem (gap bound). Suppose (Id); suppose that the record satisfies the eleven hypotheses (H1)–(H11) of the bookkeeping lemma for every \(u\), and that the error windows and the condition "\(x\) large" of Proposition 1 of [[three-error-shapes]] hold, with constants \(e_D,e_L,K,c_F,e_K\); and suppose
\[
B_0\le2nmb\,x^{\varepsilon},\qquad N_c\le\frac{|T_2|\,kb\,x^{2\varepsilon}}{n^2}.
\]
Then for every base index \(u\),
\[
\operatorname{gap}(\operatorname{tr}u)\le x^{(e_D+e_L+3)\varepsilon}\,\mathcal B,\qquad \mathcal B=N_Ta\Bigl(1+\frac{m^2}k\Bigr)+m\Bigl(2nmb\,x^{\varepsilon}+\frac{|T_2|\,kb\,x^{2\varepsilon}}{n^2}\Bigr).
\]

## Proof

Step 1, the main term. By the definition of \(\mathrm{MAIN}\) ([[balance-identity]]),
\[
\sum_{\tau,j}\operatorname{Re}\mathrm{MAIN}\bigl(a_\tau,w(u_0,j)\bigr)=\sum_{j=1}^m\sum_\tau a_\tau\Bigl(\log a_\tau-1-\gamma+\operatorname{Re}\ell(\chi_C)-\frac1f\sum_{\rho\in\Phi}\log w(u_0,j,\rho)\Bigr).
\]
By (Id1)–(Id4), with \(u_0=\operatorname{tr}u\), the right side is the main term \(\mathrm{Main}_u\) of the record (Proposition 1 of [[main-term-cancellation]]): \(e_T\) and \(e_P\) are bijections, so the sums over tops and places only change their indices.

Step 2, the sum over primes. By (Id5), \(\sum_{\tau,j}\mathrm{ASK}=S_u\), so \(\operatorname{gap}(\operatorname{tr}u)=S_u-\mathrm{Main}_u\).

Step 3. The bookkeeping lemma gives \(S_u\le\mathrm{Main}_u+\mathcal R\), with \(\mathcal R\) the sum of the eight errors.

Step 4. Proposition 1 of [[three-error-shapes]] gives \(\mathcal R\le x^{(e_D+e_L+3)\varepsilon}\mathcal E\) with \(\mathcal E=N_Ta(1+m^2/k)+m(B_0+N_c)\), and the bounds for \(B_0\) and \(N_c\) give \(\mathcal E\le\mathcal B\).

## Examples

For trivial \(H\), one top, one lift and one node \(w=1\), the gap is \(w(G-G_\chi)(a/w)\) ([[inert-prime-identity]]). For \(d=7\) and \(a=10^4\): sum over primes \(76493.871\), main term \(76487.604\), gap \(6.267\).

The component (Id4) cannot be relaxed. In the table for \(\zeta\) on [[balance-identity]] (\(q=3\), \(d=23\), \(a=10^4\)), the correct \(\ell(\chi_C)=\frac{L'}L(1,(\tfrac\cdot{23}))=-0.42212\) gives \(\mathrm{ASK}-\mathrm{MAIN}=17.152\); if the record took \(\lambda_1=0\), the main term would grow by \(0.42212\,a=4221.2\), and the "gap" would become \(-4204.1\). In general, if \(\lambda_1\) differs from \(\operatorname{Re}\ell(\chi_C)\), the gap acquires \((\operatorname{Re}\ell(\chi_C)-\lambda_1)\,mA\), which is of order \(x\) after division by the total weight of the samples.

## Role in this problem

The gap bound is the interface between the accounting and the averaging over characters: it is used for every element of \(A_0\), after which [[core-inequality|the core inequality]] averages over translates and tops and isolates \(G_{\operatorname{cyc}\psi}(x)\) on the Fourier side ([[window-inequality-at-point]]). The first entry \((e_D+e_L+3)\varepsilon\) of the exponent ledger arises here ([[three-error-shapes]]).

The proof is substitution and contains no new mathematics; all the weight is in the hypotheses. (Id5) is the only place where primes enter the record. If the record defined \(S_u\) directly as the arithmetic sum, (Id5) would be a tautology, and the content would move into the hypothesis (H8a) of the bookkeeping lemma, which is (A1): the gain of the actual lattices at the inert places dominates the sum of the truncated credits ([[seven-inequalities]]). The other part of the identification identifies the places of the host field with the elements of \(\mathcal G\) and makes the node of the \(j\)-th lift at the place with code \(g\) equal to \(w(u_0,j,g)\); it is part of the tied-chain condition ([[tied-chain-condition]]), which the route claims for the actual chain of lifts.

## Sources

- paper-adriazola-route §7.4 (the first statement of the assembly), §4.1 (the accounting), last paragraph of §9.2 (the identification of nodes and places).
- paper-jaswal-zenodo §3.5, §3.7.
- paper-rubinstein-zeta §III.9 (the identification of the loss terms with the defect of the lattice index is not established in the declarations read).
- alpoge-lean-archive: `Development/AutomorphicArithmetic/DedekindLFunctions/SplitInertia.lean` (`IdentU`, that is (Id1)–(Id5); `gapA`; `BNBoundsU`); `Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/ChTop.lean` (`Deduction.ch_top`, the theorem; `ch_top_main_eq`, Step 1); `Formalism/SizeWindowBrackets/ChainSlopeWindows/LevelOfCongruence.lean` (`each_unit_bound_statement`); `Formalism/SizeWindowBrackets/ChainSlopeWindows/PChain.lean` (`errX5at_le`); `Formalism/SizeWindowBrackets/ErrorFormsWeakWindowsFalse.lean` (`errorBracketSizeWindows`, `ErrWindows`, `LargeX`, `CErr`).
