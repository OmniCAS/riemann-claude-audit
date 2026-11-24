## 内容

### 名字解析

同一段 Lean 文字可以因上下文而指向不同的常量。要让最终陈述中的 `RiemannHypothesis` 说的不是 Mathlib 的黎曼猜想，有几种办法：在一个被打开的命名空间里声明同名的常量；用 `export` 把别处的同名常量引进来；用 `notation`、`macro` 或 `syntax` 改写这段文字；或者引入一个改变运算含义的局部实例。在根命名空间重新声明一个已有的名字是不可能的，导入时会因重复声明而报错。名字解析检查就是逐一排除这些可能。

本书按下面三步读了源码 {{status:code-review}}。

1. 定义四个命题的文件只导入 Mathlib，所以其中的名字是在只有 Mathlib 的环境里解析的。写出五个最终定理的文件只导入这个文件与一个汇总模块，没有 `open`，没有命名空间，所以其中直接出现的 `RiemannHypothesis` 只能解析到根命名空间的常量。
2. 对全部 175,187 个文件扫描：根命名空间与 `DirichletCharacter` 命名空间中没有任何声明与 `RiemannHypothesis`、`riemannZeta`、`DirichletCharacter`、`LFunction`、`IsPrimitive` 同名，归档中另有几个名为 `LFunction` 或 `IsPrimitive` 的声明，都在别的命名空间里；`export` 出现在 32 个文件中，都不涉及这些名字；`syntax` 0 处，顶层的 `notation` 与 `infix` 0 处，所有记号都是局部的或限定作用域的。
3. 四个命题的定义逐条读过，与经典的 RH 与 Dirichlet GRH 等价（[[main-file]]）。

结论是：最终陈述中的这些名字都解析到 Mathlib 的常量。

### 全展开的陈述

阐释器把表面的文字变成一个项时，会补上隐式参数、实例与宇宙层级，插入类型转换，把数字写成 `OfNat.ofNat` 的应用。打开选项 `pp.all` 后，Lean 打印的正是这个项的全部内容，读者能看到阐释后的陈述到底是什么（[[elaborator-and-tactics]]）。第三方的核验记录贴出了 Lagarias 不等式全展开后的陈述，它的开头是：

```lean
theorem lagarias_inequality : ∀ (n : Nat),
  @LT.lt.{0} Nat instLTNat (@OfNat.ofNat.{0} Nat (nat_lit 0) (instOfNatNat (nat_lit 0))) n →
    @LE.le.{0} Real Real.instLE (@Nat.cast.{0} Real Real.i…
```

逐项读：\(0<n\) 是自然数上的序 `LT.lt`，所用实例是 `instLTNat`；数字 \(0\) 是 `OfNat.ofNat Nat (nat_lit 0)`；宇宙层级是 \(0\)；不等号右边的 \(\le\) 是实数上的序，自然数经 `Nat.cast` 转到实数。表面文字里看不见的选择，在这里一一写出；例如 \(1/2\) 是自然数的除法还是实数的除法，在全展开的形式里不会有歧义（[[statement-faithfulness]]）。讨论中有人建议把这种打印作为证书的一部分，因为默认的打印省略了宇宙层级。

## 证据与范围

名字解析与定义的阅读是本书的代码审查。机器上，同一件事由陈述比对完成：在一个只导入 Mathlib、从干净副本生成的挑战环境中阐释五个陈述，再与解答中的定理逐字比较；`lake comparator` 的比对阶段与 con-leche、con-ron 的 `--compare` 都报告通过 {{status:third-party}}。这回答了“从源码到编译产物的阐释能否信任”的疑问：挑战一侧的阐释只涉及 Mathlib，并且是在没有编译过不可信代码的环境中完成的；全展开的打印是那份被比较的类型的可读形式。陈述比对仍然以挑战文件本身为准，挑战文件要人来读。

## 在本问题中的作用

这是陈述忠实性六个问题中的第二个：名字有没有被偷换（[[statement-faithfulness]]）。它与读定义、陈述比对、与独立写成的陈述的机器等价证明（[[formal-conjectures-statements]]）以及不含 \(\zeta\) 的推论（[[robin-corollary]]）一起，构成对“五个最终陈述就是 RH 与 Dirichlet GRH”的全部证据。

## 出处

- 本书的审查报告（2026-11-22，未公开）第 3 节；归档（alpoge-lean-archive）：`src/Main.lean`、`src/Statements.lean`，全库的正则扫描。
- 社区仓库的核验笔记（repo-community-notes）：“Statements”与“Static scan”两节（陈述的人工阅读；记号都是局部或限定作用域的）。
- 陈述比对：verify-mit-sutherland（`lake comparator` 的比对阶段、两种 `--compare`）；repo-con-leche。
- 全展开的 Lagarias 陈述：verify-mit-sutherland 的“算术推论”一节；zulip-main 中 2026-11-22 05:27 UTC 的一条（建议用 `pp.all`）；阐释的信任问题：zm-mellit-trust-chain。
- Lean 语言参考手册（*The Lean Language Reference*）：名字解析、`export`、记号与 `pp.all`。
