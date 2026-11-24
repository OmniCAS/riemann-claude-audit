## Content

An elliptic curve over the complex numbers is \(E=\mathbb C/\Lambda\) with \(\Lambda\) a lattice ([[elliptic-curves]]). Its endomorphisms are the complex numbers \(\alpha\) with \(\alpha\Lambda\subset\Lambda\). If there is such an \(\alpha\notin\mathbb Z\), then \(\alpha\) satisfies the characteristic polynomial of its action on \(\Lambda\cong\mathbb Z^2\), so it is a quadratic algebraic integer; and \(\alpha\) is not real: write \(\Lambda=\mathbb Z\omega_1+\mathbb Z\omega_2\); if \(\alpha\) were real, \(\alpha\omega_1=a\omega_1+b\omega_2\) and \(\omega_2/\omega_1\notin\mathbb R\) would give \(b=0\) and \(\alpha=a\in\mathbb Z\). So \(\operatorname{End}(E)\) is an order \(\mathcal O\) in an imaginary quadratic field \(K\). One then says that \(E\) has **complex multiplication** (CM), by \(\mathcal O\).

The book uses only the case \(\mathcal O=\mathcal O_K\) ([[quadratic-fields]]). Then \(\Lambda=\Omega\mathfrak a\) with \(\mathfrak a\) a fractional ideal of \(K\) and \(\Omega\in\mathbb C^\times\), the **period**. \(\mathbb C/\mathfrak a\cong\mathbb C/\mathfrak b\) exactly when \(\mathfrak a,\mathfrak b\) are homothetic, that is, \([\mathfrak a]=[\mathfrak b]\) in the class group \(\operatorname{Cl}(K)\); so over \(\mathbb C\) there are exactly \(h_K\) curves with CM by \(\mathcal O_K\). Their \(j\)-invariants \(j(\mathfrak a)=j(\mathbb C/\mathfrak a)\) are the **singular moduli**.

Proposition 1 (singular moduli). (a) \(j(\mathfrak a)\) is an algebraic integer. (b) The \(h_K\) numbers \(j(\mathfrak a)\) (\([\mathfrak a]\in\operatorname{Cl}(K)\)) are pairwise distinct and form one orbit of \(\operatorname{Aut}(\mathbb C/K)\); in particular \([K(j(\mathfrak a)):K]=[\mathbb Q(j(\mathfrak a)):\mathbb Q]=h_K\).

Proposition 2 (reduction at an inert prime). Let \(E\) be defined over a number field \(L\supset K\), with CM by \(\mathcal O_K\) and all endomorphisms defined over \(L\); let \(\mathfrak P\mid p\) be a prime of \(L\) at which \(E\) has good reduction \(\tilde E\), and let \(p\) be inert in \(K\). Then

(a) \(\tilde E\) is supersingular: \(\tilde E[p](\bar{\mathbb F}_p)=0\), and its formal group has height \(2\) ([[formal-groups-height]]);

(b) \(\mathcal O_K\otimes\mathbb Z_p\cong\mathbb Z_{p^2}\) is the ring of integers of the unramified quadratic extension of \(\mathbb Q_p\), and complex conjugation of \(K\) extends to the Frobenius automorphism of \(\mathbb Q_{p^2}\); on the residue field \(\mathbb F_{p^2}\) it is \(x\mapsto x^p\).

If \(p\) splits in \(K\), \(\tilde E\) is ordinary and its formal group has height \(1\). This is Deuring's criterion.

## Proof

Proposition 1. (b) For \(\sigma\in\operatorname{Aut}(\mathbb C/K)\), applying \(\sigma\) to the coefficients of an equation of \(E\) gives \(E^\sigma\), whose endomorphism ring is again isomorphic to \(\mathcal O_K\); so \(j(E)^\sigma=j(E^\sigma)\) lies in the finite set \(\{j(\mathfrak a)\}\). Hence \(j(\mathfrak a)\) has finitely many conjugates and is algebraic. Distinct classes give non-isomorphic curves and distinct \(j\)-values; transitivity of the orbit follows from \(j(\mathfrak a)^{\sigma}=j(\mathfrak b^{-1}\mathfrak a)\) in [[main-theorem-cm]]. (a) Take a primitive \(\alpha\in\mathcal O_K\) (not divisible by an integer larger than \(1\)) whose norm \(m=N(\alpha)\) is not a square. Write \(K=\mathbb Q(\sqrt{-d})\) with \(d\) squarefree; for \(d>1\) take \(\alpha=\sqrt{-d}\), whose norm \(d\) is not a square, and for \(d=1\) take \(\alpha=1+i\), of norm \(2\). Multiplication by \(\alpha\) is an isogeny of degree \(m\) from \(\mathbb C/\mathfrak a\) to itself with cyclic kernel, so \(\Phi_m(j(\mathfrak a),j(\mathfrak a))=0\), where \(\Phi_m\in\mathbb Z[X,Y]\) is the modular polynomial; when \(m\) is not a square the leading coefficient of \(\Phi_m(X,X)\) is \(\pm1\), so \(j(\mathfrak a)\) is an algebraic integer.

