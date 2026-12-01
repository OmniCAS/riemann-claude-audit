## 定义

设 \(K/\mathbb Q_p\) 是有限扩张，\(K_0\) 是其中最大的不分歧子域，\(C_K\) 是 \(\bar K\) 的完备化，\(G_K=\operatorname{Gal}(\bar K/K)\)。一个 **\(p\) 进表示**是有限维 \(\mathbb Q_p\) 空间 \(V\) 连同 \(G_K\) 的连续线性作用。

### 周期环

令 \(\mathcal O_{C_K}^\flat=\varprojlim_{x\mapsto x^p}\mathcal O_{C_K}/p\)，\(A_{\inf}=W(\mathcal O_{C_K}^\flat)\)。有 \(G_K\) 等变的满同态 \(\theta\colon A_{\inf}\to\mathcal O_{C_K}\)，其核是主理想。\(B_{\mathrm{dR}}^+\) 是 \(A_{\inf}[1/p]\) 沿 \(\ker\theta\) 的完备化，这是剩余域为 \(C_K\) 的完备离散赋值环；取 \(\varepsilon=(1,\zeta_p,\zeta_{p^2},\dots)\in\mathcal O_{C_K}^\flat\)，\(t=\log[\varepsilon]\) 是它的一致化元，\(g(t)=\chi_p(g)\,t\)（\(\chi_p\) 是分圆特征）。\(B_{\mathrm{dR}}=B_{\mathrm{dR}}^+[1/t]\)，滤过 \(\operatorname{Fil}^iB_{\mathrm{dR}}=t^iB_{\mathrm{dR}}^+\)。\(A_{\mathrm{cris}}\) 是 \(A_{\inf}\) 关于 \(\ker\theta\) 的带除幂包络的 \(p\) 进完备化，\(B_{\mathrm{cris}}=A_{\mathrm{cris}}[1/p,1/t]\)，带 Frobenius \(\varphi\)，\(\varphi(t)=pt\)；\(B_{\mathrm{st}}=B_{\mathrm{cris}}[u]\)，\(u=\log[p^\flat]\)，带单值算子 \(N=-d/du\)。这些环有三条基本性质：\(K\otimes_{K_0}B_{\mathrm{cris}}\to B_{\mathrm{dR}}\) 单射；\((B_{\mathrm{dR}})^{G_K}=K\)，\((B_{\mathrm{cris}})^{G_K}=K_0\)；基本正合列
\[
0\to\mathbb Q_p\to B_{\mathrm{cris}}^{\varphi=1}\to B_{\mathrm{dR}}/B_{\mathrm{dR}}^+\to0 .
\]

### 三类表示

对 \(B\in\{B_{\mathrm{dR}},B_{\mathrm{st}},B_{\mathrm{cris}}\}\)，令 \(D_B(V)=(B\otimes_{\mathbb Q_p}V)^{G_K}\)；总有 \(\dim D_B(V)\le\dim_{\mathbb Q_p}V\)（维数在 \(B^{G_K}\) 上计）。等号成立时，\(V\) 分别称为 **de Rham**、**半稳定**、**晶体**的。包含关系是
\[
\text{晶体}\subset\text{半稳定}\subset\text{de Rham}\subset\text{Hodge–Tate}.
\]
\(V\) 在 \(K\) 的某个有限扩张上半稳定时称为**潜半稳定**。\(D_{\mathrm{dR}}(V)\) 是带滤过的 \(K\) 向量空间；滤过跳跃的位置（按 \(K\to\bar{\mathbb Q}_p\) 的嵌入 \(\tau\) 分开计）就是 **Hodge–Tate 权**。本书的约定是：若 \(V\otimes C_K\cong\bigoplus_iC_K(-i)^{h_i}\)，则 \(i\) 以重数 \(h_i\) 是 Hodge–Tate 权；于是分圆特征的 Hodge–Tate 权是 \(-1\)。文献中也常用相反的符号。

\(D_{\mathrm{cris}}(V)\) 是**滤过 \(\varphi\) 模**：\(K_0\) 上的有限维空间，带双射半线性 \(\varphi\)，并在 \(K\otimes_{K_0}D_{\mathrm{cris}}(V)=D_{\mathrm{dR}}(V)\) 上有滤过。对潜半稳定的 \(V\)，\(D_{\mathrm{pst}}(V)=\varinjlim_L(B_{\mathrm{st}}\otimes V)^{G_L}\) 带 \(\varphi\)、\(N\) 与 \(G_K\) 的离散作用；Fontaine 把 \(\varphi\) 线性化后得到一个 Weil–Deligne 表示，这是 \(\ell=p\) 时 Grothendieck 单值定理的替代（[[weil-deligne-representations]]）。

