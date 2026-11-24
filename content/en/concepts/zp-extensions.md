## Definition

Let \(K\) be a number field and \(p\) a prime. A Galois extension \(K_\infty/K\) is a **\(\mathbb Z_p\)-extension** if \(\Gamma=\operatorname{Gal}(K_\infty/K)\cong\mathbb Z_p\); its **\(n\)-th layer** \(K_n\) is the fixed field of \(\Gamma^{p^n}\), with \([K_n:K]=p^n\). \(K(\mu_{p^\infty})\) contains a unique \(\mathbb Z_p\)-extension, the **cyclotomic \(\mathbb Z_p\)-extension**; if \(\mu_p\subset K\) (\(\mu_4\subset K\) for \(p=2\)), it is \(K(\mu_{p^\infty})\) itself, and its \(n\)-th layer is \(K(\mu_{p^{n+c}})\), where \(p^c\) is the order of the \(p\)-power roots of unity in \(K\).

The **Iwasawa algebra** is \(\Lambda=\mathbb Z_p\llbracket\Gamma\rrbracket=\varprojlim\mathbb Z_p[\Gamma/\Gamma^{p^n}]\); for a generator \(\gamma\), \(\gamma\mapsto1+T\) gives \(\Lambda\cong\mathbb Z_p\llbracket T\rrbracket\). Let \(A_n\) be the \(p\)-part of the class group of \(K_n\) and \(X=\varprojlim A_n\) (under the norm maps); it is a finitely generated torsion \(\Lambda\)-module, the **Iwasawa module**.

## Statement

Theorem 1 (structure theorem). A finitely generated torsion \(\Lambda\)-module \(X\) is pseudo-isomorphic (by a homomorphism with finite kernel and cokernel) to
\[
\bigoplus_i\Lambda/(p^{m_i})\ \oplus\ \bigoplus_j\Lambda/(f_j(T)^{n_j}),
\]
with \(f_j\) irreducible distinguished polynomials (monic, with all other coefficients divisible by \(p\)). \(\mu=\sum m_i\) and \(\lambda=\sum n_j\deg f_j\) are the **Iwasawa invariants** of \(X\), and \(\prod p^{m_i}\prod f_j^{n_j}\) is its characteristic power series. \(X\) is finitely generated as a \(\mathbb Z_p\)-module if and only if \(\mu=0\), and then its rank is \(\lambda\).

