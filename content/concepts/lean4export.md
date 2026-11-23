## 内容

**lean4export** 是 Lean 官方组织维护的一个小程序：它读取编译好的 Lean 环境（一个模块及其传递导入的 `.olean` 文件，见 [[olean-environment-imports]]），把其中的声明写成一个文本文件，供别的程序独立检查。用法是

```text
lake env lean4export <模块名> -- <声明名…>
```

不给声明名时导出整个环境；给出声明名时只导出这些声明以及它们（经由类型与证明项）传递依赖的全部声明。

**格式。** 输出是 NDJSON：每行一个 JSON 对象。第一行是元数据（导出器版本、Lean 的版本与提交、格式版本；本站所用 tag v4.33.0 的格式说明是 3.1.0 版）。之后依次出现三类“原语”与各种声明：

- **名字**（键 `in`）：`Nat`、`Nat.succ` 这样的层级名，每个由前缀名的编号加一段字符串构成；
- **宇宙层级**（键 `il`）：零、后继、`max`、`imax`、参数；
- **表达式**（键 `ie`）：变量（de Bruijn 编号）、`Sort`、常量、应用、\(\lambda\)、\(\forall\)、`let`、投影、字面量；
- **声明**：公理、定义（含值与展开提示）、定理（含类型与证明项）、不透明常量、商类型、归纳类型及其构造子与递归子。

每个原语有一个整数编号，后面的对象只通过编号引用前面的对象，所以相同的子项只写一次。导出只含内核需要的数据：没有源码、注释、记号、策略，默认去掉元数据节点（`mdata`），也不导出 `unsafe` 声明。

**用途。** 导出文件与 Lean 的实现无关：任何人都可以写一个读这种格式的类型检查器，从头重放每个声明，检查定义良构、证明项具有所声称的类型。nanoda、con-leche、con-ron 等[[independent-checkers|独立检查器]]读的就是这种文件；[[comparator-tool|comparator]] 也先用 lean4export 分别导出挑战文件与解答，再比较导出的陈述。

## 直观理解

阐释器（elaborator）把源码翻译成内核项，这一步复杂、可以被元编程影响；内核项一旦写成导出文件，就成了一份与实现无关的**证书**。检查证书的人不必信任产生它的构建，只需信任自己的检查器。导出器本身对“证明是否正确”不需要被信任：它若漏写一个依赖，检查器会因未知常量而拒绝；它若写出别的内容，被检查的也就是那份内容，而陈述比对正是在导出的项上进行的。需要信任的是“被检查的陈述就是我们读过的陈述”，这由挑战文件在可信环境中导出来保证。

## 例子

**一个小导出。** lean4export 仓库自带的例子导出定理 `Nat.add_succ` 及其依赖，共 572 行。开头几行是：

```text
{"in":1,"str":{"pre":0,"str":"Nat"}}
{"il":1,"succ":0}
{"ie":0,"sort":1}
{"in":2,"str":{"pre":1,"str":"zero"}}
{"in":3,"str":{"pre":1,"str":"succ"}}
{"const":{"name":1,"us":[]},"ie":1}
{"in":4,"str":{"pre":0,"str":"n"}}
{"forallE":{"binderInfo":"default","body":1,"name":4,"type":1},"ie":2}
```

逐行读：名字 1 是 `Nat`（前缀 0 是空名字）；层级 1 是层级 0 的后继，即 1；表达式 0 是 `Sort 1`，即 `Type`；名字 2、3 是 `Nat.zero`、`Nat.succ`；表达式 1 是常量 `Nat`；名字 4 是绑定变量名 `n`；表达式 2 是 \(\forall\) 型 `(n : Nat) → Nat`，即 `Nat.succ` 的类型。最后一行是定理记录 `{"thm":[…]}`，它的类型与证明项都是对前面表达式编号的引用。

**这份开发的规模。** 整个开发的完整导出为 61,570,595,788 字节（约 \(6.2\times10^{10}\)，即约 615 亿字节）；在沙箱中重新构建后导出的文件与已发布的导出逐字节相同，另一次独立构建的导出也相同 {{status:third-party}}。有人还绕开 lean4export，直接读另一次构建的 `.olean` 再检查一遍，结果同样接受 {{status:third-party}}。

## 在本问题中的作用

- **本站的核验。** 本站的 comparator 运行用 lean4export tag v4.33.0（用 Lean v4.33.1 构建）导出 `Challenge.Endgame` 与 `Solution.Endgame` 中的四个末端定理及其依赖，再比对与重放；结果接受 {{status:certified}}（[[our-comparator-endgame]]）。
- **第三方的核验。** 对整个开发的独立检查器结果（[[independent-checker-results]]）中，采用完整导出的那些检查器，检查的都是这份导出；导出的一致性说明这些检查器检查的是同一份对象 {{status:third-party}}。直接读取 `.olean` 的检查不经过 lean4export，不适用这一点。
- **它不检查什么。** 导出逐字节一致只说明构建可复现，不说明证明正确；正确性要由读导出的检查器给出，陈述是否忠实要由人来读（[[statement-faithfulness]]）。

## 常见误区

- **把导出当作源码。** 导出里没有源码与记号，只有完全阐释后的项；同一个源码陈述，阐释方式不同，导出就不同。
- **以为导出越大证明越可疑。** 导出的大小反映声明的个数与展开后项的大小；这份开发的许多项是完全展开写出的，所以导出很大，这与正确性无关。
- **以为导出器必须被信任。** 对证明的正确性不必；需要的是陈述比对在导出的项上进行，挑战一侧的导出来自可信环境。

## 出处

- lean4export：<https://github.com/leanprover/lean4export>，tag v4.33.0，提交 `15f6055e`；`README.md`（用法、`--export-unsafe`、`--export-mdata`）、`format_ndjson.md`（格式 3.1.0）、`examples/Nat.add_succ.ndjson`（本页的例子）。
- MIT 的核验记录（verify-mit-sutherland）：完整导出 61,570,595,788 字节，沙箱导出与已发布导出逐字节相同。
- Lean Zulip 主讨论帖（zulip-main）：独立构建的导出与 MIT 的逐字节相同；导出器对证明无需信任的讨论；zm-tezewski-no-exporter：绕开 lean4export、直接读 `.olean` 的检查。
- 本仓库：`lean/comparator/endgame.json`、`lean/scripts/comparator/setup.sh`、`lean/README.md`。
