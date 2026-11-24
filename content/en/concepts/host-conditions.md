## Definition

Let \(E\) be a host field ([[host]]), \(\operatorname{Gal}(E/\mathbb Q)\cong\mathcal G=(\mathbb Z/2)^2\times H\), \(A_0\subseteq H\) a cyclic subgroup of index \(o\), and \(T\subseteq H\) a set of tops; \(N=Q_Sqd\) is the conductor of the cyclotomic field containing \(E\), and the Artin map sends each \(a\) prime to \(N\) into \(\mathcal G\). Through the Artin map a character \(\theta\) of \(\mathcal G\) becomes a Dirichlet character modulo \(N\), and the primitive character inducing it is written \(\chi_\theta\). Write \(\iota_d\in\mathcal G\) for the generator of the inertia group at \(d\), and \(\theta_q\) for the quadratic character given by the action of \(\mathcal G\) on \(\sqrt{-q}\). The characters trivial on \(A_0\) fall into two classes:
\[
X^+=\{\theta:\theta|_{A_0}=1,\ \theta(\iota_d)=1\},\qquad X^-=\{\theta:\theta|_{A_0}=1,\ \theta(\iota_d)=-1\}.
\]
A [[level|level]] \(\Lambda\) gives an order \(o_\Lambda\) and a set \(S\) of "kept" primitive characters; for the cyclic level of \(\psi\), \(S\) consists of the primitive characters of the powers of \(\psi\). A character \(\theta\) is **kept** if \(\chi_\theta\in S\), and **bounded** if \(\theta\in X^+\) and is not kept, or \(\theta\in X^-\).

Definition 1 (the host conditions (E1)–(E6)). Let \(x\) be a scale and \(\varepsilon,C>0\). A host with its set of tops satisfies the **host conditions** for the level \(\Lambda\) at the scale \(x\) if

(E1) \(o=o_\Lambda\);

(E2) every character of \(S\) is \(\chi_\theta\) for some \(\theta\in X^+\);

(E3) if \(\Lambda\) specifies an exceptional character, it is \(\chi_{\theta_q}\); if not, \(\theta_q\) is not kept;

(E4) (**expected shares**) for every \(\gamma\in H\),
\[
\Bigl|\#\{\tau\in T:\tau-\gamma\in A_0\}-\lambda(\gamma)|T|\Bigr|\le x^{-1+\varepsilon}|T|,\qquad\lambda(\gamma)=\begin{cases}\frac4{3o+1},&\gamma\in A_0,\\[2pt]\frac3{3o+1},&\gamma\notin A_0;\end{cases}
\]

(E5) for every bounded \(\theta\), \(|\widehat G_{\chi_\theta}(x)|\le x^{1/2+\varepsilon}\);

