# The statement (V)

The Ш window bound (V) is the arithmetic input the families need: it controls the Tate–Shafarevich term that appears in a link condition, and it produces hosts at every scale ([IV.4](#ch:IV.4)). According to the announcement it is a new result, corresponding to "a significant weakening of Vandiver" {{paper}}.

## The statement

Fix a primitive character ψ and $0<\varepsilon<\tfrac1{52}$. For every large scale $X$ and every pair of auxiliary primes $(q,d)$ with the prescribed congruences and sizes ($\log q$ and $\log d$ governed by $X^{\varepsilon/(5J)}$), there is a window $[Y,Y^2]\subset[X^{1/J},X]$ such that every $x$ in it satisfies the following. Let $E$ be the abelian (in fact CM) field cut out of a cyclotomic field by

$$a\equiv\pm1\pmod{2^{e+2}},\qquad \psi(a)=1,\qquad \Bigl(\frac aq\Bigr)=\Bigl(\frac ad\Bigr)=1,\qquad 2^e\asymp x^{2+8\varepsilon}.$$

Then for every prime ℓ and every $1\le e'<t=\lfloor x^{401}\rfloor$ the group $\text{Ш}^1(G_{E,S_\ell},\mathbb Q_\ell/\mathbb Z_\ell(-e'))$ is finite, and

$$\sum_\ell\log\ell\sum_{1\le e'<t}\operatorname{len}_{\mathbb Z_\ell}\text{Ш}^1\bigl(G_{E,S_\ell},\mathbb Q_\ell/\mathbb Z_\ell(-e')\bigr)\le\sqrt{\exp(x^\varepsilon)}=\exp\bigl(\tfrac12x^\varepsilon\bigr).$$

The left-hand side is $\log\prod_{\ell,e'}\#\text{Ш}^1$ {{paper}}. Note that the bound is an exponential in $x^\varepsilon$: the reconstruction points out that a companion overview misstates it as $\tfrac12x^\varepsilon$, off by an exponential {{paper}}.

## Structure of the proof

(V) holds given the weak local–global statement (LG), the isobaric base change statement (BC) and the literature inputs of Part VII; (LG) is used twice {{paper}}. The proof has four layers:

| Layer | Content | Chapter |
|---|---|---|
| Splitting by ℓ and by sign | $E$ is CM; for odd ℓ complex conjugation splits $\text{Ш}^1$ into plus and minus parts; the sum splits into $\ell=2$, odd minus parts and odd plus parts | [V.2](#ch:V.2) |
| Minus parts | A bound polynomial in $([E:\mathbb Q],t,\operatorname{cond}E)$, from Stickelberger-type annihilation and eigenspace bounds by generalised Bernoulli numbers | [V.3](#ch:V.3) |
| Plus parts (Vandiver type) | Reduced to Selmer groups of even characters over $\mathbb Q$, bounded case by case by counting statements | [V.4](#ch:V.4) |
| $\ell=2$, bad primes, windows | Iwasawa theory along the cyclotomic $\mathbb Z_\ell$-tower (μ = 0), and a pigeonhole argument choosing a window that avoids the exceptional twists | [V.5](#ch:V.5) |

There is also an effective finiteness bound obtained from Borel's theorem ([V.6](#ch:V.6)). The reconstruction traces the reduction from (V) to the counting statements completely: the sign splitting, the character decomposition, the case analysis, the window lemma and all quantitative parameters {{paper}}. The proofs of the deep inputs (the automorphy-lifting and Euler-system arguments behind (CI), (CII), (CIII) and (CV), the effective finiteness from Borel's theorem, the formal proof of Ferrero–Washington, the Gauss-sum argument behind the eigenspace bound) were not traced {{not-verified}}.

## Load-bearing point (D)

The fourth load-bearing point is the plus part. It rests on residually reducible automorphy lifting theorems for $U(3)$ over $K^*$ and for $\mathrm{GSp}_4$, with constants uniform and polynomial in e and ℓ; it also uses a formalised Ferrero–Washington theorem and the uniformity in $(q,d)$ of a constant $R_0(M)$ of the cyclotomic tower — if that constant depended on $q,d$, the parameter $J$ would depend on $X$ and (V) would not follow {{not-verified}}.
