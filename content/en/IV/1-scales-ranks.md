# Scales, ranks and the chain length m ≍ √x

The machinery of Parts II and III acts on a **family** of data: for every scale $x$ in an unbounded set of "windows", a non-empty set of lattice data $D(x,i)$, each carrying a host abelian extension, a chain of Hermitian lattices and a large number of numerical parameters. Part IV is about the existence of such families; the iterated theta lift of the announcement appears here as a "column chain" of length $m\asymp\sqrt x$ {{paper}}.

## The main theorem of this part

**Theorem (families with tied chains exist).** Assume (i) Green's parametrisation of the irreducible cuspidal characters of $\mathrm{GL}_d(\mathbb F_q)$, (ii) the Ш window bound (V), (iii) an element of the master hypothesis list $H$ (constructed from the theta-correspondence inputs and the partial local Langlands statement). Then for every primitive character ψ there are constants $e_D,e_L,\varepsilon_1>0$ such that every $0<\varepsilon<\varepsilon_1$ admits a family $F$ with windows of exponent $3/2$, the host conditions for the cyclotomic level of ψ (constant 4), and the tied-chain condition (TC) at every large window point. By Parts II and III, $L(s,\chi)\neq0$ for every primitive χ and $\operatorname{Re}s>\tfrac12$ {{paper}}.

The reconstruction traces the logical skeleton of this derivation completely, down to the construction of an element of $H$, and the construction itself only partly {{paper}}. The full path from the theta-lift inputs to "the family class is non-empty at every scale" was not followed through {{not-verified}}.

## Scales

A scale is a triple $s=(x,\varepsilon,J)$ with $x>1$, $0<\varepsilon<\tfrac1{52}$, $J\ge1$. Attached to it are $L=x^\varepsilon$, $b=e^L$, $a=xb$, $X'=\exp(x^{\varepsilon/3})$, $b'=a/X'$, $\delta_1=x^{-\varepsilon/8}$ and others; $a$ enters the main term $\mathrm{MAIN}=a(\log a-1-\gamma+\cdots)$ of Part III {{paper}}.

## Ranks and chain length

The integer parameters of a point are packed into a rank vector: besides the frame (an abelian group $A$ of order $n$) it has integers $k,m,t$ with $k,m$ even, $t$ odd, $m+3\le k$, $k+m+4\le t$, $m\le2n\le k$ and more. The derived ranks include $N(j)=k+j(t+1)$, growing by $t+1$ at each step {{paper}}. Ranks and scale are tied by the relation (RV):

$$x^{2+8\varepsilon}\le n\le2x^{2+8\varepsilon},\qquad \sqrt{x\delta_1}\le m\le2\sqrt{x\delta_1},\qquad x^{9/2+10\varepsilon}\le k\le2x^{9/2+10\varepsilon}.$$

Since $\delta_1=x^{-\varepsilon/8}$, the chain length is $m\asymp x^{1/2-\varepsilon/16}$. This is the formal version of the announcement's "take $m$ like $\sqrt X$", with $X$ the scale $x$ at which Part II bounds $G_\Lambda$ {{paper}}.

## Numerical profile of a point

| Quantity | Size (constants and $x^{O(\varepsilon)}$ suppressed) | Source |
|---|---|---|
| Frame order $n$, $f=2n$ | $x^{2+8\varepsilon}$ | (RV) |
| Chain length $m$ | $x^{1/2-\varepsilon/16}$ | (RV) |
| Base rank $k$ | $x^{9/2+10\varepsilon}$ | (RV) |
| Step $t+1$ | $t\ge k+m+4$, eventually $t\le x^{400}$ | rank vector; supply of hosts |
| $a$, $b$ | $x e^{x^\varepsilon}$, $e^{x^\varepsilon}$ | scale |

The exponent $9/2$ of $k$ comes from injecting the words into $\{0,1\}^{k-2}$: $k-2\ge\log_2\lvert W\rvert$, and both sides are $x^{9/2+O(\varepsilon)}$ {{paper}}.

## Reading the iterated lift

$N(0)=k<N(1)<\cdots<N(m)$ grows by $t+1$ at each step; in the reconstruction's reading the exponents $s_j$ of step $j$ are the twists $\mu_j[t]$ of the announcement's chain $\pi\mapsto\pi\boxplus\mu_j[t]$: from a unitary group of rank $N(j-1)$ to rank $N(j)$, adjoining a $(t+1)$-dimensional Speh-type block. The development does not use this vocabulary; this is interpretation {{paper}}. The column chain is defined in [IV.2](#ch:IV.2).
