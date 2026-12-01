## Statement

Notation as on [[smooth-representations]]; \(k=\mathcal O_F/\varpi\) is the field with \(q\) elements, \(K=\mathrm{GL}_n(\mathcal O_F)\), \(K(1)=1+\varpi M_n(\mathcal O_F)\), and \(K/K(1)\cong\mathrm{GL}_n(k)\).

### Characters of finite groups

Complex representations of a finite group \(\Gamma\) are determined by their characters, and the irreducible characters form an orthonormal basis of the class functions. Brauer's induction theorem: every virtual character is an integral combination of characters induced from one-dimensional characters of elementary subgroups. One degree-zero form of it is: for every representation \(\rho\), \(\chi_\rho-\dim\rho=\sum_ic_i\bigl(\operatorname{Ind}_{H_i}^\Gamma\chi_i-\operatorname{Ind}_{H_i}^\Gamma1\bigr)\) with \(c_i\in\mathbb Z\) and one-dimensional characters \(\chi_i\) of subgroups \(H_i\).

### Green's cuspidal characters and Deligne–Lusztig theory

An irreducible character of \(\mathrm{GL}_n(k)\) is cuspidal if its mean over the unipotent radical of every proper parabolic subgroup vanishes. A character \(\theta\) of \(\mathbb F_{q^n}^\times\) is **regular** if \(\theta^{q^i}\ne\theta\) for \(0<i<n\).

Theorem (Green). The cuspidal irreducible characters of \(\mathrm{GL}_n(k)\) correspond bijectively to the Frobenius orbits of regular characters; the character \(\chi_\theta\) attached to \(\theta\) has degree \(\prod_{i=1}^{n-1}(q^i-1)\), and on an elliptic regular element with eigenvalues \(z,z^q,\dots,z^{q^{n-1}}\) (\(z\) generating \(\mathbb F_{q^n}\)) it takes the value \((-1)^{n-1}\sum_{i=0}^{n-1}\theta(z^{q^i})\).

Deligne and Lusztig construct, from the \(\ell\)-adic cohomology of Deligne–Lusztig varieties, virtual characters \(R_T^\theta\) (\(T\) a Frobenius-stable maximal torus, \(\theta\) a character of \(T^F\)), among which all irreducible characters occur; for the Coxeter torus (\(T^F\cong\mathbb F_{q^n}^\times\)) and regular \(\theta\), \((-1)^{n-1}R_T^\theta=\chi_\theta\).

### Depth zero

The Moy–Prasad filtrations give every irreducible representation a **depth**; for \(\mathrm{GL}_n\), \(\pi\) has depth zero if and only if \(\pi^{K(1)}\ne0\). The depth-zero cuspidal representations are exactly the \(\operatorname{c-Ind}_{F^\times K}^{G}\Lambda\) with \(\Lambda|_K\) inflated from a cuspidal representation of \(\mathrm{GL}_n(k)\); such compact inductions are irreducible and cuspidal (Moy–Prasad, Morris). Two further facts hold in depth zero: (i) if every member of the cuspidal support of \(\pi\) has depth zero, then \(\pi\) has depth zero; (ii) for a standard parabolic \(P=MU\), the vectors fixed by \(K(1)(U\cap K)\) map bijectively onto the vectors of the Jacquet module fixed by the corresponding subgroup of \(M\) (the Moy–Prasad isomorphism for Jacquet modules). The Langlands parameter of a depth-zero cuspidal representation is induced from a tame character of an unramified extension and equals \(\bigoplus_i\theta^{q^i}\) on inertia ([[local-langlands-gln]]).

### Modular representations of algebraic groups

Let \(k\) have characteristic \(p\) and let \(\lambda\) be a dominant weight of \(\mathrm{GL}_N\) with \(\lambda_i-\lambda_j+j-i\le p\) for \(i<j\) (\(\lambda\) in the closure of the lowest \(p\)-alcove). Then the induced module \(\nabla(\lambda)=H^0(\lambda)\) is simple and isomorphic to the Weyl module \(\Delta(\lambda)\) (Jantzen, the linkage principle). Consequence: at primes larger than the spread of \(\lambda\), the integral lattices of the Weyl and dual Weyl modules in a polynomial representation agree locally.

