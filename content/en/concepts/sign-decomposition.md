## Statement

Lemma 1 (eigenspaces of an involution). Let \(R\) be a commutative ring with \(2\in R^\times\), \(f\) an endomorphism of an \(R\)-module \(M\) with \(f^2=1\), \(N\subseteq M\) an \(f\)-stable submodule, and \(s\in R\) with \(s^2=1\). Then
\[
N=\bigl(N\cap M_{f=s}\bigr)\oplus\bigl(N\cap M_{f=-s}\bigr),\qquad\operatorname{len}_RN=\operatorname{len}_R(N\cap M_{f=s})+\operatorname{len}_R(N\cap M_{f=-s}).
\]

Proposition 2 (the sign split). Let \(E\) be a CM field ([[cm-fields]]), \(c\in\operatorname{Aut}(E)\) complex conjugation, \(\ell\) an odd prime and \(i\ge1\). \(c\) acts on \(\text{Ш}^1_\ell(E,i)\) as an involution ([[sha-of-tate-twist]]). Let \(\text{Ш}^+\) and \(\text{Ш}^-\) be the eigenspaces with eigenvalues \((-1)^i\) and \((-1)^{i+1}\), and \(h^\pm_\ell(E,i)\) their lengths. Then \(\text{Ш}^1_\ell(E,i)=\text{Ш}^+\oplus\text{Ш}^-\) and
\[
h_\ell(E,i)=h^+_\ell(E,i)+h^-_\ell(E,i).
\]
\(\text{Ш}^+\) is the **plus part** and \(\text{Ш}^-\) the **minus part**.

Corollary 3 (the three bounds give the bound of (V)). Suppose that for \(1\le i<t\) the lengths at \(\ell=2\) and the minus and plus parts at odd primes are finite, and
\[
\sum_{i<t}h_2(E,i)\le B_2,\qquad\sum_{\ell\ne2}\log\ell\sum_{i<t}h^-_\ell(E,i)\le B^-,\qquad\sum_{\ell\ne2}\log\ell\sum_{i<t}h^+_\ell(E,i)\le B^+ .
\]
Then all \(h_\ell(E,i)\) are finite and \(\sum_\ell\log\ell\sum_{i<t}h_\ell(E,i)\le B_2\log2+B^-+B^+\).

Proposition 4 (character components). Suppose moreover that \(E/\mathbb Q\) is abelian, \(\ell\nmid[E:\mathbb Q]\), and \(\mathcal O\) is a finite extension ring of \(\mathbb Z_\ell\) containing the values of the characters of \(\operatorname{Gal}(E/\mathbb Q)\). Then \(\text{Ш}^1_\ell(E,i)\otimes\mathcal O=\bigoplus_\eta\text{Ш}(\eta)\), over the characters \(\eta\) of \(\operatorname{Gal}(E/\mathbb Q)\), where \(\text{Ш}(\eta)\) is the component on which \(\operatorname{Gal}(E/\mathbb Q)\) acts through \(\eta\); \(\text{Ш}(\eta)\) lies in the plus part if and only if \(\eta(-1)=(-1)^i\), that is, if and only if the “twisted character” \(\eta^{-1}\chi_{\mathrm{cyc}}^{-i}\) is even.

## Proof

Lemma 1. Put \(p=\tfrac12(1+sf)\) and \(q=\tfrac12(1-sf)\). Since \(f^2=1\) and \(s^2=1\), \(p+q=1\), \(p^2=p\), \(q^2=q\), \(pq=0\), and \(fp=sp\), \(fq=-sq\). \(N\) is \(f\)-stable, so \(pN\subseteq N\cap M_{f=s}\) and \(qN\subseteq N\cap M_{f=-s}\); conversely, for \(x\in N\cap M_{f=s}\), \(px=x\) and \(qx=0\). So \(x\mapsto(px,qx)\) is an isomorphism of \(N\) onto the direct sum of the two intersections, and lengths add.

Proposition 2. Extend \(c\) to an element \(\tilde c\) of \(G_{\mathbb Q}\); it acts on \(H^1(G_{E,S_\ell},W_i)\) by \((\tilde c\cdot\xi)(g)=\tilde c\,\xi(\tilde c^{-1}g\tilde c)\), with \(\tilde c\) acting on the coefficients by \(\chi_{\mathrm{cyc}}(\tilde c)^{-i}\). This is well defined (independent of the extension, since two extensions differ by an element of \(G_E\), which acts trivially on cohomology), preserves “unramified outside \(\ell\)” and permutes the places above \(\ell\), so it preserves \(\text{Ш}^1_\ell(E,i)\); \(c^2=1\) gives \(f^2=1\). As \(\ell\) is odd, \(2\in\mathbb Z_\ell^\times\); apply Lemma 1 with \(R=\mathbb Z_\ell\) and \(s=(-1)^i\).

