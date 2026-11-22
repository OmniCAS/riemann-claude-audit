# 文献模块与九个束

论证反复用到已发表文献中的结果：Tate 论文、类域论、Chebotarev、Poitou–Tate 对偶、p 进 $\mathrm{GL}_n$ 的表示论、$U(p,q)$ 的离散系列、Weil 表示与 Siegel–Weil 公式、p 进 Hodge 理论、环面紧化、算术相交理论与奇点消解。开发**没有**把它们当作公理：每一条被引入为一个命名的命题，作为显式假设由需要它的引理携带，并在一个称为“文献模块”的部分中恰好被消去一次 {{paper}}。

## 模块的形状

1. 开放文献陈述 $O=(O_{LG,1},O_{LLC},O_{LG,2})$：两份 (LG) 与一份 (LLC⁻)；
2. 185 条形如 $O\Rightarrow(L_k)$ 的定理，证明是开发中别处证明的定理，或把这样的定理用于前面的输入；
3. 九个束定理，逐分量用输入填满；
4. 最终蕴涵 $O\wedge(V)\Rightarrow(\mathrm{ZF}^*)$ {{paper}}。

每个输入形式上都带参数 $O$，但只有三条直接用它：(L75) 就是分量 $O_{LLC}$；(L59) 用 $O_{LG,2}$；(L67) 用 $O_{LG,1}$。其余输入是无条件的 {{paper}}。所以本部的内容是无条件的：目录中的每个命题都在开发中被证明，只用到底层通用库的标准基础 {{paper}}。185 条中恰有一条 (L132) 是平凡命题（[VII.3](#ch:VII.3)）{{paper}}。

## 九个束

| 束 | 分量数 | 内容 |
|---|---|---|
| B1 局部表示论 | 19 | p 进 $\mathrm{GL}_n$：Bernstein–Zelevinsky、Zelevinsky、Moy–Prasad、局部逆定理、深度零、Brauer、Chevalley、Green |
| B2 自守性与 Galois | 16 | 尖点形式、Jacquet–Shalika、基变换、Galois 表示、Clozel、Artin 互反、Hecke 特征、Berger |
| B3 Galois 上同调 | 12 | 局部与整体 Galois 上同调、Poitou–Tate、Greenberg–Wiles、Bloch–Kato |
| B4 非内窥输入 | 5 | B1、B2、B3、五部分陈述 (L19)、Hecke–Tate 函数方程 (L15) |
| B5 解析与几何 | 12 | Weil 表示、离散系列、迹类、Flath、Siegel–Weil、倍增 |
| B6 局部 p 进 Hodge | 7 | Fontaine、Artin、Bloch–Kato、局部 Tate 对偶、Bhatt–Scholze |
| B7 酉群 | 60 | 酉群一侧需要的一切，含 B4、B5、B6 |
| B8 theta 对应 | 53 | theta 对应、实群、Linnik、Hecke L 函数 |
| B9 算术几何 | 28 | 环面紧化、算术体积、Kawamata–Viehweg、消解 |

分量数按声明计；B9 的编号有空缺，其中三个缺位由单独证明的定理补上，重构把空缺读作早先版本中更多陈述被假设的痕迹 {{paper}}。

## 名字与内容

一个反复出现的模式是：“文献”命题用开发自己定义的概念来陈述——完全 L 函数、Rankin–Selberg ε 因子、晶体表示与棱柱 F-晶体、环面紧化等。底层通用库没有这些概念，所以这不可避免；但这意味着陈述的忠实程度取决于这些自定义定义的忠实程度，而其中几个比经典概念弱或形状不同 {{paper}}。这些都不是形式证明的错误：形式证明了的命题就是被证明了；它们关系到名字的解释，也就是论证到底依赖哪些经典定理 {{paper}}。

## 逐条考察的结论

重构对约 25 条做了详细考察（[VII.4](#ch:VII.4)）：多数判为忠实；Green 参数化只对素数 $q$、Casselman–Wallach 只对酉群来源、环面紧化只在特征 0，判为特例；以 Howe 对偶命名的输入断言 Fock 空间的有限长度与唯一的极大真 theta 子模，不是通常意义的 Howe 对偶，判为自定义；Grothendieck–Messing 一组没有完全展开 {{paper}}。全部 185 条的证明都没有逐行检查 {{not-verified}}。
