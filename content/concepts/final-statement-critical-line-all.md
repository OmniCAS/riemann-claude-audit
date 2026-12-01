## 陈述

第四与第五个最终定理是

```lean
theorem LFunction_eq_zero_re : DirichletLZerosOnLine := New.zeros_on_line New.grh

theorem LFunction_eq_zero_re_of_isPrimitive : PrimitiveDirichletLZerosOnLine :=
  fun N _ χ _ ↦ LFunction_eq_zero_re N χ
```

它们的类型定义在 `Statements.lean`：

```lean
def DirichletLZerosOnLine : Prop :=
  ∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ),
    0 < s.re → s.re < 1 → DirichletCharacter.LFunction χ s = 0 → s.re = 1 / 2

def PrimitiveDirichletLZerosOnLine : Prop :=
  ∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N), χ.IsPrimitive →
    ∀ s : ℂ, 0 < s.re → s.re < 1 → DirichletCharacter.LFunction χ s = 0 → s.re = 1 / 2
```

读成数学：

(S3) 对每个 \(N\ge1\)、每个模 \(N\) 的 Dirichlet 特征 \(\chi\)（本原与否均可）与每个 \(s\)：若 \(0<\operatorname{Re}s<1\) 且 \(L(s,\chi)=0\)，则 \(\operatorname{Re}s=\tfrac12\)。

(S4) 同一陈述，只对本原特征 \(\chi\)。

(S4) 是教科书上 Dirichlet \(L\) 函数的[[grh-dirichlet|广义黎曼猜想]]的标准形式：对本原特征，非平凡零点恰好是开带 \(0<\operatorname{Re}s<1\) 中的零点。量词、特征与 \(L\) 函数的读法同[[final-statement-nonvanishing]]。

### 本原的定义

Mathlib 定义 `χ.IsPrimitive` 为 `conductor χ = N`：导子，即 \(\chi\) 能经由 \(\mathbb Z/d\mathbb Z\) 分解的最小的 \(d\mid N\)，等于模数本身。这与经典定义一致。模 \(1\) 的特征导子为 \(1\)，是本原的，所以 (S4) 在 \(N=1\) 时说 \(\zeta\) 在开带内的零点都在线上；模 \(N>1\) 的主特征不是本原的。

### 为什么写成“开带内的零点”

(S3) 对一切特征量化，就不能写“非平凡零点”。设模 \(N\) 的 \(\chi\) 由本原特征 \(\chi^*\) 诱导，则在 \(s\neq1\) 时
\[
L(s,\chi)=L(s,\chi^*)\prod_{p\mid N}\bigl(1-\chi^*(p)p^{-s}\bigr),
\]
多出的 Euler 因子在直线 \(\operatorname{Re}s=0\) 上有无穷多个零点，它们既不平凡也不在临界线上。写成开带内的零点恰好把它们排除：在 \(\operatorname{Re}s\neq0\) 上 \(|\chi^*(p)p^{-s}|=p^{-\operatorname{Re}s}\neq1\)（\(\chi^*(p)\neq0\) 时），因子不为零，所以 \(L(s,\chi)\) 与 \(L(s,\chi^*)\) 在开带内零点相同。开带也排除了另一类零点：每个非主的偶特征都有 \(L(0,\chi)=0\)。

因此 (S3) 与 (S4) 等价。(S4) 是 (S3) 的特例；反过来，(S3) 中 \(\chi\) 的开带零点就是 \(\chi^*\) 的开带零点，由 (S4) 对 \(\chi^*\) 得到。两者既没有谁更强，也没有谁更弱。

## 例子

模 \(12\) 有 \(\varphi(12)=4\) 个特征：主特征（导子 \(1\)），由 \(\chi_{-4}\) 诱导的特征（导子 \(4\)），由 \(\chi_{-3}\) 诱导的特征（导子 \(3\)），以及 \(\chi_{12}=\chi_{-4}\chi_{-3}\)，它在 \(n\equiv1,5,7,11\pmod{12}\) 上取 \(1,-1,-1,1\)，导子为 \(12\)。所以 (S4) 在 \(N=12\) 时只涉及 \(\chi_{12}\)，(S3) 涉及全部四个；其余三个的开带零点分别是 \(\zeta\)、\(L(s,\chi_{-4})\)、\(L(s,\chi_{-3})\) 的零点，已由 (S4) 在 \(N=1,4,3\) 时覆盖。

再看由 \(\chi_{-4}\) 诱导的模 \(12\) 特征 \(\chi\)。因为 \(\chi_{-4}(3)=-1\)，
\[
L(s,\chi)=L(s,\chi_{-4})\,(1+3^{-s}).
\]
因子 \(1+3^{-s}\) 在 \(s=(2k+1)\pi i/\log3\) 处为零，离实轴最近的是 \(s\approx\pm2.8596\,i\)。它们在 \(\operatorname{Re}s=0\) 上，不在开带内，(S3) 不涉及它们；开带内的零点就是 \(L(s,\chi_{-4})\) 的零点，第一个约为 \(\tfrac12+6.0209\,i\)。若把 (S3) 写成“除平凡零点外，零点都在临界线上”，\(2.8596\,i\) 就是反例。

## 在本问题中的作用

(S3) 的证明项 `New.zeros_on_line New.grh` 是[[endgame-reduction]]中定理 1 的 (S3) 部分：开带内的零点 \(s\) 经函数方程给出 \(\bar\chi\) 在 \(1-s\) 处的零点（那一页的命题 6，非本原特征先换到诱导它的本原特征），而 (S2) 排除 \(\operatorname{Re}s>\tfrac12\) 与 \(\operatorname{Re}(1-s)>\tfrac12\)，所以 \(\operatorname{Re}s=\tfrac12\)。(S4) 的证明项不再经过函数方程：它把本原性这个假设丢掉，直接用 (S3)。

两条陈述的文字与原始归档中同名的定义相同；社区对那份文字给出了 (S4) 与一份独立写成的 GRH 陈述等价的机器证明，见[[community-checks]]。

## 出处

- Lean，在提交 `72fead10` 处对照：`Main.lean`（`LFunction_eq_zero_re`、`LFunction_eq_zero_re_of_isPrimitive`）；`Statements.lean`（`DirichletLZerosOnLine`、`PrimitiveDirichletLZerosOnLine`）；`New/Main.lean`（`New.zeros_on_line`）；`Lib/Analytic/ZeroSymmetry.lean`（`New.gammaFactor_eq_zero_or_LFunction_one_sub_eq_zero`）。
- Mathlib，所钉的提交 `56a005855ea17e0b0958f73ec801ae140b0a1679`：`Mathlib/NumberTheory/DirichletCharacter/Basic.lean`（`DirichletCharacter.IsPrimitive`、`DirichletCharacter.conductor`）；`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`（`LFunction_changeLevel`）。
- Liu，*The Rhythm of Primes*，§1.1（第 3 页，定理 1.2 (a) 与陈述 (3)(4)）、定理 9.8（第 38 页）。
- Davenport 2000：本原特征、导子、诱导特征与 Euler 因子。数值用双精度计算。
