## Why subtract before trying to read an extra digit?

Suppose you receive the exact value of a number, but the auxiliary data used to verify it already disclose every digit. How much can a further copy add? [Section 13 opens](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6878-L6929) with a warning. Even when every multiplicity test passes, the excess \(e(T)\) per output can be zero. The geometric lower bound must overcome precisely this difficulty.

Fix the field \(K\) of degree \(d\) and a sufficiently large, completely split prime \(q\) as in the [proof overview](#/openai/proof). Choose a principal prime \((\alpha)\) above \(q\). Since this prime is unramified and has residue degree one, the natural map
\[
\mathbb Z/q^j\mathbb Z \longrightarrow \mathcal O_K/(\alpha^j)
\]
is an isomorphism. Indeed, \((\alpha^j)\cap\mathbb Z=q^j\mathbb Z\) gives injectivity and both sides have \(q^j\) elements. This lets us work one digit at a time. Choose a generator \(\beta_j\) of \((\alpha^j)\) whose absolute value in every embedding is comparable to \(q^{j/d}\). Divisibility of the ideals suffices. There is no requirement that \(\beta_{j+1}=\alpha\beta_j\).

Let \(m=q^u\), \(A=\lfloor\sqrt{\log m}\rfloor\), and \(N=\lfloor m^{1+2\xi}\rfloor\) for a small fixed \(\xi>0\). Call each output coordinate a lane. In each lane take independent labels \(Y_0,Y_1\) ranging over chosen representatives modulo \(\alpha^m,\alpha^A\), respectively. Set
\[
 y=Y_0+\beta_mY_1,\qquad
 w=y-\sum_{j=m}^{N-1}z_j .
\]
Given \(y\), first reduce to recover \(Y_0\), then divide exactly to recover \(Y_1\). For fixed \(q\), these extra \(A\) digits add only \(O(A\log q)=o(\log m)\) to the log width. To certify multiplicity, share just the difference \(w\). Each subtracted signal \(z_j\) comes from its own independent tensor. Even if \(Y_1\) is disclosed first, the read of the difference can still make a fresh contribution.

## Two tests for one digit

It helps to define a read. To read a value \(x\) in a finite group using three shares, range over all triples satisfying \(u_1+u_2+u_3=x\). Record the triple at the origin and each share on its own specified region. Even the same operation with \(x=0\) over the unit tensor can increase the tensor functional. Subtract that baseline to obtain what we call the increment of the read.

For regions \(K_i\), the furthest projection in direction \(P=(s,r)\) is \(h_{K_i}(P)=\max_{a\in K_i}a\cdot P\). The [finite read theorem in Section 6](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L3200-L3268) says that for fixed \(x\) the increment depends on the regions only through \(F(P)=\min_i h_{K_i}(P)\), the read profile. Scaling all regions by \(\tau\) scales this profile to \(\tau F\). The lower bound comes mainly from the sector \(\Omega\) where \(s>0,\ 2\le r/s\le3\) and \(F=s\). Write
\[
 \Delta=\int_\Omega s\,d\mu
 =\frac12\left(\frac3{\sqrt{10}}-\frac2{\sqrt5}\right)>0,
 \qquad I_F=\int F\,d\mu .
\]
Here \(\mu\) is half arc length on the unit circle. Set \(t=r/s\). Then \(s=1/\sqrt{1+t^2}\) and \(d\mu=dt/(2(1+t^2))\). The derivative of \(t/\sqrt{1+t^2}\) gives the integral above.

[Definition 13.1 and Theorem 13.2](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7069-L7133) divide the task at each position between two signals. The paper calls the finite sequence of operations producing these signals a circuit.

- In every admissible test over the varying primes \(p\), apply the Galois action and reduction. The requirement on \(h(z_j)\) is to pass the multiplicity test at level \(m\), called tag \(m\), at horizontal coordinate \(s=1\) and slopes in \([1.9,3.1]\).
- At the fixed prime \((\alpha)\), a read of \(o_j\bmod\alpha\) should contribute almost as much as a fresh digit. Once the auxiliary residues have been supplied, the read of \(z_j-\beta_j o_j\bmod\alpha^N\) at profile \(F\) must have zero increment. This must persist in extensions retaining the copies and identities. A guarantee for the digit in isolation could leave a new cost for the correction once other digits and carries enter.

This last property is called free correction. The normalized increment vanishes even when the correction itself is nonzero. For the residue-field functional \(J\), add up the corrections and [compare two orders of reading](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7341-L7354). The read of \(w\) has exactly the same increment as that of
\[
 w'=y-\sum_{j=m}^{N-1}\beta_j o_j\pmod{\alpha^N}
\]
The multiplicity test still uses the original \(z_j\).

### The quantifiers in Theorem 13.2

Given regular data with sufficiently large fixed \(q\), for all sufficiently large \(X\), every \(m\le j<N\) and every allowed finite read profile \(F\), a circuit meeting Definition 13.1 exists. Here \(0\le F\le s_+\), with \(F=s\) on \(\Omega\) and zero outside the slightly larger sector \(s>0,\ 1.9\le r/s\le3.1\). The circuit may depend on the position and profile, while the estimates must be uniform.

Specifically let \(T_{j*}\) be the tensor obtained by adding the auxiliary residue copies to the \(j\)-th tensor \(T_j\). Denote their allowance by \(B_j\) and the increment in this context from reading \(o_j\bmod\alpha\) at \(\tau F\) by \(\mathcal R_j(\tau)\). Then
\[
\begin{aligned}
 J(T_{j*})&\ge H(T_j)+B_j-O(n/R),\\
 \mathcal R_j(\tau)&\ge n(\tau\Delta\log q-O(1/R)).
\end{aligned}
\]
The [precision \(R\)](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6990-L7014) is \(m^{100}\) for \(j<N/2\) and \((N-j+\log m)^{20}\) otherwise, with \(\tau=R^{-1/2}\). The first inequality keeps the gap between the two functionals in [adelic comparison](#/openai/tensors) small after reduction and adding the copies. An accumulated deficit much larger than \(nA\) could consume the gain from the second inequality.

## What does the third share buy?

[The geometric choice in Section 14](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7146-L7173) is easy to sketch. Set \(D=(1,0)\), \(L_0=m^{10}\), \(a=L_0(2,-1)\) and \(b=L_0(-3,1)\). Place the output on the triangle \(K_y=\operatorname{conv}\{0,a,b\}\). Hold the shares on three segments from the origin to \(D,\,2D-a,\,2D-b\), respectively. For \(s>0\),
\[
 \frac{h_{K_y}(P)}s=L_0\max\{0,2-t,t-3\},\qquad
 \frac{F(P)}s=\min\{1,(2-h_{K_y}(P)/s)_+\}.
\]
The two oblique segments control the left and right boundaries of the slope range. The horizontal segment caps the ratio at \(1\). At \(t=5/2\), for example, the support of the triangle is zero while the read profile equals \(s\). By \(t=3+2/L_0\) the profile has fallen to zero. This concentrates the read in the sector where the output originally has zero support.

This also explains where the multiplicity comes from. The test fixes \(s=1\). If \(h_{K_y}>3/4\), the original copies of the output suffice. Otherwise \(F=1\), so each share has a holding point with projection at least \(1\) in that direction. These copies certify multiplicity for the shares. Recovering the original integer from them requires a carry.

## Calculate the two carries by hand

Over the ordinary integers take \(q=3\), \(\beta_j=3^j\) and use \(m=3,A=1,N=5\) to demonstrate sharing. We deliberately shorten the lengths to check just the carry identities. With \(Y_0=4,Y_1=2\) we have \(y=58\). Put
\[
 o_3=2,\quad o_4=1,\quad
 z_3=54+243,\quad z_4=81 .
\]
Then \(w=-320\), whereas substituting the scaled digits gives \(-77\). These agree modulo \(243\). Choose shares \(U_1,U_2,U_3\) equal to \(38,37,91\), with sum \(166\).

**The integer carry.** To recover an exact equality over the integers, also store
\[
 C=\frac{w-\sum_i U_i}{\beta_N}
   =\frac{-320-166}{243}=-2 .
\]
Omitting it would give a discrepancy \(-486\not\equiv0\pmod5\) in a test modulo \(5\). [Lemma 14.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7203-L7247) uses the exact equality to combine the multiplicity guarantees for the shares, the integer carry and the \(z_j\) into one for \(y\).

**The successive carries.** For the lower bound on \(J\), first discard the copy of the integer carry, which might depend on every digit. Use the shares of \(w'\), numbering positions from zero. The three representatives modulo \(27\) are \(11,10,10\), whose sum exceeds \(Y_0\) by \(27\).

1. At position 3, \(C_3=(58-31)/27=1\). The digits of the three shares are \(1,1,0\), with sum \(2\equiv C_3-o_3\pmod3\).
2. At position 4, the parts already written sum to \(31+2\cdot27=85\). Thus \(C_4=(58-54-85)/81=-1\). The digits are \(0,0,1\), with sum \(1\equiv C_4-o_4\pmod3\).

[The general argument](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7355-L7415) follows the same order. At position \(j\), the constraint is \(\sum_i u_{i,j}\equiv C_j-o_j\pmod\alpha\). Calculating \(C_j\) uses only \(Y_0,Y_1\), earlier signals and the parts of the shares already written. The whole carry vector is therefore independent of the tensor supplying \(o_j\). Lanes within either vector can still be dependent.

## How much does an unknown carry cost?

[Lemma 14.2](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7249-L7288) gives a precise estimate. Take vectors \(o,u\) of \(n\) values modulo \(\alpha\) in two independent centered tensor contexts. Suppose that reading \(o\) alone at \(\tau F\) gives an increment at least \(n(\tau\Delta\log q-\varepsilon)\), where \(0<\tau\le1\). In their product the increment from reading \(u-o\) at \(F\) is at least
\[
 n\left(\Delta\log q-\frac{\varepsilon}{\tau}
                      -\tau I_F\log q\right).
\]

There are three steps. First supply an auxiliary read of \(u\) at \(\tau F\). At this scale a read of \(u-o\) recovers \(o\) and conversely. Independence preserves the original increment for \(o\). Next let \(D(t)\) denote the increment of reading \(u-o\) at \(tF\) with the auxiliary read present. Convexity and \(D(0)=0\) give \(D(1)\ge D(\tau)/\tau\). Finally remove the auxiliary read. Comparing the two possible orders bounds the loss by \(n\tau I_F\log q\).

Independence matters. If we deliberately set \(u=o\), then \(u-o\) is constantly zero and the increment vanishes after baseline subtraction. A large increment for \(o\) alone cannot keep another signal from canceling it. This is why we discard the integer carry that could disclose the current digit, retaining at each step only a carry determined by older data.

Apply this with \(u=C_j\). If the per-lane error is \(\varepsilon=O(1/R)\), taking \(\tau=R^{-1/2}\) makes both losses \(O(R^{-1/2})\). We still have to add nearly \(N\) such errors, while the gain to be preserved is only of order \(A\). [The next chapter](#/openai/assembly) traces the construction of the digits and explains why three precision levels suffice.
