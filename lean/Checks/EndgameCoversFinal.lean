import Challenge.Final
import Solution.Endgame

/-!
# The endgame covers the five final statements

With the hypothesis `DirichletLNonvanishingRightOfHalf` (the archive's (ZF*), copied verbatim in
`Challenge/Final.lean`), the four certified endgame theorems of `Solution/Endgame.lean` give exactly
the five final statements of the archive; the fifth is the hypothesis itself. Build with
`lake build Checks`.
-/

-- The endgame theorems give exactly the archive's five final statements (as defined in
-- Challenge/Final.lean, verbatim from the archive's src/Statements.lean), from the fourth one.
example (h : DirichletLNonvanishingRightOfHalf) : RiemannHypothesis :=
  RHAudit.endgame_riemannHypothesis h
example (h : DirichletLNonvanishingRightOfHalf) : RiemannZetaZerosOnLine :=
  RHAudit.endgame_zeta_zeros_on_line h
example (h : DirichletLNonvanishingRightOfHalf) : DirichletLNonvanishingRightOfHalf := h
example (h : DirichletLNonvanishingRightOfHalf) : DirichletLZerosOnLine :=
  RHAudit.endgame_zeros_on_line_all h
example (h : DirichletLNonvanishingRightOfHalf) : PrimitiveDirichletLZerosOnLine :=
  RHAudit.endgame_zeros_on_line_primitive h
