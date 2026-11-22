# The windowed Landau theorem

The core of Part II is a Landau-type theorem: for a positive combination of smoothed Chebyshev functions, a **one-sided** upper bound on a sequence of long enough windows already gives a zero-free region for the corresponding L-functions. The reconstruction calls this layer a complete and correct reduction to the window inequality, checked against the code line by line {{paper}}.

## The objects

Recall ([II.1](#ch:II.1), [II.2](#ch:II.2)):

$$G_\zeta(x)=\sum_{n\le x}\Lambda(n)\Bigl(\frac xn-1\Bigr)-x\log x+(1+\gamma)x,\qquad G_\chi(x)=\sum_{n\le x}\Lambda(n)\operatorname{Re}\chi(n)\Bigl(\frac xn-1\Bigr)+\operatorname{Re}\frac{L'}{L}(1,\chi)\,x .$$

For a primitive ψ of order $o$, the cyclotomic level gives

$$G_{\mathrm{cyc}\,\psi}=G_\zeta+\frac1{3o+1}\sum_{1\neq\xi\in\langle\psi\rangle_{\mathrm{prim}}}G_\xi .$$

Under GRH every term is $O(x^{1/2})$; the converse direction is the theorem of this chapter {{paper}}.

## The theorem

A set $S\subseteq\mathbb R$ **has windows of exponent λ** if for every $y$ there is $Y\ge y$ with $[Y,Y^\lambda]\subseteq S$.

**Windowed Landau theorem.** Let Λ be a level, $\lambda>1$ and $0<\theta<1$. If there are arbitrarily large $Y$ with $G_\Lambda(x)\le x^\theta$ for all $x\in[Y,Y^\lambda]$, then $L(s,\xi)\neq0$ for every $\xi\in K$ and every $\operatorname{Re}s>\theta$ {{paper}}.

## Why a one-sided bound suffices

The proof uses only three things {{paper}}:

1. the one-sided hypothesis $G_\Lambda\le x^\theta$ (through $\lvert g\rvert+g\le2g_+$);
2. the positivity of the weights;
3. the orders of zeros are non-negative: a zero of $L(s,\xi)$ of order $m\ge1$ at a real point $\beta\in(0,1)$ gives $-\tfrac{L'}{L}(s)/(s(s-1))$ a pole at β with positive residue $m/(\beta(1-\beta))$.

Positivity of the Dirichlet coefficients is not used. The idea is to look at the Mellin transform of $G_\Lambda$: by $\int_1^\infty(\tfrac yn-1)_+y^{-s-1}dy=\tfrac{n^{-s}}{s(s-1)}$ it is a weighted sum of $-\tfrac{L'}{L}$ divided by $s(s-1)$, with no pole at $s=1$. A zero with $\operatorname{Re}s>\theta$ gives the transform a nearest singularity to the right of θ; the one-sided bound on windows controls the Taylor coefficients, and Cauchy estimates then give a growth contradiction {{paper}}. The classical Landau theorem needs the bound for all large $x$ and uses monotone convergence; that step fails for windows, hence the switch to Taylor coefficients and Cauchy estimates {{paper}}.

## Structure of the proof

| Step | Content |
|---|---|
| Pointwise ⇒ integrated | $G\le Cy^\theta$ on windows gives an integrated window hypothesis, rewritten in the variable $u=\log y$ |
| Pole data | Pole data of the Laplace transform; real residues are positive |
| Core estimates | Taylor coefficients, the one-sided window inequality, tails, the key bound |
| Contradiction | Location of poles, nearest singularity, Cauchy bounds, growth contradiction |
| Assembly | First for pole data, then for character families, then for levels |

The reconstruction gives a complete proof of each step {{paper}}.

## Two remarks

- The development also states an "oscillation form" (a zero ⇒ every large window contains a point with $G_\Lambda(y)>y^\theta$), but it is never proved and never used; the contrapositive form above is the one used. This is harmless {{paper}}.
- An older, non-windowed criterion is in the development too, with Landau's monotone-convergence argument, but it is not on the main path {{paper}}.

Where the windows come from, and where the inequality on them comes from, is the subject of Parts IV–V and Part III; the reduction itself is in [II.4](#ch:II.4).
