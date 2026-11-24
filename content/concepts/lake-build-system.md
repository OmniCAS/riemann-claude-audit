## 内容

Lake 是 Lean 的构建系统与包管理器。一个 Lake 项目由三个文件固定：

1. 工具链文件 `lean-toolchain`，写明编译器的版本，工具链管理器据此选用对应的 Lean；
2. 配置文件，写明包名、源码目录、各个库及其包含的模块、依赖与编译选项。它可以是声明式的 `lakefile.toml`，也可以是 Lean 程序 `lakefile.lean`；后者在加载配置时就会被执行，前者只是数据；
3. 清单文件 `lake-manifest.json`，把每个依赖解析到一个具体的 git 提交，连同仓库地址与所跟踪的分支或标签。

`lake build` 按导入顺序并行编译各模块，为每个模块写出编译产物 `.olean`、索引与跟踪文件；跟踪文件记录输入的哈希，输入不变就不重新编译。配置中的 `moreLeanArgs` 是传给每次编译器调用的命令行参数，`leanOptions` 是对每个文件都生效的选项，相当于在文件开头写 `set_option`（[[elaboration-options]]）。Mathlib 提供预先编译好的产物，用 `lake exe cache get` 下载。

工具链加清单把一次构建固定下来：同一份源码、同一编译器、同一组依赖，在同一路径下构建，产物除一处并行阐释的非确定性之外逐字节相同；换一个路径，凡是记下了构建路径的产物都会不同，另一次完整构建的 175,187 个产物中有 98,219 个因此不同。所以比较两次构建要比较导出（[[nondeterministic-olean]]）。

从信任的角度，Lake 本身不在证明的可信基础里，证明由内核检查（[[lean-kernel]]）。但构建有两处要注意：Lean 写的配置文件与源码中的元程序都会在构建时执行（[[metaprogramming-lean]]）；导入时读入的编译产物不会被内核重新检查，下载来的缓存因此只说明“与某次构建的产物相同”，不说明“被检查过”（[[olean-environment-imports]]）。要确认整个依赖链，需要逐模块重放或导出后独立检查（[[independent-checkers]]）。

## 例子

一个依赖 Mathlib 的最小项目，TOML 配置只需四样东西：包名 `name`；默认目标 `defaultTargets`；一个依赖表，写明 `name = "mathlib"`、所在的范围或仓库，以及要用的版本 `rev`，例如标签 `"v4.33.1"`；一个库表，写明库名。依赖表与库表都是 TOML 的表数组，可以重复出现。

运行 `lake update` 后，清单中会记下 Mathlib 及其全部传递依赖的具体提交。归档就是这样固定的：工具链是 Lean v4.33.1；清单记录了九个包，即 Mathlib 与它的八个传递依赖（plausible、LeanSearchClient、import-graph、ProofWidgets、aesop、Qq、batteries 与命令行库），都指向官方仓库，其中 Mathlib 是 tag v4.33.1 的那个提交 {{status:code-review}}。归档的配置与逐项的读法见 [[build-configuration]]。

一个规模上的细节：Lake 为每个模块写一个列出其整个导入闭包的设置文件。在这份归档里它们平均约 6 MB，175,187 个模块合起来约 1 TB；社区的说明建议在构建过程中删掉已编译模块的这类文件。

## 在本问题中的作用

固定的工具链与清单使第三方的构建可以复现，也使“检查的是哪一版 Mathlib”有确定的答案（[[toolchain-mathlib-pin]]）。声明式的配置意味着构建中唯一会执行的不可信代码是源码中的元程序，这决定了隔离构建时要防什么（[[third-party-build]]）。

## 出处

- Lean 语言参考手册（*The Lean Language Reference*）中关于 Lake 的部分：配置文件的两种形式、清单、`lake build`、`moreLeanArgs` 与 `leanOptions`；Mathlib 的缓存工具。
- 归档（alpoge-lean-archive）：`lean-toolchain`、`lake-manifest.json`、`lakefile.toml`；各依赖的提交见[来源、版本与哈希](#/provenance)。
- 设置文件的大小：repo-community-notes 的“Building”一节。
