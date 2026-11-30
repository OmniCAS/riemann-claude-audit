The accounting turns the lattice data of the chain into an upper bound for a sum over inert primes: seven inequalities between real numbers, averaged and substituted into one another, give “the sum is at most its main term plus errors”, and that main term cancels term by term against the main term of the inert-prime identity. The errors that remain have four shapes, two of which balance at chain length \(m\approx\sqrt x\); this is where the exponent \(\tfrac12\) comes from.

## Seven inequalities

Put \(\mathrm{ph}(y)=y\log y-y\). The integer \(m\) is the chain length, and \(f\) is the number of nodes that one lift contributes.

Theorem (accounting). Let \(a_1,\dots,a_{N_T}>0\) with \(A=\sum_ta_t\); \(w_{j\rho}>0\) (\(1\le j\le m\), \(1\le\rho\le f\)); \(v>0\), \(\lambda_1,g\in\mathbb R\), and \(\log\Omega=\gamma+\log(\pi/v)-\lambda_1\). For \(u\) in a finite set \(W\) let \(d_u,T_u>0\) and \(\mu^N_u,\mu^M_u,h_u,E_u\in\mathbb R\). Let \(\mu_C,\Phi,\Gamma,S\in\mathbb R\) and \(e_1,\dots,e_7\ge0\), and suppose that for every \(u\):
\[
\begin{aligned}
\text{(A1)}\quad S&\le\Gamma+e_1,\\
\text{(A2)}\quad \mu^M_u+\Gamma+\Phi-E_u-e_2&\le\mu^N_u,\\
\text{(A3)}\quad \frac{\sum_{u'}d_{u'}(\mu^N_{u'}-h_{u'})}{\sum_{u'}d_{u'}}-e_3&\le\mu_C,\\
\text{(A4)}\quad \mu_C+h_u-\Phi&\le\sum_t\bigl(m\,\mathrm{ph}(a_t)-m\,a_t\log\Omega-a_t\log T_u\bigr)+e_4,\\
\text{(A5)}\quad E_u&\le mAg+e_5,\\
\text{(A6)}\quad \log T_u&\ge\sum_j\frac1f\sum_\rho\log\frac{w_{j\rho}v}\pi+mg-e_6,\\
\text{(A7)}\quad \mu^M_u&\ge-e_7.
\end{aligned}
\]
Then
\[
S\le\sum_{j=1}^m\sum_ta_t\Bigl(\log a_t-1-\gamma+\lambda_1-\frac1f\sum_\rho\log w_{j\rho}\Bigr)+e_1+e_2+e_3+e_4+e_5+Ae_6+e_7
\]
{{status:reconstruction}}.

Proof: write \(\langle X\rangle\) for the \(d\)-weighted mean over \(W\). By (A2) and (A7), \(\Gamma\le\mu^N_u-\Phi+E_u+e_2+e_7\); average and use (A3) to get \(\Gamma\le\mu_C-\Phi+\langle h+E\rangle+e_2+e_3+e_7\). Averaging (A4) gives \(\mu_C-\Phi\le\langle R-h\rangle\), where \(R_u\) is its right side, so the heights cancel: \(\Gamma\le\langle R+E\rangle+e_2+e_3+e_7\). By (A5) and (A6) the terms \(mAg\) cancel in \(R_u+E_u\), and \(-\log\Omega-\log(v/\pi)=-\gamma+\lambda_1\). Finally (A1).

