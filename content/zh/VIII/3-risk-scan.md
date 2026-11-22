# 风险构造扫描

对全库 175,187 个文件做正则匹配（包括注释）{{code-review}}：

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
| `run_cmd`、`run_tac` | 21（见 [VIII.2](#ch:VIII.2)） |
| `import Lean…` | 7（BuildAid 5、元编程 2） |
| `addDecl`、`modifyEnv` | 6 处，在 BuildAid 与 `CutCptCopy` |

## 读法

- 没有 `sorry`、`axiom`、`native_decide` 或任何能让开发留下未完成证明、假设新公理、用未经核验的计算代替证明或关闭内核类型检查的关键字 {{code-review}}。
- 命中的元编程都在 [VIII.2](#ch:VIII.2) 逐一读过：它们改变阐释或复制声明，但最终的证明项都交给内核 {{code-review}}。
- 正则扫描只能排除这些构造的存在，不能代替构建与内核检查 {{code-review}}。

## 与公理输出一致

MIT 记录的 `#print axioms` 输出与此一致：五个最终定理只依赖 `propext`、`Classical.choice`、`Quot.sound`；整个环境的 15 条公理都来自 Lean 核心库 `Init` {{third-party}}。

## 平凡命题

源码中有 12 处“`Prop := True`”或以 `True ∧` 开头的定义，与重构列出的占位相符（[VII.3](#ch:VII.3)）；它们不影响内核意义下的正确性，只影响中间名字的含义 {{code-review}}。
