# Map of the proof

Read from the final theorems downwards, the formal proof is a chain of reductions. Each step reduces what the step above needs to more concrete inputs; the figure lists them from top to bottom, and the arrows point from inputs to what they prove. Each block stands for a part and is coloured by the weakest status among its chapters; the small squares inside are its chapters, and they are links.

{{map}}

## The five-step reduction

| Step | Content | Status |
|---|---|---|
| 1 Endgame (Part I) | RH and GRH reduce to: $L(s,\chi)\neq0$ on $\operatorname{Re}s>\tfrac12$ for every Dirichlet character | {{status:endgame}} |
| 2 Windowed Landau criterion (Part II) | It suffices to have a one-sided bound $G_\Lambda(x)\le x^{1/2+O(\varepsilon)}$ on infinitely many windows $[Y,Y^{3/2}]$ | {{paper}} |
| 3 Arithmetic engine (Part III) | Host fields, the balance identity, character averaging and slope inequalities reduce the window inequality to a gap bound; an auxiliary prime pair $(q,d)$ is used | {{not-verified}} |
| 4 Families (Part IV) | Families of data satisfying a long list of "tie" conditions are built with the theta correspondence; the iterated lift has chain length $m\asymp\sqrt{x}$ | {{not-verified}} |
| 5 Arithmetic inputs (Parts V to VII) | The Ш window bound, Galois representations, partial local Langlands, base change and 185 formalised theorems from the literature | {{not-verified}} |

The status of step 1 refers to its formal derivation in Lean (our comparator check); the mathematics of the other steps has not been checked by us, and their correctness in the sense of the kernel rests only on the third-party checks of the whole development {{third-party}}.

## What the figure simplifies

The linear order is a simplification. The auxiliary prime pair ([III.4](#ch:III.4)) supplies square-root bounds for twisted characters to the host conditions; the Ш window bound (Part V) enters the families twice, once to produce hosts at every scale and once to control the Ш term of a link condition; the formalised literature (Part VII) feeds Parts IV, V and VI at once {{paper}}.
