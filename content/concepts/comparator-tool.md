## 内容

**comparator** 是 Lean 官方组织维护的一个检查程序，回答这样一个问题：有一份可信的**挑战文件**（challenge），只导入可信的库，写出若干定理的陈述，证明留作 `sorry`；又有一份不可信的**解答**（solution），声称证明了这些定理。怎样不读解答就能确定，它证明的恰好是挑战文件中的陈述，只用了允许的公理，并且证明被内核接受？

### 配置

comparator 读一个 JSON 配置。本书核验末端推导所用的配置是

```json
{
    "challenge_module": "Challenge.Endgame",
    "solution_module": "Solution.Endgame",
    "theorem_names": [
        "RHAudit.endgame_riemannHypothesis",
        "RHAudit.endgame_zeta_zeros_on_line",
        "RHAudit.endgame_zeros_on_line_all",
        "RHAudit.endgame_zeros_on_line_primitive"
    ],
    "permitted_axioms": ["propext", "Quot.sound", "Classical.choice"],
    "enable_nanoda": false
}
```

它指明两个模块、要比对的定理名与允许的公理（[[standard-axioms]]）；`enable_nanoda` 为真时，另用独立实现的 nanoda 内核再检查一遍。

### 检查的步骤

1. 在沙箱中构建挑战模块，再用 [[lean4export]] 导出：要比对的定理、允许的公理、内核内建的原语常量（自然数的加、乘、最大公因数等运算，内核对它们有加速的实现），以及这些常量传递依赖的全部声明。
2. 在沙箱中构建解答模块，以同样的名单导出。
3. 陈述比对。对每个定理名，两边必须都是定理，名字、宇宙参数与类型逐项相同。这是语法上的相等：比较的是导出后的项，不展开定义。然后沿类型中出现的常量递归下去：每个常量在两边必须完全相同，定义连同它的定义体一起比较。所以解答不能换掉 `riemannZeta` 的定义，也不能换掉陈述间接用到的任何常量。被比对的定理本身只比较类型，不比较证明。
4. 公理检查。从解答中的这些定理出发，遍历它们的类型与证明用到的全部常量；遇到公理，必须在允许的名单里。
5. 内核检查。把解答的导出从空环境开始逐个声明重放进 Lean 内核（若开启，先交给 nanoda）。导出包含这些定理的整个依赖闭包，所以被检查的不只是最后几步，而是证明用到的每一个声明，包括 Mathlib 中的。

五步都通过，程序以退出码 \(0\) 结束，打印 `Your solution is okay!`。

### 它保证什么，依赖什么

在下面的前提下，名单中的每个定理都证明了与挑战文件相同的陈述，只用允许的公理，并被内核接受：挑战文件与它的导入闭包、构建配置是可信的；运行前没有编译过解答或其他可能有害的文件，以免挑战文件在构建时被篡改；沙箱 landrun 正常工作，解答不能逃出沙箱；Lean 内核是正确的（开启 nanoda 时，只需两个内核之一正确）；不以特权用户运行。

它不保证挑战文件的陈述就是想要的数学命题。comparator 把“这个巨大的开发证明了什么”换成“这个只导入 Mathlib 的小文件说了什么”，后者仍要人来读（[[statement-faithfulness]]）。

### 为什么要比对原语与定义

如果只比较定理的类型，解答可以在别处动手脚。例如 comparator 自带的一个测试中，解答在 `prelude` 模式下重新定义 `Nat.gcd` 为恒等于 \(0\) 的函数，再利用内核对 `Nat.gcd` 的内建求值得到矛盾，“证明” `False`。正因如此，内核的原语常量也在比对名单中，两边必须相同。同样，因为比对不展开定义，挑战文件若用到一个由开发自己定义的命题常量，就必须连同定义一起写出，由 comparator 检查两边的定义相同（[[full-development-config]]）。

## 例子

本书对末端推导的核验是一个完整的实例。挑战文件 `Challenge/Endgame.lean` 只导入 Mathlib，写出四个定理，每个都以半平面非零为显式假设，结论分别是 Mathlib 的 `RiemannHypothesis`、展开写出的 (S1)、一切特征的临界线与本原特征的临界线。解答文件 `Solution/Endgame.lean` 也只导入 Mathlib，证明改写自开发的末端文件。comparator（tag v4.33.0，用 Lean v4.33.1 构建）依次构建、导出、比对、检查公理、内核重放，以退出码 \(0\) 结束 {{status:certified}}（[[endgame-reduction]]）。

若把解答中某个假设的 `1 / 2 < s.re` 改成 `1 / 2 ≤ s.re`，第 3 步就会报告陈述不匹配；若在解答中用 `axiom` 引入一条辅助命题来完成证明，第 4 步会报告非法公理。按 comparator 的源码，这两种改动分别在陈述比对与公理检查两步被拦下；它自带的测试项目里有同类的例子。

在 macOS 上没有 landrun，本书运行时用了一个不做隔离的直通层。这只因为解答是本书自己写的代码才可以接受；检查不可信的代码，必须在真正的沙箱中运行。

## 在本问题中的作用

本书唯一的“认证”标签就是一次 comparator 运行：末端推导（[[endgame-reduction]]）。对整个开发，本书写好了配置而没有运行（[[full-development-config]]）。他人对整个开发运行的 `lake comparator`（v4.36.0）在所引用的记录中已通过陈述比对与公理检查，内核阶段仍在运行 {{status:third-party}}；另有两种独立实现的陈述比对，见[[verified-compare-meaning]]与[核验现状](#/verification-status)。检验一项形式证明公告的四问中，第三问“是否证明了所述定理”正是 comparator 要回答的问题（[[buzzard-four-questions]]）。

## 常见误区

- **以为 comparator 检查陈述的含义。** 它只检查两份文件的陈述相同；挑战文件说的是不是黎曼猜想，要人来读。
- **以为它只检查最后一步。** 内核重放的是解答的整个依赖闭包。
- **以为比对会展开定义。** 比对是语法上的；同一命题的两种写法，例如 (S1) 与 (S1′)，在 comparator 看来是两个不同的陈述。
- **以为通过就说明数学被理解了。** 它说明的是机器检查一轴上的事，不涉及有没有可读的书面证明（[[three-state-summary]]）。

## 出处

- comparator：<https://github.com/leanprover/comparator>，tag v4.33.0，提交 `3927ad38`：`README.md`（配置、前提与保证、定义空位）、`Main.lean`（构建、导出、原语常量名单、内核重放）、`Comparator/Compare.lean`（陈述比对）、`Comparator/Axioms.lean`（公理检查）、`tests/projects/`（`simple_mismatch`、`simple_axiom_issue`、`simple_kind_mismatch`、`primitive_issue`）。
- lean4export：<https://github.com/leanprover/lean4export>，tag v4.33.0，提交 `15f6055e`。
- 本仓库：`lean/comparator/endgame.json`、`lean/comparator/endgame-axioms.txt`、`lean/Challenge/Endgame.lean`、`lean/Solution/Endgame.lean`、`lean/scripts/comparator/`、`lean/README.md`；运行日期 2026-11-22。
- Lean 社区文档《Did you prove it?》，<https://leanprover-community.github.io/did_you_prove_it.html>；方法论四问：blog-xena-checked-in-lean。
- 他人的运行：MIT 的核验记录（verify-mit-sutherland）。
