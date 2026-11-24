## 陈述

定理（Ferrero–Washington）。设 \(K\) 是 \(\mathbb Q\) 的交换扩张，\(p\) 是素数。则 \(K\) 的分圆 \(\mathbb Z_p\) 扩张的 Iwasawa 不变量 \(\mu\) 为零。

等价形式 (FW)（有界秩）。设 \(\ell\) 是素数，\(K\) 是含 \(\mu_\ell\)（\(\ell=2\) 时含 \(\mu_4\)）的交换数域。存在 \(r\)，使对一切 \(n\ge0\)，
\[
\#\bigl(\operatorname{Cl}(K(\mu_{\ell^n}))/\ell\bigr)\le\ell^r .
\]

## 证明

两种形式等价（只用 [[zp-extensions]] 的结构定理）。在 \(K\) 含 \(\mu_\ell\) 的条件下，\(K(\mu_{\ell^n})\) 跑遍分圆 \(\mathbb Z_\ell\) 扩张 \(K_\infty\) 的各层（加上有限个更低的层）。设 \(X=\varprojlim A_n\)。若 \(\mu=0\)，\(X\) 作为 \(\mathbb Z_\ell\) 模有限生成，设由 \(g\) 个元素生成；控制定理的一般形式说，对充分大的 \(n\)，\(A_n\) 同构于 \(X\) 模去某个子模的商，所以 \(A_n/\ell\) 的秩至多是 \(g\)。反之若 \(\mu>0\)，\(X\) 伪同构于含有 \(\Lambda/(\ell)\) 的直和项的模，而 \(\Lambda/(\ell,\omega_n)=\mathbb F_\ell[T]/(T^{\ell^n})\) 的维数是 \(\ell^n\)，于是 \(A_n/\ell\) 的秩无界。

定理本身有两个证明。第一个把 \(\mu=0\) 化为 Stickelberger 元给出的 \(p\) 进测度的一个同余性质，再用关于 \(p\) 进展开中数字分布的一个结果完成证明；第二个用 \(\Gamma\) 变换与有理函数的代数独立性。见出处。

## 例子

\(p\) 正则时（例如 \(p<37\)），\(K=\mathbb Q(\zeta_p)\) 的塔中每一层的类数都与 \(p\) 互素，\(\mu=\lambda=0\)，(FW) 中可取 \(r=0\)。\(p=37\) 时 \(\lambda=1\)：类群的 \(37\) 部分沿塔增长，但它的 \(37\) 秩保持有界，正如 (FW) 所说（[[zp-extensions]] 的例子）。对非分圆的 \(\mathbb Z_p\) 扩张，\(\mu\) 可以为正（有构造出的例子），所以“分圆”不能去掉；对一般数域的分圆 \(\mathbb Z_p\) 扩张，\(\mu=0\) 仍是猜想。

## 在本问题中的作用

在 \(\text{Ш}\) 窗口界的证明中，(FW) 给出塔条件：对 \(\ell=2\) 与有限个小素数 \(\ell\)，相关交换域的分圆 \(\mathbb Z_\ell\) 塔的 Iwasawa 模由至多 \(R\) 个元素生成；由此得到 Iwasawa 界 \((\mathrm{Iw})\)，再得到至多 \(R\) 个例外扭与窗口（[[window-theorem-w]]、[[window-lemma]]）。在 \(\ell=2\) 处还需要 \(R\) 对辅助素数 \(q,d\) 一致，这超出了定理本身。代码以有界秩的形式陈述 (FW) 并给出了形式证明 {{status:code-review}}；这份证明约有六十个文件，没有被读过。

## 出处

- Ferrero–Washington 1979（*Ann. of Math.* 109）；Sinnott 1984（*Invent. Math.* 75）；Washington 1997（定理与两种证明的叙述；有界秩与 \(\mu=0\) 的等价）。等价性在 Washington 第一版中是 Prop. 13.23：paper-rubinstein-zeta §III.9.4（列表 (A)）。
- 非分圆的 \(\mu\ne0\) 的例子：Iwasawa 1973。
- 代码：alpoge-lean-archive：`src/Development/AutomorphicArithmetic/AutomorphicVarieties/PublishedTheorems/FerreroWashington.lean`（`FerreroWashington`，有界秩的形式）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/GaloisLibrary/FerreroWashingtonIndex/FerreroWashington.lean`（`UpperTheory.V.FW.ferreroWashington`，证明）。repo-community-pr78（文献引用：有界秩与 \(\mu=0\) 的等价）；paper-jaswal-zenodo §8；paper-naskrecki-guide §6。
