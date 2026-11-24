## Statement

(K) (effective finiteness, a statement of the code). There is an absolute constant \(C_K\) such that for every prime \(\ell\), every totally complex number field \(L\) containing \(\mu_\ell\) (\(\mu_4\) if \(\ell=2\)) and every \(i\ge1\), \(H^2(G_{L,S_\ell},\mathbb Z_\ell(i+1))\) is finite and
\[
\log\#H^2\bigl(G_{L,S_\ell},\mathbb Z_\ell(i+1)\bigr)\ \le\ \exp\bigl((2i[L:\mathbb Q])^{C_K}\log(2|d_L|)\bigr)=(2|d_L|)^{(2i[L:\mathbb Q])^{C_K}} .
\]
Since the length of \(\text{Ш}\) is at most that of \(H^2\) ([[sha-of-tate-twist]]), the same bound bounds \(\log\ell\cdot h_\ell(L,i)\).

Borel's rank theorem. Let \(F\) be a number field with \(r_1\) real and \(r_2\) complex places. The K-groups \(K_n(\mathcal O_F)\) are finitely generated (Quillen), with ranks
\[
\operatorname{rk}K_n(\mathcal O_F)=\begin{cases}r_1+r_2-1,&n=1,\\ r_1+r_2,&n\equiv1\pmod4,\ n\ge5,\\ r_2,&n\equiv3\pmod4,\\ 0,&n\ge2\ \text{even}.\end{cases}
\]
The proof goes through Borel's computation of \(H_\ast(\mathrm{SL}_N(\mathcal O_F),\mathbb Q)\) in the stable range: the stable rational homology is a Hopf algebra, and the dimension of its primitive elements in degree \(2m-1\) is the rank above ([[algebraic-k-theory]]). For a totally complex field \(r_1=0\), and the odd groups \(K_{2m-1}(\mathcal O_F)\) (\(m\ge2\)) all have rank \(r_2\).

(BO) (a Borel-type rank bound, a statement of the code). For a totally complex field \(L\), an even \(k\) with \(k+1<r_2(L)\), an integer \(\ell\ge1\) and \(n\ge2(k+1)+4\): for \(x\in H_{k+1}(\mathrm{GL}_n(\mathcal O_L),\mathbb Z)\), apply successively the operators
\[
z\mapsto\Delta_\ast z-\ell^{j}\,\sigma_\ast z\qquad(j=2,3,\dots,k+1);
\]
the \(\mathbb Z\)-submodule spanned by the resulting elements has rank at most \(r_2(L)\). Here \(\Delta\colon\mathrm{GL}_m\to\mathrm{GL}_{\ell m}\) is \(A\mapsto A^{\oplus\ell}\) and \(\sigma\colon\mathrm{GL}_m\to\mathrm{GL}_{\ell m}\) the standard stabilisation \(A\mapsto A\oplus1\). By the shape of the statement, this chain of operators removes the part of the stable homology made of products of two or more primitive elements (\(\Delta_\ast\) acts on a product of \(j\) primitive elements roughly as multiplication by \(\ell^j\)), so (BO) is an integral form of “the primitive part has rank at most \(r_2\)”, comparable with Borel's statement on the rank of \(K_{k+1}(\mathcal O_L)\).

## Proof

The part about \(\text{Ш}\) is proved on [[sha-of-tate-twist]]. (K) and (BO) have no readable written proof. The code derives (K) from (BO), Poitou–Tate duality, local finiteness and local duality, through the group homology of \(\mathrm{GL}_n(\mathcal O_L)\), reduction modulo auxiliary primes and cochain constructions over finite fields; the proof of (BO) lies in a package on homological stability, finite generation and bounds for torsion, about three hundred files and thirty-four thousand lines. None of this has been read.

Comparison with Soulé's bound. By Soulé's theorems, \(H^2(\mathcal O_L[1/\ell],\mathbb Z_\ell(i+1))\) is finite for \(i\ge1\), and there is a doubly exponential bound for the product of the orders of these groups over \(\ell\ge\max(4i+3,[L:\mathbb Q]+2)\) ([[algebraic-k-theory]]). (K) requires \(\mu_\ell\subset L\), hence \((\ell-1)\mid[L:\mathbb Q]\) and \(\ell\le[L:\mathbb Q]+1\): (K) concerns exactly the small primes not covered by Soulé's bound, including \(\ell=2\). No published estimate in this range has been found.

