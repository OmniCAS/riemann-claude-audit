## Definition

Let \(F\) be a local field and \((G,G')\) a dual pair, with data fixed so that the metaplectic cover splits over \(G\times G'\); then the Weil representation \(\omega\) is a smooth representation of \(G\times G'\) ([[reductive-dual-pairs]], [[weil-representation]]; in the archimedean case one uses Harish-Chandra modules). For an irreducible smooth representation \(\pi\) of \(G\), the largest \(\pi\)-isotypic quotient of \(\omega\) has the form
\[
\omega\big/\textstyle\bigcap_{f\in\operatorname{Hom}_G(\omega,\pi)}\ker f\;\cong\;\pi\otimes\Theta(\pi),
\]
where \(\Theta(\pi)\) is a smooth representation of \(G'\), the **big theta lift** of \(\pi\); \(\Theta(\pi)=0\) when \(\pi\) is not a quotient of \(\omega\). When \(\Theta(\pi)\ne0\) it has finite length, and its largest semisimple quotient \(\theta(\pi)\) is the **small theta lift**.

Theorem (Howe duality). If \(\Theta(\pi)\ne0\), then \(\theta(\pi)\) is irreducible; and \(\theta(\pi_1)\cong\theta(\pi_2)\ne0\) implies \(\pi_1\cong\pi_2\).

So among the irreducible representations of \(G\times G'\), those occurring as quotients of \(\omega\) form the graph of a bijection \(\pi\leftrightarrow\theta(\pi)\); this is the **local theta correspondence**. When everything is unramified (the conductor of \(\psi\), the spaces and the characters), \(\omega\) has a spherical vector, the characteristic function of a self-dual lattice; the lift of an unramified \(\pi\) is again unramified, and its Satake parameters can be computed explicitly.

## Examples

Compact dual pairs. Over the real numbers take \(V\) positive definite with \(\dim V=n\) and \(W\) definite with \(\dim W=m\). By \((\mathrm{GL}_n,\mathrm{GL}_m)\) duality, the \(U(n)\)-types in the Fock model are \(\pi_\mu\otimes\det^{m/2}\), with \(\mu\) a partition with at most \(\min(n,m)\) rows, and the type paired with it is \(\pi_\mu\otimes\det^{n/2}\) of \(U(m)\) (with conventions on conjugation and duals). So the representation of \(U(n)\) of highest weight \(\lambda\) lifts to \(U(m)\) if and only if the coordinates of \(\lambda-\tfrac m2(1,\dots,1)\) are non-negative and at most \(m\) of them are non-zero; the second condition is automatic when \(m\ge n\). For example, for \(n=1\) the character \(s^{c}\) of \(U(1)\) lifts to \(U(m)\) if and only if \(c\ge m/2\), and the lift is \(\operatorname{Sym}^{c-m/2}\mathbb C^m\) times a power of the determinant.

Split places. If \(E\otimes F_v=F_v\times F_v\), then \(U(V)\cong\mathrm{GL}_n(F_v)\) and \(U(W)\cong\mathrm{GL}_m(F_v)\), the dual pair is of type II, and the Weil representation is realised on \(\mathcal S(M_{n\times m}(F_v))\) by left and right multiplication times characters of the determinants. For \(n\le m\) and an unramified principal series \(\pi\) with Satake parameters \(\alpha_1,\dots,\alpha_n\), \(\theta(\pi)\) is unramified with parameters the inverses of the \(\alpha_i\) together with a segment of length \(m-n\), \(q^{(m-n-1)/2},q^{(m-n-3)/2},\dots,q^{-(m-n-1)/2}\) (up to an unramified twist fixed by the conventions). The added segment is the extra block \(\mathbf 1\boxtimes S_{m-n}\) of the Arthur parameter ([[iterated-theta-lifts]]).

## Role in this problem

For this route the local theory appears in three places. First, the stable-range lifting theorem of the code asserts that an automorphic representation of a definite unitary group \(U(n)\) has a lift to \(U(d)\), with the local components on the two sides linked at every split place by a non-zero map from the Weil representation ([[theta-lift-nonvanishing]]). This says only that \(\pi_v\otimes\pi'_v\) is a quotient of \(\omega_v\), which is weaker than the full content of Howe duality (irreducibility and uniqueness). Its condition at the infinite places, \(d+m_W\le2\lambda_i\) for every coordinate \(\lambda_i\) of the highest weight (with \(m_W\) the exponent at infinity of a splitting character), agrees with the condition for compact dual pairs above {{status:code-review}}. Second, the construction of the records uses unramified Howe duality to separate functionals ([[separation-of-functionals]]). Third, at the split places the seesaw identity along the chain reduces to a local identity in the linear model of \((\mathrm{GL}_a,\mathrm{GL}_b)\) ([[seesaw-along-chain]]). Archimedean Howe duality and Howe duality on polynomials appear as literature theorems in the formalised literature ([[lit-archimedean-howe-duality]], [[lit-howe-duality-polynomial]]).

## Sources

- Howe 1979; howe-1989 (archimedean Howe duality); Waldspurger 1990 (\(p\ne2\)); Gan–Takeda 2016 (all \(p\)-adic cases); Kudla 1986 (finite length of the big theta lift and first occurrence); Mœglin–Vignéras–Waldspurger 1987; Kashiwara–Vergne 1978 (compact dual pairs); Mínguez 2008 (the explicit correspondence for type II dual pairs); Kudla 1996 (formulas for the unramified correspondence).
- paper-jaswal-zenodo §5.3 (stable-range lifts and the non-zero map from the Weil representation at split places); paper-adriazola-route §4.7 (Howe duality for \((\mathrm{GL}_a,\mathrm{GL}_b)\) in the seesaw).
- alpoge-lean-archive: `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ThetaParseval/HalfIndexLattices/TLiftK.lean` (`TLiftK`, the weight condition \(d+m_W\le2\lambda_i\) for every coordinate).
