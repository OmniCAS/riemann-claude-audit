# Smoothed Chebyshev functions and Mellin transforms

The argument uses the smoothed Chebyshev functions $G_\zeta(x)=\sum_{n\le x}\Lambda(n)(\tfrac{x}{n}-1)-x\log x+(1+\gamma)x$ and $G_\chi(x)=\sum_{n\le x}\Lambda(n)\operatorname{Re}\chi(n)(\tfrac{x}{n}-1)+\operatorname{Re}\tfrac{L'}{L}(1,\chi)\,x$. The development has three copies of these functions, and the reconstruction proves that they agree where they are used. The key computation is the Mellin identity $\int_1^\infty(\tfrac{y}{n}-1)_+y^{-s-1}\,dy=\tfrac{n^{-s}}{s(s-1)}$: the subtracted terms cancel exactly the double pole at $s=1$, so under GRH $G_\chi(x)=O(x^{1/2})$. The development proves no explicit formula, only this Mellin identity {{paper}}.

## Planned sections

- Definitions and the agreement of the three copies
- The Mellin transforms and the justification of termwise integration
- Why the normalisation cancels the pole (heuristic)
- The crude growth bound $O(y^2)$ and conjugation
