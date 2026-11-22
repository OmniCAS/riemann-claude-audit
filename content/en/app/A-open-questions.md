# Open questions

## Mechanical

1. The final results of the official Lean kernel on the full export and of the full `lake comparator` run (awaiting an update of the MIT record) {{not-verified}}.
2. Reproducing the third-party checks locally with enough memory: build, `#print axioms`, and running `lean/comparator/full-development.json` {{not-verified}}.
3. How large the cone of dependencies between definitions is, and which files are dead code. The community version has deleted 10,905 unused files ([VIII.5](#ch:VIII.5)), but which declarations of the rest are actually used has not been computed {{not-verified}}.

## The four load-bearing points

| Point | Content | Chapter |
|---|---|---|
| (A) | Square-root bounds for twists by the two auxiliary primes $(q,d)$: chosen by a mean-square argument, not depending on RH itself (no circularity), but depending on the untraced formal proofs of the prime number theorem in progressions, Landau–Page and zero-density estimates | [III.4](#ch:III.4) |
| (B) | The divisibility inequality (DIV) and the loss bounds: divisibility of periods along about $\sqrt x$ lifts; the formal counterpart of the "Stepanov-type multiplicity" of the announcement, which the reconstruction considers most in need of understanding | [III.6](#ch:III.6) |
| (C) | The identification hypothesis (Id): the ASK of the lattice data equals the arithmetic ASK over primes, the only bridge between the slope inequalities and the primes | [III.7](#ch:III.7) |
| (D) | The plus part of the Ш window bound (Vandiver type): resting on residually reducible automorphy lifting theorems, with constants that must be uniform in $(q,d)$ | [V.4](#ch:V.4) |

All four are traced only at the level of statements {{not-verified}}. For each one a conventional proof should be written and compared with the formal one; any of them that turns out to be a new theorem should be written up separately and refereed {{not-verified}}.

## Other points to check

- **Automorphic inputs.** (LG), (LLC⁻) and (BC) are formalised in weakened forms that suit the argument; the analytic method behind isobaric base change was not identified, and no stabilised twisted trace formula appears on the main path ([VI.4](#ch:VI.4)) {{not-verified}}.
- **Quantities.** The cost windows force $\theta\approx x^{-4-8\varepsilon}$, so the thin-scale condition needs astronomically large $X'$ and $b/b'$; how the Ш budget $e^{x^\varepsilon/2}$ and the terms of size $f\,m\,e^{x^\varepsilon}$ in the link condition are absorbed into the error bracket; whether the construction holds uniformly when closedness and design existence quantify over all "transports" {{not-verified}}.
- **The ideas of the announcement.** The Stepanov determinant, the seesaw (Rallis) identity, the Iwasawa tower chosen with Behrend's construction and the relative trace formula were not located in the parts the reconstruction traced; they may lie inside the untraced constructions (B) and (C) {{not-verified}}.

## A suggested order of verification

Following the reconstruction: first the mechanical checks (compile with the pinned versions, check the axioms, replay with independent checkers); then compute the dependency cone and discard dead code; then a targeted human audit in the order (A), (B), (C), (D); finally a re-derivation of each point {{paper}}.
