## Statement

Let \(O\) be a commutative ring and \(V\) an \(O\)-module.

**Definition 1.** Let \(M,N\subseteq V\) be submodules and \(z\in O\). We say that **the colength of \(N\) in \(M\) divides \(z\)** if for every finite family \(\Phi_1,\dots,\Phi_n\) of elements of \(M\) there is a matrix \(u\in M_n(O)\) with \(\det u\mid z\) such that every \(\sum_ku_{ik}\Phi_k\) lies in \(N\).

No inclusion \(N\subseteq M\) is required. Over a discrete valuation ring the condition implies that \(M/(M\cap N)\) has length at most the valuation of \(z\) (Theorem 5); over a valuation ring that is not discrete, lengths can be infinite while the condition keeps its meaning (see the examples).

**Definition 2.** Let \(p\in O\), \(n\ge0\) an integer, \(f\) an \(O\)-linear endomorphism of \(V\) and \(c\in\mathbb R\). We say that \(f\) is **onto \(M\) modulo \(p^n\) up to colength \(c\)** if \(f(M)\subseteq M\) and, for some integer \(0\le l\le c\), the colength of \(f(M)+p^nM\) in \(M\) divides \(p^l\).

**Lemma 3** (calculus of colengths).

(a) If \(M\subseteq N\), the colength of \(N\) in \(M\) divides every \(z\). If the colength of \(N\) in \(M\) divides \(z\) and \(z\mid z'\), it divides \(z'\).

(b) If the colength of \(N\) in \(M\) divides \(z\) and that of \(P\) in \(N\) divides \(a\), then that of \(P\) in \(M\) divides \(za\).

