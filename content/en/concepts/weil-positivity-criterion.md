## Statement

Use the notation of the [[guinand-weil-explicit-formula|Guinand–Weil explicit formula]]: zeros \(\rho=\tfrac12+i\gamma_\rho\), test functions \(g\) and \(h(r)=\int g(u)e^{iru}\,du\). Define **Weil's functional**
\[
W(g)=\sum_\rho h(\gamma_\rho)=h\bigl(\tfrac i2\bigr)+h\bigl(-\tfrac i2\bigr)-g(0)\log\pi+\frac1{2\pi}\int h(r)\frac{\Gamma'}{\Gamma}\Bigl(\frac14+\frac{ir}2\Bigr)dr-2\sum_n\frac{\Lambda(n)}{\sqrt n}g(\log n);
\]
the second equality is the explicit formula, so \(W\) can be computed from the primes and the \(\Gamma\)-function alone. For \(k\in C_c^\infty(\mathbb R)\) put \(\tilde k(u)=\overline{k(-u)}\) and \(\hat k(t)=\int k(u)e^{itu}\,du\).

**Theorem (Weil 1952).** RH holds if and only if \(W(k*\tilde k)\ge0\) for every \(k\in C_c^\infty(\mathbb R)\).

**“\(\Rightarrow\)”.** The transform of \(g=k*\tilde k\) is \(h(t)=\hat k(t)\,\overline{\hat k(\bar t)}\), which for real \(t\) is \(|\hat k(t)|^2\ge0\). Under RH every \(\gamma_\rho\) is real, so \(W(k*\tilde k)=\sum_\rho|\hat k(\gamma_\rho)|^2\ge0\).

**Idea of “\(\Leftarrow\)”.** If there is a zero \(\rho_0=\beta_0+i\gamma_0\) with \(\beta_0\neq\tfrac12\), then \(t_0=-i(\rho_0-\tfrac12)\) is not real; by the functional equation \(1-\bar\rho_0\) is also a zero, corresponding to \(\bar t_0\). The contribution of this pair is \(\hat k(t_0)\overline{\hat k(\bar t_0)}+\hat k(\bar t_0)\overline{\hat k(t_0)}=2\operatorname{Re}\bigl(\hat k(t_0)\overline{\hat k(\bar t_0)}\bigr)\), which need not be non-negative. Weil shows that \(k\) can be chosen so that the negative contribution of this pair outweighs the contributions of all other zeros, and then \(W(k*\tilde k)<0\).

This is a classical result {{status:classical}}; it turns RH into the positive definiteness of a quadratic form built from the primes, but gives no method for proving that positivity.

## Intuition

\(k\mapsto W(k*\tilde k)\) is a Hermitian quadratic form. On the zero side it is a sum of squares \(\sum_\rho|\hat k(\gamma_\rho)|^2\), provided all zeros lie on the line; a zero off the line contributes an indefinite cross term. On the prime side it is a combination of a distribution on the prime powers and the archimedean term. So RH is equivalent to “a certain distribution defined by the primes is positive definite”. Put differently: \(\langle k_1,k_2\rangle_W=W(k_1*\tilde k_2)\) is a Hermitian form on the space of test functions, and under RH it is \(\sum_\rho\hat k_1(\gamma_\rho)\overline{\hat k_2(\gamma_\rho)}\), the \(\ell^2\) inner product of “values at the zeros”; the criterion says that this form is positive semi-definite, so inequalities of Cauchy–Schwarz type hold automatically.

**The function-field analogy.** For curves over finite fields, Weil proved RH through the positivity of the intersection pairing on the surface \(C\times C\) (Castelnuovo's inequality, a case of the Hodge index theorem); the functional \(W\) is the conjectural counterpart of this positivity over number fields. Part II follows a different path to the curve case: the elementary method of Stepanov and Bombieri ([[bombieri-stepanov]], [[weil-conjectures]]).

## Examples

**A test function by hand.** Take \(k=\mathbf 1_{[-a,a]}\) (not smooth, but it can be approximated by smooth functions). Then \(k*\tilde k=(2a-|u|)_+\) is a triangle, \(\hat k(t)=2\sin(at)/t\) and \(h(t)=4\sin^2(at)/t^2\). On the real line it is non-negative, with \(h(0)=4a^2=\bigl(\int k\bigr)^2\). On the imaginary axis \(h(\pm\tfrac i2)=16\sinh^2\tfrac a2>0\): these two terms come from the poles and are positive.

Take \(a=\tfrac12\log2\): the prime term vanishes, and
\[
W=\underbrace{12\sqrt2-16}_{\approx0.9706}-\underbrace{\log2\log\pi}_{\approx0.7935}+\underbrace{(\text{archimedean term})}_{\approx-0.0500}\approx0.1271>0 ,
\]
in agreement with the zero side \(\sum_\rho4\sin^2(a\gamma_\rho)/\gamma_\rho^2\approx0.127\) (the first 600 zeros plus the tail). Here the positivity can simply be computed; the difficulty is to have it for all \(k\) at once, once the support of \(k\) grows and the primes come in.

## Role in this problem

- **Not on the final route.** The route of the main-line paper uses the windowed Landau criterion: a one-sided upper bound for one function \(G_\Lambda\) on a sequence of windows ([[windowed-landau-criterion]]), where the only positivity used is the sign of the residues at real zeros ([[which-positivity-is-used]]) {{status:paper}}. In comparison: Weil's criterion asks for positivity for every test function, the windowed criterion for an upper bound of one function on sparse intervals; both are as strong as RH (the corresponding GRH) ([[window-inequality-strength]]).
- **The announcement's timeline.** Item 4 says “\(W(1_S)\ge0\) via a determinant” and interprets it as Stepanov's argument with multiplicity one, then bootstrapped; item 6 says that \(W\ge0\) for a test function combining the indicators \(1_{(0,1]}\) and \(1_{(0,1/X]}\) (the latter with a coefficient of about \(X^\eta\)) gives a conclusion “\(>1-\eta\)”. The announcement gives no normalization of \(W\) and does not say what that conclusion refers to; no corresponding determinant has been found in the code checked so far ([[stepanov-determinant-idea]], [[timeline-final-grh]]) {{status:unverified}}.

## Common pitfalls

- **Positivity for one test function proves nothing.** For \(k\) with small support, \(W(k*\tilde k)\ge0\) can be verified unconditionally; the criterion asks for all \(k\).
- **\(h\ge0\) is not \(g\ge0\).** What is needed is that \(h\) be non-negative on the real line (\(g\) positive definite), not that \(g\) itself be non-negative. The triangle happens to satisfy both.
- **Not positivity of Landau type.** Landau's theorem uses non-negativity of coefficients (or of a function), Weil's criterion the positive definiteness of a quadratic form; the windowed criterion uses a weakening of the former.
- **Indicator functions need care.** The \(W(1_S)\) of the announcement uses non-smooth test functions; extending \(W\) to such functions requires dealing with the jumps at the boundary, and whether positivity for the extension is equivalent to the original criterion needs a separate argument.

## Sources

- Weil 1952 (Sur les “formules explicites” de la théorie des nombres premiers): the criterion and its proof.
- Bombieri 2000 (Remarks on Weil's quadratic functional in the theory of prime numbers): the quadratic form and local positivity.
- Iwaniec–Kowalski 2004 (*Analytic Number Theory*): explicit formulas and positivity.
- Announcement (alpoge-remark) pp. 3–4, items 4 and 6 of the timeline.
