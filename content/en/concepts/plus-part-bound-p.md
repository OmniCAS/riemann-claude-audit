## Statement

Notation as on [[sha-window-bound-v]] and [[plus-part-to-characters]]: \(\psi\) is primitive of conductor \(M\) and order \(o\); \(E=E_{\psi,e,q,d}\) is a \(\chi\)-field; \(h^+_\ell(E,i)\) is the length of the plus part of \(\text{Ш}^1_\ell(E,i)\) ([[sign-decomposition]]); \(p_K,h^\ast,p_1\) and \(B_\psi\) are defined on [[case-split]].

The plus-part bound (P). For every primitive character \(\psi\) there are a constant \(C\) and primes \(r_1,r_2\) such that: for every \(0<\varepsilon<\tfrac1{52}\) and \(A_1\) there is \(X_0\) such that, for all functions \(e,t\) with \(e(x)\ge2\), \(2^{e(x)}\le x^{A_1}\) and \(2\le t(x)\le x^{401}\) (\(x\ge2\)), all \(X\ge X_0\), and all primes \(q\equiv3\pmod8\), \(d\equiv7\pmod{16}\) prime to \(M\) with
\[
2X^{401}+1<q,d,\qquad M,\,o,\,p_K,\,h^\ast,\,p_1,\,r_1,\,r_2<q,d,\qquad\log(qd)\le X^{\varepsilon/(4J)},
\]
for every window \([Y,Y^2]\) given by the window theorem \((\mathrm{Win})\) ([[window-theorem-w]]) and every \(x\in[Y,Y^2]\), the plus parts of the \(\chi\)-field \(E=E_{\psi,e(x),q,d}\) are finite for odd \(\ell\) and \(0<i<t(x)\), and
\[
\sum_{\ell\ \text{odd}}\log\ell\sum_{0<i<t(x)}h^+_\ell(E,i)\ \le\ \bigl(\operatorname{cond}(E)\,t(x)\bigr)^C+C\exp\bigl(x^{4\varepsilon/5}\bigr).
\]
Here \(J\) is the exponent of \((\mathrm{Win})\). The second term comes from the finitely many small primes of \(B_\psi\); without it the bound would be polynomial in the conductor and the number of twists.

Theorem ((V) from the counts). Poitou–Tate duality, local finiteness and local duality, effective finiteness (K), the window theorem \((\mathrm{Win})\) (with \(401\)), the minus-part bound \((\mathrm M^-)\), and the counting statements (CI), (CII), (CIII), (CV) and (CZ) together imply the \(\text{Ш}\) window bound (V).

The derivation has two stages, both in the code: the counts imply (P), as in the proof below; and \((\mathrm{Win})\), \((\mathrm M^-)\) and (P) imply (V), as on [[joint-window-statement]].

## Proof

(P) is obtained in five steps, each with its own page.