## Examples

Borel's theorem over \(\mathbb Q\): \(r_1=1\), \(r_2=0\), \(K_5(\mathbb Z)\otimes\mathbb Q\cong\mathbb Q\), \(K_3(\mathbb Z)\otimes\mathbb Q=0\) (in fact \(K_3(\mathbb Z)\cong\mathbb Z/48\)), and the even groups \(K_{2i}(\mathbb Z)\) are all finite. Over \(\mathbb Q(\sqrt{-1})\), \(r_2=1\) and \(K_3(\mathbb Z[\sqrt{-1}])\) has rank \(1\).

An example of the range. \(L=\mathbb Q(\zeta_7)\), \([L:\mathbb Q]=6\), \(\mu_7\subset L\). For \(\ell=7\), Soulé's condition asks \(7\ge\max(4i+3,8)\), which fails for every \(i\ge1\); (K) is used exactly for such \((\ell,L)\). The size of the bound: the window theorem uses it only for fixed layers \(L\) of degree at most \(n_0\) and exceptional twists \(i\le x^{\varepsilon/(2C_K)}\), where \((2i[L:\mathbb Q])^{C_K}\le(2n_0)^{C_K}x^{\varepsilon/2}\) and the bound is \(\exp\bigl((2n_0)^{C_K}x^{\varepsilon/2}\log(2|d_L|)\bigr)\): doubly exponential in \(i\), so usable only for very small \(i\).

## Role in this problem

(K) handles the exceptional twists in the window theorem \((\mathrm{Win})\): the window lemma guarantees that the exceptional twists on the window are at most \(x^{\varepsilon/(2C_K)}\), and the discriminants of the layers satisfy \(\log(2|d_L|)\le c_0x^{\varepsilon/4}\), so the lengths for these twists are at most \(\exp(Cx^{3\varepsilon/4})\) ([[window-theorem-w]], [[window-lemma]]). It is also used in several counts for the plus parts ([[plus-part-bound-p]]). Since (K) enters the choice of the windows, \(J\) depends on \(C_K\); \(C_K\) is an absolute constant, but the code gives no value for it.

## Sources

- Borel 1974 (*Ann. Sci. ENS* 7); Quillen 1973; Soulé 1979 (finiteness), Soulé 2003 (Crelle 560, the quantitative bound away from small primes; Thms 2 and 3 compared with the article by a reviewer).
- paper-jaswal-zenodo §5.2 (the statement of (K); \(\ell\le[L:\mathbb Q]+1\), so it is not Soulé's bound), Table 1 (no reference); paper-rubinstein-zeta §III.9.4 (the statement of (K); the rank statement in its proof is Borel's theorem), lists (B) and (C); paper-zhang-ihes §5.5 (its use for the exceptional twists).
- alpoge-lean-archive: `src/Development/AutomorphicArithmetic/AutomorphicVarieties/GeneratorCountTuples/LemmaK.lean` (`LemmaK`, `kBound`, `HasMuQ`); `src/Development/AutomorphicArithmetic/AutomorphicVarieties/ModularityArgument/ClassCounting/LemmaKOfSteps.lean` (`BOdd`); `src/Development/AutomorphicArithmetic/AutomorphicVarieties/ModularityArgument/ClassCounting/HasVal.lean` (`psi`, `zSeq`); `src/Development/AutomorphicArithmetic/AutomorphicVarieties/ModularityArgument/ClassCounting/LemmaKOfLitN.lean` (`lemmaK`); `src/Development/AutomorphicArithmetic/AutomorphicVarieties/LiteratureResults/KTheoryStability/ReductionBoundsTorsion/TorsionIntegers/Bridge.lean` (`bOdd_zk`); `src/Development/AutomorphicArithmetic/AutomorphicVarieties/LiteratureResults/KTheoryStability/`.
