## Statement

Notation as on [[plus-part-to-characters]].

Proposition. Let \(\ell\) be an odd prime, \(i\ge2\) even, and \((\ell-1)\mid2i\). Then \(\mathrm{Sel}(i,1)=0\) for every coefficient ring \(\mathcal O\), that is \(V(i,1)=0\): the only class in \(H^1(G_{\mathbb Q},\mathcal D(\chi_{\mathrm{cyc}}^{-i}))\) that is unramified everywhere and locally trivial at \(\ell\) is zero.

Corollary (CZ). For \(t\)-large host data, an odd prime \(\ell\), \(0<i<t\) and \((\ell,i,\eta)\) in Case Z ([[case-split]]), \(V(i,\eta)\) is finite and \(\log\ell\cdot V(i,\eta)=0\). So the counting statement (CZ) holds with constant \(0\).

The corollary follows at once: in Case Z, \(\eta=1\), and \(\eta\in X_i\) requires \(1=\eta(-1)=(-1)^i\), so \(i\) is even. The statement in the code asks \(\ell\ge5\), which holds automatically in Case Z because \(3\in B_\psi\).

## Proof

Write \(M=\mathcal D(\chi_{\mathrm{cyc}}^{-i})\), \(\pi\) for a uniformiser of \(\mathcal O\), \(k=\mathcal O/\pi\), \(S=\{\ell,\infty\}\), and \(G_S\) for the Galois group of the maximal extension unramified outside \(\ell\infty\). \(M\) is unramified outside \(\ell\), so classes unramified outside \(\ell\) come from \(H^1(G_S,M)\), and \(\mathrm{Sel}(i,1)\subseteq H^1(G_S,M)\). All these groups are \(\pi\)-primary torsion, so it suffices to prove \(\mathrm{Sel}(i,1)[\pi]=0\). The exact sequence \(0\to M[\pi]\to M\xrightarrow{\pi}M\to0\) (\(\mathcal D\) is divisible) gives
\[
H^0(G_S,M)\xrightarrow{\pi}H^0(G_S,M)\xrightarrow{\delta}H^1(G_S,M[\pi])\to H^1(G_S,M)[\pi]\to0 .
\]
By the Kronecker–Weber theorem, \(G_S^{\mathrm{ab}}=\operatorname{Gal}(\mathbb Q(\mu_{\ell^\infty})/\mathbb Q)\cong\mathbb Z_\ell^\times\cong\mu_{\ell-1}\times\mathbb Z_\ell\), so \(H^1(G_S,k)=\operatorname{Hom}(G_S,k)\) is a one-dimensional \(k\)-vector space.

Case (a): \((\ell-1)\mid i\). Then \(\chi_{\mathrm{cyc}}^{-i}\equiv1\pmod\ell\) and \(M[\pi]=k\) is trivial. The elements \(u^{i}-1\) (\(u\in\mathbb Z_\ell^\times\)) generate the ideal \(\ell^a\mathbb Z_\ell\) with \(a=1+v_\ell(i)\ge1\), so \(H^0(G_S,M)=M[\ell^a]\cong\mathcal O/\ell^a\) is a non-zero cyclic \(\mathcal O\)-module and \(H^0/\pi H^0\cong k\). The exact sequence shows that \(\delta\) maps the one-dimensional \(H^0/\pi H^0\) injectively into the one-dimensional \(H^1(G_S,k)\); so it is onto, \(H^1(G_S,M)[\pi]=0\), and \(H^1(G_S,M)=0\).

Case (b): \((\ell-1)\nmid i\). Then \(i\equiv\tfrac{\ell-1}2\pmod{\ell-1}\), and \(\omega^{-i}=\omega^{(\ell-1)/2}\) is the Legendre symbol \(\varepsilon\) modulo \(\ell\). Since \(i\) is even and \(i/\tfrac{\ell-1}2\) is odd, \(\tfrac{\ell-1}2\) is even, \(\ell\equiv1\pmod4\), and \(\varepsilon\) is the character of the real quadratic field \(F=\mathbb Q(\sqrt\ell)\). \(M[\pi]=k(\varepsilon)\) has no non-zero invariants, so \(H^0(G_S,M)=0\) and \(H^1(G_S,k(\varepsilon))\cong H^1(G_S,M)[\pi]\). Let \(c\in\mathrm{Sel}(i,1)[\pi]\) and \(c'\in H^1(G_S,k(\varepsilon))\) its preimage. \(\varepsilon\) is ramified at \(\ell\), so \(H^0(\mathbb Q_\ell,M)=0\), \(H^1(\mathbb Q_\ell,M[\pi])\to H^1(\mathbb Q_\ell,M)\) is injective, and \(c'\) also vanishes on \(G_{\mathbb Q_\ell}\). As \([F:\mathbb Q]=2\) is prime to \(\ell\), restriction \(H^1(G_S,k(\varepsilon))\to\operatorname{Hom}(G_{F,S},k)\) is injective. The restriction \(\varphi\) of \(c'\) vanishes on the decomposition group of the unique place above \(\ell\), vanishes on complex conjugations (\(k\) has odd characteristic), and is unramified outside \(\ell\). So \(\varphi\) is unramified everywhere and the place above \(\ell\) splits completely in its fixed field; \(\varphi\) factors through the Hilbert class field as a map \(\operatorname{Cl}(F)\to k\). The class number of \(F\) is \(h<\ell\) (below), so \(\operatorname{Hom}(\operatorname{Cl}(F),k)=0\), \(\varphi=0\), \(c'=0\) and \(c=0\).

