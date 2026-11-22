# Hermitian lattices and the slope inequality

The upper bound in the gap bound comes from a slope argument in the style of Arakelov geometry. This chapter covers the lattice layer: Hermitian lattices over totally complex fields, their slopes and heights, and the slope inequalities proved in the development {{paper}}.

## Hermitian lattices

Let $K$ be totally complex, $n_K=[K:\mathbb Q]$, with $r=n_K/2$ complex infinite places. A $K$-vector space $V$ comes with a basis; a **frame** is a complex matrix $X_v$ at each infinite place, giving the norm $\lVert x\rVert_v=\lVert X_v^{-1}\mathrm{vec}_v(x)\rVert$, the matrix form of a Hermitian metric at each infinite place. After realising $V$ in $\bigoplus_v\mathbb C^\iota\cong\mathbb R^{2r\lvert\iota\rvert}$, an $O_K$-lattice $N$ has degree $-\log\mathrm{covol}$, and its slope is degree over rank {{paper}}.

The normalised slope is $\mu(N)=2\,\mathrm{slope}-\log2+\tfrac{\log\lvert d_K\rvert}{n_K}$; the reconstruction checked by hand that μ is exactly twice Bost's normalised Arakelov slope, and that the height $h(\varphi)=\tfrac1r\sum_v\log\lVert\varphi\rVert_v^2$ of a map is twice Bost's height, so every inequality below is the classical one multiplied by 2. The development itself does not state this identification {{paper}}.

## Facts proved in the development

- **Harder–Narasimhan theory**: degree is supermodular and rank modular; $\mu_{\max}$ is attained by a saturated sublattice; the HN step, the slope list is antitone and sums to the degree; a finite sum of sublattices with $\mu_{\min}\ge\theta$ has $\mu_{\min}\ge\theta$ {{paper}}.
- **Bost-type slope inequality**: for $K$ totally complex, $\varphi:V\to W$ $K$-linear and $A\subseteq V$ finitely generated with $\varphi(A)\neq0$,

$$\mu_{\min}(A)-h(\varphi)\le\mu_{\min}(\varphi(A)),\qquad \mu_{\min}(A)\le\mu_{\max}(B)+h(\varphi)\quad(B\supseteq\varphi(A)),$$

and $\mu_{\max}(A)\le\mu_{\max}(B)+h(\varphi)$ when $\varphi|_A$ is injective. Here $h(\varphi)$ is an average over the places, which is possible because the frame can be rescaled at each place separately {{paper}}.

- **Image height**: $A\cap\ker\varphi$ is saturated in $A$, and the height of $\varphi(A)$ is bounded by powers of the operator norms at the places times a quotient height. The main chain uses the slope inequality directly; the image height enters only through size inequalities derived from it {{paper}}.
- **Frame theorem**: for maps $B_i:V_i\to W$ sending full-rank lattices $N_i$ into a common target lattice, if the weighted $B_i^*B_i$ are close to the identity in Hilbert–Schmidt norm (frame deviation $\le e\le\tfrac14$) and a trace-ratio condition holds, then the average normalised slope of the sources minus the heights is bounded by μ of the target plus explicit errors. The proof starts with a Markov-type count and then uses the HN slope lists {{paper}}.

The reconstruction read the statements and the top-level structure of the proofs of the slope inequality, the image height and the frame theorem, and the rest at statement level only {{paper}}.

## Where it enters the argument

Of the eleven size hypotheses of the bookkeeping lemma ([III.6](#ch:III.6)), only the slope inequality (H9) is proved in this layer, from the frame theorem plus Hilbert–Schmidt inputs {{paper}}. The announcement lists the Bost slope inequality as one step; the code does prove it (the name Bost does not occur in the code) {{paper}}. The reconstruction also notes that free parameters not bound by the tie conditions mean the error in (H9) need only be of size $x^{O(\varepsilon)}n_Ta$, so the conclusion is not sensitive to the Arakelov input {{paper}}.
