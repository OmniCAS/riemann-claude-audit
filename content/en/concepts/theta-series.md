## Definition

Let \(L\subset\mathbb R^m\) be a lattice, \(Q(x)=\tfrac12\,x\cdot x\), and suppose \(Q(L)\subset\mathbb Z\) (an even lattice). The **theta series** of \(L\) is
\[
\theta_L(\tau)=\sum_{x\in L}q^{Q(x)}=\sum_{n\ge0}r_L(n)\,q^n,\qquad q=e^{2\pi i\tau},\ \tau\in\mathfrak H,
\]
where \(r_L(n)=\#\{x\in L:Q(x)=n\}\) is the number of representations of \(n\) by \(L\). For a polynomial \(P\) there is also the weighted theta series \(\theta_{L,P}(\tau)=\sum_{x\in L}P(x)q^{Q(x)}\).

Besides regarding the coefficients as a function of \(\tau\), one can introduce a vector variable. For \(w\in\mathbb C^m\) put
\[
\Theta_L(w)=\sum_{x\in L}\exp\bigl(-\pi\,x\cdot x+2\pi\,x\cdot w\bigr).
\]
It is entire, and for \(\lambda\in L\) and \(\mu\) in the dual lattice \(L^\vee\) ([[dual-lattice]])
\[
\Theta_L(w+\lambda)=e^{\pi\lambda\cdot\lambda+2\pi\lambda\cdot w}\,\Theta_L(w),\qquad \Theta_L(w+i\mu)=\Theta_L(w)
\]
(for the first, replace the summation variable by \(x-\lambda\)). So \(\Theta_L\) is a section of a line bundle on the complex torus \(\mathbb C^m/(L+iL^\vee)\), called the **theta function** of \(L\). Its Taylor coefficients at the origin are values at \(\tau=i\) of theta series weighted by polynomials:
\[
\partial^\nu\Theta_L(0)=\sum_{x\in L}(2\pi x)^\nu e^{-\pi x\cdot x}.
\]

Theorem (modularity). Let \(L\) be an even unimodular lattice (\(L=L^\vee\)) of rank \(m\). Then \(8\mid m\), and \(\theta_L\) is a modular form of weight \(m/2\) for \(\mathrm{SL}_2(\mathbb Z)\) ([[modular-forms]]). More generally, if \(L\) is even, \(m\) is even and \(N\) is the least positive integer with \(N\,Q(L^\vee)\subset\mathbb Z\), then \(\theta_L\in M_{m/2}(\Gamma_0(N),\chi_L)\), where \(\chi_L\) is the quadratic character of discriminant \((-1)^{m/2}\det L\); if \(P\) is a harmonic polynomial of degree \(d\), then \(\theta_{L,P}\) has weight \(m/2+d\) and is a cusp form when \(d>0\).

## Proof

We prove modularity in the unimodular case. Since \(Q(L)\subset\mathbb Z\), \(\theta_L(\tau+1)=\theta_L(\tau)\). For \(f(x)=e^{\pi i\tau\,x\cdot x}\) the Fourier transform is \(\hat f(\xi)=(-i\tau)^{-m/2}e^{\pi i(-1/\tau)\xi\cdot\xi}\). Poisson summation \(\sum_{x\in L}f(x)=\operatorname{covol}(L)^{-1}\sum_{\xi\in L^\vee}\hat f(\xi)\), with \(L=L^\vee\) of covolume \(1\), gives
\[
\theta_L(-1/\tau)=(-i\tau)^{m/2}\,\theta_L(\tau).
\]
If \(8\mid m\), then \((-i)^{m/2}=1\); since \(\tau\mapsto\tau+1\) and \(\tau\mapsto-1/\tau\) generate the action of \(\mathrm{SL}_2(\mathbb Z)\), modularity follows. That \(8\mid m\) follows from the same formula and \((ST)^3=-1\). The general case is proved the same way, with Poisson summation over the cosets of \(L^\vee/L\); the most natural formulation uses the Weil representation ([[weil-representation]]). ∎

## Examples

The \(E_8\) lattice is even unimodular of rank \(8\), and \(M_4(\mathrm{SL}_2(\mathbb Z))\) is one-dimensional, so \(\theta_{E_8}=E_4=1+240\sum\sigma_3(n)q^n\). Hence \(E_8\) has \(240\), \(2160\) and \(6720\) vectors with \(Q=1,2,3\).

Jacobi's \(\theta(\tau)=\sum_{n\in\mathbb Z}q^{n^2}\) is the theta series of \(\mathbb Z\) (here \(Q(x)=x^2\)), of weight \(\tfrac12\). \(\theta^2\in M_1(\Gamma_0(4),\chi_{-4})\) and \(\theta^4\in M_2(\Gamma_0(4))\); these spaces have dimensions one and two, and comparing the first few coefficients gives
\[
r_2(n)=4\sum_{d\mid n}\chi_{-4}(d),\qquad r_4(n)=8\sum_{d\mid n,\ 4\nmid d}d .
\]
For example \(r_2(5)=8\), \(r_2(25)=12\), \(r_2(65)=16\), \(r_4(2)=24\), \(r_4(3)=32\), in agreement with direct counts. The right sides are coefficients of Eisenstein series: the genera of \(\mathbb Z^2\) and \(\mathbb Z^4\) have a single class, and the theta series equals an Eisenstein series; this is the simplest case of Siegel's formula ([[siegel-weil-formula]]).

\(\theta^2\) is also the theta series \(\sum_{x\in\mathbb Z[i]}q^{|x|^2}=1+4q+4q^2+4q^4+8q^5+\cdots\) of the rank-one Hermitian lattice \(\mathbb Z[i]\) (\(h(x,y)=x\bar y\)). Weighted by the order \(4\) of its automorphism group, \(\tfrac14\theta^2\) is the theta lift of the constant function on the definite group \(U(1)\) ([[global-theta-lift]]).

## Role in this problem

Riemann's proof of the functional equation of \(\zeta\) uses the transformation formula of \(\theta(it)\), which is the Poisson summation above with \(m=1\) ([[functional-equation-zeta]]).

On the proof route, theta series are the prototype of theta lifts: adding the theta series of the classes of a genus, weighted by the reciprocal orders of their automorphism groups and by the values of a function on the classes, produces an automorphic form on another group ([[global-theta-lift]]). The matrix entries of a lift of the route are derivatives at the origin of the theta function of a pair of Hermitian lattices, of the same kind as \(\Theta_L\) above, with the lattice replaced by \(\operatorname{Hom}(L,L')\) and the Gaussian by the normalised sigma function of an elliptic curve with complex multiplication ([[elliptic-curves]], [[iterated-theta-lifts]]). For the classical \(\Theta_L\), Taylor coefficients are theta series weighted by polynomials, and they are exactly the values of the theta functional on polynomial vectors in the Fock model of the Weil representation ([[weil-representation]]). If the kernel of the route equals the theta kernel of a Weil representation (the code does not write this out), its matrix entries have the same interpretation ([[global-theta-lift]]). On the side of the records, the kernel of a lift at a good CM point is a short theta series over a coset of a lattice, and its integrality comes from there ([[cm-point-theta-kernels]]).

## Sources

- Serre 1973 (even unimodular lattices, modularity of \(\theta_L\), \(E_8\)); Iwaniec 1997 (theta series of quadratic forms, levels and characters, harmonic polynomials); Grosswald 1985 (Jacobi's formulas for \(r_2\), \(r_4\)); Conway–Sloane 1999 (vector counts of \(E_8\)); Mumford 1983 (theta functions of a vector variable and quasi-periodicity).
- paper-rubinstein-zeta §I.7 (a theta lift as an integral with a theta series as kernel; the matrix entries are derivatives at the origin of theta functions of lattice pairs), Part II §6.1 (the theta series (II.27) of \(\mathbb Z[i]\) and the weights \(1/|\operatorname{Aut}|\)).
- Computations: \(r_2\), \(r_4\) and the vector counts of \(E_8\) checked by direct counting.
