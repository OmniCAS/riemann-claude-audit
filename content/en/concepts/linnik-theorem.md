## Statement

A uniform prime number theorem guarantees that each invertible class eventually contains a prime. Asking only for the first prime gives a more direct result for large moduli. For \(q\ge2\) and \(\gcd(a,q)=1\), let \(p(q,a)\) be the least prime congruent to \(a\bmod q\). There are effective absolute constants \(C,L>0\) such that
\[
p(q,a)\le Cq^L.
\]
This is the **least prime theorem for arithmetic progressions**. The same exponent works for all moduli and invertible classes. For a fixed modulus the infinitude theorem from earlier in the chapter already gives existence.

## Proof

Start with a nonnegative smooth weight on primes in an interval of scale \(x=q^L\). Orthogonality gives the main term and the explicit formula expresses the remainder as a sum over zeros. Smoothing damps the terms at large heights. For lower zeros, counting them one function at a time costs logarithmic powers, which cannot be made arbitrarily small when \(x\) is a fixed power of the modulus. The requisite tool is a [[log-free-zero-density|log-free density estimate]]. It bounds the number of zeros near the right edge by a power of the conductor and height, with the exponent proportional to the distance of the zeros from \(1\). The factor \(x^{\beta-1}\) then outweighs that power.

Without an exceptional zero, the resulting bounds make the weighted main term dominate for sufficiently large \(L\). With an exception, the hardest classes are those on which its character is \(1\). The subtraction can then cancel almost all the original main term. The unsmoothed analogue is \(x-x^{\beta_E}/\beta_E\). The proof uses both [[deuring-heilbronn|zero repulsion]] and a weaker effective lower bound for the real zero gap. Repulsion controls the remaining zeros relative to the reduced main term. The effective gap ensures that term still dominates contributions such as the higher prime powers. Choosing a sufficiently large absolute \(L\) gives a positive prime weight and hence a prime. The attainable exponent depends on the strength of the density and repulsion estimates.

Under GRH one can compare the two terms directly. Take \(x=Dq^2(\log(2q))^4\), with \(D\) a sufficiently large absolute constant. The main term is at least \(x/q\), while the uniform error and the contribution of the higher prime powers are bounded by a constant times \(\sqrt x\log^2 x\). Increasing \(D\) makes the weight on the primes themselves positive. This comparison explains why the conditional exponent comes from a square-root error. The unconditional argument has to treat zeros at different positions separately.

## Examples

For \(q=12\) the invertible classes are \(1,5,7,11\), and their least primes are \(13,5,7,11\), respectively. In the last three classes the least positive representative is prime. In the class \(1\), the sole positive representative below \(13\) is \(1\). The maximum of the four least primes is \(13\). Here \(\varphi(12)=4\), and the theorem gives a bound of the form \(C12^L\) whose purpose is to apply uniformly as the modulus changes.

Enumeration gives the maximum exactly for this modulus. The exponent in the theorem controls all moduli simultaneously.

## Role in this problem

The [[pnt-arithmetic-progressions|conditional error under GRH]] also gives a polynomial bound for the least prime and yields an exponent close to \(2\). The unconditional theorem gives control of the first prime while an exceptional zero remains possible. The [part on host fields and auxiliary primes](#/book/part-host) in the proof route needs many candidates in a specified interval and therefore uses a [[gallagher-pnt-progressions|relative prime count]]. The density and repulsion ideas behind existence also enter that estimate.

## Sources

Linnik 1944 (*On the least prime in an arithmetic progression*). For the density estimates, smoothing, and comparison with the exceptional term in the full proof, see Iwaniec–Kowalski 2004.
