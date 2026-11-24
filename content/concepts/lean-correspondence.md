## 内容

本书的陈述与开发中的 Lean 声明之间的对应，记录在仓库的数据文件 `content/lean-links.jsonl` 里，供程序读取与核对。本页说明这个文件记录什么、四种关系各指什么、覆盖哪些页面，以及它是怎样核对的；逐条的对应只在文件中，不在这里重复。

### 文件的格式

文件是 JSONL 格式，每行一条注记，格式取 Mathlib Initiative 的 literature-links 规范（1.0.2 版）。一条注记有三部分。

- **主体**（subject）：本书某一页上的一条陈述。网址写作 `#/c/<页面 id>`；位置的 `fragment` 是这条陈述在中文页面上的标号或所在小节的标题，去掉空白，例如 `(ZF*)`、`(S1)`、`陈述`；`title` 是它在页面上的名字。
- **客体**（object）：一个或几个 Lean 声明。网址指向社区仓库，版本写它的第一个提交的完整哈希，这个提交与公布的归档逐字一致，所以客体指的就是原始代码；位置写声明的全名（含命名空间）与所在模块，模块名是源码路径去掉 `src/` 与扩展名后以点连接。
- **关系**（relation）与**说明**（note）：见下文。
- **扩展**（extensions）：形式化的经典定理一部的注记另带一个扩展字段 `riemann-claude-audit.verdict`，记下本书对这条文献陈述的判定（faithful、special case、weaker、bespoke、trivial slot、undetermined，[[bespoke-notions-caveat]]）。规范把应用自己的数据放在扩展字段里，并建议键带命名空间。

最终陈述的几条注记另在客体上列出 `junk`，即陈述在经典数学没有定义的地方所取的 Mathlib 约定值（[[statement-conventions]]）。

### 四种关系

- `exactMatch`：声明陈述的就是页面上的陈述，至多差记号与 Mathlib 的约定值。
- `closeMatch`：几乎相同，但有读者应当知道的差别，例如声明较弱、只是特殊情形、被打包进一个更大的条件、多一个假设或用另一种规范化。这时 `note` 用一句话说明差别。
- `relatedMatch`：有关，但本书没有判定二者的关系；`note` 写明“undetermined”与原因。
- `misnamed`：**名不副实**。声明的名字暗示一条经典的陈述，声明本身却不陈述它；`note` 说明它实际陈述什么。它不是规范推荐的关系值：规范推荐了七个值，并规定推荐了取值的字段也可以取任何其他非空字符串，其含义由使用它的应用之间约定。`misnamed` 是本书这样约定的值。

名不副实不影响最终定理在内核意义下的正确性：内核检查证明项时不看名字（[[statement-faithfulness]]）。它影响的是理解，照名字去读中间步骤会误解论证的结构，所以要把它标出来（[[weakened-elements]]、[[bespoke-notions-caveat]]）。

### 覆盖范围

收入的是页面上陈述了代码中某条陈述的那些页：末端推导与五条最终陈述，以及证明路线的主要陈述，如 (ZF) 与 \((\mathrm{ZF}\ast)\)、窗口不等式、(V)、弱局部–整体陈述 (LG)、\((\mathrm{LLC}^{-})\)、(BC)、Theorem S、框架定理、协体积界、各链接条件、沿链的 seesaw 恒等式、宿主的存在与组装定理；还有形式化的经典定理一部的全部 185 条文献陈述，每条一条注记，主体是它所在的束页面上的条目号 L1–L185，客体是它陈述的命题（不是证明它的定理）。关系取自页面自己的说法（“与代码一致”“较弱”“定制的”等），不是另作的判断。文献陈述按判定取关系：忠实取 `exactMatch`；特殊情形与较弱取 `closeMatch`，说明写明是哪一种；定制与平凡槽位取 `misnamed`；未判定取 `relatedMatch`。

截至 2026-11-24，文件有 356 条注记，涉及 120 页，指向 348 个不同的声明：

| 关系 | 条数 |
|---|---|
| `exactMatch` | 217 |
| `closeMatch` | 127 |
| `misnamed` | 11 |
| `relatedMatch` | 1 |
| 合计 | 356 |

按部分布，形式化的经典定理一部最多（29 页、185 条），Galois 表示一部其次（25 页、58 条），组装再次（20 页、36 条）。十一条名不副实中，六条在形式化的经典定理一部，即五条定制的文献陈述 L19、L56、L125、L135、L141 与平凡槽位 L132；唯一的 `relatedMatch` 是未判定的 L36（[[literature-module]] 的判定统计）。其余五条分布在四页：[[weak-local-global-lg]]（开放文献陈述中以两条文献定理命名的两个分量，陈述的都是路线自己的弱形式）、[[unitary-group-hypotheses]]、[[bessel-identity]] 与 [[fourier-dictionary]]。

没有收入的有两类。只讲定义或背景、页面上没有代码陈述的页。还有一条陈述 (Init)：它的 Lean 声明名含有本书不使用的一个词，所以不写入文件。

## 证据与范围

文件由一个脚本生成，并做了三项核对。第一，每个声明的全名与模块都在归档的源码中找到：脚本按 `namespace` 与 `end` 还原命名空间，结构的字段算作结构名下的声明，372 个客体全部找到；文献陈述的 184 个不同声明各只在一个文件中声明。第二，每个 `fragment` 都出现在对应的中文页面上（去掉空白后比较）。第三，格式按规范的 JSON Schema 逐条检查：必填字段齐全，没有多余字段，`fragment` 不含空白、不以 `#` 开头，版本是 40 位十六进制哈希，`closeMatch`、`misnamed` 与 `relatedMatch` 都带说明；扩展字段的位置与键也合乎规范的字段表。

文件采用每行一条的 JSONL 形式，这正是规范自带的检查程序读入的形式之一；本书没有运行那个程序。关系本身来自页面的说法，有些只依据页面出处中的引用而没有正文的讨论；这些对应是代码审查的结论，没有经过机器的语义检查。

## 在本问题中的作用

这张表回答“书中这条陈述在代码里是哪个声明、两者是否相同”。它让读者从正文跳到代码，也让别人可以用程序核对本书的对应。名不副实与较弱的条目集中显示了中间定义与经典名字之间的差距，这正是读这份开发时最容易误解的地方；文献陈述的注记把本书逐条的判定写成程序可读的形式。最终陈述的对应见[五条最终陈述](#/book/s-statements)，最终定理之上的依赖链见[[endgame-reduction]]。

## 出处

- literature-links：<https://github.com/mathlib-initiative/literature-links>，版本 1.0.2：`docs/spec.md`（注记、端点、关系值、约定值）、`schema/companion.schema.json`、`docs/tools.md`（检查程序的输入形式）。
- 本仓库：`content/lean-links.jsonl`。
- 生成与核对的脚本：`projects/11-22-riemann-claude-audit/playground/writing/event-calc/`（`assemble_links.py`、`verify_decls.py`、`decisions.py`）；文献陈述的注记：`projects/11-22-riemann-claude-audit/playground/writing/lit-calc/b6-final/`（`links.py`、`verify.py`、`dup.py`）。
- literature-links `docs/spec.md` 中关于关系值的规定：推荐的七个值之外，任何非空字符串都有效，含义由应用之间约定；扩展字段（annotation 与 end 两层，建议带命名空间的键）。
- 归档：社区仓库（repo-community）的第一个提交 `40e56bab026552e089d7afcfeff08d2defb9c005`，与 `lean.tar.gz` 逐字一致（见[来源、版本与哈希](#/provenance)）。