\(h(\mathbb Q(\sqrt\ell))<\ell\). By Minkowski's bound every ideal class contains an integral ideal of norm at most \(B=\tfrac12\sqrt\ell\). The number of integral ideals of norm \(j\) is at most the number of divisors of \(j\), hence at most \(j\). So \(h\le\sum_{j\le B}j\le\tfrac12B(B+1)=\tfrac\ell8+\tfrac{\sqrt\ell}4<\ell\). ∎

The two cases correspond to the two trivial eigencomponents of the class group of \(\mathbb Q(\zeta_\ell)\): the component \(j\equiv0\) is the \(\ell\)-part of the class group of \(\mathbb Q\), and the component \(j\equiv\tfrac{\ell-1}2\) is the \(\ell\)-part of the class group of \(\mathbb Q(\sqrt\ell)\); both vanish.

## Examples

\(\ell=5\). For \(i=4\): \(4\mid4\), case (a). For \(i=2\): \(4\nmid2\) but \(4\mid4\), case (b), with \(F=\mathbb Q(\sqrt5)\) of class number \(1\). So \(\text{Ш}^1_5(\mathbb Q,2)=\text{Ш}^1_5(\mathbb Q,4)=0\), and for \(\mathbb Q(\sqrt{-1})\), \(h^+_5(\mathbb Q(\sqrt{-1}),2)=V(2,1)=0\) (the example on [[plus-part-to-characters]]).

\(\ell=229\), \(i=114=\tfrac{\ell-1}2\): case (b), and \(F=\mathbb Q(\sqrt{229})\) has class number \(3\), prime to \(229\); the bound \(h<\ell\) is very generous here. For \(\ell=13\), \(i=6\), \(F=\mathbb Q(\sqrt{13})\) has class number \(1\).

## Role in this problem

This is a case of the plus-part bound (P) with a complete proof ([[plus-part-bound-p]]): the outer sum asks, for the primes with \((\ell-1)\mid2i\), that each character contribute at most \((\ell N_h i)^C\), and the trivial character contributes zero ([[pointwise-plus-bound]]). It also shows the reason for the case split ([[case-split]]): when \((\ell-1)\mid2i\) the residual characters \(1,\bar\Psi,\bar\Psi^{-1}\) are no longer in general position, so the trivial character cannot be treated by the congruence argument of Case I and is treated directly, while the non-trivial characters go to a statement in rank four ([[gsp4-automorphy-sp4]]). The proposition is Vandiver's conjecture ([[vandiver-conjecture]]) on these two trivial components, where it has always been known.

## Sources

- Washington 1997 (the Kronecker–Weber theorem; eigencomponents of class groups and class groups of subfields); Neukirch 1999 (Minkowski's bound).
- paper-rubinstein-zeta §III.9.5 (Lemma G4: the class number of \(\mathbb Q(\sqrt\ell)\) is less than \(\ell\); Corollary (b): \(\text{Ш}_\ell(\mathbb Q,i)=0\) for even \(i\ge2\) with \((\ell-1)\mid2i\), proved through class groups; its identification with the statement of the code was checked at the level of definitions only), §III.9.4 (Case Z in the table of the decomposition).
- paper-jaswal-zenodo §5.2 (the case \(\eta=1\), \(\ell\notin B_\psi\), \((\ell-1)\mid2i\) comes from PropZ).
- alpoge-lean-archive: `src/Development/AutomorphicArithmetic/AutomorphicVarieties/HeightAndVanishing/Counts.lean` (`PropZ`, `CountZ`); `HeightAndVanishing/CountZ.lean` (`UpperTheory.V.HV.countZ`); `src/Development/AutomorphicArithmetic/AutomorphicVarieties/LevelCohomology/PropZ.lean` (`UpperTheory.V.X.propZ`, proved in the two cases \((\ell-1)\mid i\) and the quadratic one).