1. Reduction to characters ([[plus-part-to-characters]]): for \(\ell\notin B_\psi\), \(h^+_\ell(E,i)=\sum_{\eta\in X_i}V(i,\eta)\), where \(V(i,\eta)\) is the Selmer length over \(\mathbb Q\) with twisted coefficients \(\eta^{-1}\chi_{\mathrm{cyc}}^{-i}\); for \(\ell\in B_\psi\) there is an explicit extra loss. The first statement has a complete proof; the loss estimate of the second is read only from the code.
2. The case split ([[case-split]]): every \((\ell,i,\eta)\) lies in one of the Cases I, Z, II, III, IV, V. Complete proof.
3. The counts of the cases: (CZ) has a complete proof ([[case-z-trivial]]); (CIV) follows from the layer bound and \((\mathrm C'\mathrm V)\) from (K) and Poitou–Tate, with complete derivations ([[pointwise-plus-bound]]); (CI) follows from the one-character congruence bound (OC) and the count of forms (NU), with a complete derivation ([[one-character-congruence-oc]]); \((\mathrm{CII})\wedge(\mathrm{CIII})\) follows from the \(\mathrm{GSp}_4\) automorphy statement (Sp4) ([[gsp4-automorphy-sp4]]); (CV) follows from the rank-three \(R=\mathbb T\) statement (RT3) ([[r-equals-t-rt3]]).
4. The outer and inner sums, the pointwise plus-part bound (Ppt), and (P) from (Ppt) on the windows of \((\mathrm{Win})\) ([[pointwise-plus-bound]]). The outer sum and the last step have complete proofs; the deductions of the inner sum and of (Ppt) are written out, but they use the loss estimate of step 1 that is read only from the code.
5. The deep inputs (OC), (NU), (Ka), (Sp4), (RT3) and (K) are all derived from the extended hypothesis list \(H'\), which comes from the weak local–global statement (LG), isobaric base change (BC), descent (Desc) and literature theorems proved in the code ([[lg-to-counting-chain]]).

So the derivation from the counting statements to (P) is written out, with only the loss estimate used in the inner sum read from the code {{status:paper}}; (CI), (CII), (CIII) and (CV) themselves have been read only as statements of the code, and their proofs have not been read.

### The mechanism

The plus part is the Vandiver part: the lengths of the minus parts are controlled by generalised Bernoulli numbers ([[minus-part-bound-m]]), and the plus parts have no such formula ([[vandiver-conjecture]]). The route bounds them through automorphic forms. A Selmer class gives a residually reducible Galois representation; in the main case its length is bounded by the valuations of \(\operatorname{tr}\rho(\sigma)-\Psi(\sigma)-1-\Psi(\sigma)^{-1}\) at the automorphic points; the sum of these valuations over all \(\ell\) is the logarithm of one non-zero integer, whose size is controlled by the number of automorphic forms. This needs every point of the deformation ring to be automorphic: a statement of \(R=\mathbb T\) type for residually reducible representations. Ribet, Mazur–Wiles and Bellaïche–Chenevier use congruences to construct Selmer classes ([[residually-reducible-automorphy]]); here congruences are used to bound them.

### How far it has been traced

With a complete readable proof: the sign split ([[sign-decomposition]]), the reduction to characters for \(\ell\nmid[E:\mathbb Q]\), the case split, Case Z, the derivations of (CIV) and \((\mathrm C'\mathrm V)\), the outer sum, the derivation of (CI) from (OC) and (NU), and the assembly of (V). Written out relative to a loss estimate read only from the code: the inner sum and (Ppt). Read only as statements: (OC), (NU), (Ka), (Sp4), (RT3) and its companion, (K), and the items of \(H'\). In the code all of these are theorems. The small leaves of the rank-four automorphy argument and of the patching lemmas have not been read; no published counterpart has been found for the counts of the cases, their sums, the bound by one non-zero integer, or the rank-four statement. The overall assessment is on [[load-bearing-d-sha-plus]].

## Examples

\(\psi=1\). \(B_\psi=\{3,7\}\) and Case III is empty. For the small host \(N_h=4048\), \(t=4\), the only \((\ell,i)\) outside \(B_\psi\) not in Case I is \((5,2)\) (the example on [[pointwise-plus-bound]]). On the windows, \(e(x)\approx(2+8\varepsilon)\log_2x\), each \((\ell,i)\) has about \(2x^{2+8\varepsilon}\) character Selmer groups, and \(i\) runs up to \(x^{401}\).

Sizes. Take \(\varepsilon=\tfrac1{53}\) and \(\log x=742\) (the scale where the polynomial bound for the minus parts first falls below \(\sqrt b\), see [[joint-window-statement]]): \(x^{\varepsilon/4}=\exp(3.5)\approx33.1\), \(x^{4\varepsilon/5}=\exp(11.2)\approx73130\), and \(\tfrac12x^\varepsilon=\tfrac12\exp(14)\approx601302\). On the windows \(\log(\operatorname{cond}(E)t)\le2x^{\varepsilon/4}\) ([[joint-window-statement]]), so the first term is at most \(\exp(66C)\) and the second is about \(\exp(73130)\), both to be compared with \(\sqrt b=\exp(601302)\). The exponent of the second term is about one eighth of that of \(\sqrt b\); whether the first term is also below \(\sqrt b\) depends on the constant \(C\), for which the code gives no value (it needs \(C\) below about \(9000\)).

## Role in this problem

(P) is one of the three parts of the \(\text{Ш}\) window bound (V) (the others are the term at \(\ell=2\), bounded by \((\mathrm{Win})\), and the minus parts \((\mathrm M^-)\) at odd primes; the small primes of \(B_\psi\) belong to (P), entering through the layer bounds given by \((\mathrm{Win})\)), and (V) enters the argument through the supply of hosts and the loss at the twisted places ([[sha-window-bound-v]]). (P) is the Vandiver-type part of (V), the load-bearing point (D) ([[load-bearing-d-sha-plus]]). A by-product: specialising one of its counts to \(\mathbb Q\) gives a weakened form of Vandiver's statement (the example on [[one-character-congruence-oc]]; [[vandiver-weakening-idea]]).

## Sources

- paper-jaswal-zenodo §5.2 (“The plus part”: the reduction to characters, the case split, Count I to Count V, the assembled bound \((\operatorname{cond}(E)t)^C+C\exp(x^{4\varepsilon/5})\); no reference for a polynomial bound of plus parts), Table 1.
- paper-rubinstein-zeta §III.9.4 (the table of the decomposition; list (C): CountI–CountV, SumIn, SumOut, PropGK and SymplecticFourImageDense are apparently new), §III.9.3 (the Vandiver type).
- paper-adriazola-route §4.6 (the mechanism of the generic part), §1.3 (internal package PC-7).
- paper-zhang-ihes §5.4 (the plus part through congruences and automorphy lifting on U(3) and \(\mathrm{GSp}_4\); the shape \((N_Eh')^C+CB_{\mathrm{exc}}\) of the bound).
- alpoge-lean-archive, all under `src/Development/AutomorphicArithmetic/AutomorphicVarieties/`: `PrimeSetBoundDataOfPrimitiveChar.lean` (`HVAt`, `ThmHV`, `JointWin`, `admitted`, `PrimePair`); `HeightAndVanishing/ThmHV.lean` (`thmHV`); `HeightAndVanishing/JointWinOfCounts.lean` (`pointHV_of_counts`, `thmHV_of_counts`, `jointWin_of_counts`, `vwin_of_counts`); `LengthEqAddEigen.lean` (`ShaPlus`, `plusLen`, `VVplusLe`); `ModularityArgument/ThresholdArguments/DenseThresholdCases/HVCore.lean` (`Core.of_four_alt`).