Corollary 3. The term of \(\ell=2\) is \(\log2\sum_ih_2\le B_2\log2\); by Proposition 2 the terms of the odd primes split into the sum of the minus parts and the sum of the plus parts. Finiteness also follows from Proposition 2.

Proposition 4. \(|\operatorname{Gal}(E/\mathbb Q)|\) is invertible in \(\mathcal O\), and the idempotents \(e_\eta=|G|^{-1}\sum_\sigma\eta(\sigma)^{-1}\sigma\) give the decomposition ((d) on [[continuous-group-cohomology]]). Complex conjugation is \(\sigma_{-1}\) and acts on \(\text{Ш}(\eta)\) by \(\eta(-1)\), so \(\text{Ш}(\eta)\) lies in the eigenspace for \((-1)^i\) if and only if \(\eta(-1)=(-1)^i\). Since \(\chi_{\mathrm{cyc}}(c)=-1\), this is equivalent to \(\eta^{-1}\chi_{\mathrm{cyc}}^{-i}\) taking the value \(1\) at complex conjugation.

## Examples

\(E=\mathbb Q(\sqrt{-1})\), \(\ell\) odd. The characters of \(\operatorname{Gal}(E/\mathbb Q)\) are \(1\) and \(\chi_4\), with \(\chi_4(-1)=-1\). \(\text{Ш}(1)\) is \(\text{Ш}^1_\ell(\mathbb Q,i)\). The reason (\(G_{E,S_\ell}\) is not a subgroup of \(G_{\mathbb Q,S_\ell}\), so one passes through \(G_{\mathbb Q}\) and \(G_E\)): \(\ell\) is odd and \([E:\mathbb Q]=2\), so by restriction–corestriction \(H^1(G_{\mathbb Q},W_i)\cong H^1(G_E,W_i)^{\operatorname{Gal}(E/\mathbb Q)}\); restriction preserves “unramified outside \(\ell\)” and “locally trivial above \(\ell\)”; conversely, the class over \(G_{\mathbb Q}\) corresponding to an invariant class is unramified at \(2\), because it is trivial on \(I_2\cap G_E\), whose index \(2\) in \(I_2\) is prime to \(\ell\), and likewise at \(\ell\). Further, \(\text{Ш}(\chi_4)\) is the component of \(\chi_4\). For odd \(i\), \(\text{Ш}(1)\) lies in the minus part and is controlled by \(B_{i+1}\); for example \(\text{Ш}(1)\ne0\) for \(\ell=691\), \(i=11\); \(\text{Ш}(\chi_4)\) lies in the plus part. For even \(i\) it is the other way round: \(\text{Ш}(1)\) lies in the plus part and is predicted to vanish by Vandiver's conjecture, while \(\text{Ш}(\chi_4)\) lies in the minus part and is controlled by \(B_{i+1,\chi_4}\), for example \(5\) divides \(B_{5,\chi_4}/5=-\tfrac52\), but \(\text{Ш}^1_5(\mathbb Q(\sqrt{-1}),4)=0\): Bernoulli numbers give only an upper bound (the example on [[minus-part-bound-m]]).

## Role in this problem

This is the first step of the proof of the \(\text{Ш}\) window bound (V) ([[sha-window-bound-v]]): by Corollary 3, (V) reduces to a bound at \(\ell=2\), the minus-part bound \((\mathrm M^-)\) and the plus-part bound (P) ([[window-theorem-w]], [[minus-part-bound-m]], [[plus-part-bound-p]]), which are combined on [[joint-window-statement]]. Proposition 4 is the starting point of the Bernoulli bound for the minus parts and of the reduction of the plus parts to character components over \(\mathbb Q\); it is the twisted version of the splitting of class groups on [[cyclotomic-class-groups-plus-minus]]. The code proves Lemma 1, Proposition 2 and Corollary 3; for Proposition 4 it proves an inequality instead of a decomposition: for \(\ell\nmid[E:\mathbb Q]\) the length of the plus part is at most the sum of the lengths of the even character components (over \(\mathbb Q\), with twisted coefficients) {{status:code-review}}.

## Sources

- paper-rubinstein-zeta §III.9.3 (the action of complex conjugation, plus and minus parts, the inequality (III.259) for the plus part in the code), §III.9.5 (the example of \(\mathbb Q(\sqrt{-1})\) and the table of Bernoulli numbers).
- paper-jaswal-zenodo §5.2 (the plus part through characters: the twisted character \(\eta^{-1}\chi_{\mathrm{cyc}}^{-i}\)); paper-zhang-ihes §5.4.
- alpoge-lean-archive: `src/Development/AutomorphicArithmetic/AutomorphicVarieties/LengthEqAddEigen.lean` (`length_eq_add_eigen`, `ShaPlus`, `ShaMinus`, `shaLen_eq_add`, `VVminusLe`, `VVplusLe`, `vvle_of_parts`); `src/Development/AutomorphicArithmetic/AutomorphicVarieties/HeightAndVanishing/RedPrime.lean` (`UpperTheory.V.HV.redPrime`, the inequality for the plus part).
