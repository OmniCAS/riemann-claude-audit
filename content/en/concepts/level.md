## Definition

A primitive character ([[primitive-character-conductor]]) is written as a pair \((N,\chi)\): \(\chi\) is a character modulo \(N\) of conductor exactly \(N\). The trivial primitive character is \((1,1)\); the inverse of \((N,\chi)\) is \((N,\bar\chi)\), with the same conductor; every character \(\chi\) is induced by a unique primitive character \(\chi^*\) ([[induced-character]]), and \((\chi^{-1})^*=(\chi^*)^{-1}\). A primitive character is real if it takes only real values, and odd if \(\chi(-1)=-1\) ([[character-parity]]).

Definition 1. A **level** \(\Lambda\) consists of three pieces of data: a finite set \(K\) of primitive characters containing the trivial character and closed under inversion; at most one **special character** \(\psi_K\in K\), required to be odd and real; and a natural number \(o\). The weights are
\[
w(\psi_K)=1,\qquad w(\xi)=\frac1{3o+1}\quad(\xi\in K,\ \xi\neq\psi_K),
\]
and the **weighted smoothed Chebyshev function** of the level is
\[
G_\Lambda(x)=G(x)+\sum_{\xi\in K,\ \xi\neq1}w(\xi)\,G_\xi(x),
\]
where \(G\) and \(G_\xi\) are the [[smoothed-chebyshev-functions|smoothed Chebyshev functions]]. The subscript \(\Lambda\) denotes the level, not the von Mangoldt function. The definition requires no relation between \(o\) and \(K\). \(\Lambda\) is **zero-free above \(\theta\)** if \(L(s,\xi)\neq0\) for every \(\xi\in K\) and every \(\operatorname{Re}s>\theta\) (with \(s\neq1\) for \(\xi=1\)); zero-free above \(\tfrac12\) is called zero-free for short.

Definition 2. Let \(\psi\) be a primitive character of order \(o\), so that \(\langle\psi\rangle=\{\psi^j:0\le j<o\}\) has \(o\) elements. The **cyclotomic level** \(\operatorname{cyc}\psi\) of \(\psi\) has \(K_\psi=\{(\psi^j)^*:0\le j<o\}\), no special character, and \(o\) equal to the order of \(\psi\). Thus
\[
G_{\operatorname{cyc}\psi}(x)=G(x)+\frac1{3o+1}\sum_{\xi\in K_\psi,\ \xi\neq1}G_\xi(x).
\]
\(\psi\in K_\psi\) and \(|K_\psi|=o\) (different powers induce different primitive characters). For \(\psi=1\), \(o=1\), \(K_1=\{1\}\) and \(G_{\operatorname{cyc}1}=G\).

Proposition 1. \(G_\Lambda\) is the weighted function of a character family whose members are the characters of \(K\), with weight \(1\) (trivial character) and \(w(\xi)>0\). Hence, by [[windowed-landau-criterion|the windowed Landau criterion]]: if for some \(0<\theta<1\) and \(\lambda>1\) the set \(\{x:G_\Lambda(x)\le x^\theta\}\) has [[windows-of-exponent|windows]] of exponent \(\lambda\), then \(\Lambda\) is zero-free above \(\theta\).

Proposition 2. Write \(G_{\operatorname{cyc}\psi}\) as \(\sum_nc(n)(x/n-1)_+\) plus a linear term in \(x\) and a term \(x\log x\). Then for every prime power \(p^k\)
\[
c(p^k)\ge\frac{3o}{3o+1}\,\Lambda(p^k)>0 .
\]

## Proof

Proposition 1: the trivial character is the one modulo \(1\), and the other \(\xi\in K\) are non-trivial and primitive, hence non-principal; all are admissible, and the weights are positive.

