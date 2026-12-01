## Statement

### Functoriality

Let \(G,H\) be reductive groups over a number field \(F\) and \({}^LH\to{}^LG\) an \(L\)-homomorphism of \(L\)-groups. Langlands's principle of **functoriality** predicts that for every automorphic representation \(\pi\) of \(H\) there is an automorphic representation \(\Pi\) of \(G\) whose Satake parameters at almost all places are the images of those of \(\pi\) under this homomorphism. The proved cases include base change and automorphic induction along cyclic extensions, base change from unitary groups to \(\mathrm{GL}_n\) and its descent, and the Jacquet–Langlands correspondence.

### The twisted trace formula and cyclic base change

For a cyclic extension \(E/F\) with generator \(\sigma\) of \(\operatorname{Gal}(E/F)\), the **twisted trace formula** compares a twisted trace on \(\mathrm{GL}_n(\mathbb A_E)\rtimes\langle\sigma\rangle\) with the trace on \(\mathrm{GL}_n(\mathbb A_F)\): on the geometric side the twisted orbital integrals are matched with orbital integrals of \(\mathrm{GL}_n(F)\) by the fundamental lemma for base change, and the spectral side then gives the correspondence of automorphic representations (Arthur–Clozel, [[pretrace-formula]]). For unitary groups one also needs the stabilisation of the twisted trace formula (Labesse, Mok).

Theorem (Arthur–Clozel). Let \(E/F\) be cyclic of prime degree \(\ell\). (a) For a cuspidal representation \(\pi\) of \(\mathrm{GL}_n(\mathbb A_F)\) there is an automorphic representation \(\operatorname{BC}(\pi)\) of \(\mathrm{GL}_n(\mathbb A_E)\) that is the local base change at almost all places; in the unramified case, at places inert in \(E\) its Satake parameters are the \(\ell\)-th powers of those of \(\pi_v\), and at split places they are those of \(\pi_v\). \(\operatorname{BC}(\pi)\) is cuspidal unless \(\pi\cong\pi\otimes(\eta\circ\det)\) for some non-trivial character \(\eta\) of \(E/F\), in which case it is an isobaric sum of \(\ell\) conjugate cuspidal representations. (b) Every cuspidal \(\Pi\) with \(\Pi^\sigma\cong\Pi\) is some \(\operatorname{BC}(\pi)\).

### Unitary groups and \(\mathrm{GL}_n\)

Theorem (weak base change; Labesse, Mok, Kaletha–Minguez–Shin–White). Let \(E/F\) be a CM extension and \(U\) a unitary group in \(n\) variables for \(E/F\) (Mok treats the quasi-split case, Labesse inner forms with discrete series at infinity, including definite unitary groups). For an automorphic representation \(\pi\) of \(U\) (cohomological, in Labesse's case) there is an automorphic representation \(\Pi=\Pi_1\boxplus\dots\boxplus\Pi_r\) of \(\mathrm{GL}_n(\mathbb A_E)\), the \(\Pi_i\) conjugate self-dual discrete representations, such that at all split places and at the inert places where \(\pi\) is unramified, \(\Pi_w\) is the local base change of \(\pi_v\) ([[galois-reps-automorphic]], [[definite-unitary-groups]]). Conversely (descent; Clozel–Harris–Labesse, Labesse), regular algebraic conjugate self-dual cuspidal representations satisfying a sign condition come from definite unitary groups, with local matching at split places and unramified inert places.

## Examples

\(n=1\): base change is composition with the norm, \(\chi\mapsto\chi\circ N_{E/F}\).

\(n=2\), \(E=\mathbb Q(i)\), \(F=\mathbb Q\). Let \(f\) be the weight-\(2\) newform attached to \(y^2=x^3-x\) (conductor \(32\)). It has complex multiplication by \(\mathbb Q(i)\), \(\pi_f\cong\pi_f\otimes\chi_4\), so \(\operatorname{BC}(\pi_f)=\chi\boxplus\chi^c\) with \(\chi\) the corresponding Hecke character of \(\mathbb Q(i)\), and it is not cuspidal. At an inert prime \(p\equiv3\pmod4\), \(a_p=0\) and the normalised Satake parameters are \(\{i,-i\}\), whose squares are \(\{-1,-1\}\); on the other side the primary generator of \((p)\) is \(-p\), and \(\chi\) and \(\chi^c\) both take the normalised value \(-1\) at \((p)\), in agreement. For a newform without complex multiplication (for instance \(\Delta\)) the base change is cuspidal.

## Role in this problem

The main line proves and uses weak base change between definite unitary groups along a cyclic extension \(E'/E\) of prime degree: for an eigenform \(f\) on a definite unitary group \(\mathrm U(n)\) over \(E\) there is an eigenform \(f'\) on \(\mathrm U(n)\) over \(E'\) that is a weak base change of \(f\) outside a finite set: the Hecke polynomials match at the places that split completely and where an auxiliary character is trivial, and tame types are kept. It comes from a twisted trace identity, with class sums compared directly, without stabilisation and without passing to \(\mathrm{GL}_n\); only existence is proved, and \(E'/E\) is required to be tame and \(E\) to contain enough roots of unity. With it, the construction of the Galois representations of eigenforms on definite unitary groups reduces to the split case by quadratic base changes, and the representations obtained on open subgroups of the Galois group are glued ([[galois-reps-definite-unitary]]); the behaviour above \(\ell\) of the \(\ell\)-adic realisations of Hecke characters is also reduced to split places by base change ([[lit-hecke-l-adic-characters]]). The theorems on \(\mathrm{GL}_n\) above do not occur in this form.

## Sources

- Langlands 1970 (problems in the theory of automorphic forms); Arthur–Clozel 1989 (Annals of Math. Studies 120, cyclic base change); Labesse 1999 (Astérisque 257), 2011 (Changement de base CM et séries discrètes, Cor. 5.3); Mok 2015 (Memoirs AMS 235); Kaletha–Minguez–Shin–White 2014; Clozel–Harris–Labesse 2011 (construction and descent); Scholze 2013 (local matching, Prop. 2.1).
- The Hecke character of \(y^2=x^3-x\): Silverman 1994 (Advanced Topics in the Arithmetic of Elliptic Curves).
- Lean (commit `72fead10`): `Lib/GaloisRep/BaseChange/PrimeDegreeTransfer.lean` (`New.IsWeakBaseChange`, `New.exists_isWeakBaseChange_of_matching`: weak base change in prime degree); `Lib/GaloisRep/BaseChange/TwistedTraceIdentity.lean` (`New.twisted_trace_identity`); `Lib/GaloisRep/Main/OddRank.lean` (`New.GaloisRep.sphericalCompat_of_odd`: descent along weak base change and gluing).
- Liu, *The Rhythm of Primes*, Appendix B.23, Theorem B.36 and the account of its sources, p. 480.
