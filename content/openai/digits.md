## 想多读一位，为什么要先做减法？

设你拿到了一个数的精确值，却发现用于验证它的辅助数据早已把每一位都透露了。此时再抄一份，能增加多少信息？[第 13 节开头](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6878-L6929)指出，即使重数检验全部通过，每个输出的净增量 \(e(T)\) 也可能为零。几何下界要解决的就是这个问题。

固定[证明总览](#/openai/proof)中的数域 \(K\)、次数 \(d\) 和充分大的完全分裂素数 \(q\)，在 \(q\) 上方选一个主素理想 \((\alpha)\)。由于未分歧且剩余次数为一，自然映射
\[
\mathbb Z/q^j\mathbb Z \longrightarrow \mathcal O_K/(\alpha^j)
\]
是同构。事实上，核的计算用到 \((\alpha^j)\cap\mathbb Z=q^j\mathbb Z\)，两边都有 \(q^j\) 个元素。于是可以一位一位地读。给 \((\alpha^j)\) 选一个在各嵌入下大小都与 \(q^{j/d}\) 同阶的生成元 \(\beta_j\)。各位只需满足理想的整除关系，不要求 \(\beta_{j+1}=\alpha\beta_j\)。

记 \(m=q^u\)，\(A=\lfloor\sqrt{\log m}\rfloor\)，\(N=\lfloor m^{1+2\xi}\rfloor\)，其中 \(\xi>0\) 很小且固定，每个输出分量称为一路。取两个独立标签 \(Y_0,Y_1\)，分别跑遍模 \(\alpha^m,\alpha^A\) 的选定代表元。构造
\[
 y=Y_0+\beta_mY_1,\qquad
 w=y-\sum_{j=m}^{N-1}z_j .
\]
给出 \(y\) 就可以先取余得到 \(Y_0\)，再整除得到 \(Y_1\)。固定 \(q\) 后，多放这 \(A\) 位只增加 \(O(A\log q)=o(\log m)\) 的对数大小。要验证重数时却只拆分差值 \(w\)。每一个减掉的 \(z_j\) 都来自一份独立的张量，即使先公开 \(Y_1\)，读差值时仍能获得新贡献。

## 一位数字要过两道检验

先约定“读”的含义。把有限群中的值 \(x\) 拆成三份，遍历所有满足 \(u_1+u_2+u_3=x\) 的三元组，在原点记录整组，在三个指定区域分别存放各份。把同样的操作施加在单位张量上且令 \(x=0\)，其结果给出基准。虽然零值本身不需要读取，存放各份仍可能增加张量泛函的值。把实际增量扣去这项基准，才得到下文的读数增量。

若存放区域为 \(K_i\)，沿方向 \(P=(s,r)\) 最远的投影为 \(h_{K_i}(P)=\max_{a\in K_i}a\cdot P\)。[第 6 节的有限读取定理](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L3200-L3268)说明，固定 \(x\) 后，增量只通过 \(F(P)=\min_i h_{K_i}(P)\) 依赖这些区域。称 \(F\) 为读取轮廓。把各区域同时缩小到原来的 \(\tau\) 倍，轮廓变成 \(\tau F\)。下界主要来自 \(s>0,\ 2\le r/s\le3\) 的扇区 \(\Omega\)，在这里 \(F=s\)。令
\[
 \Delta=\int_\Omega s\,d\mu
 =\frac12\left(\frac3{\sqrt{10}}-\frac2{\sqrt5}\right)>0,
 \qquad I_F=\int F\,d\mu .
\]
这里 \(\mu\) 是单位圆上弧长的一半。令 \(t=r/s\)，则 \(s=1/\sqrt{1+t^2}\)，\(d\mu=dt/(2(1+t^2))\)。用 \(t/\sqrt{1+t^2}\) 的导数积分，就能算出上面的常数。

[定义 13.1 和定理 13.2](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7069-L7133)把每个位置的任务拆给两个信号。原文将产生这些信号的有限步构造称为电路。

- 在变动素数 \(p\) 处，对每一个容许的检验，都要看经过伽罗瓦作用和约化的 \(h(z_j)\) 在横坐标 \(s=1\)、斜率落在 \([1.9,3.1]\) 时是否通过第 \(m\) 级重数检验。原文称这一级为 tag \(m\)。
- 在固定的 \((\alpha)\) 处，读 \(o_j\bmod\alpha\) 要能带来接近一个新数字的增量。同时，在给定辅助余数后，读 \(z_j-\beta_j o_j\bmod\alpha^N\) 在轮廓 \(F\) 上的增量必须为零。这个条件在保留已有副本和恒等式的扩展中仍然成立。若只在单独考察这一位时成立，一旦引入其他位和进位，修正就可能再次产生开销。

后一条称为免费修正。“免费”指归一化增量为零，修正本身可以非零。在计算剩余域泛函 \(J\) 时，把所有修正相加，[按两种顺序读](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7341-L7354)就知道，读 \(w\) 与读
\[
 w'=y-\sum_{j=m}^{N-1}\beta_j o_j\pmod{\alpha^N}
\]
的增量相等。重数检验仍使用原来的 \(z_j\)。

### 定理 13.2 的量词

给定正则数据，先固定一个充分大的 \(q\)。对所有充分大的 \(X\)、每个 \(m\le j<N\) 和每个允许的有限读取轮廓 \(F\)，均存在满足定义 13.1 的电路。这里 \(0\le F\le s_+\)，在 \(\Omega\) 上满足 \(F=s\)，在稍宽的扇区 \(s>0,\ 1.9\le r/s\le3.1\) 之外为零。所构造的电路可以依赖位置和轮廓，误差估计却要一致。

具体地说，令 \(T_{j*}\) 为给第 \(j\) 个张量 \(T_j\) 加上辅助余数副本后的张量，\(B_j\) 为这些副本的允许增量。记 \(\mathcal R_j(\tau)\) 为在其中用 \(\tau F\) 读 \(o_j\bmod\alpha\) 的增量。则
\[
\begin{aligned}
 J(T_{j*})&\ge H(T_j)+B_j-O(n/R),\\
 \mathcal R_j(\tau)&\ge n(\tau\Delta\log q-O(1/R)).
\end{aligned}
\]
[精度 \(R\)](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6990-L7014) 在 \(j<N/2\) 取 \(m^{100}\)，其余位置取 \((N-j+\log m)^{20}\)，且 \(\tau=R^{-1/2}\)。第一式保证[阿代尔比较](#/openai/tensors)所用的一对泛函，在约化和添加副本后不会留下大缺口。若累积缺口远大于 \(nA\)，第二式带来的收益就可能被吞掉。

## 第三份为什么有用？

[第 14 节的几何选取](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7146-L7173)可以在纸上画出来。记 \(D=(1,0)\)，\(L_0=m^{10}\)，取 \(a=L_0(2,-1)\)，\(b=L_0(-3,1)\)。在三角形 \(K_y=\operatorname{conv}\{0,a,b\}\) 存放输出。在从原点分别通向 \(D,\,2D-a,\,2D-b\) 的三条线段上存放各份。对 \(s>0\)，
\[
 \frac{h_{K_y}(P)}s=L_0\max\{0,2-t,t-3\},\qquad
 \frac{F(P)}s=\min\{1,(2-h_{K_y}(P)/s)_+\}.
\]
两条斜线段分别控制斜率的左右边界，水平线段把上限压在 \(1\)。例如 \(t=5/2\) 时原三角形的支撑函数为零，读取轮廓却恰好为 \(s\)。到 \(t=3+2/L_0\) 时，轮廓已经降为零。这样读出的方向集中在原本看不到输出的扇区。

这还解决了重数来自何处的问题。检验固定 \(s=1\)。若 \(h_{K_y}>3/4\)，原来的输出副本就足够。否则 \(F=1\)，三份的存放位置沿这个方向的投影都至少为 \(1\)，分别可以用来证明重数。要把这三份合回原整数，还缺少一次进位。

## 手算两种进位

在普通整数上取 \(q=3\)、\(\beta_j=3^j\)，用 \(m=3,A=1,N=5\) 演示拆分。这里特意缩短了长度，只检验进位恒等式。取 \(Y_0=4,Y_1=2\)，则 \(y=58\)。令
\[
 o_3=2,\quad o_4=1,\quad
 z_3=54+243,\quad z_4=81 .
\]
直接算得 \(w=-320\)，换成缩放后的数字则得到 \(-77\)，两者模 \(243\) 相同。选三份 \(U_1,U_2,U_3\) 为 \(38,37,91\)，其和为 \(166\)。

**整体进位。** 要恢复整数等式，需要另存
\[
 C=\frac{w-\sum_i U_i}{\beta_N}
   =\frac{-320-166}{243}=-2 .
\]
若漏掉它，在模 \(5\) 的检验里两端就会相差 \(-486\not\equiv0\pmod5\)。[引理 14.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7203-L7247)利用精确等式把各份、整体进位和各个 \(z_j\) 的重数保证合到 \(y\) 上。

**逐位进位。** 换到 \(J\) 一侧，先舍去整体进位的副本，因为它可能依赖所有位。用 \(w'\) 的拆分，从第零位起编号。三份模 \(27\) 的代表元是 \(11,10,10\)，总和比 \(Y_0\) 多了 \(27\)。

1. 到第 3 位，\(C_3=(58-31)/27=1\)。三份在这一位的数字为 \(1,1,0\)，和为 \(2\equiv C_3-o_3\pmod3\)。
2. 到第 4 位，已经写出的部分合计 \(31+2\cdot27=85\)。故 \(C_4=(58-54-85)/81=-1\)。三份的数字为 \(0,0,1\)，和为 \(1\equiv C_4-o_4\pmod3\)。

[一般情形](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7355-L7415)同样按顺序读。第 \(j\) 位的约束是 \(\sum_i u_{i,j}\equiv C_j-o_j\pmod\alpha\)。算 \(C_j\) 只用 \(Y_0,Y_1\)、更早的信号和各份已写出的部分。因此整个进位向量与提供 \(o_j\) 的张量独立。向量内部各路之间仍可相关。

## 为一个未知进位付出多少？

[引理 14.2](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7249-L7288)给出精确估计。在相互独立的两个带中心标签的张量中，分别取模 \(\alpha\) 的 \(n\) 维向量 \(o,u\)。若单独在 \(\tau F\) 上读 \(o\) 的增量至少为 \(n(\tau\Delta\log q-\varepsilon)\)，其中 \(0<\tau\le1\)，则在乘积上以 \(F\) 读 \(u-o\) 的增量至少为
\[
 n\left(\Delta\log q-\frac{\varepsilon}{\tau}
                      -\tau I_F\log q\right).
\]

证明只有三步。先在 \(\tau F\) 上辅助读取 \(u\)。此时读 \(u-o\) 与读 \(o\) 可以相互恢复，后者由独立性保持原增量。再令 \(D(t)\) 为保留辅助读取时在 \(tF\) 上读 \(u-o\) 的增量。由凸性与 \(D(0)=0\)，有 \(D(1)\ge D(\tau)/\tau\)。最后撤去辅助读取。比较两次读取的先后顺序，最多损失 \(n\tau I_F\log q\)。

独立性是这条估计的关键。如果故意让 \(u=o\)，那么 \(u-o\) 恒为零，扣除基准后增量也为零。仅知道 \(o\) 单独读起来价值很高，不能阻止它被另一个信号消去。这也是为什么要舍去可能泄露当前位的整体进位，逐次只保留由旧数据决定的进位。

代入 \(u=C_j\)。若每路的误差 \(\varepsilon=O(1/R)\)，取 \(\tau=R^{-1/2}\) 就能让两项损失同为 \(O(R^{-1/2})\)。还要加总近 \(N\) 个这样的误差，而真正要留下的增量仅有 \(A\) 的量级。[下一章](#/openai/assembly)追踪这些数字如何构造，以及为什么只需三种精度。
