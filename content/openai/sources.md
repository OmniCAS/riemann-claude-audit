## 先读哪些页

先打开 [OpenAI 的 145 页论文](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)和[原始 TeX](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex)。如果只想知道结论，读定理 1.1 与推论 1.2。若想理解证明，先跳到第 5 节，把定理 5.5 中的“每一族”和定理 5.6 中的“存在一族”标出来。再回头追问两边用到的是不是同一个量、同一批参数。

1. **解析数论。** 对照[引理 3.3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1653-L1717)与[显式公式](#/c/explicit-formula)。一个偏大的振荡项还不足够，证明要在多个尺度同时取得偏差。
2. **算术张量几何。** 从[放置张量和平均宽度](https://atg.lookeng.cn/?lang=zh#/algorithm/mean-width-pricing)读到[阿代尔比较](https://atg.lookeng.cn/?lang=zh#/read/adelic-comparison)，再去看[定理 4.2](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2342-L2398)怎样约束所有有限位的贡献。
3. **最后的矛盾。** 把[第 5 节的上、下界](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2969-L3050)和[最后合并的段落](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L11427-L11475)并排，确认大素数先固定，增长参数随后趋向无穷。

## 十二月的文献与核验

- **12 月 11 日版，12 日公开。** [OpenAI 的研究记录](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/history.md)与[第 384 组 Lean 范围](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/docs/384.md)各有用途。前者记述发现经过，后者逐项指向正式命题。论文是人读论证，Lean 项目有独立的定义和证明结构。
- **12 月 12 日。** [Rubinstein 的独立核验](https://mrubinst.github.io/openai-erh-lean-check/)附构建、依赖、内核回放和比较日志。可与[本站逐文件比对](#/openai/lean)交叉使用。
- **12 月 14 日。** [Sutherland 的第 384 组检查页](https://math.mit.edu/~drew/erh/)给出具体提交和每个核验器的输出。[Rubinstein 组织的导读 1.1](https://math.uwaterloo.ca/~mrubinst/openai_erh/)列出了参与整理的模型，仍在修订中。它可帮助选择阅读顺序，证明细节请回原文核对。
