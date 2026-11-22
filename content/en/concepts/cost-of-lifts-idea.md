## Content

**Step 14 of the announcement (11-15).** This step says: a precise computation of the “cost” of each lift shows that a priori one would stop at \(\tfrac23\); hence the attempts to get a main term and transfer the constant to a function field, or to kill it by twisting; and the need for some kind of “division” {{status:unverified}}.

**What “\(\tfrac23\)” refers to.** The [[windowed-landau-criterion|windowed Landau criterion]] turns a one-sided upper bound \(G_\Lambda(x)\le x^\theta\) on windows into the absence of zeros on \(\operatorname{Re}s>\theta\). “Stopping at \(\tfrac23\)” means being able to prove the window inequality only for \(\theta=\tfrac23+\varepsilon\), and hence obtaining only that the L-functions involved have no zeros on \(\operatorname{Re}s>\tfrac23\). For comparison (a classical fact): no zero-free half-plane \(\operatorname{Re}s>\sigma_0\) with \(\sigma_0<1\) is known for \(\zeta\) at present; the known zero-free regions shrink towards the line \(\operatorname{Re}s=1\) as \(|t|\to\infty\). So even \(\tfrac23\) would go far beyond what is known.

**The arithmetic of two reconstructions.** This step has no direct counterpart in the code; two reconstructions each give an arithmetic that explains it:

- *Main-line paper §4.1.* The error for one sample given by the accounting is \(x\ell/m+mx^{c\varepsilon}\) (plus a negligible term). If each lift cost \(x^\delta\) instead of \(x^{c\varepsilon}\), the error would be \(x/m+mx^\delta\), balanced at \(m=x^{(1-\delta)/2}\) with size \(x^{(1+\delta)/2}\); for \(\delta=\tfrac13\) this is \(\tfrac23\). The manuscript says explicitly that this is its own arithmetic and that it did not find the corresponding statement in the archive {{status:unverified}}.
- *Zeta-case guide §I.8.* If after normalisation the second error were \(m^2\) instead of \(m\), the error \(x/m+m^2\) would balance at \(m\approx x^{1/3}\), giving \(\tfrac23\); the guide says that the same analytic argument would then give only that \(\zeta\) has no zeros on \(\operatorname{Re}s>\tfrac23\), provided the corresponding inequality could be proved with the other errors below \(x^{2/3+\varepsilon}\) {{status:unverified}}.

The code-map guide marks this step “by role”: the step's role is played by the point-sum bound `StepThmBG`, which contains a factor \(b\,C_B\,m^5f\); neither the \(\tfrac23\) nor the transfer to a function field was found {{status:unverified}}.

**“Getting a main term”.** Our reading is that to get past \(\tfrac23\) the main terms on the side of the sum over primes and on the side of the lattices must cancel exactly, leaving only errors. The final accounting does exactly this: Proposition 4.2 of the main-line paper is the identity \(\sum_{n\le a/w}\Lambda(n)(a/n-w)=a\bigl(\log\tfrac aw-1-\gamma\bigr)+w\,G(a/w)\), and substituted into the conclusion of the accounting it makes the main terms cancel completely, leaving a sampled sum of \(G\) {{status:paper}}. For the announcement's “transferring the constant to a function field” we have found no reliable explanation, and the code-map guide found no counterpart {{status:unverified}}.

**“Twisting” and “division”.** Twisting by Hecke characters removes part of the denominators; the part that cannot be removed is controlled by the lengths of Tate–Shafarevich groups, which is the origin of step 17 and the \(\text{Ш}\) window bound ([[vandiver-weakening-idea]]). The development has a group of conditions called the “division package” ([[division-package]]); whether it is what the announcement means by “division”, no reconstruction confirms {{status:unverified}}.

## Intuition

**The cost decides the exponent.** Let the error for one sample be “the boundary cost spread over the chain” plus “the accumulated cost per step”:
\[
E(m)=\frac xm+m^{a}x^{\delta}\qquad(a>0,\ \delta\ge0).
\]
The optimal chain length is \(m\asymp x^{(1-\delta)/(1+a)}\) and the minimal error \(E\asymp x^{(a+\delta)/(1+a)}\). Hence:

- \(a=1\), \(\delta=0\): exponent \(\tfrac12\), the balance in the development (\(\delta\) is only \(O(\varepsilon)\));
- \(a=1\), \(\delta=\tfrac13\): exponent \(\tfrac23\), the main-line paper's model;
- \(a=2\), \(\delta=0\): exponent \(\tfrac23\), the zeta-case guide's model.

