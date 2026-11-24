## Definition

Notation as on [[plus-part-to-characters]]: \(\psi\) is primitive of conductor \(M\) and order \(o\); \(h=(\psi,e,q,d)\) are host data of level \(N_h\); \(\eta\) is a Dirichlet character modulo \(N_h\) whose kernel contains \(H_h\).

### The bad set \(B_\psi\)

Let \(p_K\) be the least prime with \(p\equiv3\pmod4\), \(p\ge7\), \(p\nmid M\); \(K^\ast=\mathbb Q(\sqrt{-p_K})\) and \(h^\ast\) its class number; and \(p_1\) the least prime congruent to \(1\) modulo the odd part of \(o\) and prime to \(2Mp_K\). Define
\[
B_\psi=\{3\}\cup\{\ell\ \text{odd prime}:\ \ell\mid o\,M\,p_K\,h^\ast\,p_1\}.
\]
\(B_\psi\) depends only on \(\psi\). \(K^\ast\) is the imaginary quadratic field used in Case I; \(p_1\) enters the construction for Case III.

### Components of a character

For a prime \(r\), write \((\mathbb Z/N_h)^\times\) as the product of \((\mathbb Z/r^{v_r(N_h)})^\times\) and the factors of the other prime powers; the restriction of \(\eta\) to the first factor is the **\(r\)-component** \(\operatorname{comp}_r(\eta)\). On the Galois side it is the restriction of \(\eta\) to the inertia group at \(r\). For an odd prime \(\ell\), write \(\eta=\theta_\ell\kappa_\ell\) uniquely with \(\kappa_\ell\) of \(\ell\)-power order and \(\theta_\ell\) of order prime to \(\ell\), and put
\[
\eta^\circ_\ell=\theta_\ell\cdot\operatorname{comp}_\ell(\theta_\ell)^{-1},
\]
the character with its \(\ell\)-power part and its \(\ell\)-component removed.

### The six cases

For an odd prime \(\ell\), \(i\ge1\) and \(\eta\in X_i\), the triple \((\ell,i,\eta)\) is in:

| Case | Conditions |
|---|---|
| I | \(\ell\notin B_\psi\), \((\ell-1)\nmid2i\) |
| Z | \(\ell\notin B_\psi\), \((\ell-1)\mid2i\), \(\eta=1\) |
| II | \(i\ge2\), \(\eta^\circ_\ell\) of even order, and \(\ell\in B_\psi\) or \((\ell-1)\mid2i\) |
| III | \(\ell\notin B_\psi\), \((\ell-1)\mid2i\), \(\eta\) of odd order, \(\eta\ne1\) |
| IV | \(\ell\in B_\psi\), \(i\ge2\), \(\eta^\circ_\ell\) of odd order |
| V | \(\ell\in B_\psi\), \(i=1\) |

The cases may overlap (II and III both ask \((\ell-1)\mid2i\)); the counts only need every triple to lie in at least one.

Lemma (the case split). Let the host data be \(t\)-large, let the kernel of \(\eta\) contain \(H_h\), let \(\ell\) be an odd prime and \(0<i<t\).

(1) If \(\ell\notin B_\psi\), then \(\ell\nmid\operatorname{ord}\eta\), so \(\kappa_\ell=1\) and \(\theta_\ell=\eta\); \(\operatorname{comp}_\ell(\eta)^2=1\); and if \((\ell-1)\mid2i\), then \(\ell<\min(q,d)\), \(\operatorname{comp}_\ell(\eta)=1\), \(\eta^\circ_\ell=\eta\) and \(i\ge2\). The triple \((\ell,i,\eta)\) is in Case I, Z, II or III.

(2) If \(\ell\in B_\psi\), the triple is in Case II, IV or V.

## Proof

(1) \((\mathbb Z/N_h)^\times/H_h\) maps to \((\mathbb Z/2^{e+2})^\times/\{\pm1\}\times\psi\bigl((\mathbb Z/M)^\times\bigr)\times\{\pm1\}\times\{\pm1\}\) (the last two factors are the Legendre symbols modulo \(q\) and \(d\)), injectively by the definition of \(H_h\). So the exponent of the quotient divides \(\operatorname{lcm}(2^e,o,2)\), and \(\operatorname{ord}\eta\mid2^e\,o\). Since \(\ell\) is odd and not in \(B_\psi\), \(\ell\nmid o\) and \(\ell\nmid\operatorname{ord}\eta\).

The \(\ell\)-component: if \(\ell\nmid N_h\), \(\operatorname{comp}_\ell(\eta)=1\). \(\ell\mid M\) is impossible (the odd prime factors of \(M\) are in \(B_\psi\)). If \(\ell=q\), the elements that are squares modulo \(q\) and \(1\) at the other factors lie in \(H_h\), so \(\operatorname{comp}_q(\eta)\) is \(1\) on squares and \(\operatorname{comp}_q(\eta)^2=1\); likewise for \(\ell=d\).

