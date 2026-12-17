## Can we make every factor contribute?

[The last chapter](#/openai/digits) gave each digit two signals. The role of \(o\) is to add a fresh read at the fixed prime \(q\). The role of \(z\) is to pass multiplicity tests at varying primes \(p\). To get multiplicity \(m\), why not simply multiply one factor by itself \(m\) times? In the spectrum of the product a single factor might carry the entire horizontal component. If each factor earns a tag only in a prescribed positive band, we have to control the size of each contribution.

Take plane vectors \(P_x,P_y\) with positive horizontal coordinates \(s_x,s_y\) and slopes \(a_x<a_y\). For \(P_w=P_x+P_y\) we have
\[
 \frac{s_x}{s_w}=\frac{a_y-a_w}{a_y-a_x}.
\]
For example, with input slopes \(-2,4\), keeping outputs of slope close to \(2\) forces the first contribution to be close to one third. The closer the input slopes, the less reliable this inference becomes. This explains [the directional splits in Section 15](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7769-L7844). Write an algebraic integer as an **exact sum in its ring**. Assign each summand a sector and place its copies on a polytope that excludes directions outside the sector in the test. The [fan split corollary](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7666-L7681) controls the resulting error in comparing the functionals.

At stage \(i\), multiply signals of degrees \(1\) and \(i-1\), [retaining outputs giving a fraction near \(1/i\)](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L8888-L8933). Positions \(m\le j<N/2\) are called low digits and \(N/2\le j<N\) high digits. This distinction concerns the auxiliary digits in a sharing of length \(N\), separate from the division of the output into \(Y_0,Y_1\).

## Does any information survive the filter?

Low digits permit more overhead in log width, so the construction can go all the way to \(i=m\). Near the target horizontal coordinate \(1\), the successive filters constrain the horizontal contributions of degree-one factors to be close to \(1/m\). Margins at the band endpoints keep the tests valid, allowing tags to add by \(1+(i-1)=i\).

The [low digit circuit](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L8943-L8961) also tracks a formal variable. Write its output polynomial as \(\sum_{e=0}^m C_e\lambda^e\), with \(o=C_m\). Evaluate at \(\alpha\) and scale to get
\[
 z=\beta_j o+\sum_{e<m}\beta_j\alpha^{e-m} C_e .
\]
The multipliers are integral since \(j\ge m\). Every term below the assigned degree of a product draws on a lower coefficient of at least one factor. The [propagation argument in Lemma 18.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L9278-L9335) shows how the known input residues let us read these corrections for free on the required profile.

There is still a danger that filtering has removed all the useful information. [Section 16](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7848-L7891) uses an independent label for a permutation \(\pi\) whose copies lie on or below a horizontal line. The vector \(Y\) has \(n\) independent \(q\)-ary coordinates. Under the prescribed geometry, disclosing \(\pi Y\) again at the upper point \((-1,1)\) increases the functional by at least a linear amount in \(n\) for large \(n\). A fixed permutation would just rename coordinates.

How much can this guarantee? Under the geometric assumptions of Theorem 16.1, set the cutoff \(T=2\) and call the increase \(C_n\). The mirror bound gives
\[
 \lim_{n\to\infty}\frac{C_n}{n\log q}
 \ \ge\ \frac12\left(\sqrt2-\frac3{\sqrt5}\right)>0.
\]
The paper pictures \(Y\) and \(\pi Y\) on two planes glued together where the permutation is available. Distance constraints after reflection force the new copy to make a positive contribution. Taking \(2\) here illustrates positivity. The actual estimates increase the cutoff to reduce the error.

[Section 18](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L9337-L9351) partially reads the input, then asks how much more it costs to complete the copy of the permuted vector. A reduction in the upper bound for completion raises the lower bound on the preceding reads by the same amount. A difficult step [recovers an ordinary power in a local quotient algebra](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L9899-L9968). Raising genuine \(\mathbb F_q\)-valued signals to an exponent that is a power of \(q\) fixes them. Formal representatives involving indeterminates admit no such simplification, so the remainders need estimates. [Applying Proposition 18.3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L9596-L9612) ultimately gives an increment of at least \(\tau\Delta\log q-O(1/R)\) per lane for reading \(o\bmod\alpha\) at \(\tau F\).

## How do high digits go from \(q\) factors to \(m\) tags?

Near the end, the log width can exceed \(j(\log q)/d\) by only \(\operatorname{polylog}R\). [Theorem 17.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L8644-L8659) takes the filtered power only to degree \(q\), retaining the read estimate and the angular relations from the last multiplication. These starting data form a seed. The next construction keeps \(o\) and changes only the integer submitted to the test.

**Measure displacement by direction.** Localize the first factor in the last multiplication and expand its integral basis coordinates in binary. Use the second factor as a reference. In an [ideal model](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L10002-L10031) a linear form \(\ell\) takes value \(1\) on the reference vector and vanishes on each step vector \(Q\). The accumulated vector \(P\) then always satisfies \(\ell(P)=1\). The function \(t(P)=s(P)/\ell(P)\) depends only on direction, yet \(t(P+Q)-t(P)=s(Q)\). For sectors of positive width the paper proves a comparison allowing for distortion.

**Eliminate short products.** Multiplication by a bit gives an operator \(M\) with \(M^2=M\). Take \(P(X)=3X^2-2X^3\) and introduce a variable \(Z\) commuting with \(M\). Direct expansion gives
\[
 P(M+Z)=M+(3I-6M)Z^2-2IZ^3 .
\]
The linear term vanishes. [Lemma 19.3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L10233-L10318) generalizes this cancellation to order \(k=\lceil m(\log m)^3\rceil\). An ordered factorization separates terms of too little displacement to reach the target sector. Each remaining term has at least \(k\) multiplications in fast displacement windows. With only \(O(\log m)\) windows, one of them has enough slots to allocate \(2m\) to each possible dyadic scale interval.

A window constrains **average** displacement. An average alone cannot certify an individual step. [Lemma 19.2](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L10198-L10232) supplies that missing control. For commuting multiplication operators, if every nonzero block of one specified operator has displacement strictly on the same side of the window, the window coefficient vanishes. The order of operations matters. Interchanging operators after filtering their matrix blocks can change the result.

**One correction serves two purposes.** In the selected slots write the bit \(b\) as
\[
 b=L_a/\gamma-a/\gamma,\qquad
 L_a=\gamma b+a,\qquad \gamma=\beta_{\lfloor m^\xi\rfloor},
\]
where \(a\) independently ranges over bounded representatives modulo \(\alpha\). Take a displacement window \([v,2v)\) and suppose the test parameter \(l\) lies in \([d_0,2d_0]\). Assign the auxiliary signal the band \([s_i,qs_i]\) in advance with \(s_i=d_0v/8\). For \(s\in[v/4,8v]\),
\[
 2s_i\le ls\le128s_i<qs_i .
\]
The last inequality uses sufficiently large \(q\). This provides [usable signals for every scale](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L10592-L10635) before the test parameter is known.

[Expansion gives two cases](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L10656-L10683).

1. Fewer than \(m\) slots use \(a/\gamma\). Each scale retains at least \(m\) copies of \(L_a/\gamma\). At \(p\ne q\) division by the conjugate of \(\gamma\) is valid. [Lemma 20.3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L11128-L11171) applies single-slot cancellation to exclude frequencies that are too small or too large. The remaining \(m\) factors contribute a tag each.
2. At least \(m\) slots use \(a/\gamma\). Collect these terms into a correction and subtract it from \(\beta_j o\). Each such factor reduces the size substantially. [The high index \(j\ge N/2\) lets \(\beta_j\) clear all denominators](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L10741-L10782). Calculations modulo \(\alpha^N\) use only integral multipliers. Once \(L_a\bmod\alpha\) reveals \(a\), a single such slot makes the whole fast window coefficient vanish in the appropriate quotient, so [the correction admits a free read](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L11399-L11425).

## Which term survives?

[Theorem 20.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L10436-L10452) completes the high digits. At most \(nm^{1+10\xi}\) of the angular budget goes to each of fewer than \(N\) positions, giving at most \(nm^{2+12\xi}\) in total, below the allowance \(nm^{2+50\xi}\). Assemble independent copies for the digits. With final copies at \(D/100\), [Proposition 14.3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7290-L7312) yields
\[
\begin{aligned}
e(T)&\ge \frac{A\Delta\log q}{100}
          -N(I_F-\Delta)\log q-\log|\mathcal C|-E,\\
E&=\sum_{j=m}^{N-1}
 \left(b_j+\frac{\varepsilon_j}{\tau_j}+\tau_j I_F\log q\right).
\end{aligned}
\]
Here \(\mathcal C\) is the alphabet of the integer carry. The per-lane errors \(b_j,\varepsilon_j\) concern the initial comparison and the stand-alone read. Why is the main term only of order \(A\)? Sharing the \(N\) digits contributes an upper bound \(NI_F\log q\) on one side and a lower bound \(N\Delta\log q\) before errors on the other. These contributions cancel on the sector. Only the lower bound for \(J\) counts the extra copy of \(Y_1\) decoded from the final output.

- [The profile determined by three segments](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7148-L7173) has \(I_F-\Delta=O(m^{-10})\). Even after multiplication by \(N\) the discrepancy tends to zero.
- [Use three precision levels](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7447-L7508). Split at \(N/2\) and \(N-L_*\), where \(L_*=\lceil\exp((\log\log m)^2)\rceil\). Reuse the design of the first circuit of each block with independent copies at each position. Then \(E=O(Nm^{-50}+N^{-9}+L_*^{-9})=o(1)\).
- Dividing by \(\beta_N\) to form the integer carry gives position \(j\) a net attenuation of order \(q^{-(N-j)/d}\). This absorbs the excess width in the first two blocks. The last block incurs only a fixed power of \(\log\log m\) in log width. Lattice point counting gives \(\log|\mathcal C|=o(A)\).

[Return to the assumed counterexample](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L11427-L11454). The geometric construction used only the regularity of the bands. Now add the excess of primes forced by an off-line zero. For the same data and the same pair \(H,J\), the [arithmetic upper bound](#/openai/pressure) requires the family just constructed to satisfy \(e(T)\le o(1)\). After division by \(A\), the lower bound tends to the positive number \(\Delta\log q/100\) while the upper bound tends to zero. This rules out counterexamples over all number fields. Specializing to \(K=\mathbb Q\) gives classical RH.