The two models come from different places but give the same optimal chain length \(m\asymp x^{1/3}\). To get \(\tfrac12\), the cost of each lift has to be both \(x^{O(\varepsilon)}\) and independent of the chain length. This is the meaning of “a precise computation of the cost of each lift”: the precision of the comparison of lattices decides the final exponent, and every term of the accounting has to be of the right order ([[three-error-shapes]], [[engine-square-root-saving]]).

## Examples

**Numbers.** Take \(x=10^{12}\):

| Model | Optimal \(m\) | Minimal error | Compare |
|---|---|---|---|
| \(x/m+m\) | \(10^6\) | \(2\times10^6\) | \(x^{1/2}=10^6\) |
| \(x/m+mx^{0.01}\) | \(8.7\times10^5\) | \(2.3\times10^6\) | \(x^{0.505}=1.15\times10^6\) |
| \(x/m+mx^{1/3}\) | \(10^4\) | \(2\times10^8\) | \(x^{2/3}=10^8\) |
| \(x/m+m^2\) | \((x/2)^{1/3}\approx7.9\times10^3\) | \(1.9\times10^8\) | \(x^{2/3}=10^8\) |

The second row shows that a small cost like \(x^{c\varepsilon}\) raises the exponent only by \(O(\varepsilon)\), which the criterion absorbs by letting \(\varepsilon\to0\); the costs of the last two rows change the exponent itself.

**What \(\tfrac23\) would mean for the primes.** For \(\zeta\), no zeros on \(\operatorname{Re}s>\tfrac23\) is equivalent to \(\psi(x)-x=O(x^{2/3+\varepsilon})\) for every \(\varepsilon>0\). The known unconditional result is only \(\psi(x)-x=O\bigl(x\exp(-c(\log x)^{3/5}(\log\log x)^{-1/5})\bigr)\), weaker than any \(x^{1-\delta}\).

## Role in this problem

This step shows why the accounting of Part III is decisive: the chain length, the budget per step and the cost at the two ends of the chain must all be controlled at the right order for the exponent to be \(\tfrac12\) ([[iterated-lifts-multiplicity-idea]], [[seven-inequalities]]). The archimedean size in Part V and the control of denominators in Part VI both serve to keep the cost of each lift at \(x^{O(\varepsilon)}\): the loss of integrality of each lift at the twisted places is controlled by the \(\text{Ш}\) window bound (the \(V\le\sqrt b\) of interface statement R4), and the height of each lift by the CM period and the covolume bound. If any of these quantities grew by one more factor of \(m\) with the chain length, or by an extra \(x^{\delta}\), the exponent would move away from \(\tfrac12\). The interface statement R3 of the main-line paper confines the chain length to \(x^{1/2-\varepsilon}\le m\le x^{1/2+\varepsilon/2}\) ([[number-of-lifts-scrutiny]]), and this narrow window itself records the requirement that the cost be \(x^{O(\varepsilon)}\) {{status:unverified}}.

## Common pitfalls

- **Thinking the \(\tfrac23\) is in the code.** It appears only in the announcement; the two reconstructions give their own explanatory arithmetic.
- **Thinking an argument stopping at \(\tfrac23\) would be worthless.** It would still give a zero-free half-plane far beyond the known results.
- **Thinking a longer chain gets past \(\tfrac23\).** In the model \(x/m+m^2\), a chain longer than \(x^{1/3}\) only makes the error larger; getting past \(\tfrac23\) requires lowering the order of the cost per step, not adding steps.
- **Thinking the two models are the same thing.** In one the cost per step is larger, in the other the cost accumulates quadratically with the chain length; they happen to give the same exponent at the same chain length.

## Sources

- Announcement (alpoge-remark), p. 4, timeline steps 14 and 17.
- Main-line paper (paper-adriazola-route) §4.1 (the error shapes after Proposition 4.1 and the arithmetic of \(\tfrac23\); Proposition 4.2).
- Zeta-case guide (paper-rubinstein-zeta) §I.8 (the model with error \(x/m+m^2\)), §I.9 (step 14).
- Code-map guide (paper-jaswal-zenodo) §7 Table 3, step 14 (`StepThmBG`).
- Davenport 2000, Montgomery–Vaughan 2007: zero-free regions and the error term of the prime number theorem; the equivalence of no zeros on \(\operatorname{Re}s>\sigma_0\) with \(\psi(x)-x=O(x^{\sigma_0+\varepsilon})\).
