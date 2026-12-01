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

Write \(\nu=|\det|\). For a cuspidal representation \(\rho\) of \(\mathrm{GL}_m(F)\) and \(k\ge1\), the **segment** \(\Delta=[\rho,\rho\nu,\dots,\rho\nu^{k-1}]\) gives the parabolic induction \(\rho\times\rho\nu\times\dots\times\rho\nu^{k-1}\), which has a unique irreducible quotient \(Q(\Delta)\); it is essentially square integrable, and every essentially square-integrable representation is exactly one \(Q(\Delta)\). The Langlands classification says that every \(\pi\in\operatorname{Irr}_n(F)\) is the unique irreducible quotient \(Q(\Delta_1,\dots,\Delta_r)\) of \(Q(\Delta_1)\times\dots\times Q(\Delta_r)\), the segments arranged in standard order, and that the multiset of segments is determined by \(\pi\). At this level the correspondence reads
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

The main line does not use the local Langlands correspondence: local–global compatibility is stated in the form “a polynomial kills”, without \(\operatorname{rec}_F\). What it keeps is the inertial part of the section on depth zero, and only at split places. A **label** of the main line is a monic squarefree polynomial of degree \(r\) over the residue field, non-zero at \(0\), which names one of Green's characters of \(\mathrm{GL}_r\) and its idempotent; a primitive label (irreducible, with a root generating the multiplicative group of the extension of degree \(r\)) gives a cuspidal representation. For an eigenform with a product label at a split place, the attached Galois representation acts on inertia through the tame characters given by the roots of the label: a polynomial built from these tame characters kills every element of inertia. This is the shadow on the Galois side of “on inertia \(\operatorname{rec}_F(\pi)\cong\bigoplus_j\theta^{q^j}\)” in the depth-zero theorem above; the proof reduces, by base change of prime degree in which the place is inert, to the case of a label that splits into linear factors ([[lift-settings]], [[conjugate-self-dual]]). The line of the dictionary for unramified principal series appears in the same way: for a pro-\(p\) Iwahori eigenvector, a polynomial built from the values of the characters \(\xi_i\) kills the elements of Frobenius type ([[galois-reps-definite-unitary]]).

## Sources

- The local Langlands correspondence: Harris–Taylor 2001; Henniart 2000; the local converse theorem: Henniart 1993. Survey and normalisations: Kudla 1994 (Motives proceedings).
- Segments and classification: Bernstein–Zelevinsky 1977; Zelevinsky 1980. Types: Bushnell–Kutzko 1993.
- Characters of finite general linear groups: Green 1955. The essentially tame correspondence: Bushnell–Henniart 2005 (J. Amer. Math. Soc.).
- Lean (commit `72fead10`): `Lib/GaloisRep/LocalGlobal/LabelCompatibility.lean` (`New.GaloisRep.IsTameExponent`, `New.GaloisRep.Attached.isLabelledAt`: the action on inertia for labelled forms); `Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean` (`New.GaloisRep.Attached.local_global_of_eigencharacter`); `New/Congruences/GaloisRepresentations/SelmerHypotheses.lean` (`New.Selmer.IsLiftSetting`).
- Liu, *The Rhythm of Primes*, Appendix B.23, Theorem B.36 (b), (c), p. 480; Appendix B.13, Theorem B.25, p. 469; §15.4, p. 85.
