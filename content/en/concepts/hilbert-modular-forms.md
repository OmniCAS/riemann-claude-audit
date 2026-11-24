## Content

### Newforms

Let \(k\ge2\) and \(N\ge1\). \(S_k(\Gamma_1(N))\) splits into a new part and an old part, the old part coming from lower levels through \(f(z)\mapsto f(dz)\). A **newform** is a form in the new part that is an eigenform of all Hecke operators with \(a_1=1\) (Atkin–Lehner, Li). A newform is determined by its \(a_p\) at almost all primes (strong multiplicity one). Every newform \(f\) gives a cuspidal representation \(\pi_f\) of \(\mathrm{GL}_2(\mathbb A_{\mathbb Q})\): \(\pi_{f,\infty}\) is the discrete series of weight \(k\), for \(p\nmid N\) \(\pi_{f,p}\) is unramified with Hecke polynomial \(X^2-a_pX+\chi(p)p^{k-1}\), and the conductor of \(\pi_f\) is \(N\) ([[modular-forms]], [[hecke-operators]]). Galois representations (Eichler–Shimura, Deligne): there is \(\rho_f\colon G_{\mathbb Q}\to\mathrm{GL}_2(\bar{\mathbb Q}_\ell)\), unramified outside \(N\ell\), with the Hecke polynomial as characteristic polynomial of \(\rho_f(\operatorname{Frob}_p)\); and \(|a_p|\le2p^{(k-1)/2}\) ([[galois-reps-automorphic]]).

### Hilbert modular forms

Let \(F\) be totally real of degree \(d\), and let all \(k_v\ge2\) have the same parity. Hilbert modular forms of weight \((k_v)\) correspond to cuspidal representations \(\pi\) of \(\mathrm{GL}_2(\mathbb A_F)\) that are discrete series of weight \(k_v\) at each real place; the equal parity ensures that \(\pi\) becomes regular algebraic after a twist by a character ([[regular-algebraic-representations]]). They have Galois representations \(\rho_\pi\colon G_F\to\mathrm{GL}_2(\bar{\mathbb Q}_\ell)\), unramified outside \(\ell\) and the conductor of \(\pi\), and locally–globally compatible with \(\pi\) (Carayol, Taylor, Blasius–Rogawski; Wiles in the ordinary case).

### Quaternion algebras and the Jacquet–Langlands correspondence

A quaternion algebra \(B\) over a number field \(F\) ramifies at finitely many places, the number of ramified places is even, and the set of ramified places determines \(B\); complex places never ramify, and conversely every set of an even number of real or finite places is the ramification set of some \(B\) (Hasse–Brauer–Noether). In particular, over a totally real field of even degree there is a **totally definite** quaternion algebra ramified exactly at the real places.

Theorem (Jacquet–Langlands). The automorphic representations \(\pi'\) of \(B^\times(\mathbb A_F)\) of dimension greater than \(1\) correspond bijectively to the cuspidal representations \(\pi\) of \(\mathrm{GL}_2(\mathbb A_F)\) that are discrete series at every ramified place of \(B\); at the places where \(B\) is unramified \(\pi'_v\cong\pi_v\), and at the ramified places they are related by the local Jacquet–Langlands correspondence. For totally definite \(B\), automorphic forms on \(B^\times\) are (weighted) functions on the finite set \(B^\times\backslash\widehat B^\times/U\), which gives a finite combinatorial model of Hilbert modular forms.

## Examples

The newform of level \(11\) and weight \(2\), \(f=q\prod_{n\ge1}(1-q^n)^2(1-q^{11n})^2\): \(a_2=-2\), \(a_3=-1\), \(a_5=1\), attached to the elliptic curve \(y^2+y=x^3-x^2-10x-20\); \(|a_2|=2\le2\sqrt2\).

Quaternion algebras. Hamilton's quaternions \((-1,-1)_{\mathbb Q}\) ramify at \(\{2,\infty\}\). \(\mathbb Q\) has only one real place, so no quaternion algebra over \(\mathbb Q\) ramifies only at \(\infty\); the condition “even degree” cannot be dropped. Over \(F=\mathbb Q(\sqrt5)\), \(2\) is inert and \(F_2/\mathbb Q_2\) is the unramified quadratic extension, so the Hilbert symbol is \((-1,-1)_{F_2}=(-1,-1)_{\mathbb Q_2}^2=1\); hence \((-1,-1)_F\) ramifies only at the two real places, a totally definite quaternion algebra unramified at all finite places.

## Role in this problem

These objects occur in the extended hypothesis list \(H'\) ([[lg-to-counting-chain]]): the correspondence between newforms and cuspidal representations of \(\mathrm{GL}_2(\mathbb A_{\mathbb Q})\) (the code gives a twist with infinitesimal character \(\{\tfrac12+j,\tfrac32-k+j\}\)), the Galois representations of regular algebraic polarised cuspidal representations of \(\mathrm{GL}_2\) over totally real fields (derived in the code from (LG) and quadratic base change rather than accepted as a literature input, see [[base-change-unitary-gl]]), the existence of definite quaternion algebras over totally real fields of even degree, and strong multiplicity one, admissibility and semisimplicity of cusp forms over totally real fields. Newforms also occur in the counts of the plus part: the second kind of admissible representation in Case I is \(1\oplus W\) with \(W\otimes\chi_{\mathrm{cyc}}^{-e}\) attached to a newform of weight \(2e+1\), and the Kato vanishing statement (Ka) is about such \(W\) ([[one-character-congruence-oc]]). The Jacquet–Langlands correspondence occurs as an item of earlier hypothesis bundles of the code; where the definite quaternion algebras are used on the final route has not been traced.

## Sources

- Atkin–Lehner 1970; Li 1975; Miyake 1989 (modular forms, newforms and strong multiplicity one); Deligne 1971, 1974; Diamond–Shurman 2005 (the example of level \(11\)).
- Carayol 1986; Taylor 1989; Blasius–Rogawski 1993; Wiles 1988 (Galois representations of Hilbert modular forms).
- Vignéras 1980; Voight 2021 (quaternion algebras); Jacquet–Langlands 1970 (Lecture Notes in Math. 114).
- alpoge-lean-archive: `src/Development/AutomorphicArithmetic/AutomorphicVarieties/PublishedTheorems/GelfandKazhdanReal.lean` (`NewformRep`, `StrongMultOneReal`, `AdmissibleReal`); `src/Development/AutomorphicArithmetic/AutomorphicVarieties/PublishedTheorems/CuspSemisimpleReal.lean` (`DefQuatExists`, `CuspSemisimpleReal`); `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/RankTwoPatching/GaloisRepExistsTotallyRealGL2.lean` (`GaloisRepExistsTotallyRealGL2`); `src/Development/AutomorphicArithmetic/AutomorphicVarieties/HeightAndVanishing/HypothesesV.lean` (the earlier bundle `HypothesesV`, containing `JacquetLanglands`).
