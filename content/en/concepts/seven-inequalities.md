## Statement

The slope of the target lattice of the chain of lifts has two estimates: one from divisibility at the finite places, one from size on the archimedean side. The accounting writes the two sides as seven inequalities between real numbers and proves that they bound the sum over inert primes by an explicit main term plus errors. First the quantities of the accounting.

### The quantities

Let \(\mathbb L\) be a totally complex Galois number field (the field of coefficients) containing the host field. For a finite place \(w\) of \(\mathbb L\) write \(\ell_w=\log N(w)/[\mathbb L:\mathbb Q]\), \(e_w\) for the ramification index of \(w\) over the prime below it, and
\[
\sigma(w,y)=2\ell_we_w\,y .
\]
Slopes are normalised slopes \(\mu=2\widehat\mu\) ([[normalised-slopes]]), which measure size with squared norms (Propositions 2 and 3 of [[column-chain]]).

Lemma 1 (modification at a finite place). Let \(N\) be an \(\mathcal O_{\mathbb L}\)-lattice, \(\mathfrak p_w\) the prime ideal of \(w\) and \(k\) an integer. Then \(\mu(\mathfrak p_w^{-k}N)=\mu(N)+2k\ell_w=\mu(N)+\sigma(w,k/e_w)\), whatever the rank. In particular, multiplying by \(p^{-y}\) at all places above \(p\) raises the slope by \(2y\log p\).

The data of the accounting are the following. A finite set \(W\) of words ([[words-and-codes]]); for each word \(u\) a weight \(d_u>0\) (the rank of \(N_u\)), a level \(T_u>0\), the slope \(\mu^N_u\) of the divided lattice \(N_u\), the slope \(\mu^M_u\) of the base lattice \(M_u\), and the height \(h_u\) of the period pairing \(B_u\colon N_u\times R\to\mathbb L\) ([[height-of-linear-map]]); the slope \(\mu_C\) of the dual \(R^\vee\) of the target lattice \(R\); the weights \(a_\tau>0\) of the tops (\(1\le\tau\le N_T\)), with \(A=\sum_\tau a_\tau\); the nodes \(w_{j\rho}>0\) of the \(j\)-th lift at \(f\) places (\(1\le j\le m\), \(1\le\rho\le f\)); three sums over the finite places,
\[
\Phi=\sum_{j=1}^m\sum_w\sigma\bigl(w,F_j(w)\bigr),\qquad E_u=\sum_{j=1}^m\sum_w\sigma\bigl(w,E_{u,j}(w)\bigr),\qquad \Gamma=\sum_w\sigma\Bigl(w,\sum_{j=1}^m\operatorname{gain}_j(w)-\omega(w)\Bigr),
\]
where \(\operatorname{gain}_j(w)\) is the exponent of divisibility won by the \(j\)-th lift at \(w\) and \(\omega(w)\) a colength term; real numbers \(v>0\), \(g\) and \(\lambda_1\), with
\[
\log\Omega=\gamma+\log\frac\pi v-\lambda_1,\qquad \operatorname{ph}(y)=y\log y-y ;
\]
and finally the sum over inert primes \(S=\sum_\tau \sum_j\mathrm{ASK}(a_\tau,\tau,w_j)\) (the local excess of [[balance-identity]]). On this page \(\Phi\) is the sum over finite places, not the CM type. \(\operatorname{ph}(a)\) differs from \(\log a!\) by lower-order terms.

### The theorem

