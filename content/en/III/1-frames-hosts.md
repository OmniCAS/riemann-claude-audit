# Frames, hosts and the Fourier dictionary

Part III proves the window inequality

$$G_\Lambda(x)\le x^{1/2+(e_D+e_L+7)\varepsilon},$$

given two kinds of input at the scale $x$: host data (satisfying the host conditions (E1)–(E6)), and the gap bound (from the bookkeeping lemma, [III.6](#ch:III.6)). This chapter introduces the hosts and outlines the structure of the whole part {{paper}}.

## Four layers

| Layer | Content | Chapter |
|---|---|---|
| Hosts and Fourier dictionary | The Galois group of the host is identified with $E_0\times A$, $E_0=(\mathbb Z/2)^2$; inertia groups and Frobenius elements are read off from the Artin map on $(\mathbb Z/N)^\times$ | this chapter |
| Balance identity | $\mathrm{ASK}-\mathrm{MAIN}=\mathrm{De}$, a finite orthogonality identity | [III.2](#ch:III.2) |
| Character averaging | Averaging over $u_0\in A_0$, $t\in T$ and the lift index $j$ isolates $G_\Lambda$ | [III.3](#ch:III.3) |
| Gap bound and assembly | The top inequality turns the bookkeeping lemma into the gap bound; (E5) controls the bounded characters | [III.3](#ch:III.3), [III.6](#ch:III.6) |

The reconstruction considers all four layers fully formalised: every step is either a finite identity or a real-variable estimate with explicit constants {{paper}}.

## Frames and hosts

A **frame** consists of an integer $e\ge0$, a finite abelian group $A$, a surjection $h:A\to(\mathbb Z/2^{e+2})^\times/\{\pm1\}$ and an element $a_0$, with $h$ injective on $A_0=\langle a_0\rangle$; write $o=[A:A_0]$ {{paper}}.

A **host** is an abelian extension $E/\mathbb Q$ with Galois group $\{\pm1\}^2\times A$, ramified only above 2, the conductor of ψ and two auxiliary primes $q,d$; it comes with a CM field and a totally complex Galois field, and with a family of Hermitian lattices carrying heights and slopes ([III.5](#ch:III.5)) {{paper}}.

## The Fourier dictionary

For each character ψ of $E_0\times A$ the development defines a function $G^\Psi(\psi,y)$ combinatorially; the dictionary identifies it with $G_\chi(y)$ for the primitive Dirichlet character χ attached to ψ. The key point is that for all $n\ge1$ the value of ψ at $n$ equals the value of the primitive character χ at $n$: at $p\nmid N$ both sides are the image of Frobenius; at $p\mid N$ the primitive character is ramified at $p$ exactly when ψ is non-trivial on inertia {{paper}}. At the trivial character, $\tfrac{L'}{L}(1,1)$ is an arbitrary conventional value and enters only a harmless constant {{paper}}.

## Bounded characters

The $4o$ characters of the host that are trivial on $A_0$ are $\xi\,(\tfrac{\cdot}{q})^i(\tfrac{\cdot}{d})^j$ with $\xi\in\langle\psi\rangle$. The $o$ with $i=j=0$ are the characters kept by the level; the other $3o$ are genuine twists, the bounded characters. Host condition (E5) asks for $\lvert G_\chi(x)\rvert\le x^{1/2+\varepsilon}$ for them at the point $x$, a condition of GRH strength, supplied by the choice of the auxiliary prime pair ([III.4](#ch:III.4)) {{paper}}.

## Where the strength lies

Tracking sizes: $\mathrm{ASK}$ and $\mathrm{MAIN}$ are each of size about $a\log a$ with $a\approx xb$; the gap bound asks that the average over $m\approx x^{1/2}$ lifts and $t\in T$ satisfy

$$\frac1{\lvert T\rvert m}\sum_{t\in T}\sum_{j\le m}(\mathrm{ASK}-\mathrm{MAIN})\lesssim x^{1/2+O(\varepsilon)}\,b .$$

So the excess at inert primes must show a square-root saving against its main term; through $\mathrm{ASK}-\mathrm{MAIN}=\mathrm{De}$, that is the whole content of the window inequality. This part shows rigorously (granted the formal proof) that such a saving, together with (E5) and the size conditions, implies the window inequality, but it does not by itself make the saving more plausible {{paper}}. Whether the saving holds rests on three load-bearing points: square-root bounds for twists (A), the divisibility inequality and loss bounds (B), the identification hypothesis (C) {{not-verified}}.
