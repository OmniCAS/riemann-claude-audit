## Statement

We keep the notation of [[window-pair]] and [[good-pair-of-primes]]: \(z=Y^{\varepsilon/5}\), \(z'=z(\log Y)^2\), the window exponent \(K\ge1\), and \(N_0=8M\).

Theorem (existence of good pairs, (GP)). For every \(M\ge1\), \(0<\varepsilon<\tfrac1{52}\) and \(K\ge1\) there is \(Y_1\) such that for every \(Y\ge Y_1\) there is a good pair \((q,d)\) for \((M,\varepsilon,Y,Y^K)\). Moreover \(q\) can be taken from at least half of the primes \(q\equiv3\pmod8\) with \(\tfrac12z<\log q\le z\), and for each such \(q\), \(d\) can be taken from at least half of the primes with \(\tfrac12z'<\log d\le z'\) in the class \(a_0\bmod m_0\) of [[primorial-crt]].

The proof has two stages and a selection. Let \(\eta>0\), and let \(P_1\) be the set of primes \(q\equiv3\pmod8\) in \((e^{z/2},e^z]\).

Proposition 1 (stage one: choosing \(q\)). For large \(Y\), \(P_1\) is non-empty, and every \(q\in P_1\) outside a set of at most \(\eta|P_1|\) elements has the property: for every character \(\xi\) modulo \(N_0\), the primitive character inducing \(\xi(\tfrac\cdot q)\) satisfies the box estimate with parameters \((N_0e^z,C,\tfrac\varepsilon2;Y,Y^K)\) ([[engine-theorem]]).

Proposition 2 (stage two: choosing \(d\)). Let \(q\in P_1\) (any one), and let \(P_2(q)\) be the set of primes in \((e^{z'/2},e^{z'}]\) congruent to \(a_0\) modulo \(m_0=16q\prod_{3\le p\le z}p\). For large \(Y\), \(P_2(q)\) is non-empty, and every \(d\in P_2(q)\) outside a set of at most \(\eta|P_2(q)|\) elements has the property: for every \(\xi\) modulo \(N_0\) and \(a\in\{0,1\}\), the primitive character inducing \(\xi(\tfrac\cdot q)^a(\tfrac\cdot d)\) satisfies the box estimate with parameters \((N_0e^{z+z'},C,\tfrac\varepsilon2;Y,Y^K)\).

## Proof

Throughout, \(\tau=\tfrac\varepsilon2\) and \(Z=Y^{400K}\).

Proposition 1. Apply the engine with \(m_0=8\), \(a_0=3\), \(U=e^z\), \(F=N_0\), and \(\Xi\) the primitive characters inducing the characters modulo \(N_0\) (at most \(N_0\) of them). Eligibility holds for large \(Y\): \(\tfrac14(\log Y)^2\log8\le z=Y^{\varepsilon/5}\) and \(Y^{\varepsilon/6}\le z\le z(\log Y)^2\); the only prime factor \(2\) of \(m_0\) is at most \(Y^{\varepsilon/5}\); and \(F=N_0\le e^{z/2}=U^{1/2}\). The boxes have height \(FU=N_0e^z\).

Proposition 2. Apply the engine with \(m_0,a_0\) as above, \(U=e^{z'}\), \(F=N_0e^z\), and \(\Xi\) the primitive characters inducing \(\xi(\tfrac\cdot q)^a\) (at most \(2N_0\) of them, of conductor at most \(N_0q\le F\)). Eligibility: by [[primorial-crt]], \(\log m_0\le4z\), so \(\tfrac14(\log Y)^2\log m_0\le z(\log Y)^2=\log U\); \(Y^{\varepsilon/6}\le z\le\log U\); and \(\log U=Y^{\varepsilon/5}(\log Y)^2\), so the upper bound holds with equality. The prime factors of \(m_0\) are \(2\), the odd primes up to \(z=Y^{\varepsilon/5}\), and \(q\), with \(\log q>\tfrac z2>400K\log Y=\log Z\). And \(F=N_0e^z\le e^{z'/2}\) because \(z'\ge4z\). The boxes have height \(FU=N_0e^{z+z'}\).

Selection. Take \(\eta=\tfrac12\). By Proposition 1 the good \(q\) form at least half of \(P_1\); take one. By Proposition 2, for this \(q\) the good \(d\) form at least half of \(P_2(q)\); take one.

Checking (P1). \(q\equiv3\pmod8\) and \(\tfrac12z<\log q\le z\); \(d\equiv7\pmod{16}\), \(\tfrac12z'<\log d\le z'\), and \(d\equiv-1\) modulo \(q\) and modulo every odd prime \(p\le z\), which is (W3). Since \(q>e^{z/2}>N_0>M\) and \(d>q\), \(\gcd(M,qd)=1\). So this is a [[window-pair|window pair]].

Checking (P2) and (P3). Let \(\xi\) be a character modulo \(M\), viewed as a character \(\xi'\) modulo \(N_0\): the integers prime to \(2Mqd\) are prime to \(N_0\), and the two take the same values on them. Let \((i,j)\ne(0,0)\) and let \(\chi\) induce \(\operatorname{tw}(\xi,q,d,i,j)\). A primitive character is determined by its values on the integers prime to any given modulus ([[induced-character]]), so changing the level of induction does not change \(\chi\). If \(j=0\) (hence \(i=1\)), \(\chi\) is the primitive character inducing \(\xi'(\tfrac\cdot q)\), and by Proposition 1 it satisfies the box estimate, with box height \(N_0e^z=h_0\); if \(j=1\), \(\chi\) induces \(\xi'(\tfrac\cdot q)^i(\tfrac\cdot d)\), and by Proposition 2 it satisfies the box estimate, with height \(N_0e^{z+z'}=h_1\). So \(|\widehat G_\chi(y)|\le y^{1/2+\varepsilon/2}\) on \([Y,Y^K]\). For \(L'/L\): the box height \(Q=h_j\) has \(Y^{\varepsilon/6}\le z\le\log Q\le\log N_0+z+z'\le3z'\), and Corollary 2 (c) of [[tail-and-log-derivative]] (with \(a=3\), using \(\varepsilon<\tfrac1{52}\)) gives \(|\tfrac{L'}L(1,\chi)|\le4\log Y\le4\log y\). (P3) is the same argument with \(\xi'=\rho\), a real primitive character of conductor dividing \(8M\).

## Example

With the toy parameters of [[window-pair]], the first set has \(8\) primes, and for each \(q\) the second set has between \(2927\) and \(22{,}212\) primes, \(59{,}471\) window pairs in all. For three of them, \((19,43319)\), \((43,232318679)\) and \((139,485137799)\), and for a pair \((59,2091659496012996154685159)\) with other parameters (\(z=7\), \(z'=112\)), the truncated sums \(S_Z(y)\) (\(Z=10^7\)) of the three twisted characters of the case of \(\zeta\) were computed: on \(10^2\le y\le10^5\), the maximum of \(|S_Z(y)|/\sqrt{y\log y}\) lies between \(0.34\) and \(3.99\), the same order as for sums of random signs. These parameters are far outside the range of the theorem; the computation only shows the shape of the quantities. See [the computations](#/computations?at=aux-pairs).

## Role in this problem

(GP) is the input of the supply of hosts ([[supply-theorem]]): with \(M\) the conductor of \(\psi\), a good pair is taken at the scale of each window and used to build the host field ([[host-field-existence]]). The good pair gives the host conditions (E5), (E6) ([[host-conditions]]) and the boxes of the real characters ([[real-box-thin-scale]]).

The theorem has no hypotheses: the proof uses only the classical inputs listed in [[load-bearing-a-twisted-bounds]], and not (ZF), GRH, the \(\text{Ш}\) window bound or the host conditions. Among these inputs, the prime number theorem in progressions to large moduli is not in the literature in the exact form used here; its derivation and status are in [[dev-pnt-relative-error]]. In the Lean code the second stage holds for every \(q\) of \(P_1\) (not only the good ones) and is proved for the whole range \(z(\log Y)^2\le z'\le K^2z(\log Y)^2\) (with \(\tfrac65\varepsilon\) in place of \(\varepsilon\), to keep the eligibility conditions), while the definition of a window pair uses only \(z'=z(\log Y)^2\) {{status:code-review}}.

## Sources

- paper-adriazola-route Result 5, §8.9 Theorem 8.10, §8.10 Proposition 8.11 and Theorem 8.12, Corollary 8.13 (where (ii) reads \(401c_0K\log Y\), without the improvement to the constant \(4\)).
- paper-rubinstein-zeta §III.1, Theorem III.1.1 and Steps 6, 7 and the final verification of its proof.
- paper-jaswal-zenodo §3.8.
- alpoge-lean-archive: `Development/AutomorphicArithmetic/MeanSquareBounds/Stage1Succ.lean` (`stage1`); `Development/AutomorphicArithmetic/MeanSquareBounds/CharOf.lean` (`stage2`); `Development/AutomorphicArithmetic/MeanSquareBounds/PairShare.lean` (`pair_share`); `Development/AutomorphicArithmetic/MeanSquareBounds/PairExists.lean` (`pair_exists`); `Development/AutomorphicArithmetic/MeanSquareBounds/RowsOfMem.lean` (`rows_of_mem`); `Development/AutomorphicArithmetic/MeanSquareBounds/IndDrop.lean` (`ind_drop`); `Development/AutomorphicArithmetic/MeanSquareBounds/pairEx.lean` (`QH.pairEx`); `Development/AutomorphicArithmetic/MeanSquareBounds/PrimeSetTwoBounds.lean` (`GoodQ`, `GoodD`, `Rows`, `primePairSetFirst`, `primeSetTwoBounds`).