Proposition 2: put \(w=\frac1{3o+1}\). Then \(c(n)=\Lambda(n)\bigl(1+w\sum_{\xi\in K_\psi,\xi\neq1}\operatorname{Re}\xi(n)\bigr)=\Lambda(n)\bigl(1-w+w\operatorname{Re}\Sigma(n)\bigr)\) with \(\Sigma(n)=\sum_{\xi\in K_\psi}\xi(n)\), so it suffices to show that \(\Sigma(p^k)\) is a non-negative real number. Let \(N\) be the conductor of \(\psi\) and split \(\psi=\psi_p\psi'\) by the Chinese remainder theorem, where the conductor of \(\psi_p\) is the \(p\)-part of \(N\) and that of \(\psi'\) is prime to \(p\). \((\psi^j)^*\) is non-zero at \(p\) if and only if its conductor is prime to \(p\), if and only if \(\psi_p^j=1\), that is, \(j\) is a multiple of the order \(e\) of \(\psi_p\); then \((\psi^j)^*(p)=\psi'(p)^j\). Therefore
\[
\Sigma(p^k)=\sum_{\substack{0\le j<o\\ e\mid j}}\bigl(\psi'(p)^k\bigr)^j ,
\]
a sum of the powers of a root of unity over a finite cyclic group, which equals the number of terms \(o/e\) or \(0\). Hence \(c(p^k)\ge(1-w)\Lambda(p^k)=\frac{3o}{3o+1}\Lambda(p^k)\).

## Intuition

By the proof of Proposition 2, \(\sum_{\xi\in K_\psi}\Lambda(n)\xi(n)\) is exactly the von Mangoldt coefficient of the Dedekind zeta function of the cyclic field \(E\) of degree \(o\) cut out by the kernel of \(\psi\): \(\zeta_E(s)=\prod_{\xi\in K_\psi}L(s,\xi)\), and the coefficients are sums over the prime ideal powers of \(E\) ([[abelian-fields-and-characters]]). So
\[
G_{\operatorname{cyc}\psi}=(1-w)\,G+w\Bigl(G+\sum_{\xi\in K_\psi,\xi\neq1}G_\xi\Bigr)
\]
is a convex combination of \(G\) and the smoothed sum over the prime ideals of \(E\). The weight \(\frac1{3o+1}\) is not chosen for convenience: it is the coefficient that character averaging over a host field produces. At each scale the route takes, in the Galois group \(H\) of the host field (a finite abelian group), a subgroup \(A_0\) of index \(o\), and chooses a finite set \(T\subset H\) such that the proportion of \(T\) in \(A_0\) is \(\frac4{3o+1}\) and in each of the other \(o-1\) cosets is \(\frac3{3o+1}\), up to a small error ([[expected-shares]]). The characters of \(H\) trivial on \(A_0\) correspond exactly to the powers of \(\psi\). For such a non-trivial character \(\chi\), \(\chi\) is constant on each coset and its values on the \(o\) cosets sum to zero, so, when the shares are exact,
\[
\frac1{|T|}\sum_{t\in T}\chi(t)=\frac4{3o+1}+\frac3{3o+1}\sum_{\gamma\neq A_0}\chi(\gamma)=\frac4{3o+1}-\frac3{3o+1}=\frac1{3o+1},
\]
where \(\gamma\) runs over the cosets other than \(A_0\). This is the weight of each non-trivial power in \(G_{\operatorname{cyc}\psi}\).

## Examples

Take the character \(\psi\) of order four modulo \(5\) with \(\psi(2)=i\) (\(2\) is a primitive root modulo \(5\)). \(K_\psi=\{1,\psi,\psi^2,\psi^3\}\), where \(\psi^2\) is the Legendre symbol modulo \(5\) and \(\psi^3=\bar\psi\); \(o=4\) and \(w=\frac1{13}\). Since \(G_{\bar\psi}=G_\psi\),
\[
G_{\operatorname{cyc}\psi}=G+\tfrac1{13}\bigl(2G_\psi+G_{\psi^2}\bigr).
\]
The coefficients \(c(p^k)/\log p\) are \(1+\frac3{13}=\frac{16}{13}\) for \(p^k\equiv1\pmod5\), \(1-\frac1{13}=\frac{12}{13}\) for \(p^k\equiv2,3,4\pmod5\), and \(1\) for \(p=5\) (only the trivial character is non-zero at \(5\), \(\Sigma(5^k)=1\)). The minimum \(\frac{12}{13}=\frac{3o}{3o+1}\) is attained, so the bound of Proposition 2 is sharp. With \(\frac{L'}{L}(1,\psi)\approx0.157865-0.088336\,i\) and \(\frac{L'}{L}(1,\psi^2)\approx0.827679\) one finds
\[
\begin{array}{lcccc}
x & 10^4 & 10^5 & 10^6 & 2\cdot10^6\\
G_{\operatorname{cyc}\psi}(x) & 3.230 & 2.817 & 12.014 & -28.307\\
\sqrt x & 100 & 316.2 & 1000 & 1414.2
\end{array}
\]

For \(\chi_{-4}\), \(o=2\), \(w=\frac17\) and \(G_{\operatorname{cyc}\chi_{-4}}=G+\frac17G_{\chi_{-4}}\); the coefficients are \(\frac87\) for \(p\equiv1\pmod4\), \(\frac67\) for odd and \(\frac87\) for even powers of \(p\equiv3\pmod4\), and \(1\) for \(p=2\). At \(x=10^4,10^5,10^6,2\cdot10^6\) its values are about \(2.749\), \(6.254\), \(8.348\), \(-4.589\).

## Role in this problem

The cyclotomic level is the object [the proof route](#/book/part-statement) actually works with. For a primitive character \(\psi\), (ZF) ([[zf-statement]]) holds at \(\psi\) as soon as \(\operatorname{cyc}\psi\) is zero-free, because \(\psi\in K_\psi\); by Proposition 1 this reduces to a one-sided upper bound for \(G_{\operatorname{cyc}\psi}\) on windows ([[main-theorem-analytic]], [[window-inequality]]). \(\zeta\) and the powers of \(\psi\) are put into one combination because this is the combination that the arithmetic part of the route produces by character averaging over the host field. The positivity of Proposition 2 holds, but the windowed criterion does not use it: the criterion uses only positive weights and positive residues at real zeros.

A general level allows one special odd real character of weight \(1\); the cyclotomic level has no special character, so in the route every non-trivial power occurs with weight \(\frac1{3o+1}\).

## Sources

- paper-adriazola-route §7.4, (7.9) (\(G_\Xi\) with weights \(c_\xi=1/(3o+1)\), at most one real odd character of weight \(1\)).
- paper-adriazola-route Lemma 9.6 (the shares give the weights \(1/(3o+1)\)).
- paper-jaswal-zenodo §3.2, (3.3) (the cyclotomic level has no special character; weights \(1/(3o+1)\)).
- paper-kramer-unpacking (2.17) (the positive combination with weights \(1\) and \(1/(3o+1)\), and the coset shares \(4/(3o+1)\), \(3/(3o+1)\)).
- Washington 1997: the factorization of the Dedekind zeta function of an abelian field into L-functions of primitive characters.
- alpoge-lean-archive: `Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/PrimePairSizeCondition.lean` (`PChar`, `KSet`); `ExplicitFormulaErrorOfHostConditions.lean` (`Level`, `Level.wt`, `Level.Gm`, `Level.ofSub`, `Level.cyc`, `Level.mem_cyc`, `Level.ZeroFreeAbove`); `Development/AutomorphicArithmetic/PrimitiveCosets/LevelFamily.lean` (`level_family`).
- Numerical values: \(L'/L(1,\cdot)\) from the Stieltjes constants in mpmath; \(G\) and \(G_\xi\) from prime powers up to \(2\cdot10^6\).