## Examples

\(\mathrm{GL}_2(\mathbb F_3)\). Of the \(8\) characters of \(\mathbb F_9^\times\), \(\theta^3=\theta\) exactly when \(\theta^2=1\); so there are \(6\) regular characters in \(3\) orbits, giving \(3\) cuspidal characters of degree \(q-1=2\). Check: \(\mathrm{GL}_2(\mathbb F_3)\) has \(8\) conjugacy classes, and its irreducible characters are \(2\) one-dimensional characters, \(2\) twists of the Steinberg character, \((q-1)(q-2)/2=1\) principal series and \(q(q-1)/2=3\) cuspidal characters. If \(\theta\) has order \(8\) and \(z\) generates \(\mathbb F_9^\times\), then \(\chi_\theta(z)=-(\zeta_8+\zeta_8^3)=-i\sqrt2\). Compact induction gives a depth-zero cuspidal representation of \(\mathrm{GL}_2(\mathbb Q_3)\), whose parameter on inertia is \(\theta\oplus\theta^3\).

The lowest alcove. For \(\mathrm{GL}_2\) and \(\lambda=(a,0)\) the condition is \(a+1\le p\). For \(a\le p-1\), \(\operatorname{Sym}^a\) is simple; for \(a=p\), \(x^p,y^p\) span a proper submodule, exactly where the condition fails.

## Role in this problem

The main line uses only part of Green's theory, and not through Deligne–Lusztig theory or Brauer's induction theorem: Green's cuspidal class functions are defined directly by Green's formula, and their cuspidality follows from the vanishing of the Möbius function off semisimple classes (half of Crapo's complementation theorem). They are used in three places. First, labels: a monic squarefree polynomial of degree \(r\) over a residue field with non-zero constant term names one of Green's characters of \(\mathrm{GL}_r\) and its idempotent, and the good forms are the image of the idempotents of good families of labels ([[labels-good-forms]], [[green-characters]]); these idempotents are also used to count the forms of bounded defect ([[defect-count]]). Second, the idempotent of an irreducible label, inflated to the finite adelic group, is a test function that is cuspidal at that place, used in the comparison of simple trace formulas ([[simple-trace-formula]]). Third, the depth-zero types given by labels at split places: the main line does not use Moy–Prasad depth or compact induction, but proves directly that for an eigenform with such a type, inertia at that place acts on the attached Galois representation through the tame characters given by the roots of the label polynomial; this is the analogue of “the parameter is \(\bigoplus_i\theta^{q^i}\) on inertia” above ([[lift-settings]], [[galois-reps-definite-unitary]]). Simplicity in the lowest alcove is not used.

## Sources

- Serre 1977 (linear representations of finite groups, Brauer's theorem); Green 1955; Deligne–Lusztig 1976; Digne–Michel 1991; Springer 1974 (Sém. Bourbaki 441); Carter 1985; Moy–Prasad 1994, 1996; Morris 1999; Bushnell–Henniart 2005 (the tame correspondence in depth zero); Jantzen 2003 (representations of algebraic groups, the linkage principle and the lowest alcove).
- Lean (commit `72fead10`): `Lib/LocalGL/Green/CuspidalFunctions.lean` (`New.Hall.isCuspidal_greenCuspidal`: Green's class function is cuspidal; `New.Hall.crapo_complementation`); `Lib/LocalGL/Green/TauFunctions.lean`, `Lib/LocalGL/Green/LabelCharacters.lean` (the characters and idempotents of labels); `Lib/Adelic/TraceFormula/CuspidalType.lean` (cuspidal test functions); `Lib/GaloisRep/LocalGlobal/LabelCompatibility.lean` (`New.GaloisRep.Attached.isLabelledAt`: local–global compatibility for labelled forms at split places).
- Liu, *The Rhythm of Primes*, Appendix B.13, Theorem B.25, p. 469; §15.4, p. 85; Appendix B.23, Theorem B.36, p. 480.
