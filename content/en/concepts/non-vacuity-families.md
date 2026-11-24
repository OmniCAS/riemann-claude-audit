## Statement

[[supply-theorem|The supply of hosts]] and the existence of tied data are stated in terms of "families of data": for every \(\varepsilon\), hosts, ranks and lattice data on a set of scales ([[top-condition]]). A family defined only by inequalities may exist formally and still carry no content. This page separates the parts of a family that its definition forces from those it does not, and records an open check on the uniformity of the constants.

Proposition (what is forced). Let \(\psi\) be a primitive character, \(0<\varepsilon<\tfrac1{52}\), and suppose (V). The families obtained from the supply of hosts satisfy:

(i) the set of scales contains \([Z,Z^{3/2}]\) with \(Z\) arbitrarily large, so it is non-empty and unbounded;

(ii) the arithmetic data at every scale are genuine: the host field is a CM field with Galois group \((\mathbb Z/2)^2\times H\), and the host conditions (E5)(E6) are statements about actual primitive Dirichlet characters \(\xi(\tfrac\cdot q)^i(\tfrac\cdot d)^j\) with \((i,j)\ne(0,0)\) at the actual point \(x\): \(|\widehat G_\chi(x)|\le x^{1/2+\varepsilon}\) and \(|\tfrac{L'}L(1,\chi)|\le4\log x\);

(iii) the ranks are forced by the scale: \(x^{2+8\varepsilon}\le n\le2x^{2+8\varepsilon}\), \(\sqrt{x\delta_1}\le m\le2\sqrt{x\delta_1}\) (so \(m\asymp x^{1/2-\varepsilon/16}\)), \(x^{9/2+10\varepsilon}\le k\le2x^{9/2+10\varepsilon}\).

What the definitions do not force:

(iv) the lattice data (slopes, heights, gains, levels) enter only through the hypotheses (A1)–(A7) and (H1)–(H11) of the accounting ([[seven-inequalities]], [[bookkeeping-lemma]]); once the tied-chain condition has been used, only the conditions on the family core are used downstream ([[window-inequality-on-families]]); and whenever the sum over primes satisfies an inequality of the shape of the conclusion, abstract data satisfying all the size hypotheses can be filled in. So the whole content lies in the tie: these numbers must be lattice invariants of a genuine chain of theta lifts ([[tied-chain-condition]]).

(v) Some lists contain conjuncts that hold automatically. In a good host the auxiliary ideal of \(K_0=\mathbb Q(\sqrt{-d})\) is the unit ideal, so its four conditions (not contained in \((m)\) for any \(m>1\), prime divisors split in \(K_0\), norms coprime to certain primes) hold automatically; and one conjunct of the definition of a family being "large for a transport \(\mathcal T\)" is the true proposition.

Question (uniformity in the transports). Design existence quantifies over all transports ([[closed-conditions]]): a transport \(\mathcal T\) is a list of thresholds, which may depend on constants chosen earlier, and one asks for a family whose three lists of constants are all at least the thresholds of \(\mathcal T\). What has to be checked is that, for fixed \(\varepsilon\), such families exist uniformly for arbitrarily large thresholds, rather than the growth of the thresholds making the starting scale or the other hypotheses impossible to meet. If a constant enters the conditions of the family only in the direction "larger is weaker" (for example \(C_8\) in \(Q_S\le C_8n\)), taking it large costs nothing; if it enters in the direction "larger is stronger" (for example \(c_6\) in the thin-scale condition \(|\widehat G_\chi(y)|\le y\exp(-c_6x^{\varepsilon/8})\)), a separate argument is needed. This check has not been done {{status:unverified}}.

## Proof

(i) is the conclusion of the supply theorem. (ii) follows from Proposition 1 of [[host-field-existence]] and the host requirement \(R_\psi\) ([[supply-theorem]]). (iii) is the relation between ranks and scale ([[rank-scale-relation]]), and \(\delta_1=x^{-\varepsilon/8}\) gives \(\sqrt{x\delta_1}=x^{1/2-\varepsilon/16}\). (v) The unit ideal is contained in no prime ideal and in no \((m)\) with \(m>1\), and its norm is \(1\).

## Evidence and scope

(i)–(iii) and (v) follow directly from the definition of the families and from the supply of hosts. They show that the families are not empty and that their arithmetic part has real content: the bounds in (ii) are, for a single character, as strong as the generalised Riemann Hypothesis, and the route obtains them by choosing \(q,d\) ([the auxiliary pair of primes](#/book/h-primes)). They do not show that the lattice part has content. By (iv), the abstract size hypotheses can be met by data unrelated to primes, so whether the lattice part has content depends on whether the tied-chain condition can be met by actual families; this is the claim of the route in the parts on the geometric core ([[tied-chain-condition]]).

## Role in this problem

When the route is read, the easiest mistake is to take "the family exists" for "the family has content". The forced facts listed here guarantee that the set of scales on which the window inequality is stated is real, that the hosts are actual number fields, and that the sizes of the ranks agree with the balance \(m\approx\sqrt x\) ([[three-error-shapes]]); the parts that are not forced point to where scrutiny should concentrate: whether the hypotheses of the bookkeeping lemma can be met by data unrelated to primes ([[bookkeeping-lemma]]), and the identification and the ties ([[gap-bound-top-inequality]], [[tied-chain-condition]]).

## Sources

- paper-adriazola-route §9.3 (the list of host data), §§10–11 (the boundary of the reconstruction).
- paper-rubinstein-zeta §III.9 (which hypotheses of the tie are discharged was not determined).
- alpoge-lean-archive: `Development/AbelianVarietyTheory/Definitions/GlobalTwisting/PairRowIffQdRows.lean` (`H.ccK = ⊤` in `HostVal`, `RankVal`); `Formalism/LocalRingCardinality/DataHost.lean` (the four conditions on `ccK` in `Host`); `Formalism/SharpRestriction/ParamsHeightRankConstant.lean` (`TransportedAlt`, `FamP.Large`, whose second conjunct is `True`); `Development/AbelianVarietyTheory/Definitions/GlobalTwisting/AuxiliaryPrimeMemAvoidedPrimes.lean` (`DesignChoices`, quantified over every `K : TransportedAlt`); `Formalism/SharpRestriction/ParConsts.lean` (`FamP`).
