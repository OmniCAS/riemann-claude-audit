## Definition

Let \(E/F\) be a quadratic extension of number fields (or of local fields), with conjugation \(z\mapsto\bar z\). A **Hermitian space** \((V,h)\) over \(E\) is a finite-dimensional \(E\)-vector space \(V\) with a non-degenerate form \(h\colon V\times V\to E\) that is \(E\)-linear in the first variable and satisfies \(h(y,x)=\overline{h(x,y)}\). If instead \(h(y,x)=-\overline{h(x,y)}\), it is a **skew-Hermitian space**. Choosing \(\delta\in E^\times\) with \(\bar\delta=-\delta\) (for instance \(\delta=\sqrt{-d}\)), \(h\mapsto\delta h\) is a bijection between the two kinds of forms. The **unitary group** of \(V\) is
\[
U(V)=\{g\in\mathrm{GL}_E(V):\ h(gx,gy)=h(x,y)\},
\]
a reductive group over \(F\), with local points \(U(V)(F_v)\) at every place \(v\) of \(F\).

Proposition. (a) (Local structure) Let \(v\) be a place of \(F\) and \(n=\dim V\).

- \(v\) splits in \(E\): \(E\otimes_FF_v\cong F_v\times F_v\), \(V_v=V'\oplus V''\) with \(V',V''\) isotropic, \(h\) identifies \(V''\) with the dual of \(V'\), and \(g\mapsto g|_{V'}\) gives \(U(V)(F_v)\cong\mathrm{GL}_n(F_v)\).
- \(v\) finite with \(E_v\) a field: \(U(V)(F_v)\) is the unitary group of a local Hermitian space; for \(n\ge3\) it is not compact, because every Hermitian space of dimension at least three over a \(p\)-adic field is isotropic.
- \(v\) real with \(E_v=\mathbb C\): \(h\) is a Hermitian form of signature \((p,q)\) on \(V\otimes_{F,v}\mathbb R\), and \(U(V)(F_v)\cong U(p,q)\), compact if and only if \(pq=0\).

(b) (Symplectic tensor product) Let \((V,h)\) be Hermitian and \((W,s)\) skew-Hermitian, both linear in the first variable. Then on the \(F\)-vector space \(V\otimes_EW\)
\[
\langle\!\langle x\otimes y,\,x'\otimes y'\rangle\!\rangle=\operatorname{Tr}_{E/F}\bigl(h(x,x')\,s(y,y')\bigr)
\]
is a non-degenerate symplectic form, \(U(V)\times U(W)\) preserves it, and the two factors are each other's centralisers in \(\operatorname{Sp}(V\otimes_EW)\).

## Proof

(a), split case: let \(e',e''\) be the two idempotents of \(E\otimes F_v\); conjugation exchanges them, and \(e'\bar e'=e'e''=0\). Put \(V'=e'V_v\), \(V''=e''V_v\). Then \(h(e'x,e'y)=e'e''h(x,y)=0\), so \(V'\) is isotropic, and so is \(V''\); since \(h\) is non-degenerate it pairs \(V''\) perfectly with \(V'\). An element \(g\in U(V)\) is \(E\)-linear, preserves \(V'\) and \(V''\), and \(g|_{V''}\) is determined by \(g|_{V'}\) as its inverse transpose, while \(g|_{V'}\) can be any element of \(\mathrm{GL}(V')\). The real case is Sylvester's law of inertia. For the isotropy over \(p\)-adic fields see the sources.

(b): Both forms are linear in the first variable and conjugate-linear in the second, so the expression is unchanged under \(x\otimes\lambda y=\lambda x\otimes y\) and is well defined. For \(z=x\otimes y\), \(h(x,x)\in F\) while \(\overline{s(y,y)}=-s(y,y)\), so the trace is \(0\); exchanging the two arguments gives \(\operatorname{Tr}\bigl(\overline{h(x,x')}\cdot(-\overline{s(y,y')})\bigr)=-\operatorname{Tr}\bigl(h(x,x')s(y,y')\bigr)\), so the form is alternating. For the statement on centralisers see [[reductive-dual-pairs]]. ∎

## Examples

\(E=\mathbb Q(i)\), \(F=\mathbb Q\). For \(V=E^2\) with \(h=x_1\bar y_1+x_2\bar y_2\), \(U(V)(\mathbb R)=U(2)\) is compact; replacing \(h\) by \(x_1\bar y_1-x_2\bar y_2\) gives the non-compact \(U(1,1)\). At \(p=5\), \(5=(2+i)(2-i)\) splits and \(U(V)(\mathbb Q_5)\cong\mathrm{GL}_2(\mathbb Q_5)\); at \(p=3\), \(3\) is inert, and the one-dimensional \(U(1)(\mathbb Q_3)\) is the group of norm-one elements of \(\mathbb Q_9\), which is compact.

The smallest symplectic example: \(V=E\) with \(h(x,x')=x\bar x'\), \(W=E\) with \(s(y,y')=i\,y\bar y'\). Then \(V\otimes_EW=E\) via \(x\otimes y\mapsto xy\), and \(\langle\!\langle z,z'\rangle\!\rangle=\operatorname{Tr}(i\,z\bar z')\). On the \(\mathbb Q\)-basis \(1,i\): \(\langle\!\langle1,1\rangle\!\rangle=\operatorname{Tr}(i)=0\), \(\langle\!\langle1,i\rangle\!\rangle=\operatorname{Tr}(i\cdot(-i))=2\), \(\langle\!\langle i,1\rangle\!\rangle=\operatorname{Tr}(i\cdot i)=-2\). \(U(V)\times U(W)=U(1)\times U(1)\) both act by multiplication, inside the same torus of \(\operatorname{Sp}_2=\mathrm{SL}_2\), and each is the centraliser of the other.

## Role in this problem

The theta lifts of the route are lifts between unitary groups of Hermitian spaces over a CM extension \(E/F\) ([[iterated-theta-lifts]]). The route uses five families of spaces: the chain of lifts uses the totally definite \(X_j\), \(\dim X_j=k+j(t+1)\); the Weil data of the records use \(Y_j\) (signature \((r+jt-\lfloor\tfrac{m-j}2\rfloor,\lfloor\tfrac{m-j}2\rfloor)\) at each real place, \(r=k+m-1\)), \(W_j\) (rank \(r\), signature \((k+j-1,m-j)\)), the totally definite \(V_j\) (rank \(r+t\)) and \(\widetilde X\) (rank \(r+mt\)); each space comes with a unimodular lattice ([[hermitian-lattices]]). The Weil representation acts on a polarisation of the symplectic space of (b), for the dual pairs \((Y_j,Y_{j+1})\), \((Y_{m-1},\widetilde X)\) and \((V_j,W_j)\) ([[reductive-dual-pairs]], [[weil-representation]]). At split places \(U\cong\mathrm{GL}_n\), which is where Satake parameters and Hecke operators live ([[smooth-representations]]); at real places the signature decides whether the real group is the compact \(U(n)\) or a \(U(p,q)\), and the first case gives the [[definite-unitary-groups|totally definite unitary groups]].

## Sources

- Shimura 1964; Scharlau 1985 (Hermitian and skew-Hermitian spaces, the local structure of unitary groups); Kudla 1994 (unitary dual pairs, the symplectic form on \(V\otimes_EW\) and splittings).
- alpoge-lean-archive: `src/Formalism/LocalRingCardinality/DataSpaces.lean` (`CMData`, `HSpace`, `HSpace.IsDefinite`, `sigYD`, `Spaces`).
