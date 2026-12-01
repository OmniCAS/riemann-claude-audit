## 定义

读 `grh/src` 中的中间陈述，要知道下面几条约定。它们取自代码自带的阅读指南，在所钉的提交上成立。

1. **命名空间。** 背景库 `Lib` 与论证 `New` 都用命名空间 `New`；例外是 `Statements.lean`、`Main.lean`，以及放在 Mathlib 命名空间里的一些引理与定义。文件夹与命名空间的名字不表示“新”，子命名空间也不一定跟着文件夹走。书中与阅读指南引用名字时常省去前缀 `New.`。
2. **两个固定的字母。** `P : Parameters` 是参数（模数 \(q_0\) 与素数 \(d\)），`D : Data P` 是一组可容许数据；所以 `D.targetForms` 是数据 `D` 的目标形式空间，`D.m` 是提升的次数（[[sizes-of-data]]）。
3. **选出来的对象。** 许多对象由 `choose` 或 `epsilon` 从一个存在性定理中取出，例如 Hermite 空间 `D.spaceY`；它的性质不在定义里，而在旁边的引理中。
4. **加倍的参数。** Harish-Chandra 参数大多以两倍出现，以便是整数；`D.targetParameter` 不加倍。
5. **类充当数据。** 有些数据写成类，陈述中不点名：`ThePrime p` 固定一个素数 \(p\)，`PadicIso ℓ` 固定一个同构 \(\mathbb C\simeq\overline{\mathbb Q}_\ell\)，`PadicPlace p` 固定 \(\mathbb C\to\mathbb C_p\)，`CMType E` 固定嵌入 \(\Phi\)，`WeilData E` 固定 Weil 表示的数据。一条陈述说的是作用域中的那个实例。
6. **类型转换。** 例行的映射被转换隐去：打包的对象当作它的类型读；形式、表示、函子或赋值子环像函数一样作用，例如 `F g`、`ρ g`，以及用 `A x` 表示 `x` 的赋值；`U J` 的元素当作矩阵，`E` 的元素当作 adèle，一个扭当作它的驯顺特征。
7. **自动参数。** 形如 `(h : … := by tac)` 的假设，调用者省略时由策略 `tac` 证明。
8. **局部设定。** 文件中局部的 `seal`、`attribute`、`set_option` 行控制阐释与自动化；局部实例可能影响一条陈述的读法（[[global-settings]]）。

字母常常复用，读时要看上下文。下表是阅读指南列出的几例。

| 字母 | 可能的含义 |
|---|---|
| \(\Phi\) | 无穷位的群 `D.Φ`、CM 类型 `PlaceEmbedding.Φ`，或一个 theta 数据 |
| \(\iota\) | 同构 \(\mathbb C\simeq\overline{\mathbb Q}_\ell\)、一个指标类型，或（注释中）链 `D.lowerChain` |
| \(\varrho\) | `D.ϱ`，或 Heisenberg 算子 |
| \(\psi\) | 加法特征、驯顺部分，或离散序列的系数 |
| \(\theta\)、\(\vartheta\) | 一族扭、theta 泛函或一个本征系；\(\vartheta\) 是一个扭 |
| \(s\) | 指数 `D.towerExp`、一列符号、`D.chosenGL` 的元素，或复变量 |
| \(d\) | 素数 `P.d`，或（注释中）维数 `D.targetDim` |

## 例子

`New/UpperBound/Objects/Rows.lean` 中的 Hermite 空间 \(Y_j\) 是

```lean
def spaceY : Space D.E (D.Y j) (D.signsY j) :=
  (D.exists_space_isStd_of_le_and_gram_eq_of_lt j).choose
```

定义只说它是某个存在性定理给出的空间；它的性质是紧接着的引理 `isStd_spaceY_of_le`（\(j\ge m\) 时空间是标准的）、`spaceY_gram_eq` 与 `exists_spaceY_xFin_eq`。读这样的对象，要读旁边的引理，而不是展开定义。

再看一个类：`Lib/General/Algebra/AdicCompletion.lean` 中的 `class ThePrime (p : outParam ℕ) : Prop extends Fact p.Prime`。一条带 `[ThePrime p]` 的陈述，说的是“对作用域中固定的那个素数 \(p\)”；\(p\) 由实例推出，不必写在陈述里。

## 在本问题中的作用

这些约定只影响中间陈述的读法。五个最终定理与 `Statements.lean` 在根命名空间，不用这些约定（[[main-file]]）。书中各页把代码中的陈述译成数学时，按这些约定读，字母与名字的对应见附录 A 的[[symbol-table]]。

## 出处

- Lean，在提交 `72fead10` 处：`grh/GUIDE.md` 的开头一段、§4（约定）与 §5 后半（类型转换、类充当数据、自动参数）；`New/UpperBound/Objects/Rows.lean`（`New.Data.spaceY`）；`Lib/General/Algebra/AdicCompletion.lean`（`ThePrime`、`PadicIso`）；`Lib/Adelic/Adeles/Basic.lean`（`CMType`）；`New/Reduction/Data/LevelAndTwists.lean`（`New.Data.targetParameter`）。
- Liu，*The Rhythm of Primes*，§3（记号）与附录 C（第 484 页）。
