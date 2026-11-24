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

An automorphic form on a definite unitary group takes values, at each infinite place, in an irreducible representation of the compact group \(U(n)\), and the highest weight of that representation is the weight of the form ([[automorphic-forms-definite-unitary]]). In the chain of the route the vectors are polynomials in a matrix variable, and the decomposition of polynomials under \(U(N_j)\times U(N_{j+1})\) is given by \((\mathrm{GL}_n,\mathrm{GL}_m)\) duality, every block of which is one of the \(\pi_\lambda\) here ([[reductive-dual-pairs]]).

The chain carries a set of parameters: \(k\) half-integers \(u_1>\dots>u_k\) and \(k-1\) integers \(v_1,\dots,v_{k-1}\) with strict interlacing \(u_1>v_1>u_2>\dots>v_{k-1}>u_k\), together with \(m\) pairs of integers spaced at least \(\tfrac{t+3}2\) apart (\(k\) even, [[words-and-codes]]). By Theorem 2 the first two groups are exactly the Harish-Chandra parameters of a pair \(\pi_\lambda,\pi_\mu\) of representations of \(U(k)\supset U(k-1)\) linked by branching. The weight \(a_\tau\) of a top \(\tau\) in the accounting is tied to these parameters: the first and last coordinates are \(a_\tau+\tfrac{k-1}2\) and \(-c_\tau-\tfrac{k-1}2\), so the first and last coordinates of the highest weight are \(a_\tau\) and \(-c_\tau\), where \(c_\tau\ge b'\) is an integer ([[seven-inequalities]]). Multiplicity-free branching shows that an invariant functional on \(U(n)\supset U(n-1)\) is unique up to a constant on each pair of irreducible representations; this is the classical reason why such periods are determined only up to a scalar ([[bessel-periods]]). The period identities of the code along the chain are themselves derived from an identity of theta integrals, and they too hold only up to a non-zero constant ([[seesaw-along-chain]]).

## Sources

- Weyl 1925–1926 (the character formula and the integration formula); Fulton–Harris 1991 (highest weights of \(U(n)\) and \(\mathrm{GL}_n\), the dimension formula); Goodman–Wallach 2009 (branching and the Gelfand–Tsetlin basis); Macdonald 1995 (the tableau expansion of Schur polynomials and branching).
- paper-adriazola-route §4.3 (the weights \(a_\tau\) and the parameters of the forms on the unitary group of rank \(k\), with first and last coordinates \(a_\tau+\tfrac{k-1}2\), \(-c_\tau-\tfrac{k-1}2\), written there \(a_t\), \(b_t\)), §4.7 (the role of multiplicity-free branching from \(U(n+1)\) to \(U(n)\) in the seesaw).
- alpoge-lean-archive: `src/Formalism/LocalRingCardinality/Params.lean` (`HCParam`: strict interlacing of the half-integers `u` and the integers `v`, and the spacing conditions on `b`, `e`).
