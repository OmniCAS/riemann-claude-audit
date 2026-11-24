## Definition

Let \(\mathbb W\) be a symplectic space over a local field or a number field \(k\). A pair \((G,G')\) of subgroups of \(\mathrm{Sp}(\mathbb W)\) is a **reductive dual pair** if each is the centraliser of the other in \(\mathrm{Sp}(\mathbb W)\) and both act completely reducibly on \(\mathbb W\). Irreducible dual pairs are of two types. Type II is \((\mathrm{GL}(U),\mathrm{GL}(U'))\) acting on \(\mathbb W=(U\otimes U')\oplus(U\otimes U')^*\). Type I comes from a division algebra \(D\) with involution, an \(\epsilon\)-Hermitian space \(V\) and a \(-\epsilon\)-Hermitian space \(W\) over \(D\): \(\mathbb W=V\otimes_DW\), the symplectic form is the trace from \(D\) to \(k\) applied to the product of the two forms (with suitable conjugations), \(G=U(V)\) and \(G'=U(W)\). \(D=k\) gives \((O(V),\mathrm{Sp}(W))\); \(D=E\) a quadratic extension gives the **unitary dual pairs** \((U(V),U(W))\), with \(V\) Hermitian and \(W\) skew-Hermitian ([[hermitian-spaces]]), and \(\mathbb W=\operatorname{Res}_{E/F}(V\otimes_EW)\) of dimension \(2\dim V\dim W\).

Two dual pairs \((G,G')\), \((H,H')\) in the same symplectic space with \(H\subset G\) and \(G'\subset H'\) form a **seesaw**. For example, when \(V=V_1\oplus V_2\), the space \(\mathbb W=V\otimes W=(V_1\otimes W)\oplus(V_2\otimes W)\) contains the dual pairs \((U(V),U(W))\) and \((U(V_1)\times U(V_2),\,U(W)\times U(W))\), with \(U(V_1)\times U(V_2)\subset U(V)\) and \(U(W)\) embedded diagonally in \(U(W)\times U(W)\) ([[seesaw-duality]]).

Theorem (splitting over unitary dual pairs). Let \(\eta\) be the quadratic character of \(E/F\) and \(\chi_V,\chi_W\) characters of \(\mathbb A_E^\times/E^\times\) with \(\chi_V|_{\mathbb A_F^\times}=\eta^{\dim V}\) and \(\chi_W|_{\mathbb A_F^\times}=\eta^{\dim W}\). Then the metaplectic cover has a splitting over \(U(V)\times U(W)\) determined by \((\chi_V,\chi_W)\), locally and globally.

So the Weil representation \(\omega_{\psi,\chi_V,\chi_W}\) ([[weil-representation]]) becomes a genuine representation of \(U(V)(\mathbb A)\times U(W)(\mathbb A)\) ([[lit-metaplectic-representation]]).

### Compact dual pairs

Let \(k=\mathbb R\), \(V\) a positive definite Hermitian space of dimension \(n\), and \(W\) a definite skew-Hermitian space of dimension \(m\) (\(i\) times a positive definite form). Then \(U(V)\cong U(n)\) and \(U(W)\cong U(m)\) are both compact and lie in the maximal compact subgroup \(U(nm)\) of \(\mathrm{Sp}(2nm,\mathbb R)\). The Fock model of the Weil representation consists of entire functions of an \(n\times m\) complex matrix variable, its \(U(nm)\)-finite vectors are the polynomials \(\mathbb C[M_{n\times m}]\), and the two compact groups act by multiplication on the left and on the right (times half-integral powers of the determinant).

Theorem (\((\mathrm{GL}_n,\mathrm{GL}_m)\) duality). Let \(\mathrm{GL}_n\times\mathrm{GL}_m\) act on \(\mathbb C[M_{n\times m}]\) by \(((g,h)P)(z)=P(g^{\mathsf T}zh)\). Then
\[
\mathbb C[M_{n\times m}]\cong\bigoplus_{\lambda}\pi^{(n)}_\lambda\otimes\pi^{(m)}_\lambda ,
\]
where \(\lambda\) runs over the partitions with at most \(\min(n,m)\) rows and \(\pi^{(n)}_\lambda\) is the polynomial representation of highest weight \(\lambda\) ([[weyl-character-branching]]); the part of degree \(d\) consists of the terms with \(|\lambda|=d\).

So the Weil representation restricted to \(U(n)\times U(m)\) is multiplicity free and gives a bijection between irreducible representations of the two compact groups: this is the theta correspondence of a compact dual pair ([[local-theta-correspondence]]).

## Examples

Dimension check. The space of polynomials of degree \(d\) has dimension \(\binom{nm+d-1}{d}\). For \(n=m=2\), \(d=2\): \(\binom52=10\), and on the right \(\lambda=(2)\) gives \(3\cdot3=9\), \(\lambda=(1,1)\) gives \(1\cdot1=1\). For \(n=2\), \(m=3\), \(d=3\): \(\binom83=56\), and the right side is \(4\cdot10+2\cdot8\) from \(\lambda=(3),(2,1)\). For \(n=m=3\), \(d=3\): \(\binom{11}3=165=10\cdot10+8\cdot8+1\cdot1\).

The smallest case \(n=m=1\): \(\mathbb C[z]=\bigoplus_a\mathbb Cz^a\), and \(U(1)\times U(1)\) acts on \(z^a\) by \((s,t)\mapsto(st)^a\) (times a fixed half-integral power), matching the character \(s^a\) of one \(U(1)\) with \(t^a\) of the other.

## Role in this problem

A theta correspondence is always attached to a dual pair; the doubling used by the Rallis inner product formula and the Siegel–Weil formula is also a seesaw ([[rallis-inner-product-formula]], [[siegel-weil-formula]]).

In the chain of this route, two consecutive definite spaces \(X_j\), \(X_{j+1}\) (of dimensions \(N_j\), \(N_{j+1}\), [[rank-scale-relation]]) form a unitary dual pair \((U(X_j),U(X_{j+1}))\) once the form of the second is multiplied by a purely imaginary \(\delta\) to make it skew-Hermitian; the stable-range lifting theorem of the code is stated precisely for skew-Hermitian spaces with Gram matrix \(\delta\cdot1\) ([[theta-lift-nonvanishing]]). At every infinite place this is a compact dual pair, the variables of the Fock model are exactly \(N_j\times N_{j+1}\) matrices, and the kernel of the chain is defined on such matrix variables (one copy for each embedding in the CM type). Hence, if the kernel of the chain is the theta kernel of the Weil representation of this dual pair, the weights of the lifts are governed by the \((\mathrm{GL}_n,\mathrm{GL}_m)\) duality above; the code does not write out this identification {{status:code-review}}. On the side of the records, the code gives Weil representations for the pairs \((Y_j,Y_{j+1})\), \((Y_{m-1},\widetilde X)\) and \((V_j,W_j)\); at a split place \(U(V)\cong\mathrm{GL}_n\), the dual pair becomes of type II, the Weil representation has the linear model \(\omega(g,h)\Phi(x)=\mu(\det g,\det h)\Phi(h^{-1}xg)\), and the seesaw identity along the chain reduces there to a local double-step identity ([[seesaw-along-chain]]).

## Sources

- Howe 1979 (theta series and invariant theory); Howe, Remarks on classical invariant theory, 1989 (\((\mathrm{GL}_n,\mathrm{GL}_m)\) duality); howe-1989 (dual pairs and archimedean Howe duality); Kashiwara–Vergne 1978 (the correspondence for compact dual pairs and harmonic polynomials); Mœglin–Vignéras–Waldspurger 1987 (classification of \(p\)-adic dual pairs); Kudla 1984 (seesaws); Kudla 1994, Harris–Kudla–Sweet 1996 (splitting of the metaplectic cover over unitary dual pairs and the splitting characters); Goodman–Wallach 2009.
- paper-adriazola-route §4.7 (Howe duality for \((\mathrm{GL}_a,\mathrm{GL}_b)\) and the linear model at split places in the seesaw); paper-jaswal-zenodo §5.3 (stable-range lifts; the skew-Hermitian space has Gram matrix \(\delta\cdot1\)).
- alpoge-lean-archive: `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ThetaParseval/HalfIndexLattices/TLiftK.lean` (`TLiftK`).
- Computations: the dimension identities checked term by term for the triples \((n,m,d)\) above.
