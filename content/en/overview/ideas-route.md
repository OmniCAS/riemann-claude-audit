The 2026 proof route comes down to a few central ideas. Under each idea are links to the chapters that treat it in detail.

## A one-sided bound is enough

The windowed Landau criterion ([[windowed-landau-criterion]]) turns the question about zeros into an upper bound for a sum over primes: if the smoothed prime sum \(G_\Lambda(x)\) satisfies \(G_\Lambda(x)\le x^{\theta}\) on a sequence of long enough “windows” \([Y,Y^\lambda]\), then the corresponding L-functions have no zeros in \(\operatorname{Re}s>\theta\). To prove the Riemann Hypothesis it suffices to prove, for every \(\varepsilon>0\), an upper bound with exponent \(\tfrac12+\varepsilon\) on windows. An upper bound, and only on windows, suffices because the residue at a real zero automatically has the right sign ([[positive-residue-real-zeros]]). This step uses only classical complex analysis; the full proof of the criterion is on the page [[windowed-landau-criterion]].

## Divisibility against size

Where does the upper bound come from? The route's answer resembles the proof of Chebyshev's estimate \(\operatorname{lcm}(1,\dots,n)\ge2^n\) ([[chebyshev-erdos-divisibility]]): a non-zero quantity divisible by a high prime power must be large in absolute value; if an analytic bound says it is not large, the two together constrain the primes. The route carries this idea over to lattices: it builds a sequence of integral lattices, bounds their “degree” from below by divisibility and from above by analytic estimates, and the prime sum \(G_\Lambda\) appears in the difference ([[balance-identity]]).

## A chain of theta lifts in place of multiplicity

Over a finite field, Stepanov's auxiliary polynomial has multiplicity \(M\approx\sqrt q\) at every rational point. The integers have no Frobenius; the route uses instead a chain of iterated theta lifts ([[iterated-theta-lifts]], [[iterated-lifts-multiplicity-idea]]): each lift adds one order of divisibility at the inert primes and plays the role of one more order of multiplicity. The length \(m\) of the chain plays the role of \(M\).

## Zeros against poles: Bost's slope inequality

The argument over finite fields ends with “the number of zeros of the auxiliary polynomial does not exceed its degree”. The corresponding tool over the integers is Bost's slope inequality ([[bost-slope-inequality]], [[bost-slope-idea]]): for an injective map of integral lattices, the slope of the source is at most the slope of the image plus the height of the map. The positive degree coming from divisibility plays the part of the zeros, the height coming from analytic estimates the part of the poles, and the inequality says the former is controlled by the latter.

## The balance gives one half

Every lift has a cost, and the one-off cost at the two ends of the chain is spread over \(m\) steps. The two errors \(x/m\) and \(m\cdot(\text{cost per step})\) balance at \(m\approx\sqrt x\); when each step costs only \(x^{O(\varepsilon)}\), the result is exactly \(x^{1/2+O(\varepsilon)}\), the exponent the window inequality needs ([[three-error-shapes]]); with a cost \(x^{1/3}\) per step the same balance gives only \(\tfrac23\). This parallels the balance \(M\approx\sqrt q\) over finite fields exactly; the numbers are in [the computations](#/computations?at=error-shapes).

These are the central ideas of this proof route. The criterion of the first step has a full proof; the mathematics of the other steps has not been reviewed by people, and their status along the route is shown in the page headers of the chapters and in [the state of verification](#/book/ap-status).

## Sources

- The windowed criterion and the five steps of the route: main-line paper paper-adriazola-route §1–§2.
- Divisibility against size, the chain of theta lifts and the slope inequality: paper-adriazola-route §3–§4; Bost 1996; Chebyshev 1852.
- The balance of errors: paper-adriazola-route §4.1, §7.4.
