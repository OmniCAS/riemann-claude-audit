## 陈述

设 \(\chi\) 是模 \(N\) 的 [[dirichlet-character|Dirichlet 特征]]，由模 \(N^*\) 的本原特征 \(\chi^*\) [[induced-character|诱导]]（\(N^*\mid N\)）。则作为 \(\mathbb C\) 上的亚纯函数

\[
L(s,\chi)=L(s,\chi^*)\prod_{p\mid N}\bigl(1-\chi^*(p)\,p^{-s}\bigr).
\]

\(p\mid N^*\) 的因子等于 1（因为 \(\chi^*(p)=0\)），所以真正多出的只是 \(p\mid N\)、\(p\nmid N^*\) 的因子。

**证明。** 对 \(\operatorname{Re}s>1\)，两边的 [[euler-product|Euler 乘积]]逐个素数比较：\(p\nmid N\) 时 \(\chi(p)=\chi^*(p)\)，因子相同；\(p\mid N\) 时 \(\chi(p)=0\)，左边的因子是 1，右边 \(L(s,\chi^*)\) 中的因子 \((1-\chi^*(p)p^{-s})^{-1}\) 恰好被乘上的 \(1-\chi^*(p)p^{-s}\) 抵消。两边都在 \(\mathbb C\) 上亚纯，由唯一性定理恒等式对一切 \(s\) 成立。\(\chi\) 平凡时两边在 \(s=1\) 都有极点。

**多出的零点在哪里。** 设 \(p\mid N\)、\(p\nmid N^*\)，则 \(|\chi^*(p)|=1\)，写 \(\chi^*(p)=e^{i\theta}\)。因子 \(1-\chi^*(p)p^{-s}\) 是整函数，零点恰为
\[
s=\frac{i(\theta+2\pi k)}{\log p}\qquad(k\in\mathbb Z),
\]
全在虚轴 \(\operatorname{Re}s=0\) 上，都是单零点，间隔 \(2\pi/\log p\)。在 \(\operatorname{Re}s>0\) 上 \(|\chi^*(p)p^{-s}|=p^{-\operatorname{Re}s}<1\)，因子不为零（[[euler-factor-nonvanishing]]）。

**推论。** 在 \(\operatorname{Re}s>0\) 上（特别是在临界带 \(0<\operatorname{Re}s<1\) 内），\(L(s,\chi)\) 与 \(L(s,\chi^*)\) 的零点相同，阶数也相同。

Mathlib 中这是 `DirichletCharacter.LFunction_changeLevel`：对 `changeLevel hMN χ` 陈述，乘积遍历 \(N\) 的全部素因子，假设“\(\chi\neq1\) 或 \(s\neq1\)”以排除平凡特征在极点处的约定值。

## 直观理解

非本原特征的 \(L\) 函数就是本原的那个少乘了几个 Euler 因子。把因子 \((1-\alpha p^{-s})^{-1}\)（\(|\alpha|=1\)）拿掉，等于乘上 \(1-\alpha p^{-s}\)：它的模在 \(1-p^{-\sigma}\) 与 \(1+p^{-\sigma}\) 之间，作为 \(t=\operatorname{Im}s\) 的函数周期为 \(2\pi/\log p\)，只有 \(\sigma=0\) 时才能碰到 0。所以这些因子改变的只是虚轴上的零点，临界带里的数学完全由本原特征决定。

## 例子

**模 15，由 \(\chi_{-3}\) 诱导**（特征的值见 [[induced-character]]）。\(N=15\)、\(N^*=3\)：\(p=3\) 的因子是 1，\(p=5\) 的因子是 \(1-\chi_{-3}(5)5^{-s}=1+5^{-s}\)。所以
\[
L(s,\chi)=L(s,\chi_{-3})\,(1+5^{-s}).
\]
- \(s=1\)：\(L(1,\chi_{-3})=1-\tfrac12+\tfrac14-\tfrac15+\cdots=\tfrac{\pi}{3\sqrt3}\approx0.604600\)，乘以 \(\tfrac65\) 得 \(L(1,\chi)\approx0.725520\)（直接对模 15 的级数数值求和得 \(0.7255197\)）。
- \(s=0\)：\(L(0,\chi_{-3})=\tfrac13\)，因子为 2，\(L(0,\chi)=\tfrac23\)。
- 多出的零点：\(5^{-s}=-1\)，即 \(s=(2k+1)\pi i/\log5\)，\(k\in\mathbb Z\)；最靠近实轴的是 \(\pm1.95198\,i\)。临界带内一个也不多。