Theorem (accounting). Let \(m,f,N_T\ge1\) be integers, \(W\) non-empty and \(e_1,\dots,e_7\) real numbers, and suppose that for every \(u\in W\):
\[
\begin{array}{ll}
\text{(A1)} & S\le\Gamma+e_1,\\[2pt]
\text{(A2)} & \mu^M_u+\Gamma+\Phi-E_u-e_2\le\mu^N_u,\\[2pt]
\text{(A3)} & \dfrac{\sum_{u'}d_{u'}(\mu^N_{u'}-h_{u'})}{\sum_{u'}d_{u'}}-e_3\le\mu_C,\\[2pt]
\text{(A4)} & \mu_C+h_u-\Phi\le\sum_\tau \bigl(m\operatorname{ph}(a_\tau)-m\,a_\tau\log\Omega-a_\tau\log T_u\bigr)+e_4,\\[2pt]
\text{(A5)} & E_u\le mAg+e_5,\\[2pt]
\text{(A6)} & \log T_u\ge\sum_{j=1}^m\dfrac1f\sum_{\rho=1}^f\log\dfrac{w_{j\rho}v}\pi+mg-e_6,\\[2pt]
\text{(A7)} & \mu^M_u\ge-e_7 .
\end{array}
\]
Then
\[
S\le\sum_{j=1}^m\sum_{\tau=1}^{N_T}a_\tau\Bigl(\log a_\tau-1-\gamma+\lambda_1-\frac1f\sum_{\rho=1}^f\log w_{j\rho}\Bigr)+e_1+e_2+e_3+e_4+e_5+Ae_6+e_7 .
\]
If \(e_2,e_4,e_5,e_6,e_7\) depend on \(u\), the conclusion holds with each replaced by its weighted mean \(\langle e_i\rangle=\sum_ud_ue_{i,u}/\sum_ud_u\).

The double sum on the right is called the **main term** and written \(\mathrm{Main}\).

## Proof

Lemma 1. \(\mathfrak p_w^{-k}N/N\cong(\mathcal O_{\mathbb L}/\mathfrak p_w^{k})^{\operatorname{rk}N}\) has \(N(w)^{k\operatorname{rk}N}\) elements, so the Arakelov degree rises by \(k\operatorname{rk}N\log N(w)\) ([[arakelov-degree]]), Bost's slope \(\widehat\mu=\widehat\deg/([\mathbb L:\mathbb Q]\operatorname{rk})\) by \(k\log N(w)/[\mathbb L:\mathbb Q]=k\ell_w\), and \(\mu=2\widehat\mu\) by \(2k\ell_w\). Above \(p\), multiplying by \(p^{-y}\) means \(k=e_wy\) at each \(w\mid p\), and \(\sum_{w\mid p}e_wf_w=[\mathbb L:\mathbb Q]\) with \(\log N(w)=f_w\log p\), so the total increase is \(2y\log p\).

Theorem. Write \(\langle X\rangle=\sum_ud_uX_u/\sum_ud_u\) for the weighted mean over \(W\); \(W\) is non-empty and the weights are positive, so it is a convex combination, which preserves inequalities and fixes constants; the proof never uses the signs of the errors.

Step 1, the gain lies between two slopes. By (A2), \(\Gamma\le\mu^N_u-\mu^M_u-\Phi+E_u+e_2\); by (A7), \(-\mu^M_u\le e_7\). So for every \(u\)
\[
\Gamma\le\mu^N_u-\Phi+E_u+e_2+e_7 .
\]

Step 2, averaging over the words and the frame inequality. Take the weighted mean, write \(\mu^N_u=(\mu^N_u-h_u)+h_u\), and use (A3):
\[
\Gamma\le\langle\mu^N-h\rangle+\langle h+E\rangle-\Phi+e_2+e_7\le\mu_C-\Phi+\langle h+E\rangle+e_2+e_3+e_7 .
\]

Step 3, the heights cancel. Let \(R_u\) be the right side of (A4) (with \(e_4\)). The weighted mean of (A4) is \(\mu_C+\langle h\rangle-\Phi\le\langle R\rangle\). Inserting this, \(\langle h\rangle\) and \(\Phi\) both drop out:
\[
\Gamma\le\langle R+E\rangle+e_2+e_3+e_7 .
\]

