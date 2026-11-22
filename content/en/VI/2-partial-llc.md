# Partial local Langlands (LLC⁻)

## The statement

At every finite place $w$ of every number field there is a map $\mathrm{rc}$ from irreducible smooth representations of $\mathrm{GL}_n(E_w)$ to Frobenius-semisimple Weil–Deligne representations obeying the laws (R1)–(R8). The laws pin $\mathrm{rc}$ down only on the "good" representations; on the other cuspidal representations the constructed $\mathrm{rc}$ takes deliberately chosen placeholder values {{paper}}.

## Good representations

An irreducible cuspidal $y$ is **good** if it is a representation of $\mathrm{GL}_1(F)$ (a character of $F^\times$), or if $F\simeq\mathbb Q_p$ and $y\simeq y_0\otimes\chi\circ\det$ with $y_0$ of depth zero and χ smooth. An irreducible representation is good if its cuspidal support consists of good cuspidals {{paper}}. So:

- if $F\not\simeq\mathbb Q_p$ (ramified or of residue degree > 1), the good representations are exactly those whose cuspidal support consists of characters, the subquotients of principal series;
- if $F\simeq\mathbb Q_p$, they are those whose cuspidal support consists of arbitrary twists of depth-zero cuspidals.

Over $F\not\simeq\mathbb Q_p$, every cuspidal representation of dimension at least 2 is assigned a placeholder (a fixed wild parameter $J_n$, twisted) {{paper}}.

## The placeholders are inert

The key check is that the placeholder values never activate any condition of (LG). If a clause of (LG) other than "dimension" is activated — the parameter is a sum of characters with $N=0$, or $F\simeq\mathbb Q_p$ and the parameter is tame, satisfies (Sq) and has $N=0$ — then the representation is good, so $\mathrm{rc}$ is the genuine local Langlands correspondence $\mathrm{rec}$ {{paper}}. The proof writes the parameter, by (R3), as a sum over the cuspidal support; $N=0$ forces all segments to have length 1; in the case of a sum of characters, (R1) makes every cuspidal of the support a character; the tame case holds directly for the constructed $\mathrm{rc}$, and for a general $\mathrm{rc}$ by the injectivity law (R7) and the surjectivity of the depth-zero correspondence {{paper}}. That last point uses "every tame irreducible representation of $W_{\mathbb Q_p}$ is attained by the constructed depth-zero map", which is classical but which the reconstruction did not locate as a lemma in the development; for (LG) as proved it is irrelevant, since that statement quantifies over all $\mathrm{rc}$ {{paper}}.

## A caution for consumers

Consumers may rely on $\mathrm{rc}$ only through the laws (R1)–(R8); it agrees with the local Langlands correspondence only on good representations {{paper}}. The inputs named after the local converse theorem, depth-zero induction, Brauer's theorem, Chevalley's unit theorem and the Langlands classification are taken as hypotheses and then discarded by the combining lemma that produces this statement, so they do not actually enter the local Langlands statement used here ([VII.3](#ch:VII.3)) {{paper}}.
