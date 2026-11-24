## 内容

本书为整个归档写好了一份 comparator 配置，但没有运行 {{status:unverified}}。它与已经运行的末端核验（[[endgame-reduction]]）用同一个工具，区别在于解答：末端核验的解答是本书自己写的、只导入 Mathlib 的证明；这里的解答是归档的 `Main` 模块，即整份不可信的代码。

配置的内容如下：

```json
{
  "challenge_module": "Challenge.Final",
  "solution_module": "Main",
  "theorem_names": ["riemannHypothesis", "riemannZeta_eq_zero_re",
    "LFunction_ne_zero_of_half_lt_re", "LFunction_eq_zero_re",
    "LFunction_eq_zero_re_of_isPrimitive"],
  "permitted_axioms": ["propext", "Quot.sound", "Classical.choice"],
  "enable_nanoda": true
}
```

挑战模块只导入 Mathlib，逐字抄录归档中定义四个命题的文件与写出五个定理的文件，证明换成 `sorry`。comparator 要检查三件事：解答中这五个名字的类型与挑战中的逐字相同；解答的证明被内核接受（这里另开 nanoda 作为第二个内核）；证明只用三条标准公理。

### 为什么保留四个定义

comparator 按语法比较类型，不展开定义。归档的最终定理写成 `riemannZeta_eq_zero_re : RiemannZetaZerosOnLine` 这样的形式，类型是一个由归档自己定义的命题常量。挑战文件若把定义展开写进定理，类型就与解答的不同，比较会失败；所以挑战文件必须用同名的常量，并给出它们的定义，由 comparator 检查解答中的定义与之相同。代价是：读挑战文件的人必须确认这四个定义说的就是它们的名字所指的命题（[[statement-faithfulness]]）。社区仓库的挑战文件出于同样的理由采用了同样的写法，两者的四个定义与五个陈述逐字相同，只在证明的占位处写法略有不同。

## 证据与范围

没有运行的原因是资源与安全两方面。按第三方的记录，构建整个归档要数百到一千多个核小时（8 台 192 核机器约一小时，一台 94 核虚拟机约 6.7 小时），导出一步单线程约一个多小时、内存峰值约 163 GB，nanoda 检查完整导出的内存峰值约 89 GB（[[verification-timeline]]）；所以需要约 170 GB 以上内存的机器。归档是不可信的代码，构建会执行其中的元程序，所以应当在一次性的 Linux 虚拟机或容器中、用真正的 landrun 或同等的隔离来运行，而不是本书核验末端推导时在 macOS 上用的直通层（[[third-party-build]]）。

这项检查即使运行成功，在机器检查一轴上增加的也只是本书自己的一次复现：同样的陈述比对与内核检查第三方已经做过多次，其中官方内核对完整导出的那一遍仍在运行（[[official-kernel-pending]]、[[independent-checker-results]]）。它不检查任何中间陈述的含义。

## 在本问题中的作用

本书的认证只覆盖末端推导：从半平面非零这一条深部陈述推出 RH 与临界线陈述。深部陈述本身在机器检查一轴上只有第三方核验。运行这份配置，就把本书自己的认证从末端推导扩展到整个归档；它是[未解决的问题](#/open-questions)中“在本地复现第三方核验”一项的具体做法。运行的步骤写在本仓库的说明文件中（[本书的 comparator 核验](#/our-check)）。

## 出处

- 本仓库：`lean/comparator/full-development.json`；`lean/Challenge/Final.lean`（文件头说明保留定义的理由）；`lean/README.md` 的“The full-development check”一节（运行步骤与资源要求）。
- 归档（alpoge-lean-archive）：`src/Statements.lean`、`src/Main.lean`。
- 社区仓库：repo-community 的 `src/Challenge.lean` 与 `comparator.json`（外部内核为官方 paranoid 内核与 nanoda）。
- 资源：verify-mit-sutherland；repo-community-notes 的“Building”一节；zm-sutherland-nanoda。
- comparator 的工作方式：Lean 社区的 comparator 仓库说明，见 [[comparator-tool]]。
