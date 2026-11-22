## 陈述

**Dedekind \(\zeta\) 函数。** 设 \(K\) 是数域，\(n=[K:\mathbb Q]=r_1+2r_2\)（\(r_1\) 个实嵌入、\(r_2\) 对复嵌入），\(\mathcal O_K\) 是整数环，\(d_K\) 是判别式。对 \(\operatorname{Re}s>1\)，
\[
\zeta_K(s)=\sum_{\mathfrak a\neq0}N\mathfrak a^{-s}=\prod_{\mathfrak p}\bigl(1-N\mathfrak p^{-s}\bigr)^{-1},
\]
和遍历 \(\mathcal O_K\) 的非零理想，积遍历非零素理想。经典结果：\(\zeta_K\) 延拓为 \(\mathbb C\) 上的亚纯函数，只在 \(s=1\) 有单极点；完全函数 \(\Lambda_K(s)=|d_K|^{s/2}\Gamma_{\mathbb R}(s)^{r_1}\Gamma_{\mathbb C}(s)^{r_2}\zeta_K(s)\)（\(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\)，\(\Gamma_{\mathbb C}(s)=2(2\pi)^{-s}\Gamma(s)\)）满足 \(\Lambda_K(1-s)=\Lambda_K(s)\)。\(\Lambda_K\) 的零点称为 \(\zeta_K\) 的非平凡零点，都在开带 \(0<\operatorname{Re}s<1\) 内。\(K=\mathbb Q\) 时 \(\zeta_K=\zeta\)。

**扩展黎曼猜想（Extended Riemann Hypothesis，ERH）。** 对每个数域 \(K\)，\(\zeta_K\) 的非平凡零点都在 \(\operatorname{Re}s=\tfrac12\) 上。更一般的形式：对 \(K\) 的每个本原 Hecke 特征 \(\xi\)，Hecke \(L\) 函数 \(L(s,\xi)\)（[[hecke-l-functions]]）的非平凡零点都在 \(\operatorname{Re}s=\tfrac12\) 上；\(\xi\) 平凡时就是 \(\zeta_K\)。

**自守 \(L\) 函数的 GRH。** 对 \(\mathrm{GL}_n(\mathbb A_K)\) 的每个酉尖自守表示 \(\pi\)，标准 \(L\) 函数 \(L(s,\pi)\)（[[automorphic-l-functions]]）的非平凡零点都在 \(\operatorname{Re}s=\tfrac12\) 上。三层陈述依次包含：\(\mathbb Q\) 上的 Dirichlet \(L\) 函数是 \(\mathrm{GL}_1\) 的情形，数域上的 Hecke \(L\) 函数是 \(\mathrm{GL}_1(\mathbb A_K)\) 的情形。

这些都是公开问题 {{status:unverified}}。开发的最终陈述只涉及 Mathlib 的 `riemannZeta` 与 `DirichletCharacter.LFunction`，即 \(\zeta\) 与 Dirichlet \(L\) 函数（[[grh-dirichlet]]、[[final-statement-critical-line-all]]），没有任何数域或 Hecke 特征 {{status:code-review}}。公告说方法“很容易”推广到 GRH，并预期“假以时日”也能得到 ERH；那只是预期，没有陈述，更没有证明 {{status:unverified}}。

## 直观理解

Dirichlet \(L\) 函数描述 \(\mathbb Q\) 上的素数在剩余类中的分布；\(\zeta_K\) 与 Hecke \(L\) 函数描述 \(K\) 的素理想按范数与“方向”的分布。它们各自的零点控制各自的误差项：ERH 给出 Chebotarev 密度定理（[[chebotarev-density]]）的平方根误差与“最小的分裂素数”一类的有效界。

**Dirichlet 的 GRH 覆盖的部分。** 若 \(K/\mathbb Q\) 是 Abel 扩张，由 Kronecker–Weber 定理与导子—判别式公式，\(K\) 对应一个 Dirichlet 特征群 \(X(K)\)，并且
\[
\zeta_K(s)=\prod_{\chi\in X(K)}L(s,\chi^*),
\]
\(\chi^*\) 是诱导 \(\chi\) 的本原特征（[[primitive-character-conductor]]）。所以 Dirichlet \(L\) 函数的 GRH 推出一切 Abel 数域的 ERH。对非 Abel 的 \(K\)，\(\zeta_K/\zeta\) 是 Artin \(L\) 函数的乘积，其中不可约高维表示的因子不是 Dirichlet \(L\) 函数的乘积；Dirichlet 的 GRH 对它们什么也不说。

**术语不统一。** 有的文献把 Dirichlet \(L\) 函数的情形叫 ERH，有的把 Dedekind \(\zeta\) 的情形叫 GRH。本站约定：GRH 指 Dirichlet \(L\) 函数（与开发的陈述一致），ERH 指数域的 Dedekind \(\zeta\) 与 Hecke \(L\) 函数。

## 例子