Theorem 2 (Iwasawa). There is an integer \(\nu\) such that \(\#A_n=p^{\mu p^n+\lambda n+\nu}\) for all large \(n\).

Theorem 3 (control). If only one prime ramifies in \(K_\infty/K\) and it is totally ramified, then \(X/\omega_nX\cong A_n\) with \(\omega_n=(1+T)^{p^n}-1\). In general, if the ramified primes of \(K_\infty/K\) are all totally ramified from the layer \(e_0\) on, then for \(n\ge e_0\), \(A_n\cong X/\nu_{n,e_0}Y_{e_0}\), where \(Y_{e_0}\subseteq X\) is a submodule independent of \(n\) and \(\nu_{n,e_0}=1+\gamma^{p^{e_0}}+\gamma^{2p^{e_0}}+\cdots+\gamma^{(p^{n-e_0}-1)p^{e_0}}\). When more than one prime ramifies, \(X/\omega_nX\) can be infinite. There are corresponding control theorems for Selmer groups (Mazur).

Theorem 4 (Kida's formula). Let \(p\) be an odd prime and \(L/K\) a Galois extension of CM fields of \(p\)-power degree, with \(\mu_p\subset K\) and \(\mu^-_K=0\). Then \(\mu^-_L=0\) and
\[
\lambda^-_L-1=[L_\infty:K_\infty]\,(\lambda^-_K-1)+\sum_w\bigl(e(w/v)-1\bigr),
\]
where \(w\) runs over the finite places of \(L_\infty^+\) not above \(p\) that split in \(L_\infty\), and \(e(w/v)\) is the ramification index in \(L_\infty^+/K_\infty^+\). It is an analogue of the Riemann–Hurwitz formula.

## Proof

The sentence about \(\mu=0\) in Theorem 1: \(\Lambda/(p^m)\) is not finitely generated over \(\mathbb Z_p\) (modulo \(p\) it is \(\mathbb F_p\llbracket T\rrbracket\)), while \(\Lambda/(f^n)\) with \(f\) distinguished is, by the division theorem, free over \(\mathbb Z_p\) of rank \(n\deg f\); pseudo-isomorphisms do not change finite generation. For the rest see the sources.

### Twists and “centres”

What this part uses are coinvariants with a Tate twist. Suppose \(\mu=0\), \(X\cong\mathbb Z_p^\lambda\), and let \(\gamma\) act on \(X\) by a matrix \(g\) with eigenvalues \(\alpha_1,\dots,\alpha_\lambda\). For \(u\in\mathbb Z_p^\times\), when \(X/(\gamma-u)X\) is finite its length is \(v_p(\det(g-u))=\sum_jv_p(\alpha_j-u)\) (Smith normal form). Replacing \(u\) by \(\kappa^i\) for the twist \(i\), with \(\kappa=\chi_{\mathrm{cyc}}(\gamma)\in1+p\mathbb Z_p\), and writing \(\alpha_j=\kappa^{s_j}\) with \(s_j\in\mathbb Z_p\), one gets \(v_p(\alpha_j-\kappa^i)=v_p(\log_p\kappa)+v_p(i-s_j)\). So the length is a constant plus \(\sum_jv_p(i-s_j)\): it becomes large only when \(i\) is \(p\)-adically close to some \(s_j\). These \(s_j\) are called “centres”.

## Examples

\(K=\mathbb Q(\zeta_{37})\), \(p=37\). By the Kubota–Leopoldt \(p\)-adic L-function and the main conjecture (the Mazur–Wiles theorem), the \(\omega^5\)-component of \(A_n\) is controlled by \(L_{37}(s,\omega^{32})\), which has one simple zero on \(\mathbb Z_{37}\); \(\lambda=1\). The computation shows the shadow of this on twists: over \(\mathbb Q\), for \(i\equiv31\pmod{36}\), the length of \(\text{Ш}^1_{37}(\mathbb Q,i)\) (by the Mazur–Wiles theorem, \(v_{37}(B_{i+1}/(i+1))\)) is \(1\) for all \(i\le2659\) except \(i\equiv283\pmod{1332}\), where it is \(2\): exactly the shape “a constant plus \(v_p(i-s)\)” with a single centre ([computations](#/computations?at=sha-bernoulli)). When \(p\) is regular (for example \(p<37\)), the class numbers of the fields \(\mathbb Q(\zeta_{p^{n+1}})\) are all prime to \(p\), and \(\mu=\lambda=\nu=0\).

## Role in this problem

The proof of the \(\text{Ш}\) window bound uses cyclotomic \(\mathbb Z_\ell\)-towers at \(\ell=2\) and at finitely many small primes \(\ell\). The tower condition asks that the Iwasawa module of the tower be generated by at most \(R\) elements (which follows from the Ferrero–Washington theorem, [[ferrero-washington]]), and from it the Iwasawa bound \((\mathrm{Iw})\) follows: the length for the twist \(i\) is at most a term for the layer plus a term proportional to \(\max_jv_\ell(i-s_j)\), where the \(s_j\) are at most \(R\) centres ([[window-theorem-w]]). This is the shape of the “centres” above, except that the code does not identify the centres with zeros of a characteristic power series; it treats them as data of the statement. At most \(R\) centres give at most \(R\) exceptional twists; the window chosen by the window lemma makes all of them small on the window (at most \(x^\eta\)), and they are then handled by the effective finiteness bound ([[window-lemma]], [[effective-finiteness-k]]). The number \(R\) of centres must not depend on the auxiliary primes \(q,d\); Kida's formula is the standard tool for following \(\lambda\) through an extension, and the code obtains this uniformity by another argument.

## Sources

- Washington 1997 (\(\mathbb Z_p\)-extensions, the structure theorem for \(\Lambda\)-modules, Iwasawa's theorem, the control theorem \(A_n\cong X/\nu_{n,e_0}Y_{e_0}\), \(\lambda\) and \(p\)-adic L-functions; the case of the control theorem with one ramified prime is Prop. 13.22 of the first edition, checked by paper-rubinstein-zeta §III.9.5); Iwasawa 1959, 1973; Mazur 1972 (the control theorem for Selmer groups); Kida 1980; Iwasawa 1981 (the Riemann–Hurwitz formula).
- Centres and Iwasawa theory, and the centres as data in the code: paper-rubinstein-zeta §III.9.4; paper-naskrecki-guide §6; paper-zhang-ihes §5.5.
- The tower modules of the code: alpoge-lean-archive: `src/Development/AutomorphicArithmetic/AutomorphicVarieties/GaloisLibrary/KummerTheory/Mk0IdMapCongr.lean` (`XDual`, `Dinf`, `Xinf`); `src/Development/AutomorphicArithmetic/AutomorphicVarieties/NumberFieldTowers/XTwApplyApply.lean` (`IsTower`, `ShaD`, `Ye`).
