## Statement

Let \(F\) be a \(p\)-adic field with residue field of order \(q\) and Weil group \(W_F\) ([[weil-deligne-representations]]). Write \(\operatorname{Irr}_n(F)\) for the isomorphism classes of irreducible smooth complex representations of \(\mathrm{GL}_n(F)\) ([[smooth-representations]]) and \(\mathrm{WD}_n(F)\) for the isomorphism classes of \(n\)-dimensional Frobenius-semisimple Weil–Deligne representations.

Theorem (the local Langlands correspondence for \(\mathrm{GL}_n\)). There is a unique family of bijections \(\operatorname{rec}_F\colon\operatorname{Irr}_n(F)\to\mathrm{WD}_n(F)\) (\(n\ge1\)) such that:

1. for \(n=1\), \(\operatorname{rec}_F(\chi)=\chi\circ\operatorname{Art}_F^{-1}\);
2. for \(\pi\in\operatorname{Irr}_n(F)\) and \(\pi'\in\operatorname{Irr}_{n'}(F)\) the \(L\)- and \(\varepsilon\)-factors of pairs agree: \(L(s,\pi\times\pi')=L(s,\operatorname{rec}\pi\otimes\operatorname{rec}\pi')\) and \(\varepsilon(s,\pi\times\pi',\psi)=\varepsilon(s,\operatorname{rec}\pi\otimes\operatorname{rec}\pi',\psi)\);
3. \(\det\operatorname{rec}_F(\pi)=\omega_\pi\circ\operatorname{Art}_F^{-1}\), with \(\omega_\pi\) the central character;
4. \(\operatorname{rec}_F(\pi^\vee)=\operatorname{rec}_F(\pi)^\vee\);
5. \(\operatorname{rec}_F(\pi\otimes\chi\circ\det)=\operatorname{rec}_F(\pi)\otimes\operatorname{rec}_F(\chi)\).

Moreover \(\pi\) is cuspidal exactly when \(\operatorname{rec}_F(\pi)\) is irreducible (so \(N=0\)). Uniqueness comes from the local converse theorem: a cuspidal representation is determined by its \(\varepsilon\)-factors of pairs with representations of lower rank.

### Segments and the dictionary on the Weil–Deligne side

Write \(\nu=|\det|\). For a cuspidal representation \(\rho\) of \(\mathrm{GL}_m(F)\) and \(k\ge1\), the **segment** \(\Delta=[\rho,\rho\nu,\dots,\rho\nu^{k-1}]\) gives the parabolic induction \(\rho\times\rho\nu\times\dots\times\rho\nu^{k-1}\), which has a unique irreducible quotient \(Q(\Delta)\); it is essentially square integrable, and every essentially square-integrable representation is exactly one \(Q(\Delta)\) ([[zelevinsky-segments]]). The Langlands classification says that every \(\pi\in\operatorname{Irr}_n(F)\) is the unique irreducible quotient \(Q(\Delta_1,\dots,\Delta_r)\) of \(Q(\Delta_1)\times\dots\times Q(\Delta_r)\), the segments arranged in standard order, and that the multiset of segments is determined by \(\pi\) ([[zelevinsky-segments]]). At this level the correspondence reads
\[
\operatorname{rec}_F\bigl(Q(\Delta)\bigr)=\operatorname{rec}_F(\rho)\otimes\mathrm{Sp}(k),\qquad\operatorname{rec}_F\bigl(Q(\Delta_1,\dots,\Delta_r)\bigr)=\bigoplus_i\operatorname{rec}_F\bigl(Q(\Delta_i)\bigr),
\]
with \(\mathrm{Sp}(k)\) normalised as in [[weil-deligne-representations]]. The \(L\)-factors agree: \(L(s,Q(\Delta))=L(s,\rho\nu^{k-1})\), while \(\ker N\) on \(\mathrm{Sp}(k)\) is spanned by \(e_{k-1}\), on which \(r\) acts by \(|\cdot|^{k-1}\). An unramified principal series \(\chi_1\times\dots\times\chi_n\) corresponds to \(\chi_1\oplus\dots\oplus\chi_n\) with \(N=0\), the Frobenius eigenvalues being the Satake parameters. \(\pi\) is generic exactly when the \(\Delta_i\) are pairwise unlinked, and then \(\pi=Q(\Delta_1)\times\dots\times Q(\Delta_r)\) is itself irreducible.

### Inertial types and depth zero

The restriction of \(\operatorname{rec}_F(\pi)\) to the inertia group (up to isomorphism) is the **inertial type** of \(\pi\); on the side of \(\mathrm{GL}_n(F)\) it corresponds to a type in the sense of Bushnell–Kutzko, an irreducible representation of a compact open subgroup whose containing representations form exactly one Bernstein component. A cuspidal \(\pi\) has **depth zero** if it has non-zero vectors fixed by the principal congruence subgroup \(K(1)=\ker\bigl(\mathrm{GL}_n(\mathcal O_F)\to\mathrm{GL}_n(k)\bigr)\) ([[depth-zero-supercuspidals]]). Then \(\pi\cong\operatorname{c-Ind}_{F^\times\mathrm{GL}_n(\mathcal O_F)}^{\mathrm{GL}_n(F)}\tilde\lambda\), with \(\lambda\) inflated from a cuspidal representation of \(\mathrm{GL}_n(k)\). By Green's theory the cuspidal representations of \(\mathrm{GL}_n(k)\) correspond to Frobenius orbits of **regular characters** \(\theta\) of \(k_n^\times\) (\(k_n/k\) of degree \(n\); \(\theta^{q^j}\ne\theta\) for \(0<j<n\)), and the character of the representation at an elliptic regular element with eigenvalues \(z,z^q,\dots,z^{q^{n-1}}\) (\(z\) generating \(k_n\)) is \((-1)^{n-1}\sum_{j=0}^{n-1}\theta(z^{q^j})\) ([[depth-zero-supercuspidals]]).

