# The auxiliary prime pair and square-root bounds for twists

This is the first load-bearing point (A). The host conditions ask for bounds of GRH strength for a family of twisted characters on a long range; the development does not prove them for given $q,d$, it **chooses** $q,d$ {{paper}}.

## What is required

For ξ modulo $M=N_\psi$ and $(i,j)\in\{0,1\}^2\setminus\{(0,0)\}$ the twists are $\chi=\xi\,(\tfrac{\cdot}{q})^i(\tfrac{\cdot}{d})^j$. The required bounds are

$$\lvert G_\chi(y)\rvert\le y^{1/2+\varepsilon/2},\qquad \Bigl\lvert\frac{L'}{L}(1,\chi)\Bigr\rvert\le4\log y\qquad(y\in[Y,Y^A]),$$

where $G_\chi(y)=\sum_{n\le y}\Lambda(n)\chi(n)(\tfrac yn-1)+y\tfrac{L'}{L}(1,\chi)$ {{paper}}.

## Window pairs and good pairs

A **window pair** $(q,d)$: $q\equiv3\pmod 8$ with $\tfrac12Y^{\varepsilon/5}<\log q\le Y^{\varepsilon/5}$; $d\equiv7\pmod{16}$ with $\log d\asymp Y^{\varepsilon/5}\log^2Y$; $q\mid d+1$, and every odd prime $p\le Y^{\varepsilon/5}$ divides $d+1$. A **good pair** asks in addition for the square-root bounds above, and for zero-free boxes: for the twists of the relevant real primitive characters, $L(s,\chi)\neq0$ for $\operatorname{Re}s>1-\tfrac1{400}$ and $\lvert\operatorname{Im}s\rvert$ up to a height comparable with the conductor {{paper}}.

**Theorem (good pairs exist).** For every $M>0$, $0<\varepsilon<\tfrac1{52}$ and $A\ge1$ there is $Y_1$ such that every $Y\ge Y_1$ admits a good pair for $(M,\varepsilon,Y,Y^A)$; in fact at most half of the candidates in the prescribed ranges and residue classes are bad. The theorem has no hypotheses {{paper}}.

## Why it is not circular

The primes are enormous: $\log q\asymp Y^{\varepsilon/5}$, so $y\le Y^A$ is only polylogarithmic in the conductor. The argument takes a mean square over the family of quadratic twists, plus a crude zero-density estimate near $\operatorname{Re}s=1$, to show that most candidates are good; it uses no information about the zeros of the specific characters being bounded, and ψ enters only through its conductor $M$ {{paper}}. The classical inputs are: the de la Vallée Poussin zero-free region with Landau–Page, Siegel's theorem in a weak form only, a Gallagher-type prime number theorem in progressions with an exceptional-zero main term, and a zero-density estimate obtained from a mollifier and a duality inequality. The proof does not use (ZF), (ZF∗), RH, the Ш window bound (V) or any literature input {{paper}}.

## Why it is still load-bearing

- The tail term $y\tfrac{L'}{L}(1,\chi)$ forces a strong tail estimate for $\sum_{n>y}\Lambda(n)\chi(n)/n$, controlled by the zero-free boxes; this is exactly where an unconditional statement on average becomes a pointwise statement for **one** chosen pair {{paper}}.
- The formal proofs of the three analytic inputs (the prime number theorem in progressions with Deuring–Heilbronn, Landau–Page across moduli, zero density in boxes) were not traced {{not-verified}}.
- The constant 4 comes from $1000\cdot\tfrac\varepsilon5<4$ and is coupled to $\varepsilon<\tfrac1{52}$; a genuine but harmless coupling {{paper}}.

The result is used at the single point $y=x$ for host condition (E5); large $y$ are handled separately by the real box condition and the thin-scale bound. The reconstruction found no host condition that needs square-root cancellation in the intermediate range $y\in(Y^A,e^{x^{\varepsilon/3}})$; whether the window argument really needs nothing there is left to Parts II and III to check {{not-verified}}.