Step 4, the levels and the local terms cancel. By (A5) and (A6), and since \(A\ge0\),
\[
\begin{aligned}
R_u+E_u&\le m\sum_\tau a_\tau\bigl(\log a_\tau-1-\log\Omega\bigr)-A\log T_u+mAg+e_4+e_5\\
&\le\sum_{j=1}^m\sum_\tau a_\tau\Bigl(\log a_\tau-1-\log\Omega-\frac1f\sum_\rho\log\frac{w_{j\rho}v}\pi\Bigr)+e_4+e_5+Ae_6 .
\end{aligned}
\]
The first line uses \(m\operatorname{ph}(a_\tau)-ma_\tau\log\Omega=ma_\tau(\log a_\tau-1-\log\Omega)\); in the second, the term \(mg\) of (A6) times \(-A\) cancels \(mAg\), and \(m\sum_\tau =\sum_{j=1}^m\sum_\tau \). Finally
\[
-\log\Omega-\log\frac v\pi=-\gamma-\log\frac\pi v+\lambda_1-\log\frac v\pi=-\gamma+\lambda_1,
\]
so the double sum is \(\mathrm{Main}\), and \(v\) has dropped out as well.

Step 5, from the gain to the sum over primes. (A1) gives \(S\le\Gamma+e_1\le\mathrm{Main}+e_1+e_2+e_3+e_4+e_5+Ae_6+e_7\). When the errors depend on \(u\), every step above uses (A2) and (A4)–(A7) only through weighted means, so they may be replaced by \(\langle e_i\rangle\).

## Examples

Data with equality in every inequality. Take \(m=f=N_T=1\), one word, \(a=100\), \(w=2\), \(v=\pi\), \(\lambda_1=0\), all \(e_i=0\), and \(h=50\), \(\Phi=30\), \(g=1\). Then \(\log\Omega=\gamma\) and \(\operatorname{ph}(100)=360.5170\).
\[
\begin{array}{ll}
\text{(A6)} & \log T=\log2+1=1.693147\\
\text{(A5)} & E=mAg=100\\
\text{(A4)} & \mu_C=\operatorname{ph}(100)-100\gamma-100\log T-h+\Phi=360.5170-57.7216-169.3147-50+30=113.4807\\
\text{(A3)} & \mu^N=\mu_C+h=163.4807\\
\text{(A7)} & \mu^M=0\\
\text{(A2)} & \Gamma=\mu^N-\mu^M-\Phi+E=163.4807-30+100=233.4807\\
\text{(A1)} & S=\Gamma=233.4807
\end{array}
\]
and the main term is \(100(\log100-1-\gamma-\log2)=233.4807\). The height \(h\), the finite sum \(\Phi\) and the \(g\) of the levels leave no trace in the conclusion: with \(h=\Phi=g=0\) one gets the same \(\Gamma=233.4807\). In the case of equality the theorem loses nothing; all losses are in \(e_1,\dots,e_7\).

