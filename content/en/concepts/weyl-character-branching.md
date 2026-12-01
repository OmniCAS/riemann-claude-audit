## Statement

Let \(T\subset U(n)\) be the maximal torus of diagonal matrices. A weight is \(\lambda\in\mathbb Z^n\), the character \(t^\lambda=t_1^{\lambda_1}\cdots t_n^{\lambda_n}\) of \(T\); \(\lambda\) is **dominant** if \(\lambda_1\ge\lambda_2\ge\dots\ge\lambda_n\). Put \(\rho_n=\bigl(\tfrac{n-1}2,\tfrac{n-3}2,\dots,-\tfrac{n-1}2\bigr)\).

Theorem 1 (highest weights and Weyl's character formula). The irreducible continuous representations of the compact group \(U(n)\) correspond bijectively to dominant weights: the representation \(\pi_\lambda\) attached to \(\lambda\) has unique highest weight \(\lambda\), and its character on \(T\) is
\[
\chi_\lambda(t)=\frac{\det\bigl(t_i^{\lambda_j+n-j}\bigr)_{i,j}}{\det\bigl(t_i^{\,n-j}\bigr)_{i,j}},\qquad
\dim\pi_\lambda=\prod_{1\le i<j\le n}\frac{\lambda_i-\lambda_j+j-i}{j-i}.
\]
\(\lambda+\rho_n\) is the **Harish-Chandra parameter** of \(\pi_\lambda\); its coordinates strictly decrease, and are half-integers when \(n\) is even and integers when \(n\) is odd. It is also the parameter of the infinitesimal character of \(\pi_\lambda\) under the Harish-Chandra isomorphism.

Theorem 2 (branching). Embed \(U(n-1)\) in the upper left corner. Then
\[
\pi_\lambda\big|_{U(n-1)}\cong\bigoplus_{\mu}\pi_\mu ,
\]
where \(\mu\) runs over the dominant weights with \(\lambda_1\ge\mu_1\ge\lambda_2\ge\mu_2\ge\dots\ge\mu_{n-1}\ge\lambda_n\), each exactly once. In terms of the Harish-Chandra parameters \(a=\lambda+\rho_n\), \(b=\mu+\rho_{n-1}\), the condition is strict interlacing \(a_1>b_1>a_2>\dots>b_{n-1}>a_n\). In particular \(\dim\operatorname{Hom}_{U(n-1)}(\pi_\lambda,\pi_\mu)\le1\): branching is multiplicity free.

## Proof

The key to Theorem 1 is Weyl's integration formula: for a class function \(f\), \(\int_{U(n)}f=\tfrac1{n!}\int_Tf(t)\,|\Delta(t)|^2\,dt\), where \(\Delta(t)=\det(t_i^{n-j})=\prod_{i<j}(t_i-t_j)\). Irreducible characters are orthonormal on \(U(n)\) (Schur orthogonality), so \(\chi\cdot\Delta\) is an antisymmetric, orthonormal Laurent polynomial on \(T\) with integer coefficients, and must be \(\pm\det(t_i^{\lambda_j+n-j})\); the Peter–Weyl theorem shows that every \(\lambda\) occurs. Letting \(t\to1\) with L'Hôpital's rule gives the dimension formula.

Theorem 2: after multiplying by a power \(\det^{c}\) we may assume \(\lambda_n\ge0\). Then \(\chi_\lambda\) is the Schur polynomial \(s_\lambda(t_1,\dots,t_n)\), the generating function of semistandard Young tableaux of shape \(\lambda\). Removing the boxes filled with \(n\) leaves a semistandard tableau of a shape \(\mu\) such that \(\lambda/\mu\) is a horizontal strip, which is exactly the interlacing condition; so \(s_\lambda(t_1,\dots,t_n)=\sum_\mu s_\mu(t_1,\dots,t_{n-1})\,t_n^{|\lambda|-|\mu|}\), and setting \(t_n=1\) gives the result. ∎

## Example

Take \(\lambda=(2,1,0)\) for \(U(3)\); it is the adjoint representation \((1,0,-1)\) times \(\det\). The three factors of the dimension formula are \(\tfrac21,\tfrac42,\tfrac21\), so the dimension is \(\tfrac{2\cdot4\cdot2}{1\cdot2\cdot1}=\tfrac{16}2=8\). The \(\mu\) interlacing with it are \((2,1),(2,0),(1,1),(1,0)\), of dimensions \(2,3,1,2\) as representations of \(U(2)\), adding up to \(8\). The Harish-Chandra parameter is \(a=(3,1,-1)\), and the four \(\mu\) give \(b=(\tfrac52,\tfrac12),(\tfrac52,-\tfrac12),(\tfrac32,\tfrac12),(\tfrac32,-\tfrac12)\), each strictly interlacing with \(a\), for instance \(3>\tfrac52>1>\tfrac12>-1\). Likewise the dimension \(15\) of \(\lambda=(3,1,0)\) is the sum \(3+4+2+3+1+2\) of the dimensions of its six branches \((3,1),(3,0),(2,1),(2,0),(1,1),(1,0)\); and \(\lambda=(a,0,0)\) gives \(\operatorname{Sym}^a\mathbb C^3\), of dimension \(\tfrac{(a+1)(a+2)}2\).

## Role in this problem

The main line uses the two theorems in three places. First, an algebraic modular form on a definite unitary group takes values in a representation space of the compact group, and its weight is the highest weight: the source forms have weight \((a,0,\dots,0)\) at the a-places, the \(\operatorname{Sym}^a\) of the example above, and are trivial at the other infinite places ([[source-forms]], [[automorphic-forms-definite-unitary]]). Second, Theorem 2 is used in an integral form for the last step of the composite lift: restricting from \(X_m\) to \(Y_m\), of codimension \(1\), needs a branching map from the Weyl module of the weight of \(X_m\) to that of the weight of \(Y_m\) ([[composite-lift]]). The main line uses a variant of the branching law from \(\mathrm{GL}_{n+1}\) to \(\mathrm{GL}_n\): for a pair of interlacing weights it gives an integral matrix that is equivariant for \(\operatorname{diag}(g,z)\) over every field of characteristic zero (up to a character of \(z\)), with an explicit bound for its operator norm, such that every complex matrix equivariant for the unitary block group \(\operatorname{diag}(g,1)\) is a multiple of it; this is multiplicity-free branching. That the matrix is non-zero is not part of the statement. The same uniqueness is used in the last step of the seesaw identity: a matrix coefficient on the top space \(Y_m\) is equivariant for the block group, hence a multiple of the branching map ([[seesaw-identity]]). Third, the character of a discrete series on the compact Cartan subgroup and its formal degree are computed with Weyl's character and dimension formulas, and enter the Bessel systems of Theorem B at the real places ([[bessel-systems]]).

## Sources

- Weyl 1925–1926 (the character formula and the integration formula); Fulton–Harris 1991 (highest weights of \(U(n)\) and \(\mathrm{GL}_n\), the dimension formula); Goodman–Wallach 2009 (branching and the Gelfand–Tsetlin basis); Macdonald 1995 (the tableau expansion of Schur polynomials and branching).
- Lean (commit `72fead10`): `Lib/GLn/Branching/IntegralMap.lean` (`New.exists_branching_matrix`: the integral branching matrix, its norm bound and the uniqueness of equivariant maps; `New.SpansBranchingMaps`); `New/UpperBound/Objects/Columns.lean` (`New.Data.IsBranchingMap`, `New.Data.exists_isBranchingMap`, `New.Data.restrictToY`: the restriction from \(X_m\) to \(Y_m\)); `Lib/DiscreteSeries/Character/WeylCharacterFormula.lean` (`New.Orbital.weyl_character_kTypeChar`, `New.weyl_dimension_formula`).
- Liu, *The Rhythm of Primes*, Appendix B.11, Theorem B.23, p. 467; §16.3, Proposition 16.5, p. 94; §18.8, Proposition 18.13, p. 120.
