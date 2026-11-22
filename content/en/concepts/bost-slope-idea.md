## Content

**Step 13 of the announcement (10-06).** The step consists only of the words “Bost slope inequality” {{status:unverified}}. It is one of the few steps of the timeline with a clear counterpart in the code.

**The classical inequality.** A Euclidean lattice \(\bar E=(E,\|\cdot\|)\) is a free \(\mathbb Z\)-module of rank \(n\ge1\) with a Euclidean norm on \(E\otimes\mathbb R\). Put
\[
\widehat{\deg}\,\bar E=-\log\operatorname{covol}(\bar E),\qquad\hat\mu(\bar E)=\frac{\widehat{\deg}\,\bar E}{n},\qquad\hat\mu_{\max}(\bar E)=\sup_{0\neq E'\subset E}\hat\mu(\bar E'),
\]
and define \(\hat\mu_{\min}\) similarly as an infimum over quotient lattices ([[arakelov-slope]]). [[bost-slope-inequality|Bost's slope inequality]] says: if \(\varphi\colon E\to F\) is injective, then
\[
\hat\mu_{\max}(\bar E)\le\hat\mu_{\max}(\bar F)+\log\|\varphi\| .
\]
For hermitian lattices over the ring of integers of a number field \(K\) it has the same form, with \(\log\|\varphi\|\) replaced by the height of the map, \(h(\varphi)=\frac1{[K:\mathbb Q]}\sum_v\log\|\varphi\|_v\), summed over all places; at a finite place \(v\), \(\log\|\varphi\|_v\) is divisibility (if \(\varphi\) is divisible by \(p^e\) it is at most \(-e\log p\)). The filtered form stratifies \(E\) by the “order of vanishing” of \(\varphi\) and applies the inequality layer by layer; this is the form of “zeros at most poles” in transcendence arguments. §3.2 of the main-line paper proves, for lattices over \(\mathbb Z\), \(\widehat{\deg}\,\bar E\le n\,\hat\mu_{\max}(\bar F)+\log\|\Lambda^n\varphi\|\le n\bigl(\hat\mu_{\max}(\bar F)+\log\|\varphi\|\bigr)\) and the filtered form completely; it does not write out the proof over number fields {{status:paper}}.

**In the development.** We have read three statements in the archive's `src/Formalism/HarderNarasimhan/` {{status:code-review}}:

- `SlopeIneq`: for a map \(\varphi\neq0\) between Euclidean lattices with operator norm at most \(C\), \(\mu_{\min}(L)-\log C\le\mu_{\min}(\varphi(L))\) and \(\mu_{\min}(L)\le\mu_{\max}(M)+\log C\); if \(\varphi\) is injective, also \(\mu_{\max}(L)\le\mu_{\max}(M)+\log C\). Proved as `slope_inequality_general`.
- `SlopeIneqMean`: over a totally complex number field \(K\), with lattices carrying invertible “frame” matrices at each infinite place, the height of a map averaged over the infinite places, \(h(\varphi)=\frac1{n_{\mathrm{Pl}}}\sum_v\log\|\varphi\|_v^2\), and the normalised slope \(2\mu-\log2+\log|d_K|/[K:\mathbb Q]\); the conclusion is the place-averaged form of the same three inequalities. Proved as `slope_inequality_mean`.
- `HtImage` (the [[image-height|image height inequality]]): \(A\cap\ker\varphi\) is saturated in \(A\), and the height of the image is at most \(\prod_v\|\varphi\|_v^{2\operatorname{rk}\varphi(A)}\) times the quotient height of \(A\) by \(A\cap\ker\varphi\). Proved as `height_image_formula`.

These Lean proofs are covered by the third-party check of the whole {{status:third-party}}. The code-map guide says that step 13 corresponds exactly to `slope_inequality_general`, Bost's classical inequality, and that the covolume bound uses a separate statement {{status:unverified}}. The main-line paper says that hypothesis (A3) of the chain is a “frame theorem” of slope theory ([[frame-theorem]]), whose external boundary is the Harder–Narasimhan filtration and Bost's slope inequality; a slope bound “of Bost's type” for Lie algebras is also used in the lower bound for heights, and has not yet been matched with a printed source {{status:unverified}}.

## Intuition

This is “zeros at most poles” for lattices: if a lattice with many short vectors (large degree) injects into a lattice with no short vectors, the norm of the map cannot be small; if the map is moreover highly divisible at some primes (small norm at finite places), its archimedean norm must be larger still. Behind it is the product formula: for a non-zero integer \(k\), \(\sum_v\log|k|_v=0\), i.e. \(\log|k|=\sum_pv_p(k)\log p\ge0\). The slope inequality extends this from one number to maps between lattices, so that “divisibility at most size” ([[divisibility-versus-size]]) can be used for a whole family of numbers at once, with errors averaged over the rank rather than rounded once per prime.

**How it is used in transcendence.** Bost's slope method uses it like this: \(E\) is a lattice of auxiliary polynomials, whose degree is large by arithmetic Riemann–Roch (it has many elements of small norm); \(\varphi\) is evaluation at the points under study, split by the filtration by order of vanishing into Taylor coefficients \(\varphi_i\) of each order; a Schwarz lemma makes \(\|\varphi_i\|\) small for large \(i\). The filtered inequality is “zeros at most poles”, and the shrinking of \(\|\varphi_i\|\) with \(i\) is the form that “multiplicity” takes over a number field ([[bost-method-transcendence]]). §3.2 of the main-line paper matches this point by point with the five steps of Stepanov's proof: the lattice \(E\) corresponds to the auxiliary space, the evaluation map to the auxiliary function, the filtration to the order of vanishing, and the inequality to step 4 {{status:paper}}. The difficulty for the route is that a sum over the primes needs such a “multiplicity” at every prime, while the Schwarz lemma of transcendence theory acts only at the archimedean places; in the route's design, the chain of lifts is meant to supply this “multiplicity” at the finite places ([[iterated-lifts-multiplicity-idea]]).

## Examples

**Rank 1.** Take \(E=\mathbb Z\) with \(\|1\|=r\), so \(\widehat{\deg}\,\bar E=-\log r\); take \(F=\mathbb Z\) with the standard norm, \(\hat\mu_{\max}(\bar F)=0\); let \(\varphi(1)=k\neq0\), so \(\|\varphi\|=|k|/r\). The inequality reads
\[
-\log r\le0+\log\frac{|k|}r\iff|k|\ge1 ,
\]
which is exactly “a non-zero integer has absolute value at least 1”. If in addition \(p^e\mid k\), the contribution \(-e\log p\) of the finite place enters the height, and we get \(e\log p\le\log|k|\): divisibility at most size.

**The Hilbert matrix, \(n=2\).** Let \(E\) be the integer polynomials of degree less than 2 with the norm of \(L^2(0,1)\). The Gram matrix is \(H_2=\begin{pmatrix}1&1/2\\1/2&1/3\end{pmatrix}\), \(\det H_2=\tfrac1{12}\), so \(\widehat{\deg}\,\bar E=\tfrac12\log12\approx1.2425\). Let \(\varphi(P)=\bigl(6\int_0^1P,\ 6\int_0^1xP\bigr)\in\mathbb Z^2\); its matrix is \(6H_2\) and \(\operatorname{covol}\varphi(E)=36/12=3\), so \(\log\|\Lambda^2\varphi\|=\log3+\tfrac12\log12\approx2.3411\). The inequality \(1.2425\le2\cdot0+2.3411\) holds; it is equivalent to the integer \(6^2\det H_2=3\) being at least 1, that is, to \(2\psi(3)=2\log6\ge\log12\). For general \(n\) the same argument gives Chebyshev's lower bound \(\psi(N)\ge(\log2)N-O(1)\) (main-line paper, Proposition 3.4).

## Role in this problem

The chapter [Slopes of lattices and Bost's slope inequality](#/book/o-slopes) of Part II treats the classical inequality and its use in transcendence ([[bost-method-transcendence]]). In the accounting of the chain, the slope inequality is the tool that puts “divisibility” and “size” into one inequality: the integrality and height bound of the period pairing \(B_u\colon N_u\to R^\vee\) give (A3) and (A4), and the product formula forces the gain at the finite places — that is, the sum over primes — below the archimedean size ([[seven-inequalities]]). One map controls only the largest slope of its target, while what is needed is the mean slope; the development therefore uses many maps and near-orthogonality, and controls the mean slope through the frame theorem (Part V). The effect of modifying lattices at finite places is in [[slope-modification-finite-places]], and the development's form with frames in [[bost-type-slope-inequality]].

## Common pitfalls

- **Thinking the slope inequality by itself gives multiplicity.** Used once it is a “multiplicity one” argument and gives only Chebyshev-type bounds; multiplicity comes from the high-order Taylor coefficients of the filtered form, or on this route from the chain of lifts.
- **Ignoring normalisations.** The archive computes slopes with squared norms, and its normalised slope is \(2\mu-\log2+\log|d_K|/[K:\mathbb Q]\), differing from Bost's \(\hat\mu\) by a factor 2 and a constant.
- **Thinking the development proves Bost's inequality over number fields in full generality.** What the development proves is the place-averaged form with frames at the infinite places and the form for Euclidean lattices; the main-line paper does not write out the proof over number fields either.

## Sources

- Announcement (alpoge-remark), p. 4, timeline step 13.
- Main-line paper (paper-adriazola-route) §3.2 (Lemma 3.2, Theorem 3.3: the slope inequality over \(\mathbb Z\) and its correspondence with step 4 of Stepanov's proof), §3.3 Proposition 3.4, §4.6 (the slope bound of Bost's type in the covolume bound), §10 (the form of the frame theorem `FrameF`), §11 (external boundary).
- Code-map guide (paper-jaswal-zenodo) §4.1 (\(\mu=2\hat\mu\); `slope_inequality_general` as Bost's Prop. 4.3(1)), §7 Table 3, step 13.
- Archive: `src/Formalism/HarderNarasimhan/Statement.lean` (`SlopeIneq`), `src/Formalism/HarderNarasimhan/StatementPl.lean` (`SlopeIneqMean`, `HtImage`, `htMap`, `muDef`), `src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/SlopeIneq.lean` (`slope_inequality_general`), `src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/SlopeIneqMean.lean` (`slope_inequality_mean`), `src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/HtImage.lean` (`height_image_formula`), read by us.
- Bost 1996 (the slope inequality and the slope method).
