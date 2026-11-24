## Statement

Let \(F\) be a number field, \(\mathfrak f\) a non-zero ideal of \(\mathcal O_F\) and \(I(\mathfrak f)\) the group of fractional ideals prime to \(\mathfrak f\). A homomorphism \(\psi\colon I(\mathfrak f)\to\mathbb C^\times\) is an **algebraic Hecke character** if there are integers \(n_\tau\), \(\tau\) running over the embeddings \(F\to\mathbb C\), such that for all \(\alpha\equiv1\pmod^\times\mathfrak f\) (positive at the real places)
\[
\psi\bigl((\alpha)\bigr)=\prod_\tau\tau(\alpha)^{n_\tau}.
\]
\((n_\tau)\) is its **infinity type**. This is the idele class character of [[hecke-characters]] written on ideals, and its values generate a number field. For every prime \(\ell\) it corresponds to a continuous \(\ell\)-adic character of \(G_F\) that sends the Frobenius at a prime \(\mathfrak p\nmid\mathfrak f\ell\) to \(\psi(\mathfrak p)\) ([[lit-hecke-l-adic-characters]], [[absolute-galois-group]]). A character of an imaginary quadratic field \(K\) whose infinity type is “degree one in the identity embedding” satisfies \(\psi((\alpha))=\alpha\) for \(\alpha\equiv1\bmod^\times\mathfrak f\).

Theorem (the Hecke character of a CM curve). Let \(\mathcal C\) be defined over a number field \(L\supset K\), with CM by \(\mathcal O_K\) and all endomorphisms defined over \(L\) ([[complex-multiplication]]). There is an algebraic Hecke character \(\psi=\psi_{\mathcal C/L}\) of \(L\) with values in \(K\), whose conductor contains only primes of bad reduction of \(\mathcal C\), with \(\psi((\alpha))=N_{L/K}(\alpha)\) on principal ideals (\(\alpha\equiv1\bmod^\times\mathfrak f\)), such that

(a) at every prime \(\mathfrak P\) of good reduction, \(\psi(\mathfrak P)\in\mathcal O_K\) reduces to the \(N\mathfrak P\)-power Frobenius endomorphism of \(\tilde{\mathcal C}\);

(b) \(L(\mathcal C/L,s)=L(\psi,s)L(\bar\psi,s)\); the \(\ell\)-adic Tate module, as a representation of \(G_L\), is the \(\ell\)-adic character attached to \(\psi\), with values in \((K\otimes\mathbb Q_\ell)^\times\).

If \(\mathcal C\) is defined over \(\mathbb Q\) (then \(h_K=1\)), \(L(\mathcal C/\mathbb Q,s)=L(\psi,s)\) with \(\psi\) a character of \(K\); \(V_\ell \mathcal C\) is induced from \(G_K\) to \(G_{\mathbb Q}\); \(a_p=0\) at the primes \(p\) inert in \(K\), and \(a_p=\psi(\mathfrak p)+\psi(\bar{\mathfrak p})\) at a split prime \(p=\mathfrak p\bar{\mathfrak p}\).

## Proof

(a) At a prime \(\mathfrak P\) of good reduction the Frobenius endomorphism \(\pi_{\mathfrak P}\) commutes with the reduction of \(\mathcal O_K\); the centraliser of \(K\) in \(\operatorname{End}^0(\tilde{\mathcal C})\) is \(K\) itself (in the ordinary case \(\operatorname{End}^0\) is \(K\), in the supersingular case a quaternion algebra containing \(K\)), so \(\pi_{\mathfrak P}\in\mathcal O_K\), of degree \(N\mathfrak P\). That \(\mathfrak P\mapsto\pi_{\mathfrak P}\) is a Hecke character equal to \(N_{L/K}\) on principal ideals follows from [[main-theorem-cm]]. (b) \(\#\tilde{\mathcal C}(\mathbb F_{N\mathfrak P})=N\mathfrak P+1-(\pi_{\mathfrak P}+\bar\pi_{\mathfrak P})\), so the Euler factor at \(\mathfrak P\) is \((1-\pi_{\mathfrak P}N\mathfrak P^{-s})(1-\bar\pi_{\mathfrak P}N\mathfrak P^{-s})\). For the complete proof see the sources.

## Example

\(\mathcal C\colon y^2=x^3-x\) is defined over \(\mathbb Q\), \(K=\mathbb Q(i)\), the conductor is \(32\), and \(\psi\) has conductor \(\mathfrak f=(2+2i)\) (\(32=N\mathfrak f\cdot|d_K|=8\cdot4\)). Every ideal prime to \(2\) has a unique generator \(\pi=a+bi\equiv1\pmod{2+2i}\), that is, with \((a,b)\equiv(1,0)\) or \((3,2)\pmod4\), called **primary**, and \(\psi((\pi))=\pi\). Split primes: \(5=(-1+2i)(-1-2i)\), \(a_5=-2\); \(13\) with \(3+2i\), \(a_{13}=6\); \(17\) with \(1+4i\), \(a_{17}=2\); \(29\) with \(-5+2i\), \(a_{29}=-10\). This agrees with the point counts ([[complex-multiplication]]), and was checked for every \(p\equiv1\pmod4\) below \(400\). Inert primes \(p\equiv3\pmod4\): \(-p\) is the primary generator of \((p)\), \(\psi((p))=-p\), so the Frobenius of \(\tilde{\mathcal C}\) over \(\mathbb F_{p^2}\) is \(-p\), the Euler factor is \(1+p\cdot p^{-2s}\), and \(a_p=0\). The Frobenius is \(p\) times a unit: this is the formal group of height \(2\) ([[formal-groups-height]]).

## Role in this problem

The \(L\)-function and the Galois representation of a CM curve both come from a Hecke character, which is the starting point of Iwasawa theory and of the results on Selmer groups over imaginary quadratic fields ([[rubin-imaginary-quadratic]]); the general case of CM abelian varieties is [[cm-abelian-varieties]]. For the gain at inert primes, the example shows that at an inert prime the Frobenius is \(p\) times a unit, the arithmetic form of a formal group of height \(2\). The theta kernels of the route also carry a character factor \(\chi\) in their construction: it is defined on the ideals of norm one of the host CM field \(E\), multiplicative, and satisfies \(\chi((z))=\prod_{\tau\in\Phi}\tau(z)^{-1}\) for \(z\bar z=1\), an algebraic character whose infinity type is given by the CM type \(\Phi\) ([[cm-fields]]); the integrality theorem for the kernels holds for every such \(\chi\) ([[theta-kernel-integrality-inert]]).

## Sources

- Deuring 1953–1956 (the \(L\)-function of a CM curve); Shimura 1971; Silverman 1994 (Hecke characters, Frobenius and Tate modules); Ireland–Rosen 1990 (the point counts on \(y^2=x^3-x\) and primary elements); Neukirch 1999 (Hecke characters and \(\ell\)-adic characters).
- alpoge-lean-archive: `Formalism/SharpRestriction/GlobalSchurBounds/GeneralLinearActions/IsDiscriminantTwelfthRootOfIdealLattice.lean` (`IdE`, `N1`, `IsChi`: the character factor of the kernels); `Formalism/LocalToGlobal/InertKernelTheory/StatementInt.lean` (`IntInert` holds for every such character).
- Numerical values: \(a_p\) computed both by point counts and as the trace of the primary element \(\pi\), \(p<400\).
