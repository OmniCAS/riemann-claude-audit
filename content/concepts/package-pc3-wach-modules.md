## 内容

### 数学内容

扭位处的损失由链接条件 (LN) 界定（[[loss-at-twisted-places]]）。在 Hodge 跳跃交错排列的弧上，(LN) 的指数来自两条局部提升定理，重构称为定理 \(B\) 与定理 \(C\)：它们把一个泛上闭链提升到整的晶体格上，并界定提升所需的代价。两条定理共用一层 Wach 模的计算（[[wach-modules]]），这一层就是这个包，只计一次。它包括：

1. 沿一条弧的 Berger 成员判据与它的层映射：一个向量何时属于给定层的 Wach 模；
2. Frobenius 像的截断，以及按层的展开；
3. 分圆群生成元 \(\gamma\) 的零化多项式；
4. 一个通用提升包的三个字段（两条定理以同一个声明使用它们），以及其上的各个情形与内部工具。

机制完全已知：Wach 模的理论、Berger 的层映射、截断、用升幂引理处理的 \(\gamma\) 多项式、Lagrange 插值、Newton 多边形与 Herr 复形。

### 读到了哪里

定理 \(B\) 的接力（\(\gamma\) 方程、截断、饱和、搬运与唯一性）、定理 \(C\) 的八条内部引理及其供给，以及常数都有书面重构：一般情形的常数 \(40\,\mathrm{Sg}\)，\(\ell\ge11\) 时 \(\sigma\le3\,\mathrm{Sg}\)（最大比值 \(2.46\)），\(\ell=11\) 时的常数 \(32\)（主项 \(31.108\)，最大比值 \(0.9718\)）。共享层中有若干证明体没有读，其中一个未读的证明体里有常数 \(8\)。本书读了两条最早未读的声明的陈述（定理 \(B\) 一侧的层判据，定理 \(C\) 一侧的指数判据），没有读它们的证明。

## 例子

升幂引理是第 3 项中的基本工具：设 \(\ell\) 为奇素数，\(u\equiv1\pmod\ell\)，则 \(v_\ell(u^k-1)=v_\ell(u-1)+v_\ell(k)\)。取 \(\ell=3\)、\(u=4\)：\(4^3-1=63=3^2\cdot7\)，指数 \(2=1+1\)；\(4^9-1=262143=3^3\cdot9709\)，而 \(9709\) 的数字和是 \(25\)，不被 \(3\) 整除，指数 \(3=1+2\)。沿分圆生成元下降的总代价 \(\sum_{k\le H}v_\ell(u^k-1)\) 就由这样的项累加而成（[[wach-modules]]、[计算一栏](#/computations?at=cyclotomic-descent)）。

## 在本问题中的作用

定理 \(B\) 与 \(C\) 界定交错弧上 (LN) 的指数，(LN) 是接口陈述 R4 的两个界之一；它经由缺陷界进入可除性链接条件，使扭位处的整性损失被 \(\text{Ш}\) 的长度控制（[[loss-at-twisted-places]]、[[sha-window-bound-v]]）。重构估计它的规模为中等、行数多：定理 \(B\) 一侧按文件数至少约一万行，其中一个文件 2,688 行；风险为低到中等。最早未读的两条声明所在文件分别有 183 行与 69 行（本书数得）。其余各包见 [[internal-packages-overview]]。

## 出处

- paper-adriazola-route §1.3（第三个包），§4.6（泛上闭链、Wach 实现、定理 \(B\) 与 \(C\) 及其常数），§11 表格（“定理 \(B\) 与 \(C\)”一行）。
- 重构仓库：`RECONSTRUCTION_STATUS.md` §3 PC-3；`audit/Post_Closure_Internal_Residuals.md` PC-3（共享层 S1–S4、只属于一条定理的部分、规模、常数）。
- 归档（alpoge-lean-archive）：`Formalism/SharpRestriction/LevelLetterCocycles/SecCritAll.lean` 第 168 行 `secCrit_all`；`Formalism/SharpRestriction/LevelLetterCocycles/QuotientImageDivisibility/IsAdicCompleteOfLe.lean` 第 60 行 `expCrit_D'`。
- 机制所依据的文献（Wach 与 Berger 的 Wach 模理论、Herr 复形、Benois 与 Bloch–Kato）按重构的列举（`RECONSTRUCTION_STATUS.md` §3 PC-3 与 paper-adriazola-route §11 表格）；本书没有核对具体的文献位置。
