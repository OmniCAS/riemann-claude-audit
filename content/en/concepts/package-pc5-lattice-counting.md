## Content

### Mathematical content

The third conclusion of the near-orthogonality theorem (Theorem S, [[near-orthogonality-theorem-s]]) is the dimension clause \(D\le(1+\eta_1)D_\ast\): the dimension of the target space is at most the expected dimension. The expected dimension \(D_\ast\) is the product of a volume, the indices of the level subgroups at the two auxiliary primes and the formal degrees of the discrete series of the weights; the dimension itself is given by counting multiplicities of discrete series in a pre-trace formula. This package is the bottom layer of that counting engine:

1. mean counts of primitive sublattices over a genus;
2. the local factorization of the counting kernel;
3. the leaves of the counting engine behind the multiplicity count of discrete series (the estimates for the near, far, deep and rare regions).

The mechanism is known: Siegel's mean value theorem and Schmidt's counts of sublattices.

### How far it has been read

The pre-trace formula, its division into regions, and the dependence of the later thresholds on the counting constants have written reconstructions; the uniformity of the row counts and the row bounds along the family have been read, and the counting constants enter only as a lower bound uniform over the family. The counting lemmas themselves have not been read; the earliest is the first step shared by the loop-counting lemmas. The book read its statement file (10 lines; the proof is delegated to another module of 267 lines), not the proof. One check of compatibility of constants is open here: the level idempotents of the dimension clause must be compatible with a hypothesis on near-unipotent elements; the other check, shared with PC-6, is on [[internal-packages-overview]].

## Example

Siegel's mean value theorem is the model of such counts. Let \(n\ge2\) and let \(X_n=\mathrm{SL}_n(\mathbb R)/\mathrm{SL}_n(\mathbb Z)\) be the space of lattices of covolume \(1\) in \(\mathbb R^n\), with its invariant probability measure \(\mu\). For an integrable function \(f\) on \(\mathbb R^n\),
\[
\int_{X_n}\sum_{v\in L\setminus\{0\}}f(v)\,d\mu(L)=\int_{\mathbb R^n}f(x)\,dx,\qquad \int_{X_n}\sum_{v\in L\ \text{primitive}}f(v)\,d\mu(L)=\frac1{\zeta(n)}\int_{\mathbb R^n}f(x)\,dx .
\]
With \(f\) the indicator of a disc of area \(A\) and \(n=2\): an "average" unimodular plane lattice has \(A\) non-zero points in the disc, of which a proportion \(6/\pi^2\approx0.608\) are primitive. The counts of the package replace points by sublattices, and \(\mathbb R^n\) by a genus of Hermitian spaces ([[siegel-mass-formula]], [[genus-and-class]]).

## Role in this problem

It gives the dimension clause of near-orthogonality and the companion condition (LIRR), which stand at the start of the pairing order: near-orthogonality gives the hypotheses of the frame theorem, and the frame theorem gives (A3) of the accounting ([[near-orthogonality-theorem-s]], [[frame-theorem]]). Near-orthogonality between different chains of lifts has no known reference (item 5 of [[ten-no-reference-statements]]). The reconstruction rates its size as medium and its risk as moderate. The other packages are on [[internal-packages-overview]].

## Sources

- paper-adriazola-route §1.3 (the fifth package and the check of constants), §4.6 (the pre-trace formula and its four regions), §11, table (the row on discrete-series counting).
- The reconstruction's repository: `RECONSTRUCTION_STATUS.md` §3 PC-5, §4; `audit/Post_Closure_Internal_Residuals.md` PC-5 (what is read, the counting lemmas, the leaves of the engine, the open check).
- Archive (alpoge-lean-archive): `Development/AbelianVarietyTheory/Proofs/FlagMeasures/CountTermsGramClassOverSublatticeStatement.lean` (`GlobalTheory.T.count_terms_gramClass_over_sublattice`) and `Development/AbelianVarietyTheory/Proofs/FlagMeasures/CountTermsGramClassOverSublattice.lean`.
- Siegel 1945 (the mean value theorem); Schmidt 1968 (counts of sublattices).