When \(S\) is the local excess of the quadratic case (the host \(\mathbb Q(\sqrt{-q},\sqrt{-d})\), the same node at every place), [[inert-prime-identity|the inert-prime identity]] gives \(S-\mathrm{Main}=\sum_{j,\tau}w_j\bigl(G-G_\chi\bigr)(a_\tau/w_j)\) (with \(\lambda_1=\frac{L'}L(1,\chi)\)). The theorem then becomes an upper bound for a weighted sum of values of \(G-G_\chi\) at the nodes ([[main-term-cancellation]]).

## Role in this problem

The theorem itself is weighted averaging and substitution of inequalities between real numbers, proved here completely; Lemma 1 is the classical computation of an Arakelov degree. Taken abstractly the seven inequalities say nothing; all their content lies in the numbers being lattice invariants of a genuine chain of theta lifts. The route claims them for actual lattices in the later parts; here they are hypotheses in the interface statements ([the interface statements and the existence of tied data](#/book/x-interface)):

1. (A1) Loss: the local excess at the inert primes exceeds the gain by at most explicit losses, that is, the gain dominates the sum of truncated credits at every inert place ([the loss and the non-degeneracy of Hecke operators](#/book/i-loss), [[link-condition-lg]]).
2. (A2) Slopes of the divided lattices: the slope of \(N_u\) exceeds that of the base lattice by the gain and the local terms; this is Lemma 1 applied to the divided lattice (Lemma 2 of [[divisibility-link-condition]]) together with a bound for the colength; the gain in it is a number defined by a closed formula and does not use the divisibility of the lifts ([the loss and the non-degeneracy of Hecke operators](#/book/i-loss), [[hecke-nondegeneracy]]).
3. (A3) The frame theorem: the period pairings are integral, \(B_u(N_u)\subset R^\vee\), and satisfy an averaged slope inequality over all words, formally an average of [[bost-slope-inequality]] ([near-orthogonality and the frame theorem](#/book/a-frame), [[frame-theorem]]); the integrality comes from the divisibility of theta kernels at inert primes ([the gain at inert primes](#/book/i-gain)), and the pairing \(B_u\) equals a non-zero constant times an inner product with a Poincaré series ([[bessel-identity]]), derived from an identity of theta integrals ([seesaw identities along the chain](#/book/w-seesaw)); under hypothesis (W) of [[column-chain]] it reads as a Bessel period.
4. (A4) Height and target: the archimedean size of the pairing is at most \(m\) times a quantity close to \(\sum_\tau \log\Gamma(a_\tau)\), measured against the CM period, together with an upper bound for the slope of the target ([heights of the period maps and the CM period](#/book/a-heights), [covolumes of lattices of cusp forms](#/book/a-covolume)). The factor \(m\) in front of \(\operatorname{ph}(a_\tau)\) is one contribution of each of the \(m\) lifts to the height of the period map; the losses at the twisted places in \(e_4\) are controlled by the window bound for Tate–Shafarevich groups ([the window bound for Tate–Shafarevich groups](#/book/gal-sha)).
5. (A5)–(A7) Bookkeeping for the local terms, the levels and the base lattices, supplied by the construction of the records ([integral structures and the records](#/book/w-records)).

The product formula then forces the finite gain, and with it the sum over primes, below the archimedean size. In the formal statements, the gain \(\operatorname{gain}_j(w)\) is a number defined by a closed formula; the link condition for the gain ([[link-condition-lg]]), which gives the lower bound for the gain that (A1) needs and the colength bound in (A2), is proved on the final route with every kernel map set to zero, so neither (A1) nor (A2) uses the valuation estimate. The divisibility of the lifts enters only through the integrality \(B_u(N_u)\subset R^\vee\), which appears in the same interface statement as (A4) {{status:code-review}}.

The full form of the accounting (eleven hypotheses and explicit errors) is [[bookkeeping-lemma|the bookkeeping lemma]]; the cancellation of the main term against the main term of the sum over primes is on [[main-term-cancellation]]; the sizes of the errors and the exponent \(\tfrac12\) are on [[three-error-shapes]]. In the case of \(\zeta\) the whole accounting can be written as one main inequality (M) of "divisibility against size": averaged over translates, tops and lifts, the sum over primes of the table of the host minus its centred main term is at most \(x^{C\varepsilon}(x/m+xm/k+m+k/n^2)\) times the total weight of the samples; in that formulation (M) is quoted as an input and has no conventional proof {{status:unverified}}.

## Sources

- paper-adriazola-route §1 (Result 2), §4.1 Proposition 4.1 and its proof, with the remark after it on the names of the seven hypotheses in the archive, §4.5 ((4.14), (4.15): the degree formula for modifications at finite places), §6 (R1–R4).
- paper-rubinstein-zeta §I.5 (the main inequality (M)), §I.7 (where (M) comes from), §III.7.
- paper-zhang-ihes §4 (bounding sums over prime powers with automorphic periods).
- alpoge-lean-archive: `Formalism/RankGapBounds/MeanBoundSecondForm.lean` (`Consts`, `Data`, `ph`, `wmean`, `Data.logOm`, `Data.Main`, `Data.DIV`, `Data.Slopes`, `Data.SlopeIneq`); `Formalism/SizeWindowBrackets/QuotientSlopeBoundsWith.lean` (`QuotientSlopeBoundsWith`, `EComp5`, `Count5`, `LossBounds`, `PointwiseBoundVariant`); `Formalism/SizeWindowBrackets/SChain.lean` (`SizeData₂`); `Formalism/SizeWindowBrackets/ChainSlopeWindows/LevelOfCongruence.lean` (`each_unit_bound_statement`); `Formalism/SharpRestriction/GlobalTheoremInputs.lean` (`LinkDIV_at`, `LinkMu`, `LinkG`).
