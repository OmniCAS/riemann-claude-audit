对全库 175,187 个文件做正则匹配（包括注释）{{status:code-review}}：

| 构造 | 命中文件数 |
|---|---|
| `sorry`、`admit` | 0 |
| `axiom` | 0 |
| `native_decide`、`ofReduceBool`、`ofReduceNat` | 0 |
| `implemented_by`、`@[extern]`、`@[csimp]` | 0 |
| `unsafe`、`opaque` | 0 |
| `#eval`、`#exit`、`initialize` | 0 |
| `debug.skipKernelTC` 及任何 `debug.` 选项 | 0 |
| `syntax`、顶层 `notation` | 0 |
| `partial def` | 2（都在元编程文件里） |
| `run_cmd`、`run_tac` | 37 处，分布在 21 个文件：`run_tac` 32、`run_cmd` 5（见[构建配置与元编程](#/build-config)） |
| `import Lean…` | 7（BuildAid 5、元编程 2） |
| `addDecl`、`modifyEnv` | 6 处，在 BuildAid 与 `CutCptCopy` |

## 读法

- 没有 `sorry`、`axiom`、`native_decide` 或任何能让开发留下未完成证明、假设新公理、用未经核验的计算代替证明或关闭内核类型检查的关键字 {{status:code-review}}。
- 命中的元编程都在[构建配置与元编程](#/build-config) 逐一读过：它们改变阐释或复制声明，但最终的证明项都交给内核 {{status:code-review}}。
- 正则扫描只能排除这些构造的存在，不能代替构建与内核检查 {{status:code-review}}。

## 与公理输出一致

MIT 记录的 `#print axioms` 输出与此一致：五个最终定理只依赖 `propext`、`Classical.choice`、`Quot.sound`；整个环境的 15 条公理都来自 Lean 核心库 `Init` {{status:third-party}}。

## 平凡命题

源码中有 12 处“`Prop := True`”或以 `True ∧` 开头的定义，社区讨论与一份读者导读也指出了这类占位（[第十部 形式化的文献](#/book/part-literature)）；它们不影响内核意义下的正确性，只影响中间名字的含义 {{status:code-review}}。

## 出处

- 归档：全部 175,187 个 `.lean` 文件，本书的正则扫描（2026-11-22）。
- MIT 的核验记录（<https://math.mit.edu/~drew/grh/>），2026-11-22 04:35 UTC 的状态：五个定理的 `#print axioms` 与整个环境的公理。
- 平凡占位与名不副实的中间陈述：社区仓库 issue #39（<https://github.com/leanprover-community/riemann-hypothesis/issues/39>）；M. Jaswal，*The Riemann hypothesis for Dirichlet L-functions [after Levent Alpöge]*，<https://doi.org/10.5281/zenodo.24410057>；`def anyGeometry : GeoP := fun _ _ _ => True` 见归档 `src/Development/AbelianVarietyTheory/Definitions/AutomorphicMembership/OverIx.lean` 第 19 行（本书读源码确认存在，是否在最终依赖锥中未核）。
