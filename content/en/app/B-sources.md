# Sources

The generic references of the body correspond one to one to the documents listed here. All downloads are kept in separate empty directories under `untrusted/` in the project directory and treated as untrusted data.

## The objects of the audit

| Called in the body | Document | Size | SHA-256 |
|---|---|---|---|
| The announcement | Levent Alpöge, 4-page announcement, 2026-11-20, <https://alpo.ge/remark.pdf> (downloaded 2026-11-22, etag `e447a79e04d634f9391306d44d3f1561`) | 245,114 B | `3fc97784b71ddd44ff8aa0a177e99622a1c61b13cfa843a0989ee4a7a0cfeb8d` |
| The archive / original code | Levent Alpöge (with Claude), Lean 4 source `lean.tar.gz`, joined from 14 parts <https://alpo.ge/lean.tar.gz.part01> … `part14` | 239,275,554 B | `9631b4f020199e580ba86178cb56c6e9b09f690c2369a80dc4334aa93f49c7fc` |
| The reconstruction written from the code | *The Riemann Hypothesis and GRH for Dirichlet L-functions: a mathematical reconstruction of Alpöge's formal proof*, 168 pages, Draft of November 21, 2026; supplied by the user; rewritten from the Lean code with the assistance of Claude | 1,781,314 B | `5ad27a63bea0e4445d9a40f0722ebfbca94f0714d67b0e2c0add9c6c4647cca7` |
| The MIT verification record | Andrew Sutherland, <https://math.mit.edu/~drew/grh/>; this site cites its state at 04:35 UTC on 2026-11-22 | | |
| The community blog | A Lean community blog post, 2026-11-21 (its URL is not in our provenance records) | | |

The joined hash agrees character for character with the value given in the MIT record {{code-review}}.

### SHA-256 of the archive parts

| Part | SHA-256 |
|---|---|
| part01 | `86974b1c242ca7b6748f3299df4fc64ee0f6e06c776ac964fb64888101a3de77` |
| part02 | `1c2a2477354a9dfa97ff1ce54861e96ed885bd456fffbaaabc2028314a229c42` |
| part03 | `1465a23b1b579a881e24e5ffaf7c4c3727af28ea24741f1ec80e1d67947530a3` |
| part04 | `3929e327eecb4e2c5c7cae30e104e6a4a52fa6b82d28325bcda8e9da1c86893b` |
| part05 | `f25d7e80f7c4ad6d674aa18b323ca760f848857c8755501c149317c38a66c75d` |
| part06 | `a8c651a68327811b37dce3cca8eda5e0b2102fa227c0d395cbb7553e4dd69939` |
| part07 | `65c7e502a9b236a0f68d9e0aa6e089d4c09b9fc7a0960a149384063ccbe5e869` |
| part08 | `71b027ad6e4179c3a50ce72921e3fec0a2dd751ec7472ac2c644ad145a50ec7e` |
| part09 | `47718977ebaa8613f1647e93134479780db9320c5fa911463fd312a6257b796f` |
| part10 | `1d85ece78e0779cec26b0cce29c6462d9f90180e56d78120b152df101715240b` |
| part11 | `cf83a159d1a9540012229c376562587dd966da10cd657cbcef53acfd03232448` |
| part12 | `1aa5415bd2db83b2689afeeb946419303b3c4f599ae790ad74d38465f768b502` |
| part13 | `2de4edbce8ebdbfd0b94bc89bab518c7294209f408ec5b14a7be9e4832d9da81` |
| part14 | `53f8ea43a9b5dcab97b84a52f3ac2848711c844a5420a4c56418093bacb3c6f6` |

## Repositories and mirrors

| Name | URL | Note |
|---|---|---|
| Community version | <https://github.com/leanprover-community/riemann-hypothesis> | First commit `40e56bab026552e089d7afcfeff08d2defb9c005`, identical to the archive; latest commit recorded here `7cce738ba719a32964ca3822d0994f4c6952c7ae` (2026-11-22). The file links of the dependency graph point to these two commits |
| Frozen mirror of the original code | <https://github.com/homeowmorphism/riemann-hypothesis-original> | |
| Mirror | <https://github.com/Deicyde/riemann-hypothesis> | Byte-identical to the archive with comparator files added, according to the MIT record; not used here |
| Mirror | <https://github.com/CocoSgt/riemann-hypothesis-lean> | Cited by the reconstruction; not used here |

## Toolchain and dependencies

| Component | Version |
|---|---|
| Lean toolchain | `leanprover/lean4:v4.33.1` |
| Mathlib | `0df444a360eaa60ab8c11dca51a86af692955474` (tag v4.33.1) |
| plausible | `b7eb3304` |
| LeanSearchClient | `5f4d51b8` |
| import-graph | `16f02aa7` |
| ProofWidgets4 | `4be2e3d5` |
| aesop | `3448c0bc` |
| quote4 | `92c15be1` |
| batteries | `4488d40d` |
| lean4-cli | `6130a478` |
| Our comparator | tag v4.33.0, commit `3927ad38` |
| Our lean4export | tag v4.33.0, commit `15f6055e` |
| lean4lean in the MIT record | `67f63b0c` |
| `lake comparator` in the MIT record | v4.36.0 |

