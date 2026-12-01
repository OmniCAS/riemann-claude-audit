## Statement

Let \(\zeta\) be the [[riemann-zeta-function|Riemann zeta function]] and \(L(s,\chi)\) the continuation to \(\mathbb C\) of the [[dirichlet-l-function|\(L\)-function]] of a Dirichlet character \(\chi\) modulo \(N\ge1\) (primitive or not). The formalisation at the pinned commit ends with five theorems, which claim the following four statements ([[endgame-reduction]]):

- (S1) For every \(s\in\mathbb C\): if \(\zeta(s)=0\), \(s\notin\{-2,-4,\dots\}\) and \(s\neq1\), then \(\operatorname{Re}s=\tfrac12\).
- (S2) For every \(N\ge1\), every character \(\chi\) modulo \(N\) and every \(s\) with \(\operatorname{Re}s>\tfrac12\): if \(\chi\) is non-principal or \(s\neq1\), then \(L(s,\chi)\neq0\).
- (S3) For every \(N\ge1\) and every character \(\chi\) modulo \(N\): if \(0<\operatorname{Re}s<1\) and \(L(s,\chi)=0\), then \(\operatorname{Re}s=\tfrac12\).
- (S4) As (S3), for primitive characters only.

(S1) is the [[riemann-hypothesis|Riemann Hypothesis]], Mathlib's `RiemannHypothesis`; it appears twice, as two theorems whose statements are equal by definition. (S2) and (S3) are the half-plane and critical-line forms of the [[grh-dirichlet|Generalized Riemann Hypothesis]] for Dirichlet \(L\)-functions. The Lean text of the four statements and a term-by-term reading are in the chapter [the five final statements](#/book/s-statements).

(S1), (S3) and (S4) follow from (S2) by the functional equation; the derivation is classical, and [[endgame-reduction]] gives a complete proof. So all the depth of the claimed theorem lies in (S2), which is what the rest of the route claims to prove: (S2) is Corollary 3 of [[one-sided-criterion]], the criterion reduces it to [[one-sided-bound]], and the one-sided bound follows from [[main-inequality]].

The accurate wording is: this formalisation has passed machine checks run by others; the mathematical argument has no peer-reviewed written proof yet ([[community-checks]], [[no-human-proof]]).

### The claim and its status

The proof is given only as Lean code, built on Mathlib and using only the three axioms `propext`, `Classical.choice`, `Quot.sound` ([[standard-axioms]]). What was first published was an archive with no written proof (20 November 2026); the code this book explains is a later rewriting ([[three-editions]]). The proof has passed machine checks only, no mathematician has read it through, and no paper comes with it.

### Scope

The statements concern only \(\zeta\) and Dirichlet \(L\)-functions, not the Dedekind zeta functions of general number fields, Hecke \(L\)-functions or general automorphic \(L\)-functions; the announcement mentions the [[extended-riemann-hypothesis|Extended Riemann Hypothesis]] only as a prospect. Abelian number fields are an exception: class field theory factors their Dedekind zeta functions into Dirichlet \(L\)-functions, so (S1) and (S4) imply the Riemann Hypothesis for the Dedekind zeta function of every abelian number field; this classical consequence is not stated in the formalisation.

## Example

Let \(\chi_{-3}\) be the non-principal character modulo \(3\) and \(K=\mathbb Q(\sqrt{-3})\). Comparing Euler factors at a prime \(p\) gives \(\zeta_K(s)=\zeta(s)L(s,\chi_{-3})\): for \(p\equiv1\pmod3\), \(p\) splits and both sides are \((1-p^{-s})^{-2}\); for \(p\equiv2\pmod3\), \(p\) is inert and both sides are \((1-p^{-2s})^{-1}=(1-p^{-s})^{-1}(1+p^{-s})^{-1}\); \(p=3\) ramifies and both sides are \((1-3^{-s})^{-1}\). So (S1) and (S4) (with \(N=1\) and \(N=3\)) together assert that the zeros of \(\zeta_K\) in the critical strip lie on the critical line. This is the smallest example of the abelian consequence mentioned under "Scope".

Next, a concrete zero: the non-principal character \(\chi_{-4}\) modulo \(4\) is primitive and odd, and the first zero of \(L(s,\chi_{-4})=1-3^{-s}+5^{-s}-\cdots\) is at about \(\tfrac12+6.0209\,i\); (S4) asserts that it and all other zeros in the strip lie on the line. For comparison, the first non-trivial zero of \(\zeta\) is at about \(\tfrac12+14.1347\,i\).

## Role in this problem

This is the end point the whole book explains. If (S2) holds, many classical theorems of analytic number theory that assume the Generalized Riemann Hypothesis become unconditional: [[pnt-arithmetic-progressions|the count of primes in arithmetic progressions]] has error \(O(x^{1/2}\log^2x)\), uniformly in \(q\le x\); real characters have no zeros in \((\tfrac12,1)\), in particular no [[exceptional-zero-landau-page|exceptional zero]]; the least quadratic non-residue modulo a prime \(p\) is less than \(2(\log p)^2\). The formalisation states none of these consequences.

## Sources

- Lean, compared at commit `72fead10`: `Main.lean` (the five theorems), `Statements.lean` (the four definitions), `New/Main.lean`, `New/Reduction/OneSidedBound.lean` (`New.grh`).
- The README of the rewriting: repo-grh-lean, `README.md` (section "Status": machine checks only, no mathematician has read it through, no paper) and `grh/README.md` (only the three axioms; a shorter rewriting of the original proof).
- The announcement: alpoge-remark, page 1 (the claim of a proof found together with an AI model, the extension to GRH for Dirichlet \(L\)-functions, a formalisation without any assumption, the prospect of the Extended Riemann Hypothesis), footnote 1 (the parts of the original archive) and page 2 (only the Lean code is published).
- Liu, *The Rhythm of Primes*, §1.1 (page 3, Theorems 1.1, 1.2), §1.4 (page 6).
- Davenport 2000: primitive and induced characters, the functional equation; the error in the count of primes in arithmetic progressions under GRH. Washington 1997: the Dedekind zeta function of an abelian field as a product of Dirichlet \(L\)-functions. E. Bach 1990 (Math. Comp. 55): the bound for the least quadratic non-residue under GRH.
- Values of zeros: Edwards 1974 (\(\zeta\)); the zero of \(L(s,\chi_{-4})\) computed in double precision.
