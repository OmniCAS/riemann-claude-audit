## 内容

归档把工具链固定为 Lean v4.33.1（2026-08-21 发布），把 Mathlib 固定为官方仓库中 tag v4.33.1 所指的提交；清单中另外八个包都指向各自官方仓库的主分支或一个版本标签上的提交（[[lake-build-system]]、[[build-configuration]]）。全部提交号列在[来源、版本与哈希](#/provenance)的出处中。

两项核对说明这些固定是干净的 {{status:third-party}}。社区仓库逐个把清单中的固定与 GitHub 上的仓库比对：Mathlib 的那个提交是在 tag v4.33.0（位于主分支上）之上的一个提交，只改了工具链文件；其余各包的提交都在各自的主分支上。MIT 的核验记录把构建得到的 Mathlib 与依赖包的 \(8{,}322+378\) 个编译产物与 Mathlib 官方的缓存比对，逐字节一致。所以构建所用的 Mathlib 就是公开发布的那一版，没有被改动；这一点很重要，因为最终陈述用的正是 Mathlib 的定义，而 comparator 发现不了一个被改过的 Mathlib。

v4.33.1 在 2026 年内核修复的时间线上处于中间：它包含 2026 年夏那次漏洞搜查后的内核修复，不包含 4.34.1 的运行时修复（[[kernel-soundness-bugs]]）。

### 检查工具的版本

各项检查用到的工具版本并不相同，这带来几处要注意的地方 {{status:third-party}}：

1. 导出工具 lean4export 的 tag 是 v4.33.0，却要用 v4.33.1 来编译，因为 Lean 拒绝读取由另一个构建写出的编译产物，而导出工具必须读归档的产物。
2. `lake comparator`、它的内核与随它发布的检查器属于 v4.36.0；所以第三方先在 v4.33.1 下构建并导出，再用 v4.36.0 的工具检查导出。
3. v4.36 的 lean4lean 读不了 v4.33.1 产生的导出，因为核心库中的一个定义在 v4.36 改了；lean4lean 因此用主分支、以 v4.33.1 编译，逐模块重放编译产物。
4. 本书核验末端推导时用 comparator 与 lean4export 的 v4.33.0 tag，以 v4.33.1 构建，Mathlib 与归档的固定相同（[本书的 comparator 核验](#/our-check)）。

## 例子

Mathlib 的固定可以这样复核：在 Mathlib 的克隆中比较 tag v4.33.0 与归档所固定的提交，差别只有工具链文件一个；再确认 tag v4.33.0 是主分支的祖先。这两步都只读 git 的历史，不需要信任归档。

## 在本问题中的作用

版本固定使“检查的是哪一份 Mathlib、哪一个内核”有确定的答案，第三方的构建因此可以复现（[[third-party-build]]）。它也决定了证据的强弱：同一份证明，由 v4.33.1 的内核接受与由 v4.36.0 的内核及独立检查器接受，分量不同；后者中官方内核对完整导出的那一遍还在运行（[[official-kernel-pending]]）。社区仓库升级到 v4.36.0 之后是另一份代码，需要重新核验（[[lean-module-system]]）。

## 出处

- 归档（alpoge-lean-archive）：`lean-toolchain`、`lake-manifest.json`、`lakefile.toml`。
- repo-community-notes 的“Dependencies”“Lean version”“Tools”三节（逐个固定的比对、Mathlib 提交只改工具链文件、v4.33.1 的发布日期与所含修复、lean4export 与 lean4lean 的编译方式）。
- verify-mit-sutherland（Mathlib 编译产物与官方缓存的比对，2026-11-22 04:35 UTC 的状态）。
- 本书的末端核验：本仓库 `lean/README.md`；工具的提交见[本书的 comparator 核验](#/our-check)的出处。