Theorem (the essentially tame correspondence in depth zero). Let \(\pi\) be the depth-zero cuspidal representation given by a regular character \(\theta\), and \(F_n/F\) the unramified extension of degree \(n\). Then \(\operatorname{rec}_F(\pi)\cong\operatorname{Ind}_{W_{F_n}}^{W_F}\xi\), where \(\xi\) is a tame character of \(W_{F_n}\) whose restriction to \(I_F=I_{F_n}\) is \(\theta\) composed with the tame quotient \(I_F\to k_n^\times\); the value of \(\xi\) on Frobenius is fixed by the central character, up to an explicit unramified correction. In particular \(N=0\), and on inertia \(\operatorname{rec}_F(\pi)\cong\bigoplus_{j=0}^{n-1}\theta^{q^j}\).

## Examples

Two representations of \(\mathrm{GL}_2\) that only \(N\) distinguishes. The Steinberg representation \(\mathrm{St}=Q([\nu^{-1/2},\nu^{1/2}])\) corresponds to \(|\cdot|^{-1/2}\otimes\mathrm{Sp}(2)\); the trivial representation is the Langlands quotient for the two segments \([\nu^{1/2}]\), \([\nu^{-1/2}]\) of length \(1\), and corresponds to \(|\cdot|^{1/2}\oplus|\cdot|^{-1/2}\) with \(N=0\). Both have Frobenius eigenvalues \(q^{1/2},q^{-1/2}\); only the monodromy operator differs. The trivial representation is not generic and never occurs as a local component of a cuspidal automorphic representation; the Steinberg representation does.

An example in depth zero. \(F=\mathbb Q_3\), \(n=2\), \(k_2=\mathbb F_9\). Take \(\theta\) a character of \(\mathbb F_9^\times\) of order \(8\); \(\theta^3\ne\theta\), so it is regular. The parameter of the corresponding depth-zero cuspidal representation is \(\theta\oplus\theta^3\) on inertia. If a tame inertia element \(\sigma\) maps to a generator of \(\mathbb F_9^\times\) and \(\zeta=\theta(\sigma)=e^{2\pi i/8}\), the inertial characteristic polynomial is
\[
(X-\zeta)(X-\zeta^3)=X^2-(\zeta+\zeta^3)X+\zeta^4=X^2-i\sqrt2\,X-1 .
\]

## Role in this problem

The partial local Langlands statement \((\mathrm{LLC}^{-})\) keeps only part of this theorem: (1), the dictionary of segments and “cuspidal corresponds to irreducible” are required for all representations; (3), (4), (5), injectivity and “depth zero corresponds to tame” only for the “good” representations; the central character only in absolute value in general; the inertial formula in depth zero becomes the type law; and (2) does not appear at all ([[partial-llc]]). The weak local–global statement (LG) compares with an arbitrary map satisfying these laws, not with \(\operatorname{rec}_F\) ([[weak-local-global-lg]]). The true \(\operatorname{rec}_F\) satisfies the laws, so on the good representations it agrees with every partial reciprocity map; the full correspondence occurs in the code only as a conditional statement: it is derived from \(13\) literature statements, two of which, the existence of the correspondence itself and the local Langlands correspondence for depth-zero cuspidal representations, the archive never proves; the \(41\) statements often quoted (\(23+18\)) are the fields of two never-built lists, read by a lemma that also proves a further statement, PrN, and the final theorem does not rest on the full correspondence {{status:code-review}}. The Zelevinsky theory of segments, the cuspidal support of depth-zero representations and Green's regular characters are also components of the bundle \(P\) of unitary-group hypotheses ([[unitary-group-hypotheses]], [[statement-g-green]]).

## Sources

- The local Langlands correspondence: Harris–Taylor 2001; Henniart 2000; the local converse theorem: Henniart 1993. Survey and normalisations: Kudla 1994 (Motives volume).
- Segments and classification: Bernstein–Zelevinsky 1977; Zelevinsky 1980. Types: Bushnell–Kutzko 1993.
- Characters of finite general linear groups: Green 1955. The essentially tame correspondence: Bushnell–Henniart 2005 (J. Amer. Math. Soc.).
- paper-jaswal-zenodo §5.3 (the full correspondence is given only on the premise of literature statements).
- alpoge-lean-archive: `src/Development/AutomorphicArithmetic/Foundations/LocalLanglands/IsRecTOfIsRec.lean` (`LawsT`, `TypeLaw`, `isRecT_of_isRec`); `src/Development/AbelianVarietyTheory/PublishedTheorems/GaloisCohomology₂/DepthZeroTypeInertia.lean` (`DepthZeroTypeInertia`); `src/Development/AbelianVarietyTheory/Proofs/IwasawaDecomposition/LocalLanglandsOfLiterature.lean` (`localLanglandsGL_and_prN_of_lit`: the correspondence uses only \(13\) fields of the two lists, through `GlobalTheory.T.local_langlands_of_published`, and the other \(27\) fields it reads go to PrN); `src/Development/AbelianVarietyTheory/Definitions/AutomorphicMembership/Brauer.lean` (the \(23\) fields of `LitLoc`, among them `llc`, the existence of the correspondence, and `dzc`, the correspondence for depth-zero cuspidal representations, neither of which is proved in the archive; the \(18\) fields of `LitAut`).
