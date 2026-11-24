## Statement

Theorem (Behrend). There is a constant \(c>0\) such that for every \(N\ge2\) the set \(\{1,\dots,N\}\) contains a subset \(A\) without three-term arithmetic progressions with
\[
|A|\ \ge\ N\exp\bigl(-c\sqrt{\log N}\bigr).
\]
One can take \(c=2\sqrt{2\log2}+o(1)\approx2.35\). Having no three-term progression means that \(x+z=2y\) with \(x,y,z\in A\) has only the trivial solutions \(x=y=z\).

## Proof

Take integers \(d\ge2\) and \(M\ge1\). For \(v=(v_0,\dots,v_{d-1})\in\{0,\dots,M-1\}^d\) put \(s(v)=\sum_iv_i(2M)^i<(2M)^d\). Since \(v_i+w_i<2M\), the sum \(s(v)+s(w)\) involves no carries, so \(s(u)+s(w)=2s(v)\) implies \(u+w=2v\) coordinatewise. \(|v|^2=\sum v_i^2\) takes at most \(d(M-1)^2+1\le dM^2\) values, so some sphere \(|v|^2=r\) contains at least \(M^d/(dM^2)\) lattice points; let \(A\) be their image (shifted by \(1\) into \(\{1,\dots,(2M)^d\}\)). If \(u+w=2v\) with \(|u|=|v|=|w|\), then \(|v|^2=|(u+w)/2|^2\le\tfrac12(|u|^2+|w|^2)\) with equality only for \(u=w\), so \(u=v=w\): \(A\) has no three-term progression. Given \(N\), take \(d\approx\sqrt{2\log N/\log2}\) and \(M=\lfloor N^{1/d}/2\rfloor\); then \((2M)^d\le N\) and
\[
|A|\ \ge\ \frac{M^{d-2}}d\ \ge\ N\exp\Bigl(-\frac{2\log N}{d}-d\log2-O(\log\log N)\Bigr)=N\exp\bigl(-(2\sqrt{2\log2}+o(1))\sqrt{\log N}\bigr).
\]

## Examples

\(d=3\), \(M=3\): coordinates \(0,1,2\), base \(6\). The sphere \(|v|^2=5\) carries the six permutations of \((0,1,2)\), with image \(\{8,13,38,48,73,78\}\subset[0,215]\). The halves of the pairwise sums, \(28,23,43,58,63,\dots\), are not in the set, so it contains no three-term progression. The advantage of the construction appears only for large \(N\): as \(N\to\infty\), \(|A|/N\) decreases more slowly than any negative power of \(N\).

## Role in this problem

In the chapter on [host fields](#/book/h-hosts), a “thick set” \(T_2\) has to be chosen in the group \(H\) of the host: of density at least \(x^{-\varepsilon}\) in \(H\), and such that \(j(s_2-s_1)\ne i(s_3-s_1)\) for pairwise distinct \(s_1,s_2,s_3\in T_2\) and integers \(i,j\) with \(0<|i|,|j|\le L\), \(i\ne j\). The proof uses exactly the spherical construction above, with a dilation parameter ([[good-host-conditions]], Lemma 1); the module carrying out this construction is in the module-level import closure of the final theorem, which is evidence at the level of modules, not a declaration-level dependency closure. The choice of the windows does not use Behrend's construction: the windows of the \(\text{Ш}\) window bound are chosen by the pigeonhole principle ([[window-lemma]]).

## Sources

- Behrend 1946 (*Proc. Nat. Acad. Sci. USA* 32); Salem–Spencer 1942 (an earlier, weaker construction). The constant \(2\sqrt{2\log2}\): the standard computation, see Tao–Vu 2006 (*Additive Combinatorics*).
- The thick set is chosen with Mathlib's `Behrend.sphere` and `Behrend.map`: paper-jaswal-zenodo, item 19 of the table comparing the timeline (§7); paper-adriazola-route §9 (the size lemmas of the supply reduce to Behrend's construction).
- alpoge-remark, items 11 and 19 of the timeline (the choice of the Iwasawa tower uses Behrend's construction) and footnote 7.
- alpoge-lean-archive: `src/Formalism/FrobeniusOrbits/FrobeniusOrbitsProofs/ThickExists.lean` (`hostThickExists`, with Mathlib's `Behrend.sphere`, `Behrend.map`, `Behrend.exists_large_sphere`); `src/Formalism/FrobeniusOrbits/HostThickExists.lean` (`NoRel`); `src/Formalism/BehrendSets/` (the code's own Behrend sets). The modules of both are in the module-level import closure of the final theorem.
