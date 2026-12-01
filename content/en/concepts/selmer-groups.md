## Definition

Let \(F\) be a number field, \(p\) a prime, \(S\) a finite set of places containing the infinite places and those above \(p\), and \(G_{F,S}\) the Galois group of the maximal extension unramified outside \(S\) ([[continuous-group-cohomology]]).

Selmer groups. Let \(M\) be a \(p\)-primary finite or discrete \(G_{F,S}\)-module. A set of **local conditions** consists of subgroups \(L_v\subseteq H^1(F_v,M)\) for \(v\in S\), with the unramified condition outside \(S\). The **Selmer group** is
\[
\mathrm{Sel}_{\mathcal L}(F,M)=\ker\Bigl(H^1(G_{F,S},M)\to\bigoplus_{v\in S}H^1(F_v,M)/L_v\Bigr).
\]
Taking all \(L_v=0\) gives \(\text{Ш}^1\) ([[tate-shafarevich-groups]]). On the dual module \(M^\ast=\operatorname{Hom}(M,\mu_{p^\infty})\), the annihilators \(L_v^\perp\) under the local Tate pairing ([[poitou-tate-duality]]) give the dual Selmer group \(\mathrm{Sel}_{\mathcal L^\perp}(F,M^\ast)\).

The Greenberg–Wiles formula. For finite \(M\),
\[
\frac{\#\mathrm{Sel}_{\mathcal L}(F,M)}{\#\mathrm{Sel}_{\mathcal L^\perp}(F,M^\ast)}=\frac{\#H^0(F,M)}{\#H^0(F,M^\ast)}\prod_{v\in S}\frac{\#L_v}{\#H^0(F_v,M)} .
\]
Proof: the Poitou–Tate exact sequence ([[poitou-tate-duality]]) links the two Selmer groups with \(H^1(G_{F,S},M)\), \(\bigoplus_vH^1(F_v,M)/L_v\), \(H^2\) and its local terms in an exact sequence; then substitute the global and local Euler characteristic formulas ([[poitou-tate-duality]]).

Bloch–Kato Selmer groups. Let \(V\) be a finite-dimensional continuous \(\mathbb Q_p\)-representation of \(G_F\) and \(T\subset V\) a stable lattice. For \(v\nmid p\) let \(H^1_f(F_v,V)=\ker\bigl(H^1(F_v,V)\to H^1(I_v,V)\bigr)\), and for \(v\mid p\) let \(H^1_f(F_v,V)=\ker\bigl(H^1(F_v,V)\to H^1(F_v,V\otimes B_{\mathrm{cris}})\bigr)\) ([[de-rham-crystalline-semistable]]). \(H^1_f(F,V)\) consists of the global classes that lie locally in \(H^1_f(F_v,V)\) everywhere; for \(T\) and \(V/T\) one takes the preimage and the image of \(H^1_f(F_v,V)\). For \(F_v=\mathbb Q_p\) and de Rham \(V\), Bloch and Kato prove
\[
\dim H^1_f(\mathbb Q_p,V)=\dim H^0(\mathbb Q_p,V)+\dim D_{\mathrm{dR}}(V)/\operatorname{Fil}^0D_{\mathrm{dR}}(V),
\]
and that \(H^1_f(\mathbb Q_p,V)\) and \(H^1_f(\mathbb Q_p,V^\ast(1))\) are exact annihilators under the local Tate pairing.

Remark (the Bloch–Kato conjecture). For \(V\) coming from a motive, the Bloch–Kato conjecture asserts that \(\dim H^1_f(F,V^\ast(1))-\dim H^0(F,V^\ast(1))\) equals the order of vanishing of \(L(V,s)\) at \(s=0\), and describes the leading coefficient through Tamagawa numbers. It is proved for abelian fields \(F\) and \(V=\mathbb Q_p(r)\) (Huber–Kings, Burns–Greither, through the main conjecture), and for modular forms at non-central critical values there is Kato's finiteness theorem ([[euler-systems]]); in general it is an open conjecture.

## Examples

Checking the Greenberg–Wiles formula. \(F=\mathbb Q\), \(p\) odd, \(M=\mathbb Z/p\), \(S=\{p,\infty\}\), \(L_p\) the unramified classes and \(L_\infty=H^1(\mathbb R,\mathbb Z/p)=0\). Left side: \(\mathbb Q\) has no everywhere unramified cyclic extension of degree \(p\), so \(\mathrm{Sel}=0\); on the dual side \(M^\ast=\mu_p\), \(L_p^\perp\) consists of the Kummer classes of units, and \(\mathrm{Sel}_{\mathcal L^\perp}(\mathbb Q,\mu_p)=\mathbb Z^\times/(\mathbb Z^\times)^p=0\). Right side: \(\#H^0(\mathbb Q,\mathbb Z/p)/\#H^0(\mathbb Q,\mu_p)=p\), the factor at \(p\) is \(p/p=1\), and the factor at infinity is \(1/p\). Both sides equal \(1\).

A known case of Bloch–Kato. By Kummer theory \(H^1_f(F,\mathbb Q_p(1))\cong\mathcal O_F^\times\otimes\mathbb Q_p\), of dimension \(r_1+r_2-1\); and \(\zeta_F(s)\) vanishes at \(s=0\) to order \(r_1+r_2-1\). Here the dimension part of the conjecture is Dirichlet's unit theorem ([[dirichlet-unit-theorem]]).

## Role in this problem

The Selmer groups of the main line are finite-level variants of those on this page, and only upper bounds are proved. Let \(E\) be a CM field and \(T\cong\mathcal O^n\) a Galois lattice unramified outside a finite set \(S\). The local conditions above \(\ell\) are given by modules of local cocycles, and the main line takes the linear relations that hold on them; these cocycles are crystalline cocycles, the Bloch–Kato \(H^1_f\) at the level of cocycles. A class is represented by the cocycle that vanishes at an element acting by a scalar. Adding **ties** \(z(\gamma)=s\,z(\varphi)\) at auxiliary primes gives the tied Selmer groups ([[selmer-data-tied]]). The Greenberg–Wiles formula occurs only as an inequality: the dual Selmer group is replaced by linear relations at split primes, and the count shows that the tied group is no longer than its dual, up to the local terms at the places of \(S\) prime to \(\ell\) ([[selmer-count]]); adding auxiliary primes one at a time until no prime shortens it any more gives the bound for the Selmer group ([[descent]]). The twisting theorem uses these bounds to choose a twist for which the Selmer groups of all twisted main summands are short ([[twisting-theorem]]), and the bound for denominators follows ([[denominator-bound]]). The local Bloch–Kato dimension formula is proved as a rank formula for crystalline cocycles: the rank of \(Z_f(T)\) is \(\operatorname{rk}T\) plus the index times the number of negative Hodge–Tate jumps, which amounts to \(\dim H^1_f=\dim H^0+\dim D_{\mathrm{dR}}/\operatorname{Fil}^0\) ([[local-loss]]). The Bloch–Kato conjecture itself does not enter the main line.

## Sources

- Washington 1997 (Galois cohomology, in Cornell–Silverman–Stevens, eds., Modular Forms and Fermat's Last Theorem; the Greenberg–Wiles formula); Darmon–Diamond–Taylor 1997 (Fermat's Last Theorem; Selmer groups and the Greenberg–Wiles formula); Neukirch–Schmidt–Wingberg 2008 (Poitou–Tate).
- Bloch–Kato 1990 (Grothendieck Festschrift; \(H^1_f\), the dimension formula and the Tamagawa number conjecture); Fontaine–Perrin-Riou 1994; Huber–Kings 2003; Burns–Greither 2003; Kato 2004.
- Lean (commit `72fead10`): `New/Congruences/Selmer/SelmerData.lean` (`New.Selmer.SelmerDatum`, `New.Selmer.SelmerDatum.tiedSelmer`: Selmer data and tied Selmer groups); `New/Congruences/Selmer/Count.lean` (`New.Selmer.SelmerDatum.dualSelmer`, `New.Selmer.SelmerDatum.exists_length_tiedSelmer_le`); `New/Congruences/Selmer/Descent.lean` (`New.Selmer.exists_isTiedPrimes_card_le_and_length_le`); `Lib/ClassField/GreenbergWiles/CocycleCounts.lean` (`New.IsLargeLevel.SplitPlaces.hasFewCocycles_of_central`); `Lib/PadicHodge/Crystalline/Basic.lean` (`New.Period.crysCocycles`: the crystalline cocycles \(Z_f(T)\)); `Lib/PadicHodge/BlochKato.lean` (`New.Period.crysCocycles.finrank_eq`: the rank formula).
- Liu, *The Rhythm of Primes*, §43, p. 423; Appendix B.24, Theorems B.37 and B.38, pp. 480–481; Appendix B.25, Theorem B.39 (a), p. 482.