(E6) for every bounded \(\theta\), \(|\tfrac{L'}L(1,\chi_\theta)|\le C\log x\).

Definition 2 (the host requirement). For the cyclic level of \(\psi\), the **host requirement** \(R_\psi\) at the scale \(x\) is: the host conditions hold with the constant \(C=4\), and \(E\) satisfies the \(\text{Ш}\) size condition with parameters \(t\) and \(\sqrt b\) ([[sha-window-bound-v]]), where \(t\) is the rank parameter (the odd rank of the chain; the relation between ranks and scale gives \(t\le x^{400}\), [[good-host-conditions]]) and \(b=e^{x^\varepsilon}\). The cut-off in the \(\text{Ш}\) window bound (V) is \(\lfloor x'^{401}\rfloor\), where \(x'=x/\kappa\) is the rescaled scale; this cut-off is at least \(x^{400}\), so (V) gives this condition by monotonicity ([[supply-theorem]], Step 2).

Definition 3 (the twist form). The host has the **twist form** for \(\psi\) if every \(\theta\) trivial on \(A_0\) satisfies: there are \(\xi\in\langle\psi\rangle\) and \(i,j\in\{0,1\}\) with \(\theta(\iota_d)=(-1)^j\) and \(\theta(\mathrm{art}(a))=\xi(a)(\tfrac aq)^i(\tfrac ad)^j\) for every \(a\) prime to \(N\).

The shares of (E4) satisfy \(\lambda(A_0)+(o-1)\cdot\tfrac3{3o+1}=1\); on \(H/A_0\) this distribution has Fourier coefficient \(\tfrac1{3o+1}\) at every non-trivial character. The characters of \(H\) trivial on \(A_0\) are exactly the powers of \(\psi\), so after averaging over the tops every non-trivial power of \(\psi\) receives the positive weight \(\tfrac1{3o+1}\) ([[level]]).

Proposition 4 (the bounded host characters are twists). Suppose the host has the twist form for \(\psi\), the conductor \(M\) of \(\psi\) divides \(Q_S\), and every prime factor of \(Q_S\) divides \(2M\). If \(\theta\) is bounded for the cyclic level of \(\psi\), then \(\chi_\theta=\chi(\xi,q,d,i,j)\) for some character \(\xi\) modulo \(M\) and some \((i,j)\ne(0,0)\) (notation of [[good-pair-of-primes]]). Hence, if \((q,d)\) is a good pair for \((M,\varepsilon,Y,x)\) with \(Y\le x\), then (E5) and (E6) (with \(C=4\)) hold.

## Proof

Proposition 4. By the twist form, \(\theta\circ\mathrm{art}=\operatorname{tw}(\xi,q,d,i,j)\) with \(\xi\in\langle\psi\rangle\) and \(\theta(\iota_d)=(-1)^j\). Suppose \((i,j)=(0,0)\): if \(\theta\in X^+\), \(\chi_\theta\) is the primitive character of \(\xi\), which lies in \(S\), contradicting "not kept"; if \(\theta\in X^-\), then \(\theta(\iota_d)=-1\ne(-1)^0\), again a contradiction. So \((i,j)\ne(0,0)\). As for the level of induction: an \(a\) prime to \(2Mqd\) is prime to \(N\), because the prime factors of \(Q_S\) divide \(2M\); so \(\chi_\theta\) agrees with the twist on these \(a\) and is the primitive character inducing it. Finally apply (P2) at \(y=x\): \(|\widehat G_{\chi_\theta}(x)|\le x^{1/2+\varepsilon/2}\le x^{1/2+\varepsilon}\) and \(|\tfrac{L'}L(1,\chi_\theta)|\le4\log x\).

Another formulation is the "analytic host conditions": they ask for (E2), (E3), (E5), the bound at the thin scales ([[real-box-thin-scale]]) and a bound for \(L'/L(1,\cdot)\), with (E6) written as \(C\log X\), \(X\le x^J\); together with (E4), \(C\log X\le CJ\log x\) gives Definition 1 (with the constant \(CJ\)).

## Example

Take the host for \(\zeta\) (\(\psi=1\), \(o=1\)). Then \(A_0=H\), and the characters trivial on \(A_0\) are just the four characters of \(\mathcal G/H\cong(\mathbb Z/2)^2\): the trivial one (kept), the one equal to \(-1\) only on \(\iota_d\) (corresponding to \((\tfrac\cdot d)\)), \(\theta_q\) (corresponding to \((\tfrac\cdot q)\)), and their product. The twist form gives \(\xi=1\), and the three bounded characters are exactly \(\chi(1,q,d,i,j)\) with \((i,j)\in\{(1,0),(0,1),(1,1)\}\): (E5) and (E6) are precisely the requirements on the three twisted characters of the case of \(\zeta\). For \(o=1\), \(\lambda\equiv\tfrac44=1\) in (E4), and the condition holds automatically.

Next take \(o=3\) (\(\psi\) of order three): \(\lambda(A_0)=\tfrac4{10}\) and the other two cosets get \(\tfrac3{10}\) each; at the two non-trivial characters \(\omega,\omega^2\) of \(H/A_0\) (\(\omega\) taking cube roots of unity as values) the Fourier coefficient is \(\tfrac4{10}+\tfrac3{10}(\omega+\omega^2)=\tfrac1{10}=\tfrac1{3o+1}\).

## Role in this problem

The host conditions are the input of the [[core-inequality|core inequality]]: averaging over the tops needs the shares of (E4), the characters that are not kept are controlled by (E5) and (E6), and the kept powers of \(\psi\) stay on the left of the inequality with weight \(\tfrac1{3o+1}\). The host requirement \(R_\psi\) puts these conditions together with the bound on \(\text{Ш}\), and is what the supply of hosts asks for ([[supply-theorem]]). The only source of (E5) and (E6) is the good pair ([[existence-of-good-pairs]]), through Proposition 4; at the single point \(x\) its strength is comparable to GRH, and why this is not circular is explained in [[load-bearing-a-twisted-bounds]].

## Sources

- paper-adriazola-route §6 (the interface statements R5, R7: (7.1)–(7.3)), §9.3 (the list of host data).
- paper-jaswal-zenodo §3.7 (the conditions EAtH), §3.8 (how PairGood gives EAtH).
- alpoge-lean-archive: `Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/ExplicitFormulaErrorOfHostConditions.lean` (`Frame.lam`, `Frame.Shares`, `EAtH`, `EAtH.explicit_formula_error_of_host_conditions`, whose name speaks of an "explicit formula error" although the step is only \(C\log X\le CJ\log x\) and contains no explicit formula; see [[fourier-dictionary]]); `Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/Analytic.lean` (`Frame.Xp`, `Frame.Xm`, `HostRaw.Kept`, `HostRaw.Bounded`, `HostRaw.BoundedCharsPointwise`, `HostRaw.LogDerivativeBound`, `HostRaw.ExceptionalCharacterKept`, `HostConditions`); `Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/TopDefs.lean` (`EAt`); `Development/AutomorphicArithmetic/CharacterBoxes/Supply.lean` (`GChi`); `Development/AutomorphicArithmetic/CharacterBoxes/TwistForm.lean` (`TwistForm`); `Development/AutomorphicArithmetic/CharacterBoxes/BoundedTw.lean` (`boundedTw`).