对滤过 \(\varphi\) 模 \(D\)，令 \(t_N(D)=v_p(\det\varphi)\)，\(t_H(D)=\sum_ii\dim\operatorname{gr}^iD_K\)。\(D\) 称为**弱容许**的，如果 \(t_H(D)=t_N(D)\)，并且对每个 \(\varphi\) 稳定子空间 \(D'\)（带诱导滤过）有 \(t_H(D')\le t_N(D')\)。一维对象的弱容许性就是 \(t_H=t_N\)；对每个弱容许模，Newton 多边形落在 Hodge 多边形之上，端点相同（Mazur 不等式）。

定理。(a)（Colmez–Fontaine）\(V\mapsto D_{\mathrm{cris}}(V)\) 是晶体表示范畴到弱容许滤过 \(\varphi\) 模范畴的等价；半稳定表示与 \((\varphi,N)\) 模有同样的结论。(b)（Berger，\(p\) 进单值定理）de Rham 表示都是潜半稳定的。

## 例子

\(\mathbb Q_p(1)\)。\(e\) 是基，\(g\) 在 \(t^{-1}\otimes e\) 上的作用是 \(\chi_p(g)^{-1}\chi_p(g)=1\)，所以 \(D_{\mathrm{cris}}=K_0\,t^{-1}\otimes e\)，\(\varphi=p^{-1}\)，滤过在 \(-1\) 处跳跃。\(t_N=v_p(p^{-1})=-1=t_H\)：弱容许，\(\mathbb Q_p(1)\) 是晶体表示，Hodge–Tate 权 \(-1\)。

有限阶特征。不分歧特征是晶体的；有限阶的分歧特征不是晶体的，但在使它平凡的有限扩张上是，所以是潜晶体的，特别是潜半稳定的。

好约化的椭圆曲线。\(E/\mathbb Q_p\) 有好约化时，\(V=H^1_{\mathrm{et}}(E_{\bar{\mathbb Q}_p},\mathbb Q_p)\) 是晶体的，\(D_{\mathrm{cris}}(V)\) 是约化曲线的晶体上同调 \(H^1_{\mathrm{cris}}\otimes\mathbb Q_p\)，\(\varphi\) 的特征多项式是 \(X^2-a_pX+p\)，Hodge 滤过的跳跃在 \(0\) 与 \(1\)，所以 Hodge–Tate 权是 \(0,1\)。\(t_H=1=v_p(p)=t_N\)。若 \(E\) 有复乘而 \(p\) 在复乘域中惰性（\(p\ge5\)），则 \(a_p=0\)，\(\varphi\) 的两个斜率都是 \(\tfrac12\)：约化是超奇异的，形式群的高是 \(2\)（[[formal-groups-height]]）。

## 在本问题中的作用

主线只用这一理论的一个有效片段，并用自己的周期环：Colmez 的 \(B_{\max}\) 代替 \(B_{\mathrm{cris}}\)，主线不比较两者。一个格 \(T\) 称为晶体的，如果 \(B_{\max}\otimes T\) 由 Galois 不变元张成；潜晶体的，如果由在 \(1\) 附近的元素下不变的元素张成。Hodge–Tate 跳跃由 \(\mathbb C_p\otimes T\) 读出，约定与这一页相同。Weil–Deligne 表示换成一个线性 Frobenius 算子：对 \(s\in\Gamma\) 与 \(m\)，它是 \(B_{\max}\otimes T\) 上的一个线性自同态，在 \(D_{\mathrm{pcris}}(T)\) 存在时与 \(\varphi^ms\otimes s\) 一致，“多项式零化 \(s\)”就是零化这个算子。Bloch–Kato 的 \(H^1_f\) 换成晶体余循环：在 \(B_{\max}\) 上变成上边缘的映射 \(\Gamma\to T\)。弱容许性与定理 (a)、(b) 都没有用到；Ax–Sen–Tate 定理只用 Ax 的弱形式，Tate 的定理只用关于 \(H^0\) 的部分。用到这些概念的地方是：附于特征形式的表示在最大水平的位处是晶体的，Hodge–Tate 跳跃由权给出，并且这些性质在 \(\ell\) 进极限下保持（[[galois-reps-definite-unitary]]、[[trace-limit]]）；\(\ell\) 上方的局部损失由晶体余循环计算（[[local-loss]]）。

## 出处

- 周期环与三类表示：Fontaine 1994（Astérisque 223 中的两篇）；Brinon–Conrad 2009（CMI 暑期学校讲义）；Fontaine–Ouyang（教材稿）；周期环 \(B_{\max}\)：Colmez 1998（Ann. of Math. 148）。
- 弱容许推出容许：Colmez–Fontaine 2000。\(p\) 进单值定理：Berger 2002。晶体表示的极限：Berger 2004；T. Liu 2007。
- 好约化阿贝尔簇的晶体比较：Fontaine 1982；Faltings 1989。超奇异约化与复乘：Silverman 1994（高等椭圆曲线）。
- Lean（提交 `72fead10`）：`Lib/PadicHodge/Crystalline/Basic.lean`（`New.Period.linearFrob`、`New.Period.crysCocycles`）；`Lib/PadicHodge/Crystalline/Regularity.lean`（`New.Period.fontaine_regularity`、`New.Period.IsPotentiallyCrystalline.isCrystalline_of_inertia_fixes`）；`Lib/PadicHodge/Limit/TraceLimit.lean`（`New.GaloisRep.local_clauses_of_trace_limit`：局部条件在迹的极限下保持）；`Lib/PadicHodge/BlochKato.lean`（`New.Period.crysCocycles.finrank_eq`）。
- Liu，*The Rhythm of Primes*，附录 B.23，定理 B.36 (a)，第 480 页；附录 B.25，定理 B.39，第 482 页。