Proposition 2. (a) The reduction map \(\operatorname{End}(E)\to\operatorname{End}(\tilde E)\) is injective. If \(\tilde E\) were ordinary, \(\tilde E[p](\bar{\mathbb F}_p)\cong\mathbb Z/p\), and the action of \(\mathcal O_K\) on this one-dimensional \(\mathbb F_p\)-vector space would give a ring homomorphism \(\mathcal O_K\to\mathbb F_p\), whose kernel is a prime above \(p\) with residue field \(\mathbb F_p\). When \(p\) is inert the only prime above \(p\) is \((p)\), with residue field \(\mathbb F_{p^2}\), a contradiction. So \(\tilde E\) is supersingular, and supersingularity is equivalent to height \(2\) of the formal group. For the split case see the textbooks in the sources; the route does not use it. (b) When \(p\) is inert its decomposition group in \(K/\mathbb Q\) is all of \(\operatorname{Gal}(K/\mathbb Q)\), so the completion of \(K\) at \(p\) is a quadratic extension of \(\mathbb Q_p\), unramified because \(p\nmid\operatorname{disc}K\); complex conjugation is the non-trivial element of this decomposition group, and on the completion it is the generator of \(\operatorname{Gal}(\mathbb Q_{p^2}/\mathbb Q_p)\), the Frobenius. ∎

## Examples

\(y^2=x^3-x\): \([i](x,y)=(-x,iy)\), CM by \(\mathbb Z[i]\), \(j=1728\). For \(p\equiv3\pmod4\), \(\bigl(\tfrac{-1}p\bigr)=-1\), and \(x\mapsto-x\) turns \(x^3-x\) into its negative, so the Legendre symbols cancel in pairs and \(\#E(\mathbb F_p)=p+1\), that is, \(a_p=0\): \(p=3,7,11,19,23\) give \(4,8,12,20,24\) points. The split primes \(p=5,13,17,29\) give \(a_p=-2,6,2,-10\). Proposition 2(b) is visible here: the Frobenius \(\pi(x,y)=(x^p,y^p)\) satisfies \(\pi\circ[i]=[-i]\circ\pi\), because \(i^p=-i\). Moving a complex multiplication across the Frobenius turns it into its complex conjugate.

\(y^2=x^3+1\): \([\zeta_3](x,y)=(\zeta_3x,y)\), CM by \(\mathbb Z[\zeta_3]\), \(j=0\). For \(p\equiv2\pmod3\), \(x\mapsto x^3\) is a bijection of \(\mathbb F_p\), so \(x^3+1\) runs through \(\mathbb F_p\) and \(\#E(\mathbb F_p)=p+1\): \(p=5,11,17,23,29\) give \(6,12,18,24,30\). The split primes \(7,13,19\) give \(a_p=-4,2,8\).

Singular moduli. \(j\bigl(\tfrac{1+\sqrt{-7}}2\bigr)=-3375\). The field \(K=\mathbb Q(\sqrt{-15})\) has class number \(2\), and the reduced forms \((1,1,4)\) and \((2,1,2)\) give
\[
j\Bigl(\tfrac{-1+\sqrt{-15}}2\Bigr)=-191657.8328\ldots,\qquad j\Bigl(\tfrac{-1+\sqrt{-15}}4\Bigr)=632.8328\ldots,
\]
with sum \(-191025\) and product \(-121287375\): they are the two roots \(\tfrac{-191025\mp85995\sqrt5}2\) of \(X^2+191025X-121287375\), algebraic integers conjugate to each other.

## Role in this problem

The route fixes \(K=\mathbb Q(\sqrt{-d})\) and a curve \(\mathcal C\) with CM by \(\mathcal O_K\); the theta kernels of the lifts are built from the normalised \(\sigma\) function of \(\mathcal C\) on powers of \(\mathcal C\) ([[column-chain]]). Proposition 2 is why the credit occurs only at inert primes: there the formal group has height \(2\) and the odd half of the valuation survives ([[formal-groups-height]], [[inert-prime-credit]]); complex conjugation becomes the Frobenius of \(\mathbb Q_{p^2}\), which makes the pairing in the theta kernel semilinear, so that only odd shifts occur ([[theta-kernel-integrality-inert]]). The route also needs a good integral model of \(\mathcal C\) over an unramified extension at every \(\ell\ge5\) with \(\ell\nmid d\), which comes from global Artin reciprocity and the main theorem of complex multiplication ([[main-theorem-cm]], [[lit-global-artin-reciprocity]]). The size side uses the mean of the periods of \(\mathcal C\) over the class group ([[cm-mean-period]]).

## Sources

- Silverman 1994 (complex multiplication, integrality of singular moduli); Silverman 2009 (supersingular curves and the height of the formal group); Deuring 1941 (the reduction criterion); Cox 1989 (singular moduli, modular polynomials and the class polynomial of \(\mathbb Q(\sqrt{-15})\)); Ireland–Rosen 1990 (the point counts on \(y^2=x^3-x\) and \(y^2=x^3+1\)).
- paper-adriazola-route §4.5 (the CM curve \(\mathcal C\), its good reduction at \(\ell\ge5\) and its formal group of height \(2\) at inert primes).
- alpoge-lean-archive: `Formalism/LocalToGlobal/TorsionIntegrality/CMGoodModels/Statement.lean` (`HasCMBy`, `jInv`, `JInvariantIntegrality`, `IsGoodModel`, `CM2`); `Formalism/LocalToGlobal/TorsionIntegrality/CMGoodModels/CmAll.lean` (`cm1`); `ReciprocityTheory/ReductiveGroups/UnramifiedIntegrals/CmAllOf.lean` (`cm2`, derived from the statement on the Hilbert class field and a statement of Chebotarev type).
- Numerical values: point counts by enumeration; \(j\)-values from the \(q\)-expansions of Eisenstein series with mpmath, 40 significant digits.