## References

Classical results named in the body:

- S. A. Stepanov, On the number of points of a hyperelliptic curve over a finite prime field, *Izv. Akad. Nauk SSSR Ser. Mat.* 33 (1969), 1171–1181.
- E. Landau, Über einen Satz von Tschebyschef, *Math. Ann.* 61 (1905), 527–550.
- J.-B. Bost, Périodes et isogénies des variétés abéliennes sur les corps de nombres, Séminaire Bourbaki 1994/95, *Astérisque* 237 (1996), 115–161; Algebraic leaves of algebraic foliations over number fields, *Publ. Math. IHÉS* 93 (2001), 161–221.
- P. X. Gallagher, A large sieve density estimate near σ = 1, *Invent. Math.* 11 (1970), 329–339.
- Yu. V. Linnik, On the least prime in an arithmetic progression I, *Mat. Sbornik* 15(57) (1944), 139–178.
- H. Davenport, *Multiplicative number theory*, 3rd ed., GTM 74, Springer, 2000; H. Iwaniec, E. Kowalski, *Analytic number theory*, AMS, 2004; H. L. Montgomery, R. C. Vaughan, *Multiplicative number theory I*, Cambridge, 2007.
- J. T. Tate, Fourier analysis in number fields and Hecke's zeta-functions, in *Algebraic Number Theory*, Academic Press, 1967, 305–347.
- B. Ferrero, L. C. Washington, The Iwasawa invariant $\mu_p$ vanishes for abelian number fields, *Ann. of Math.* 109 (1979), 377–395; L. C. Washington, *Introduction to cyclotomic fields*, 2nd ed., GTM 83, 1997.
- B. Mazur, A. Wiles, Class fields of abelian extensions of $\mathbb Q$, *Invent. Math.* 76 (1984), 179–330.
- V. A. Kolyvagin, Euler systems, *The Grothendieck Festschrift* II, Birkhäuser, 1990, 435–483; K. Rubin, The main conjecture, in S. Lang, *Cyclotomic Fields I and II*, GTM 121, 1990, 397–419; K. Rubin, The "main conjectures" of Iwasawa theory for imaginary quadratic fields, *Invent. Math.* 103 (1991), 25–68.
- K. Kato, p-adic Hodge theory and values of zeta functions of modular forms, *Astérisque* 295 (2004), 117–290.
- C. Soulé, K-théorie des anneaux d'entiers de corps de nombres et cohomologie étale, *Invent. Math.* 55 (1979), 251–295; A. Borel, Stable real cohomology of arithmetic groups, *Ann. Sci. ÉNS* 7 (1974), 235–272.
- M. Harris, R. Taylor, *The geometry and cohomology of some simple Shimura varieties*, Annals of Math. Studies 151, Princeton, 2001.
- S. W. Shin, Galois representations arising from some compact Shimura varieties, *Ann. of Math.* 173 (2011), 1645–1741; G. Chenevier, M. Harris, Construction of automorphic Galois representations II, *Camb. J. Math.* 1 (2013), 53–73; A. Caraiani, Local-global compatibility and the action of monodromy on nearby cycles, *Duke Math. J.* 161 (2012), 2311–2413.
- L. Clozel, M. Harris, R. Taylor, Automorphy for some l-adic lifts of automorphic mod l Galois representations, *Publ. Math. IHÉS* 108 (2008), 1–181; J. Thorne, Automorphy lifting for residually reducible l-adic Galois representations, *J. Amer. Math. Soc.* 28 (2015), 785–870.
- J.-P. Labesse, Changement de base CM et séries discrètes, 2011; C. P. Mok, Endoscopic classification of representations of quasi-split unitary groups, *Mem. AMS* 235 (2015).
- J. A. Green, The characters of the finite general linear groups, *Trans. AMS* 80 (1955), 402–447.
- R. Howe, Transcending classical invariant theory, *J. AMS* 2 (1989), 535–552; S. Rallis, Injectivity properties of liftings associated to Weil representations, *Compositio Math.* 52 (1984), 139–169; A. Weil, Sur la formule de Siegel dans la théorie des groupes classiques, *Acta Math.* 113 (1965), 1–87.
- I. N. Bernstein, A. V. Zelevinsky, Induced representations of reductive p-adic groups I, *Ann. Sci. ÉNS* 10 (1977), 441–472; A. V. Zelevinsky, … II, *Ann. Sci. ÉNS* 13 (1980), 165–210.
- B. Bhatt, P. Scholze, Prismatic F-crystals and crystalline Galois representations, *Camb. J. Math.* 11 (2023), 507–562.
- H. Hironaka, Resolution of singularities of an algebraic variety over a field of characteristic zero, *Ann. of Math.* 79 (1964), 109–326; Y. Kawamata, *Math. Ann.* 261 (1982), 43–46; E. Viehweg, *J. Reine Angew. Math.* 335 (1982), 1–8.