**平凡特征在 \(s=0\) 的零点阶数。** \(L(s,\mathbf 1_6)=\zeta(s)(1-2^{-s})(1-3^{-s})\)。两个因子在 \(s=0\) 都有单零点，而 \(\zeta(0)=-\tfrac12\neq0\)，所以 \(L(s,\mathbf 1_6)\) 在 \(s=0\) 有二阶零点；一般地，\(L(s,\mathbf 1_N)\) 在 \(s=0\) 的零点阶数是 \(N\) 的不同素因子的个数。虚轴上其余的零点分别是 \(2\pi ik/\log2\) 与 \(2\pi ik/\log3\)（\(k\neq0\)），两族只在 \(s=0\) 重合，因为 \(\log2/\log3\) 是无理数。

[[dirichlet-l-function]] 中模 12 由 \(\chi_4\) 诱导的例子与模 3 平凡特征的例子是同一现象。

## 在本问题中的作用

- **从本原到一切特征：\((\mathrm{ZF})\Rightarrow(\mathrm{ZF}^*)\)。** 若每个本原特征在 \(\operatorname{Re}s>\tfrac12\) 上不为零，则由本页的关系与 Euler 因子非零，每个特征也如此（[[zf-implies-zf-star]]）。归档中 `UpperTheory.Top.imprimitive` 的类型就是这一蕴含 {{status:code-review}}。这里还要用到：\(\chi\neq\mathbf 1_N\) 时 \(\chi^*\neq\mathbf 1_1\)（[[induced-character]]）。
- **末端推导：(S3) 由本原情形得到。** 本站认证的 `RHAudit.factor_ne_zero` 证明 \(\operatorname{Re}s>0\) 时 \(1-\psi(p)p^{-s}\neq0\)（只用 \(|\psi(p)|\le1\)），`RHAudit.prim_zero` 用 `LFunction_changeLevel` 把 \(L(s,\chi)\) 在临界带中的零点转为 \(L(s,\chi^*)\) 的零点（[[critical-line-all]]、[[endgame-reduction]]）{{status:certified}}。所以对一切特征陈述的 (S3) 与只对本原特征的 (S4) 强度相同（[[final-statement-critical-line-all]]）。
- **末端所用的标准事实之一**（[[standard-facts-m1-m10]]）：末端推导所用的 Mathlib 事实中，涉及非本原特征的只有这一条（连同 \(|\chi(n)|\le1\)）。

## 常见误区

- **“非本原 \(L\) 函数有更多零点”只在虚轴上成立。** 统计零点（例如零点计数或 GRH）时，惯例是只看临界带，二者无差别。
- **函数方程不能直接用于非本原特征。** 多出的因子 \(1-\chi^*(p)p^{-s}\) 在 \(s\mapsto1-s\) 下不对称；末端推导总是先换到 \(\chi^*\)。
- **左半平面的平凡零点不变。** 多出的因子是整函数，所以 \(L(s,\chi)\) 保留 \(L(s,\chi^*)\) 在 \(\operatorname{Re}s<0\) 上的全部平凡零点；它只在虚轴上多出零点。

## 出处

- Davenport 2000（*Multiplicative Number Theory*）：诱导特征的 \(L\) 函数。
- Mathlib（固定版本 tag v4.33.1）：`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`（`LFunction_changeLevel`）；`Mathlib/NumberTheory/DirichletCharacter/Basic.lean`（`changeLevel_primitiveCharacter`）。
- 代码地图导读（paper-jaswal-zenodo）§2.2（本原到一切特征的归约）。
- 归档：`src/Development/AutomorphicArithmetic/CharacterBoxes/Imprimitive.lean`（`UpperTheory.Top.imprimitive`）；`src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean`（`Claim.factor_ne_zero`、`Claim.prim_zero`）。
- 本仓库：`lean/Solution/Endgame.lean`（`RHAudit.factor_ne_zero`、`RHAudit.prim_zero`）、`lean/comparator/endgame.json`。