(c) Let \(g\colon U\to V\) be linear and \(M',N'\subseteq U\) with \(g(M')\subseteq M\) and \(\{x\in M':g(x)\in N\}\subseteq N'\). If the colength of \(N\) in \(M\) divides \(z\), so does that of \(N'\) in \(M'\).

(d) Let \(g\colon V\to U\) be linear and \(M',N'\subseteq U\) with \(M'\subseteq g(M)+N'\) and \(g(N)\subseteq N'\). If the colength of \(N\) in \(M\) divides \(z\), so does that of \(N'\) in \(M'\).

(e) Let \(f\) be an endomorphism of \(V\) with \(f(M)\subseteq M\), and \(a\in O\). If the colength of \(f(M)+aM\) in \(M\) divides \(z\) and that of \(N+aM\) in \(M\) divides \(z'\), then the colength of \(f(N)+aM\) in \(M\) divides \(zz'\).

(f) If \(f_1,\dots,f_r\) are onto \(M\) modulo \(p^n\) up to colengths \(c_1,\dots,c_r\), then \(f_1\circ\dots\circ f_r\) is onto \(M\) modulo \(p^n\) up to colength \(c_1+\dots+c_r\).

**Theorem 4** (colengths over a valuation domain). Let \(O\) be a valuation domain: for all \(a,b\in O\), \(a\mid b\) or \(b\mid a\).

(a) Let \(\lambda\colon V\to O\) be a linear form and \(a\in O\). Then the colength of \(M\cap\lambda^{-1}(aO)\) in \(M\) divides \(a\).

(b) Let \(I\) be a finite set, \(A\in M_I(O)\) with \(\det A\mid z\), and \(L\subseteq O^I\) a submodule containing the image of \(A\). Then the colength of \(L\) in \(O^I\) divides \(z\).

(c) For \(a\in O\), the colength of \(aO^I\) in \(O^I\) divides \(a^{|I|}\).

(d) For a submodule \(N\subseteq V\) and a finite set \(s\subseteq V\), the colength of \(N+zV\) in \(N+\operatorname{span}_O(s)\) divides \(z^{|s|}\).

**Theorem 5** (comparison with lengths). Let \(O\) be a discrete valuation ring with valuation \(v\), \(M\subseteq V\) finitely generated and \(N\subseteq V\) a submodule.

(a) If the colength of \(N\) in \(M\) divides \(z\), then \(M/(M\cap N)\) has length at most \(v(z)\), the length of \(O/zO\).

(b) If \(f\) is onto \(M\) modulo \(p^n\) up to colength \(c\), then for some integer \(0\le l\le c\) the length of \(M/(f(M)+p^nM)\) is at most \(l\cdot v(p)\).

## Proof

*Proof of Lemma 3.* (a) The identity matrix carries every family of \(M\) into \(N\), and its determinant \(1\) divides every \(z\); the second sentence is the transitivity of divisibility.

(b) Let \(\Phi_1,\dots,\Phi_n\in M\), let \(u\) with \(\det u\mid z\) give \(\Psi_i=\sum_ku_{ik}\Phi_k\in N\), and let \(u'\) with \(\det u'\mid a\) carry \(\Psi\) into \(P\). Then \(\sum_k(u'u)_{ik}\Phi_k=\sum_ju'_{ij}\Psi_j\in P\), and \(\det(u'u)=\det u'\det u\) divides \(az\).

(c) Let \(\Phi_1,\dots,\Phi_n\in M'\). Then \(g(\Phi_k)\in M\), so some \(u\) with \(\det u\mid z\) has \(g\bigl(\sum_ku_{ik}\Phi_k\bigr)=\sum_ku_{ik}g(\Phi_k)\in N\); as \(\sum_ku_{ik}\Phi_k\in M'\), it lies in \(N'\) by hypothesis.

(d) Let \(\Phi'_1,\dots,\Phi'_n\in M'\) and write \(\Phi'_k=g(\Phi_k)+\Psi_k\) with \(\Phi_k\in M\), \(\Psi_k\in N'\). Take \(u\) with \(\det u\mid z\) and \(\sum_ku_{ik}\Phi_k\in N\). Then \(\sum_ku_{ik}\Phi'_k=g\bigl(\sum_ku_{ik}\Phi_k\bigr)+\sum_ku_{ik}\Psi_k\in g(N)+N'\subseteq N'\).

(e) Apply (d) to “the colength of \(N+aM\) in \(M\) divides \(z'\)” with \(g=f\), \(M'=f(M)+aM\) and \(N'=f(N)+aM\): clearly \(M'\subseteq f(M)+N'\), and \(f(N+aM)=f(N)+af(M)\subseteq N'\) since \(f(M)\subseteq M\). So the colength of \(f(N)+aM\) in \(f(M)+aM\) divides \(z'\); now use (b).

(f) Induction on \(r\). For \(r=0\), \(f\) is the identity, \(f(M)+p^nM=M\), and \(l=0\). Let \(g=f_2\circ\dots\circ f_r\) satisfy the conclusion with an integer \(l'\le c_2+\dots+c_r\), and let \(f_1\) have the integer \(l_1\le c_1\). Then \(f_1(g(M))\subseteq f_1(M)\subseteq M\), and (e) with \(f=f_1\), \(N=g(M)\) and \(a=p^n\) shows that the colength of \(f_1(g(M))+p^nM\) in \(M\) divides \(p^{l_1+l'}\). \(\blacksquare\)

*Proof of Theorem 4.* (a) For \(n=0\) take the empty matrix, of determinant \(1\). Let \(n\ge1\) and \(\Phi_1,\dots,\Phi_n\in M\). In a valuation domain divisibility is a total preorder, so we may choose \(p\) with \(\lambda(\Phi_p)\) dividing every \(\lambda(\Phi_i)\), and write \(\lambda(\Phi_i)=c_i\lambda(\Phi_p)\). Let the \(p\)-th row of \(u\) be \(ae_p\) and its \(i\)-th row, for \(i\ne p\), be \(e_i-c_ie_p\). The matrix \(u\) is the identity matrix with its \(p\)-th column replaced, so \(\det u=u_{pp}=a\). The combinations are \(a\Phi_p\) and \(\Phi_i-c_i\Phi_p\), all in \(M\), with values \(a\lambda(\Phi_p)\in aO\) and \(0\) under \(\lambda\).

(b) First the Smith normal form over a valuation domain (for principal ideal domains see [[smith-normal-form]]): \(A=gDg'\) with \(g,g'\in\mathrm{GL}_I(O)\) and \(D=\operatorname{diag}(d_j)\). If \(A=0\), take \(D=0\). Otherwise take an entry of least valuation, which divides all entries of \(A\); move it to the upper left corner by permutations, clear the rest of the first row and column by elementary row and column operations, and proceed by induction on the lower right block. Let \(\lambda_j(x)\) be the \(j\)-th coordinate of \(g^{-1}x\), and for \(J\subseteq I\) let \(S_J=\{x\in O^I:\lambda_j(x)\in d_jO,\ j\in J\}\). By (a), the colength of \(S_{J\cup\{j\}}=S_J\cap\lambda_j^{-1}(d_jO)\) in \(S_J\) divides \(d_j\); by Lemma 3 (b) the colength of \(S_I\) in \(O^I\) divides \(\prod_jd_j\). If \(x\in S_I\), then \(g^{-1}x=Dw\) and \(x=gDw=A\,g'^{-1}w\), so \(S_I\subseteq L\). Finally \(\prod_jd_j=\det A/(\det g\det g')\) divides \(\det A\) and hence \(z\); Lemma 3 (a) and (b) give the claim.

(c) Apply (b) to \(A=a\cdot1_I\).

(d) Let \(\mu\colon O^s\to V\), \((x_v)\mapsto\sum_vx_vv\). By (c), the colength of \(zO^s\) in \(O^s\) divides \(z^{|s|}\). Apply Lemma 3 (d) with \(g=\mu\), \(M'=N+\operatorname{span}_O(s)\) and \(N'=N+zV\): \(M'\subseteq\mu(O^s)+N'\) and \(\mu(zO^s)\subseteq zV\subseteq N'\). \(\blacksquare\)

*Proof of Theorem 5.* (a) Let \(\Phi_1,\dots,\Phi_n\) generate \(M\), and let \(u\) with \(\det u\mid z\) have \(\sum_ku_{ik}\Phi_k\in N\). By the Smith normal form, \(u=QDP\) with \(Q,P\) invertible and \(D=\operatorname{diag}(a_j)\). Put \(\Psi=P\Phi\), that is \(\Psi_i=\sum_kP_{ik}\Phi_k\); these also generate \(M\). Each entry of \(D\Psi=Q^{-1}(u\Phi)\) is an \(O\)-linear combination of elements of \(N\), so \(a_j\Psi_j\in N\). Hence \((x_j)\mapsto\sum_jx_j\Psi_j\bmod N\) maps \(\bigoplus_jO/a_jO\) onto \((M+N)/N\cong M/(M\cap N)\), whose length is therefore at most \(\sum_jv(a_j)=v\bigl(\prod_ja_j\bigr)\le v(z)\), as \(\prod_ja_j\) and \(\det u\) differ by a unit.

(b) Apply (a) to \(N=f(M)+p^nM\subseteq M\) and \(z=p^l\). \(\blacksquare\)

## Examples

*The discrete case.* Let \(O=\mathbb Z_{(p)}\), \(M=O^2\),
\[
A=\begin{pmatrix}p&1\\0&p\end{pmatrix},\qquad N=AO^2 ,
\]
with \(\det A=p^2\). For the family \(e_1,e_2\), let the rows of \(u\) be the two columns \((p,0)\) and \((1,p)\) of \(A\); then the \(\sum_ku_{ik}e_k\) are these columns, which lie in \(N\), and \(\det u=p^2\). Theorem 4 (b) gives the same for every family. The entry \(1\) of \(A\) is a unit, so the Smith normal form of \(A\) is \(\operatorname{diag}(1,p^2)\), and \(O^2/N\cong O/p^2O\) has length \(2=v(p^2)\): Theorem 5 (a) is an equality here, and so the colength of \(N\) in \(M\) does not divide \(p\).

*A case that is not discrete.* Let \(\iota\mid\ell\) be a prime place and \(O=\mathcal O_\iota\) the ring of complex numbers integral at \(\iota\) ([[product-formula]]). The positive real number \(\sqrt\ell\) has \(|\sqrt\ell|_\iota=\ell^{-1/2}\). Let \(M=O\) and \(N=\sqrt\ell\,O\). By Theorem 4 (c) the colength of \(N\) in \(M\) divides \(\sqrt\ell\). On the other hand, for rationals \(0<r<\tfrac12\) the ideals \(\{x:|x|_\iota\le\ell^{-r}\}\) lie between \(N\) and \(M\) and strictly decrease with \(r\) (\(\ell^r\) lies in the ideal of \(r\) but not in that of a larger \(r\)), so \(M/N\) has infinite length. Lengths give nothing here, while the colength records “valuation \(\tfrac12\)”.

## Role in this problem

In the proof, \(O\) is \(\mathcal O_\iota\), whose valuation is not discrete, so colengths replace lengths. The index of a family of target forms is defined by the same kind of matrices, and a colength bound turns directly into an index bound (Lemma 8 (c) of [[twist-for-each-prime]]). Theorem A (b) is obtained in this way: at each prime place \(\iota\mid\ell\), the integral source forms whose images are integral target forms make up a submodule of colength dividing \(\ell^j\), with \(j\) at most the dimension of the source space times the loss allowed at \(\ell\); Lemma 3 (c) and (d) carry this colength from the source to the target ([[main-inequality]], [[proof-of-theorem-a]]). Definition 2, Lemma 3 (e), (f) and Theorem 4 serve the divisibility estimates of the upper bound, which control the colength of images of Hecke operators; Theorem 5 (b) gives the form stated with lengths ([[elementary-divisor-theorem]]).

## Sources

- Lean, compared at commit `72fead10`, file `New/Reduction/Lattices/Colength.lean`: `New.ColengthDvd` (Definition 1); `New.IsOntoUpToColength` (Definition 2); `New.ColengthDvd.of_le` and `New.ColengthDvd.of_dvd` (Lemma 3 (a)), `New.ColengthDvd.trans` ((b)), `New.ColengthDvd.comap` ((c)), `New.ColengthDvd.map` ((d)), `New.ColengthDvd.comp` ((e)), `New.IsOntoUpToColength.prod` ((f)); `New.colengthDvd_inf_comap_span` (Theorem 4 (a)), `New.ColengthDvd.of_det_dvd` ((b); the code uses the Smith normal form over valuation rings), `New.colengthDvd_top_smul_top` ((c)), `New.colengthDvd_sup_span` ((d)); `New.ColengthDvd.relLength_le` (Theorem 5 (a); the length of \(M/(M\cap N)\) is `relLength M N` in the code) and `New.IsOntoUpToColength.exists_relLength_le` ((b)). The integer \(l\) of Definition 2 is a natural number in the code.
- Files that use these results: `New/Reduction/Lattices/TwistedLattice.lean` (`New.TwistedLattice.indexLe_of_colengthDvd`), `New/Reduction/ShortAndEnough.lean` (`New.Data.indexLe_of_mem_image_normalizedPoincare`, Theorem A (b)), and the divisibility and elementary divisor estimates in `New/UpperBound/Divisibility/` and `New/UpperBound/ElementaryDivisors/ElementaryDivisorTheorem.lean`; the head of the latter says that colengths replace lengths because the ring of coefficients need not be discrete.
- Liu, *The Rhythm of Primes*, §7.2, Definition 7.5 and Lemma 7.6, p. 25; §7.3, Lemma 7.9 (c), p. 26; the opening of §19 (onto modulo \(p^j\) up to colength), p. 123.
- I. Kaplansky, *Elementary divisors and modules*, Trans. Amer. Math. Soc. 66 (1949) (diagonalising matrices over valuation rings).
