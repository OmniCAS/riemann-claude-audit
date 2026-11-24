归档是一个声明式的 Lake 项目。本章读它的构建配置、各顶层库的规模，以及全部会执行代码的元编程，确认没有一处关闭或绕过内核检查。

## 构建配置

`lakefile.toml` 是声明式的 TOML：没有 `lakefile.lean`，没有脚本，归档中也没有任何非 `.lean` 文件。`moreLeanArgs` 只有 `--tstack=400000`；`leanOptions` 只调高 `maxHeartbeats` 等资源上限 {{status:code-review}}。

工具链是 `leanprover/lean4:v4.33.1`；Mathlib 固定在官方仓库的 tag v4.33.1。传递依赖 plausible、LeanSearchClient、import-graph、ProofWidgets4、aesop、quote4、batteries、lean4-cli 都指向官方仓库（各自的提交号见本页出处）{{status:code-review}}。MIT 记录称 Mathlib 的 `.olean` 与官方缓存逐字节一致 {{status:third-party}}。

## 规模

按顶层库的文件数与行数 {{status:code-review}}：

| 顶层库 | 文件 | 行数 |
|---|---|---|
| Development | 141,928 | 约 1223 万 |
| Formalism | 18,254 | 约 320 万 |
| GroundTheory | 8,507 | 约 112 万 |
| ReciprocityTheory | 3,845 | |
| CompanionTheory | 2,027 | |
| PositivityTheory | 449 | |
| Lemmata | 167 | |
| BuildAid | 5 | |
| Supplements | 3 | |
| `Main.lean`、`Statements.lean` | 2 | |
| 合计 | 175,187 | 17,374,215 |

`Main` 的静态导入闭包覆盖全部 175,187 个模块。这是文件层面的闭包；定义层面实际的依赖锥更小，有多大是未解决的问题（[未解决的问题](#/open-questions)）{{status:code-review}}。

## 会执行代码的部分

元编程代码全部读过 {{status:code-review}}：

- `BuildAid/D1–D5`：`run_cmd Lean.modifyEnv … nameDenyListExt.addEntry …`，只往“库建议”黑名单里加命名空间，不影响定理。
- `Formalism/HermitianCurvature/…/CutCptCopy.lean`：命令 `cpt_copy_thms` 用 `addDecl` 把一批定义与定理改名复制（替换其中的常量名），只在 `CutMainCpt.lean` 调用一次；`addDecl` 把声明交给内核检查。
- `Formalism/LocalToGlobal/NumberFieldFamilies/OwnStruct.lean`：策略 `kcopy` 按结构体字段重组证明项；`#kcopy_probe` 只打印信息。
- `Formalism/LocalToGlobal/IndefiniteReal/HeckeNonvanishing/Imports.lean`：策略 `kexactB` 把阐释后的项直接赋给目标，跳过阐释器的类型检查；它经由 `kc%`、`kd%` 等小宏在 67 个文件中使用。
- 30 处 `run_tac Lean.Elab.Tactic.liftMetaTactic (… revertAll …)` 与 2 处 `run_tac do`，共 32 处；两处中有一处把一个假设直接赋给目标。
- 一个 `@[positivity]` 扩展。

对 `kexactB` 与直接赋值的证明，阐释器不检查，内核是唯一的检查；以上没有一处关闭或绕过内核检查 {{status:code-review}}。社区的审查笔记记下了同样的情况 {{status:code-review}}。

## 只影响阐释的选项

`allowUnsafeReducibility`（37 处）、`hygiene false`（31 处）、`quotPrecheck false`（7 处）只影响阐释，不影响内核 {{status:code-review}}。

## 出处

- 归档：`lakefile.toml`、`lean-toolchain`、`lake-manifest.json`；元编程文件 `src/BuildAid/`、`src/Formalism/HermitianCurvature/…/CutCptCopy.lean`、`src/Formalism/LocalToGlobal/NumberFieldFamilies/OwnStruct.lean`、`src/Formalism/LocalToGlobal/IndefiniteReal/HeckeNonvanishing/Imports.lean`。
- 社区仓库的核验笔记：<https://github.com/leanprover-community/riemann-hypothesis> 中的 `verification/NOTES.md`。
- MIT 的核验记录（<https://math.mit.edu/~drew/grh/>），2026-11-22 04:35 UTC 的状态：Mathlib `.olean` 与官方缓存的比对。
- 工具链 `leanprover/lean4:v4.33.1`；Mathlib 提交 `0df444a360eaa60ab8c11dca51a86af692955474`（tag v4.33.1）；传递依赖 plausible `b7eb3304`、LeanSearchClient `5f4d51b8`、import-graph `16f02aa7`、ProofWidgets4 `4be2e3d5`、aesop `3448c0bc`、quote4 `92c15be1`、batteries `4488d40d`、lean4-cli `6130a478`。