If \((\ell-1)\mid2i\), then \(\ell\le2i+1<2t+1<\min(q,d)\), so \(\ell\ne q,d\), \(\ell\nmid N_h\), \(\operatorname{comp}_\ell(\eta)=1\) and \(\eta^\circ_\ell=\eta\). Since \(3\in B_\psi\), \(\ell\ge5\), so \(2i\ge\ell-1\ge4\) and \(i\ge2\).

Sorting: \((\ell-1)\nmid2i\) is Case I. Otherwise \(\eta=1\) is Case Z; \(\eta\ne1\) of odd order is Case III; of even order, \(\eta^\circ_\ell=\eta\) has even order and \(i\ge2\), which is Case II.

(2) \(i=1\) is Case V; for \(i\ge2\) the parity of the order of \(\eta^\circ_\ell\) gives Case II or Case IV. ∎

### What the dividing lines mean

The conditions of Case I make three residual characters distinct. Put \(\Psi=\eta\chi_{\mathrm{cyc}}^i\), let \(\bar\Psi\) be its reduction modulo \(\ell\) and \(\omega\) the cyclotomic character modulo \(\ell\). On the inertia group at \(\ell\), \(\bar\Psi=\operatorname{comp}_\ell(\eta)\,\omega^i\), so \(\bar\Psi^2=\omega^{2i}\), which is non-trivial exactly when \((\ell-1)\nmid2i\). So in Case I, for an imaginary quadratic field \(K\) unramified at \(\ell\), the characters \(1,\bar\Psi,\bar\Psi^{-1}\) of \(G_K\) are pairwise distinct, already on inertia; this is the “general position” that the deformation argument for the residually reducible three-dimensional representation \(1\oplus\Psi\oplus\Psi^{-1}\) needs ([[one-character-congruence-oc]]). When \((\ell-1)\mid2i\), \(\bar\Psi^2\) is unramified at \(\ell\) and residual characters may coincide: the trivial character is treated directly ([[case-z-trivial]]), the others in rank four ([[gsp4-automorphy-sp4]]). The primes of \(B_\psi\) are the small primes at which the auxiliary objects degenerate: they divide the order or conductor of \(\psi\), the discriminant or class number of \(K^\ast\), or \(p_1\).

## Examples

\(\psi=1\) (the case of \(\zeta\)): \(M=o=1\), \(p_K=7\), \(K^\ast=\mathbb Q(\sqrt{-7})\), \(h^\ast=1\), \(p_1=3\), so \(B_\psi=\{3,7\}\). Here \(\operatorname{ord}\eta\) divides \(2^e\), the only \(\eta\) of odd order is \(\eta=1\), and Case III is empty. Take \(\ell=5\): for \(i=1\), \(4\nmid2\) and the triple is in Case I; for \(i=2\), \(4\mid4\), \(\eta=1\) is in Case Z and every other \(\eta\), of order a power of \(2\) other than \(1\), is in Case II. For \(\ell=13\), \(i=6\): \(12\mid12\), with the same split into Z and II. For \(\ell=7\in B_\psi\): \(i=1\) is Case V; for \(i\ge2\), \(\eta^\circ_7\) has order a power of \(2\), Case IV when that order is \(1\) and Case II otherwise.

For fixed \(i\), the primes outside \(B_\psi\) that are not in Case I satisfy \(\ell\le2i+1\), so there are at most \(2t\) of them; this is the only count the outer sum needs ([[pointwise-plus-bound]]).

## Role in this problem

The case split is the skeleton of the plus-part bound (P) ([[plus-part-bound-p]]): each case has its counting statement. Case I uses (CI) ([[one-character-congruence-oc]]), Case Z uses (CZ) ([[case-z-trivial]]), Cases II and III use \((\mathrm{CII})\wedge(\mathrm{CIII})\) ([[gsp4-automorphy-sp4]]), Case V uses (CV) and \((\mathrm C'\mathrm V)\) ([[r-equals-t-rt3]], [[pointwise-plus-bound]]), and Case IV uses (CIV) ([[pointwise-plus-bound]]). \(B_\psi\) is also the set of small primes that the window theorem \((\mathrm{Win})\) treats by Iwasawa theory ([[window-theorem-w]]).

## Sources

- paper-jaswal-zenodo §5.2 (the triples split according to \(\ell\in B_\psi\), \(i=1\) or \(i\ge2\), \((\ell-1)\mid2i\), and the order and components of \(\eta\)).
- paper-rubinstein-zeta §III.9.4 (the table of the decomposition; for \(\zeta\), \(B=\{3,7\}\) and Case III is empty).
- alpoge-lean-archive, all under `src/Development/AutomorphicArithmetic/AutomorphicVarieties/`: `StmtFields.lean` (`pK`, `hStar`, `pOne`, `Bchi`, `Kstar`); `HeightAndVanishing/DirichletPrimeToLPartMulLPowerPart.lean` (`comp`, `kap`, `th0`, `chiP`, `EV`, `Host.CaseI`–`Host.CaseV`, `Host.CaseZ`); `HeightAndVanishing/Cases.lean` (`UpperTheory.V.HV.cases`); `HeightAndVanishing/BchiFacts.lean` (`bchiFacts`).
