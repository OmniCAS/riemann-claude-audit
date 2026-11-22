# The literature module and its nine bundles

The argument repeatedly uses published results: Tate's thesis, class field theory, Chebotarev, Poitou–Tate duality, the representation theory of p-adic $\mathrm{GL}_n$, discrete series of $U(p,q)$, the Weil representation and the Siegel–Weil formula, p-adic Hodge theory, toroidal compactifications, arithmetic intersection theory and resolution of singularities. The development does **not** take them as axioms: each is introduced as a named proposition, carried as an explicit hypothesis by the lemmas that need it, and discharged exactly once, in one component called the "literature module" {{paper}}.

## Shape of the module

1. The open literature statements $O=(O_{LG,1},O_{LLC},O_{LG,2})$: two copies of (LG) and one of (LLC⁻);
2. 185 theorems of the form $O\Rightarrow(L_k)$, proved by a theorem proved elsewhere in the development or by such a theorem applied to earlier inputs;
3. nine bundle theorems, filled component by component with inputs;
4. the final implication $O\wedge(V)\Rightarrow(\mathrm{ZF}^*)$ {{paper}}.

Every input formally takes the argument $O$, but only three use it directly: (L75) is the component $O_{LLC}$; (L59) uses $O_{LG,2}$; (L67) uses $O_{LG,1}$. The others are unconditional {{paper}}. So the content of this part is unconditional: every proposition in the catalogue is proved in the development, using only the standard foundations of its underlying general library {{paper}}. Exactly one of the 185, (L132), is the trivial proposition ([VII.3](#ch:VII.3)) {{paper}}.

## The nine bundles

| Bundle | Components | Content |
|---|---|---|
| B1 local representation theory | 19 | p-adic $\mathrm{GL}_n$: Bernstein–Zelevinsky, Zelevinsky, Moy–Prasad, local converse, depth zero, Brauer, Chevalley, Green |
| B2 automorphy and Galois | 16 | cusp forms, Jacquet–Shalika, base change, Galois representations, Clozel, Artin reciprocity, Hecke characters, Berger |
| B3 Galois cohomology | 12 | local and global Galois cohomology, Poitou–Tate, Greenberg–Wiles, Bloch–Kato |
| B4 non-endoscopic inputs | 5 | B1, B2, B3, the five-part statement (L19), the Hecke–Tate functional equation (L15) |
| B5 analytic and geometric | 12 | Weil representation, discrete series, trace class, Flath, Siegel–Weil, doubling |
| B6 local p-adic Hodge | 7 | Fontaine, Artin, Bloch–Kato, local Tate duality, Bhatt–Scholze |
| B7 unitary group | 60 | everything needed on the unitary side, including B4, B5, B6 |
| B8 theta correspondence | 53 | theta correspondence, real groups, Linnik, Hecke L-functions |
| B9 arithmetic geometry | 28 | toroidal compactification, arithmetic volumes, Kawamata–Viehweg, resolution |

Component counts are as declared; the numbering of B9 has gaps, three of which are filled by theorems proved separately, and the reconstruction reads the gaps as traces of earlier versions in which more statements were assumed {{paper}}.

## Names and content

A recurring pattern is that a "literature" proposition is stated in terms of notions defined inside the development — completed L-functions, Rankin–Selberg ε-factors, crystalline representations and prismatic F-crystals, toroidal compactifications and so on. The underlying general library has none of these, so this is unavoidable; but the faithfulness of a statement is then only as good as that of these bespoke definitions, and several of them are weaker than the classical notion or differently shaped {{paper}}. None of this is an error in a formal proof: a formally proved proposition is proved; it concerns the interpretation of names, that is, which classical theorems the argument really relies on {{paper}}.

## Verdicts of the detailed examinations

The reconstruction examined about 25 statements in detail ([VII.4](#ch:VII.4)): most were judged faithful; Green's parametrisation only for prime $q$, Casselman–Wallach only for unitary sources and toroidal compactification only in characteristic 0 were judged special cases; the input named after Howe duality asserts finite length and a unique maximal proper theta-submodule of the Fock space, which is not Howe duality as usually stated, and was judged bespoke; the Grothendieck–Messing group was not fully unfolded {{paper}}. None of the 185 proofs was checked line by line {{not-verified}}.