**\(K=\mathbb Q(i)\)。** 这里 \(X(K)=\{1,\chi_{-4}\}\)，\(\chi_{-4}\) 是模 4 的非平凡特征，\(\zeta_{\mathbb Q(i)}(s)=\zeta(s)L(s,\chi_{-4})\)。逐个 Euler 因子核对：
- \(p=2\) 分歧，\((2)=(1+i)^2\)，左边因子 \((1-2^{-s})^{-1}\)，右边 \(\chi_{-4}(2)=0\)，相同；
- \(p\equiv1\pmod 4\) 分裂为两个范数为 \(p\) 的素理想，左边 \((1-p^{-s})^{-2}\)，右边 \((1-p^{-s})^{-1}(1-\chi_{-4}(p)p^{-s})^{-1}\)，\(\chi_{-4}(p)=1\)；
- \(p\equiv3\pmod 4\) 惰性，一个范数为 \(p^2\) 的素理想，左边 \((1-p^{-2s})^{-1}=(1-p^{-s})^{-1}(1+p^{-s})^{-1}\)，\(\chi_{-4}(p)=-1\)。

系数上：范数为 \(n\) 的理想个数是 \(\sum_{d\mid n}\chi_{-4}(d)\)。\(n=25\) 时是 \(1+1+1=3\)，对应 \((2+i)^2,(2-i)^2,(5)\)。所以 \(\mathbb Q(i)\) 的 ERH 恰好是 RH 加上 \(\chi_{-4}\) 的 GRH，落在开发的陈述之内。

**\(K=\mathbb Q(\sqrt[3]2)\)。** 它的 Galois 闭包的群是 \(S_3\)，\(\zeta_K(s)=\zeta(s)L(s,\rho)\)，\(\rho\) 是 \(S_3\) 的二维不可约表示。看三个素数：\(5\equiv2\pmod 3\) 时 \(x^3-2\equiv(x-3)(x^2+3x+4)\pmod 5\)，\(5\) 分成范数 \(5\) 与 \(25\) 的两个素理想，\(L(s,\rho)\) 的因子是 \((1-5^{-2s})^{-1}\)，Frobenius 的特征值是 \(\pm1\)（对换）；\(2\) 不是模 \(7\) 的立方，\(7\) 惰性，因子是 \((1+7^{-s}+7^{-2s})^{-1}\)，特征值是两个三次单位根（三阶元）；\(4^3=64\equiv2\pmod{31}\) 且 \(31\equiv1\pmod3\)，\(31\) 完全分裂，因子是 \((1-31^{-s})^{-2}\)。\(L(s,\rho)\) 等于 \(\mathbb Q(\sqrt{-3})\) 上一个三次 Hecke 特征的 \(L\) 函数，但不是 Dirichlet \(L\) 函数的乘积，所以 \(\mathbb Q(\sqrt[3]2)\) 的 ERH 不在开发的陈述之内。

## 在本问题中的作用

这一页的作用是划清范围。最终陈述 (S1)–(S5) 是 RH 与一切 Dirichlet 特征的 GRH（[[deep-statement-every-character]]）{{status:code-review}}；它们在 Lean 内核下成立只有第三方报告 {{status:third-party}}。若它们成立，上面的因子分解给出一切 Abel 数域的 ERH；这一推导是经典的，开发中没有写出 {{status:code-review}}。非 Abel 数域的 ERH 与 \(\mathrm{GL}_n\) 的 GRH 都不在陈述之内。

路线内部要用到数域上的对象：虚二次域上的 Hecke 特征与它们的 \(L\) 函数、宿主域等（第三、四、八部）。它们以经典性质进入，例如开发从文献引入的陈述“Hecke \(L\) 函数是整函数且在 \(s=1\) 处不为零”（[[lit-hecke-l-entire-nonzero]]），而不是以关于它们零点位置的假设进入；这类文献陈述与原文的对照见第十部 {{status:unverified}}。公告的推广预期见[[announcement-claim]]。

## 常见误区

- **“GRH 推出 ERH”。** 只对 Abel 数域成立。一般数域需要 Artin \(L\) 函数乃至自守 \(L\) 函数的零点信息。
- **名字。** 读文献时先看清“ERH”“GRH”指哪一类 \(L\) 函数；开发的陈述中只有 Dirichlet 特征。
- **Mathlib 里还写不出 ERH。** 本站固定版本的 `NumberField.dedekindZeta` 是 \(L\) 级数本身（级数不收敛处取 0），没有解析延拓，所以 \(\zeta_K\) 的临界带零点在 Mathlib 中尚无对象可指；RH 与 Dirichlet 的 GRH 则可以直接陈述。

## 出处

- Neukirch 1999（*Algebraic Number Theory*）：Dedekind \(\zeta\) 与 Hecke \(L\) 函数的延拓与函数方程，Abel 域的 \(\zeta_K\) 分解。
- Iwaniec–Kowalski 2004（*Analytic Number Theory*）：自守 \(L\) 函数的 GRH 与术语。
- Lagarias–Odlyzko 1977（Effective versions of the Chebotarev density theorem）：ERH 下的有效 Chebotarev。
- 公告（alpoge-remark）第 1 页：方法推广到 GRH、预期推广到 ERH 的说法。
- Mathlib（本站固定版本）：`Mathlib/NumberTheory/NumberField/DedekindZeta.lean`（`NumberField.dedekindZeta`）。
- 归档：`src/Statements.lean`、`src/Main.lean`（五条最终陈述）。
