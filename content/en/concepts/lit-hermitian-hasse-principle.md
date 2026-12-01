## Statement

The local–global theory of Hermitian forms consists of the following three classical theorems ([[hermitian-forms-local-global]]). Let \(E/F\) be a quadratic extension of number fields or of local fields, \(\bar{\ }\) its non-trivial automorphism, and \(G,G'\in M_r(E)\) non-degenerate Hermitian matrices (\(\bar G^{\mathsf T}=G\)). Write \(G\simeq G'\) if \(G'=P^{\mathsf T}G\bar P\) for some invertible \(P\).

**Theorem 1** (Hasse principle). Let \(E/F\) be a quadratic extension of number fields. If \(G\simeq G'\) at every place of \(F\), then \(G\simeq G'\) over \(E\).

**Theorem 2** (local classification). Let \(K\) be a non-archimedean local field of characteristic other than \(2\), \(L/K\) a quadratic field extension, and \(G,G'\) of the same rank. Then \(G\simeq G'\) if and only if \(\det G/\det G'\in N_{L/K}(L^\times)\). Over \(\mathbb C/\mathbb R\), Hermitian forms are classified by their signature.

**Theorem 3** (Landherr). Let \(E/F\) be a quadratic extension of number fields and \(G,G'\) of the same rank. If \(\det G'/\det G=z\bar z\) with \(z\in E^\times\), and the two have the same signature at every real place of \(F\) that becomes complex in \(E\), then \(G\simeq G'\).

Theorem 3 follows from the other two: the ratio of discriminants is a global norm, hence a local norm at every finite place, so Theorem 2 gives local equivalence (at the places split in \(E\) all forms of the same rank are equivalent); at the real places the signatures give equivalence; and Theorem 1 gives global equivalence.

### The form used

The main line uses only a special case of Landherr's theorem, with its own proof. \(E\) is a CM field containing a primitive root of unity of order \(5040\), so that \(E/E^+\) is unramified at all finite places, and the spaces compared have an orthonormal frame at every finite place, that is, they are equivalent to the identity matrix over the finite adeles. Then a space is determined by its signatures at the infinite places: two spaces with the same signatures differ by a rational change of basis. The proof does not go through Theorem 1 but uses Hasse's norm theorem and strong approximation for the adeles: first a Hermitian matrix representing \(1\) over the adeles represents \(1\) over \(E\), then one inducts on the number of columns. The same place proves the Hasse principle for cocycles of a cyclic Galois group of prime order in a definite unitary group: a cocycle that splits over the finite adeles splits rationally, by Hilbert 90 for \(\mathrm{GL}_n\) and Landherr's theorem.

## Example

Take \(E=\mathbb Q(i)\), \(F=\mathbb Q\).

Rank \(1\): \(\langle1\rangle\) and \(\langle3\rangle\) are not equivalent. In general \(\det(P^{\mathsf T}G\bar P)=N(\det P)\det G\), so the ratio of discriminants being a norm is necessary for equivalence (Theorem 3 gives sufficiency). If \(\langle3\rangle\simeq\langle1\rangle\), then \(3=z\bar z\) with \(z\in\mathbb Q(i)\), i.e. \(3\) is a sum of two rational squares, which is impossible; locally one sees it too: \(3\) has odd valuation in the unramified extension \(\mathbb Q_3(i)/\mathbb Q_3\), so it is not a norm, and Theorem 2 gives non-equivalence at \(p=3\).

Rank \(2\): \(\langle1,1\rangle\simeq\langle3,3\rangle\). The ratio of discriminants \(9=3\cdot\bar3\) is a norm and both signatures are \((2,0)\), so Theorem 3 gives equivalence. Explicitly, take
\[
P=\begin{pmatrix}1+i&-1\\1&1-i\end{pmatrix},\qquad P^{\mathsf T}\bar P=\begin{pmatrix}3&0\\0&3\end{pmatrix},
\]
since the two columns \((1+i,1)\) and \((-1,1-i)\) both have Hermitian length \(2+1=3\) and inner product \((1+i)\cdot(-1)+1\cdot(1+i)=0\).

## Role in this problem

The hermitian spaces of the main line are all over \(E\) and standard at every finite place, so they are determined by their signatures at the infinite places. This is used in four places. Comparing the simple trace formulas of \(\mathrm U(Y_0)\) and \(\mathrm U(W_j)\) requires matching the rational points of these two spaces, which differ only in their signs at the infinite places ([[equal-multiplicities]], [[simple-trace-formula]]). Removing hyperbolic planes in the exchange identity requires writing a space as a hyperbolic space plus a standard space ([[exchange-identity]], [[matched-functions]]). The theta functional of the Weil representation does not depend on the group element used to transport it from the standard space, and the Iwasawa decomposition of the unitary group also uses it ([[lit-metaplectic-representation]]). The Hasse principle for cocycles in cyclic base change of prime degree between definite unitary groups is used to construct Galois representations ([[base-change-unitary-gl]]).

## Sources

- Landherr 1936 (the classification of Hermitian forms); Jacobowitz 1962 (local Hermitian forms); Scharlau 1985 (the local–global principle for Hermitian forms); Kneser 1969 (§5.5, the Hasse principle).
- Lean (commit `72fead10`): `Lib/Adelic/Landherr.lean` (`New.Core.exists_form_eq_one`, `New.Core.exists_rat_frame_of_adelic`, `New.Space.landherr`, `New.Space.exists_x_eq_and_ratEmbed_conj_eq`: two spaces with the same signs differ by a rational change of basis and a move of the point; `New.U.hasse_principle_coboundary`). Used in `Lib/Adelic/TraceFormula/TraceComparison.lean`, `Lib/Adelic/Witt/IwasawaDecomposition.lean`, `Lib/Weil/Construction/CanonicalTheta.lean`, `Lib/GaloisRep/BaseChange/TwistedTraceIdentity.lean`, `New/Determinant/Exchange/RemovingPlanes.lean`, `New/Determinant/Exchange/StableSpacesStandardData.lean`.
- Liu, *The Rhythm of Primes*, Appendix B.10, p. 467 (the theta functional and Landherr's theorem); Appendix B.17, p. 472.
