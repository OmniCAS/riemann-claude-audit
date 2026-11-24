## Statement

Let \(X\) be a smooth projective variety of dimension \(n\) over \(\mathbb C\), \(K_X\) its canonical bundle and \(L\) a line bundle on \(X\).

Definitions. \(L\) is **nef** if \(L\cdot C=\deg(L|_C)\ge0\) for every irreducible curve \(C\subset X\), and **big** if \(h^0(X,L^{\otimes m})\ge c\,m^n\) for some \(c>0\) and all large \(m\) divisible enough. For nef \(L\), asymptotic Riemann–Roch gives \(h^0(X,L^{\otimes m})=\frac{(L^n)}{n!}m^n+O(m^{n-1})\), so a nef line bundle is big exactly when its top self-intersection \((L^n)\) is positive. Ample bundles are nef and big; the converse fails.

Theorem (Kawamata–Viehweg vanishing). If \(N\) is nef and big, then \(H^q(X,K_X\otimes N)=0\) for all \(q>0\).

For \(N\) ample this is Kodaira's vanishing theorem. Nadel's vanishing theorem generalises it further: for a line bundle \(L\) with a singular Hermitian metric \(h\) whose curvature current is strictly positive, \(H^q(X,K_X\otimes L\otimes\mathcal J(h))=0\) for \(q>0\), where \(\mathcal J(h)\) is the multiplier ideal; Kawamata–Viehweg follows by choosing a suitable metric.

Theorem (Hironaka; resolution of singularities). Let \(X\) be a reduced scheme of finite type over a field of characteristic \(0\). There is a proper birational morphism \(X'\to X\), a composite of blow-ups along smooth centres, with \(X'\) smooth and an isomorphism over the smooth locus of \(X\). For an ideal sheaf \(\mathcal I\) on a smooth variety there is such a sequence of blow-ups after which \(\mathcal I\cdot\mathcal O_{X'}\) is invertible and its zero set is a divisor with simple normal crossings (**principalisation**). Constructive and functorial proofs choose the centres through derivative ideals and hypersurfaces of maximal contact (Włodarczyk, Kollár).

## Example

On \(\mathbb P^1\), \(\mathcal O(d)\) is nef exactly when \(d\ge0\) and big exactly when \(d\ge1\), and \(K=\mathcal O(-2)\). For \(d\ge1\), \(H^1(\mathbb P^1,\mathcal O(d-2))\cong H^0(\mathbb P^1,\mathcal O(-d))^\vee=0\), as the theorem says. For \(d=0\), nef but not big, \(H^1(\mathbb P^1,\mathcal O(-2))\cong H^0(\mathbb P^1,\mathcal O)^\vee\cong\mathbb C\neq0\): bigness cannot be dropped.

Nef and big but not ample: on the blow-up \(\pi\colon X\to\mathbb P^2\) at a point with exceptional curve \(E\), \(L=\pi^*\mathcal O(1)\) has \(L\cdot E=0\) and \((L^2)=1\). So \(L\) is nef and big but not ample, Kodaira's theorem does not apply, and Kawamata–Viehweg gives \(H^q(X,K_X\otimes L)=0\) for \(q>0\).

Resolution of the cusp \(y^2=x^3\): blow up the origin; in the chart \(y=xy_1\) the total transform is \(x^2(y_1^2-x)=0\), and the strict transform \(y_1^2=x\) is smooth.

## Role in this problem

These are tools of the effective arithmetic Hilbert–Samuel inequality on the archimedean side ([[arithmetic-hilbert-samuel]], [[cusp-form-covolume-bound]]). Its Chow-form determinant argument needs sections of high powers of the Hodge bundle with controlled cohomology, which Kawamata–Viehweg vanishing, obtained in the code from Nadel's theorem, and a Bertini theorem provide {{status:code-review}}; on a Shimura variety the relevant bundles are nef and big but need not be ample on every model. Resolution and principalisation in characteristic \(0\) are among the named covolume inputs, and the flat-degree statement of the covolume bound is derived on the route from embedded resolution and GAGA for sections {{status:code-review}}. These inputs are compared one by one with the published theorems of the same names on [[lit-kawamata-viehweg]] and [[lit-resolution-char-zero]]: Kawamata–Viehweg vanishing (with the canonical bundle a code definition not unfolded) and principalisation with a simple normal crossings boundary are faithful; the code's Nadel vanishing and point separation are weaker; resolution in characteristic zero is weaker, without the assertion that the centres are smooth.

## Sources

- Kawamata 1982, Viehweg 1982 (the vanishing theorem); Nadel 1990 (multiplier ideals); Lazarsfeld 2004 (nef and big line bundles, asymptotic Riemann–Roch, vanishing theorems); Hironaka 1964 (resolution of singularities); Włodarczyk 2005, Kollár 2007 (constructive resolution and principalisation).
- paper-adriazola-route §4.6 (Kawamata–Viehweg vanishing and a Bertini theorem in the Chow-form argument); paper-jaswal-zenodo §4.6 (the flat degree from embedded resolution and GAGA for sections), §6 (the covolume inputs: resolution and principalisation in characteristic zero, Kawamata–Viehweg vanishing from Nadel's theorem).