The reading. \(S\) is the sampled sum over inert primes, a sum of ramps \(2\log p\,(a/p^i-w)_+\) at the nodes \(w=w_{j\rho}\), and \(\Gamma\) is the gain of the divisibility. (A1) says that the sum over primes is at most the total gain that the \(m\) lifts produce at the finite places, up to losses; (A2) that the slope of the divided lattice \(N_u\) exceeds that of a base lattice by this gain, up to local terms; (A3) is the frame theorem: the pairings are integral, \(B_u(N_u)\subset R^\vee\), and an averaged slope inequality holds for them; (A4) is Bost's inequality for the pairing \(B_u\), with the height computed along the chain, together with an upper bound for the slope of the target; (A5)–(A7) are bookkeeping for the local terms, the levels and the base lattices. By the inert-prime identity ([the new integer](#/expert-integer)) with \(w=w_{j\rho}\), the right side is the main term of \(S\): the terms \(a_t\log a_t\), the linear terms and the terms in \(\lambda_1=\operatorname{Re}\frac{L'}{L}(1,\chi)\) all cancel exactly. What remains is a sampled sum of \(w(G-G_\chi)(a/w)\) over the nodes, bounded by the errors. This is a difference, which the criterion does not accept as it stands ([the inequality to prove](#/expert-criterion)); averaging over the characters of a host field turns the sum over the inert primes of all its quadratic subfields into the positive combination \(G_{\operatorname{cyc}\psi}\) plus auxiliary twists ([the inputs that control the losses](#/expert-inputs)). This is the precision to the linear term that [zeros against poles over a number field](#/expert-bost) asked for, and it is why the CM period must be the Chowla–Selberg mean and not just some period.

The code states the bookkeeping as a bundle of ten inequalities (with a positivity clause), proved to imply the bound for the sum over primes ([[bookkeeping-lemma]]) {{status:reconstruction}}. Each of (A1)–(A7) is one side of one of seven of the ten: for example, (A5) is the upper half of \(|E_u-mAg|\le c\,mB_0\), (A6) is the lower bound for \(\log T_u\), and (A3) is the frame theorem itself. The other sides and the remaining three inequalities serve only to bound \(e_2\) and \(e_3\), which in the code are explicit quantities; the source of this condensation is given at the end of the page.

## The errors and the balance

After the sizes of the construction are inserted, the code bounds all the errors by one bracket,
\[
e_1+\dots+e_5+Ae_6+e_7\le x^{(e_D+e_L+3)\varepsilon}\mathcal B,\qquad\mathcal B=N_Ta\bigl(1+\tfrac{m^2}k\bigr)+m(B_0+N_c),
\]
with \(B_0=fmb\,x^\varepsilon\) and \(N_c=|T_2|\,k\,b\,x^{2\varepsilon}/n^2\). Here \(a\le2xb\) is the weight, \(b=e^L\) with \(L=x^\varepsilon\) is the node, \(k\) is the rank of the base group, \(n=|H|\) is the number of columns and \(T_2\) is the thick set ([[three-error-shapes]]) {{status:reconstruction}}.

Dividing by the weight \(N_Tmb\) of the samples is elementary once the parameter conditions of the construction are used. These are \(a\le2xb\); \(f\le2n\), so that \(B_0\le2nmb\,x^\varepsilon\); \(N_T\ge\tfrac12x^{-\varepsilon/8}n\), so that \(f/N_T\le4x^{\varepsilon/8}\); \(|T_2|\le n\); and \(xm\le k\le n^2x^{1/2-\varepsilon}\). They are parameter conditions of the construction, all stated in the code ([[rank-scale-relation]]) {{status:definition}}. With them the four terms of the bracket become
\[
\frac{N_Ta}{N_Tmb}\le\frac{2x}m,\qquad\frac{N_Tam^2}{kN_Tmb}\le\frac{2xm}k,\qquad\frac{mB_0}{N_Tmb}\le4m\,x^{9\varepsilon/8},\qquad\frac{mN_c}{N_Tmb}\le\frac{k\,x^{2\varepsilon}}{nN_T}
\]
{{status:reconstruction}}.

- The first is the one-time cost at the ends of the chain, divided by the \(m\) collections of the gain.
- The third is the budget of each step, accumulated over \(m\) steps; it is linear in \(m\) because \(f/N_T\) is bounded up to \(x^{O(\varepsilon)}\).
- The second is \(O(1)\) because \(k\ge xm\).
- The fourth is \(O(x^{1/2+O(\varepsilon)})\) because \(|T_2|\le n\), \(k\le n^2x^{1/2-\varepsilon}\) and \(N_T\ge\tfrac12x^{-\varepsilon/8}n\).

The bracket is read from the code; the division is in the text. The first and third terms balance at
\[
m\approx\sqrt x,
\]
where both are \(x^{1/2}\) up to \(x^{O(\varepsilon)}\). The code takes \(\sqrt{x\delta_1}\le m\le2\sqrt{x\delta_1}\) with \(\delta_1=x^{-\varepsilon/8}\), that is \(m\asymp x^{1/2-\varepsilon/16}\). The exponent ledger ends as follows. The core inequality divides not by \(N_Tmb\) but by the weight \(N_Tmb\,\delta_2/2\) of the distinguished samples, where \(\delta_2=|T_2|/n\ge x^{-\varepsilon}\). By the four bounds above and the range of the chain length, the sum of the four terms is at most \(13x^{1/2+9\varepsilon/8}\); dividing further by \(\delta_2/2\) costs a factor of at most \(2x^\varepsilon\). Since \(3+\tfrac98+1<6\), for large \(x\) one gets \(x^{(e_D+e_L+3)\varepsilon}\mathcal B\le\tfrac{10}{13}x^{1/2+(e_D+e_L+6)\varepsilon}\cdot N_Tmb\,\delta_2/2\), and the other error terms of the core inequality add at most \(\tfrac3{13}x^{1/2+(e_D+e_L+6)\varepsilon}\). So the combination of kept characters is at most \(x^{1/2+(e_D+e_L+6)\varepsilon}\) plus the auxiliary twists, which are at most \(4o\,x^{1/2+\varepsilon}\); once \(x^\varepsilon\ge1+4o\) the total is at most \(x^{1/2+(e_D+e_L+7)\varepsilon}=x^{1/2+9\varepsilon}\) ([[core-inequality]]) {{status:reconstruction}}.

This is the balance \(\ell+2gq/M\) of [the template](#/expert-stepanov), with \(m\) for \(M\) and \(x\) for \(q\). There is one difference: Stepanov's multiplicity costs almost nothing per unit, while each lift costs \(x^{O(\varepsilon)}\). This is why the exponent is \(\tfrac12+O(\varepsilon)\) for each \(\varepsilon\) and not \(\tfrac12\) outright, and why the windowed criterion must allow every \(\varepsilon>0\).

The texts agree on \(x/m\) and \(m\) and write the rest differently; some list only three shapes, with a power of \(\log x\) as a factor, whereas in the code that factor is \(L=x^\varepsilon\) and is absorbed into \(x^{O(\varepsilon)}\). These pages and the text follow the code's bracket, with four shapes ([[three-error-shapes]]); how each text writes the errors is given in the sources.

## The exponent two thirds

The announcement says that a first accounting, which charged the cost of each lift separately, would stop at the exponent \(\tfrac23\) a priori, and that one must “divide”. Three explanations circulate, and they are mutually incompatible.

1. If each lift cost \(x^\delta\) instead of \(x^{c\varepsilon}\), the errors \(x/m\) and \(mx^\delta\) would balance at \(m=x^{(1-\delta)/2}\), giving \(\tfrac{1+\delta}2\); then \(\delta=\tfrac13\) gives \(\tfrac23\).
2. If the second error were \(m^2\) rather than \(m\), the balance would be at \(m=x^{1/3}\), giving \(\tfrac23\).
3. An AI-assisted reading posted on a forum attributes it to charging the integrality cost of each lift separately, the remedy being a common integral lattice for all columns with controlled cross terms. The declarations it cites were checked by another participant and are not used by the proof.

None of the reconstructions that read the code finds the first accounting in the code. The number serves here only to illustrate one point, which all three explanations share: the exponent is decided by how the total cost of the chain grows with \(m\). It is \(\tfrac12\) because that cost is linear in \(m\) with a constant \(x^{O(\varepsilon)}\); [multiplicity from a chain of lifts](#/expert-chain) explains why it is linear. This section is an explanation, not a statement of the code.

## Where this is in the book

- [The seven inequalities and the exponent one half](#/book/c-accounting): [[seven-inequalities]], [[bookkeeping-lemma]], [[bookkeeping-lemma]], [[main-term-cancellation]], [[three-error-shapes]], [[three-error-shapes]], [[three-error-shapes]].
- The chain length and the ranks: [the chain of theta lifts](#/book/c-chain), [[rank-scale-relation]], [[rank-scale-relation]].
- From the accounting to the window inequality at a point: [the excess and the bound at a point](#/book/x-excess), [[core-inequality]], [[window-inequality-at-point]]; the data at each scale: [host fields and the data at every scale of a window](#/book/h-hosts).
- The idea in outline: [[iterated-lifts-multiplicity-idea]]; a figure of the error against the chain length: [a chain of theta lifts in place of multiplicity](#/ideas-chain-slopes).

## Sources

- Announcement (alpoge-remark) timeline item 14 (the first accounting stops at \(\tfrac23\); one must “divide”).
- Main-line paper (paper-adriazola-route) §4.1, Proposition 4.1 and (4.10) (the seven inequalities, a condensation of the ten of the code; three error shapes \(x\ell/m\), \(mx^{c\varepsilon}\), \(x\ell m/k\) with \(\ell\) a power of \(\log x\); the first explanation, the exponent for a cost \(x^\delta\) per step, which the author calls his own arithmetic and for which he found no corresponding statement in the archive), §7.4 (the assembly).
- Zeta-case guide (paper-rubinstein-zeta) §I.5–I.8 (the main inequality (M) and (I.35), with errors written \(x/m+xm/k+m+k/n^2\); the second explanation, the model with second term \(m^2\)).
- Code-map guide (paper-jaswal-zenodo) §3.5 (errors written \(x/m+m+\sqrt x\), the \(\sqrt x\) coming from the twisted ramps and the averaged prime-number estimates; the exponent \(\tfrac12+9\varepsilon\)), §7, Table 3, item 14 (\(\tfrac23\) not found in the code).
- Attribution note (paper-zhang-ihes) Lemma 6.1 (the exponent written \((C+4)\varepsilon\), which agrees with the code for \(C=e_D+e_L+3\)).
- The AI-assisted reading on the forum and the check of its declarations: see the sources of [a chain of theta lifts in place of multiplicity](#/ideas-chain-slopes).
- Archive (alpoge-lean-archive): `SizeData₂` (the ten inequalities) with conclusion `PointwiseBoundVariant`; `ErrX5at`, `errX5at_le` (the error bracket); `BNBounds`, `RestSize` (the parameter conditions); `AskMainBalance` (the cancellation of the main terms).
- Numbers: [the computations](#/computations?at=error-shapes).
