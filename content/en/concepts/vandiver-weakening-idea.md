## Content

**What the announcement says.** Item 17 of the timeline (dated 11/15) says that for the classes in \(H^1\bigl(\mathcal O_E[1/\ell],\mathbb Q_\ell/\mathbb Z_\ell(-e)\bigr)\) that could not be killed by twisting, one has to fight for a significant weakening of Vandiver's conjecture. Footnote 6 on page 4 adds two points: the weakening is still strong, and the author believes it implies that several K-groups of \(\mathbb Z\) vanish and that some are cyclic up to about 100; and since Lichtenbaum's results were at hand, there was known to be a lot of slack in fighting these K-groups {{status:unverified}}. The announcement gives neither a statement nor a proof.

**Vandiver's conjecture.** For an odd prime \(\ell\), Kummer's criterion says that \(\ell\) divides the class number of the cyclotomic field \(\mathbb Q(\zeta_\ell)\) if and only if \(\ell\) divides the numerator of some Bernoulli number \(B_k\) with \(k=2,4,\dots,\ell-3\) (\(\ell\) is then called irregular, [[bernoulli-numbers]]). Complex conjugation splits the \(\ell\)-part of the class group into a minus part and a plus part. The minus part is controlled by Bernoulli numbers ([[stickelberger-theorem]], [[herbrand-ribet]]); [[vandiver-conjecture|Vandiver's conjecture]] asserts that the plus part is always zero, i.e. \(\ell\nmid h(\mathbb Q(\zeta_\ell)^+)\). It is still unproved.

**The cohomological formulation.** For a number field \(F\), a prime \(\ell\) and an integer \(e\), let \(S_\ell\) be the places above \(\ell\) and infinity, and put
\[
\text{Ш}^1_\ell(F,e)=\ker\Bigl(H^1\bigl(G_{F,S_\ell},\mathbb Q_\ell/\mathbb Z_\ell(-e)\bigr)\to\prod_{v\mid\ell}H^1\bigl(F_v,\mathbb Q_\ell/\mathbb Z_\ell(-e)\bigr)\Bigr)
\]
([[sha-of-tate-twist]], [[tate-shafarevich-groups]]). By [[poitou-tate-duality|Poitou–Tate duality]] its length is that of a subgroup of \(H^2(G_{F,S_\ell},\mathbb Z_\ell(e+1))\), which for odd \(\ell\) is isomorphic to \(K_{2e}(\mathcal O_F)\otimes\mathbb Z_\ell\) ([[quillen-lichtenbaum]], [[algebraic-k-theory]]). Complex conjugation splits the group into the eigenspaces \((-1)^e\) and \((-1)^{e+1}\) ([[sign-decomposition]]): the length of the minus part is controlled by valuations of generalised Bernoulli numbers \(B_{e+1,\eta}\); the plus part is the "Vandiver part", and for \(F=\mathbb Q\) Vandiver's conjecture at \(\ell\) implies that the groups for even \(e\) vanish. So the "classes that could not be killed by twisting" of the announcement are classes in these \(\text{Ш}\) groups.

**The development's form (V).** The archive defines `UpperTheory.Top.VWin` as `∀ ψ : PChar, VWinAt ψ 401`. Read out: for every primitive character \(\psi\), every \(0<\varepsilon<\tfrac1{52}\) and every function \(e(x)\) with \(x^{2+8\varepsilon}\le2^{e(x)}\le2x^{2+8\varepsilon}\), there are \(J\ge1\) and \(X_0\) such that for every \(X\ge X_0\) and every window pair of primes \((q,d)\) at the scale \(X^{1/J}\) there is \(Y\) with \(X^{1/J}\le Y\) and \(Y^2\le X\) such that for all \(x\in[Y,Y^2]\) and every [[chi-field|\(\chi\)-field]] \(E\) (the subfield of \(\mathbb Q(\zeta_N)\) fixed by the \(a\) with \(a\equiv\pm1\bmod 2^{e(x)+2}\), \(\psi(a)=1\) and \((a/q)=(a/d)=1\)), for every algebraic closure of \(E\) and every family of local data: all \(\text{Ш}\) lengths with \(0<e'<t\) are finite and, for every finite set \(S\) of primes,
\[
\sum_{\ell\in S}\log\ell\sum_{1\le e'<t}\operatorname{len}_{\mathbb Z_\ell}\text{Ш}^1_\ell(E,e')\le\sqrt{\exp(x^\varepsilon)},\qquad t=\lfloor x^{401}\rfloor
\]
([[sha-window-bound-v]]) {{status:code-review}}. The length here is `Module.length ℤ_[l]` {{status:code-review}}.

**The correspondence is confirmed; the deep part is not checked.** "The classes of item 17" and "the groups that (V) controls" are the same kind of object: at the twisted places the loss of integrality `etaSum` of the lattices of the chain is bounded by `LinkN_at`, and one term of that bound, `∑' l, vvTerm D l`, is exactly the sum of \(\log\ell\cdot\sum_e\operatorname{len}\text{Ш}\) {{status:code-review}}. The proof of (V) itself (the sign split, a Stickelberger-type bound for the minus parts, the plus parts through automorphy of residually reducible representations, exceptional twists from Iwasawa theory and the window lemma, the effective finiteness Lemma K) exists only as verbal descriptions in the reconstructions; we have not checked it, and the main-line paper lists several of its blocks among the packages not yet read {{status:unverified}}.

## Intuition

**Where denominators come from.** The maps of the chain must preserve integral structures, but projecting onto Hecke eigencomponents introduces denominators: a congruence module. Its size is controlled by the lengths of Selmer and \(\text{Ш}\) groups. Twisting by characters removes some classes; the remaining ones must be bounded directly.

**Why a "weakening" suffices.** A Vandiver-type statement would say that these groups vanish; the argument only needs their weighted total length to be at most \(\exp(\tfrac12x^\varepsilon)=\sqrt b\), and this budget is extremely generous compared with the other terms of the chain ([[sha-budget]]). The weakening is twofold: an upper bound instead of vanishing, and only in suitable windows. In another direction it is stronger: the field \(E\) has degree about \(4x^{2+8\varepsilon}\), the twists go up to \(x^{401}\), and the bound must be uniform over the whole family.

**The K-groups of the footnote.** For \(F=\mathbb Q\) the groups above are closely tied to the \(\ell\)-parts of \(K_{2e}(\mathbb Z)\) (when the local terms above \(\ell\) vanish the two have the same length), and the orders of these K-groups are expressed by values of \(\zeta\) at negative integers (the Lichtenbaum conjecture, known for abelian fields through the main conjecture, [[lichtenbaum-conjecture]], [[iwasawa-main-conjecture]]). With a formula for the orders, the a priori size is known; this is presumably the "slack" of the footnote.

## Examples

**\(\ell=5\): everything vanishes.** \(\mathbb Q(\zeta_5)\) has degree 4, discriminant \(5^3=125\) and two complex places; its Minkowski bound is
\[
\Bigl(\frac4\pi\Bigr)^2\frac{4!}{4^4}\sqrt{125}\approx1.621\times0.09375\times11.18\approx1.70<2 ,
\]
so every ideal class contains an ideal of norm 1 and the class number is 1. The \(5\)-part of the class group is zero, and by Proposition G3 of §III.9 of the zeta-case guide (the classical inflation–restriction argument), \(\text{Ш}^1_5(\mathbb Q,e)=0\) for every \(e\neq0\).

**\(\ell=691\), \(e=11\): a non-zero minus part.** \(B_{12}=-\tfrac{691}{2730}\) and \(691\) is prime, so \(691\) is irregular. Here \(e=11\) is odd and \(\eta=1\) satisfies \(\eta(-1)=(-1)^{e+1}\): this is the minus part. The Stickelberger-type bound for minus parts (length at most \(v_\ell\bigl(\prod_{p\le e+2}p\cdot B_{e+1,\eta}\bigr)\)) gives here
\[
v_{691}\Bigl(\prod_{p\le13}p\cdot B_{12}\Bigr)=v_{691}\Bigl(30030\cdot\frac{-691}{2730}\Bigr)=v_{691}(-691\cdot11)=1 ,
\]
and the classical fact \(K_{22}(\mathbb Z)\cong\mathbb Z/691\) shows that the group really is non-zero, of length 1. Its contribution to the left side of (V) is \(\log691\approx6.54\).

So these groups may vanish or not; Vandiver's conjecture predicts only that the plus parts vanish, and the minus parts are governed by Bernoulli numbers. (V) treats both parts alike and bounds only the weighted total length.

## Role in this problem

- **Place.** The starting point of the chapters [The window bound for Tate–Shafarevich groups](#/book/gal-sha) and [The plus parts: automorphic congruences](#/book/gal-plus) of Part VI; the minus and plus parts are [[minus-part-bound-m]] and [[plus-part-bound-p]].
- **Where it enters the argument.** In the main-line paper's reconstruction, (V) (which the main-line paper counts as part of the interface statement R4) enters in one place only: as a hypothesis of `LinkDIV` at the twisted places, through the loss bound `LinkN` ([[loss-at-twisted-places]]) into the divisibility inequality; in the existence of the host field, the single hypothesis of `supplyChi` is R4 in the form `VWinAt` {{status:unverified}}.
- **Load-bearing point.** The bound for the plus parts rests on automorphy lifting for residually reducible representations with uniform constants; this is load-bearing point (D) ([[load-bearing-d-sha-plus]]) {{status:unverified}}. The main-line paper says it found no precedent for this statement and lists it with the chain of theta lifts and the choice of its length as the three ideas without precedent; the code-map guide lists several of its components (`LinkN`, `CorGK`, Lemma K) among the statements without a known reference.

## Common pitfalls

- **This \(\text{Ш}\) is not the Tate–Shafarevich group of an elliptic curve.** It consists of the locally trivial classes of cyclotomic Tate twists \(\mathbb Q_\ell/\mathbb Z_\ell(-e)\).
- **"Weakening" does not mean "easy".** It does not ask for vanishing, but it must hold uniformly for fields of degree about \(4x^{2+8\varepsilon}\) and for all twists up to \(x^{401}\).
- **The bound is \(\exp(\tfrac12x^\varepsilon)\), not \(\tfrac12x^\varepsilon\).** The bounded sum already carries the factor \(\log\ell\); the right side of the formal statement is \(\sqrt{\exp(x^\varepsilon)}\) ([[sha-bound-size-correction]]) {{status:code-review}}.
\(- **(V)\) does not imply that K-groups vanish.** (V) bounds a total length and does not assert that any group is zero. The vanishing and cyclicity of K-groups mentioned in the footnote are not literal consequences of (V), and we have found no text with such a deduction {{status:unverified}}.

## Sources

- Announcement (alpoge-remark), p. 4, timeline item 17 and footnote 6 (K-groups, Lichtenbaum).
- Main-line paper (paper-adriazola-route) §1 (the weakened Vandiver statement as an idea without precedent; the relation found by Kurihara and Lichtenbaum), §1.2 (R4: the local terms at twisted places are bounded by lengths of \(\text{Ш}\) groups of the cyclotomic field), §4.2 (`LinkN` and `DIVinN`), §4.6 (the two bounds `LinkN` and `VWin` of R4 and their mechanisms), §6 (the interface statement R4), §9.4 (`supplyChi` has `VWinAt` as its single hypothesis), §11 (internal packages).
- Zeta-case guide (paper-rubinstein-zeta) §I.9 (step 17 corresponds to §I.7, "Denominators"), §III.9 (statement, use, structure of the proof, the simplest cases \(\mathbb Q\) and \(\mathbb Q(i)\), Proposition G3).
- Code-map guide (paper-jaswal-zenodo) §5.1 (the statement), Table 1 (`LinkN`, `CorGK`, Lemma K: no reference), Table 3 (step 17 of the announcement corresponds to `VWin` and `vwin_of_row`).
- Washington 1997 (*Introduction to Cyclotomic Fields*): Kummer's criterion, Vandiver's conjecture, the Herbrand–Ribet theorem; M. Kurihara, Compositio Math. 81 (1992) (Vandiver's conjecture and the K-groups of \(\mathbb Z\)); S. Lichtenbaum, LNM 342 (1973) (zeta values and K-groups); B. Mazur, A. Wiles, Invent. Math. 76 (1984) (the main conjecture); C. Soulé 1979 (finiteness of K-groups).
- This repository, `paper/parts/06-galois/24-sha.tex` (the window bound and the minus-part theorem in the PDF manuscript).
- Archive: `src/Development/AutomorphicArithmetic/CharacterBoxes/ExistsPageN.lean` (`UpperTheory.Top.VVle`, `IsChiField`, `WinPair`, `PageN`, `VAt`, `VWinAt`, `VWin`); `src/Formalism/GaloisCohomology/Statement.lean` (`Formalism.GaloisCohomology.shaLen`); `src/Formalism/SharpRestriction/GlobalTheoremInputs.lean` (`vvTerm`, `LinkN_at`, `LinkN`).
