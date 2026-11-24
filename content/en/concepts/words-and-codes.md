## Definition

The forms at the bottom of the chain of lifts are described at each infinite place by a list of integers and half-integers; the "words" of the accounting are a family of small perturbations of these parameters. Fix a rank vector \(k,m,t\) ([[rank-scale-relation]]) and put \(r=k+m-1\). On this page \(t\) denotes only the odd number of the rank vector, and tops are written \(\tau\).

Definition 1 (Harish-Chandra parameter). A **Harish-Chandra parameter** of the rank vector consists of four lists of rational numbers: half-integers \(u_1,\dots,u_k\), integers \(v_1,\dots,v_{k-1}\), and integers \(\beta_1,\dots,\beta_m\) and \(e_1,\dots,e_m\), with the interlacing
\[
u_1>v_1>u_2>v_2>\dots>v_{k-1}>u_k>-\beta_1
\]
and the gaps \(e_j-\beta_j\ge\tfrac{t+3}2\) (\(1\le j\le m\)) and \(\beta_{j+1}-e_j\ge\tfrac{t+3}2\) (\(1\le j<m\)).

Proposition 1. The \(2r+1\) numbers of a Harish-Chandra parameter form the strictly decreasing sequence
\[
u_1>v_1>u_2>\dots>v_{k-1}>u_k>-\beta_1>-e_1>-\beta_2>-e_2>\dots>-\beta_m>-e_m .
\]
Split them into two groups: \(\{u_1,\dots,u_k,-e_1,\dots,-e_m\}\) with \(r+1\) numbers and \(\{v_1,\dots,v_{k-1},-\beta_1,\dots,-\beta_m\}\) with \(r\) numbers; in the sequence the two groups alternate, beginning and ending with the first.

The parameters are tied to the quantities of the accounting. For each top \(\tau\) the first and last entries are fixed by the weight of the top: \(u_1=a_\tau+\tfrac{k-1}2\) and \(u_k=-c_\tau-\tfrac{k-1}2\), where \(a_\tau\) is an integer in \([a,\,a+a/(kx^{13})]\), \(c_\tau\ge b'\) is an integer, and \(\beta_1-c_\tau>\tfrac{k-1}2+3\). The node of the \(j\)-th lift at a place is the entry \(e_j\) there; the two normalising exponents of step \(j\) are \(e_j-\tfrac12N_{j-1}\) and \(e_j-\tfrac12N_j\), which differ by \(\tfrac{t+1}2\) ([[column-chain]]).

Definition 2 (words and codes). Let the base parameter satisfy \(v_l-v_{l+1}=4s\) (\(1\le l\le k-2\)) and \(u_{l+1}=v_l-\tfrac12\) (\(1\le l\le k-2\)) for a positive integer \(s\). For a binary string \(\gamma\in\{0,1\}^{k-2}\), the parameter of the **word** \(\gamma\) replaces each interior entry \(u_{l+1}\) by \(u_{l+1}-s\) when \(\gamma_l=1\) and leaves the other entries alone. The **set of words** \(W\) at the scale \(x\) is a finite set with an injective **coding** \(W\to\{0,1\}^{k-2}\), so that \(|W|\le2^{k-2}\); its number of elements is
\[
|W|=\bigl\lceil C_0\Gamma_P^2/\sigma\bigr\rceil,\qquad x^{-C_F}/C_0^2\le\sigma\le x^{-C_F},
\]
where \(\Gamma_P\) is a constant of the archimedean side with \(\log\Gamma_P=C_\Gamma\,m^5f\,x^{\varepsilon}\). The size conditions require in addition \(|W|\le2^{k-3}\).

Proposition 2. The parameter of a word is again a Harish-Chandra parameter, and different words have different parameters.

## Proof

Proposition 1. The interlacing gives \(u_1>\dots>u_k>-\beta_1\). From \(e_j-\beta_j>0\), \(-\beta_j>-e_j\), and from \(\beta_{j+1}-e_j>0\), \(-e_j>-\beta_{j+1}\). The first \(2k-1\) terms of the sequence are \(u_1,v_1,\dots,v_{k-1},u_k\), alternately in the first and the second group; they are followed by \(-\beta_1,-e_1,\dots,-\beta_m,-e_m\), alternately in the second and the first group. So the groups alternate, with the first group at both ends. Counting: \(k+m=r+1\) and \(k-1+m=r\).

Proposition 2. It suffices to check that a changed entry \(u_{l+1}\) still lies between \(v_l\) and \(v_{l+1}\): \(v_l>v_l-\tfrac12-s=u_{l+1}-s\), and \(u_{l+1}-s-v_{l+1}=4s-\tfrac12-s=3s-\tfrac12>0\). The entries \(u_1,u_k\) and \(\beta,e\) are unchanged, so the other conditions still hold. The string \(\gamma\) can be read off the parameter: \(\gamma_l=1\) if and only if \(u_{l+1}\ne v_l-\tfrac12\).

## Example

Take \(k=6\), \(m=2\), \(t=13\), \(r=7\); the conditions \(m+3\le k\), \(k+m+4=12\le t\) and \(3m<t\) hold, and the gaps must be at least \(\tfrac{t+3}2=8\). With step \(s=1\),
\[
v=(20,16,12,8,4),\qquad u=(25.5,\ 19.5,\ 15.5,\ 11.5,\ 7.5,\ -3.5),\qquad (\beta_1,e_1,\beta_2,e_2)=(7,15,23,31).
\]
Here \(u_1=a_\tau+\tfrac52\) corresponds to \(a_\tau=23\), \(u_6=-c_\tau-\tfrac52\) to \(c_\tau=1\), and \(\beta_1-c_\tau=6>\tfrac52+3\). The fifteen numbers \(25.5>20>19.5>16>15.5>12>11.5>8>7.5>4>-3.5>-7>-15>-23>-31\) decrease strictly; the first group is \(25.5,19.5,15.5,11.5,7.5,-3.5,-15,-31\) and the second \(20,16,12,8,4,-7,-23\), and they alternate. The word \(\gamma=(1,0,1,0)\) replaces \(u_2\) by \(18.5\) and \(u_4\) by \(10.5\), and still \(20>18.5>16\) and \(12>10.5>8\). There are \(16\) strings of length \(k-2=4\), but the size conditions allow at most \(2^{k-3}=8\) words.

## Role in this problem

The words are the index over which the accounting averages: each word \(u\) carries a lattice \(N_u\), whose rank \(d_u\) is the weight of the weighted mean and whose level \(T_u\) and slopes enter the [[seven-inequalities]]; the frame theorem ([[frame-theorem]]) bounds the slopes of all words at once, and one of its errors is \(\log|W|\). The number of words must be of the order of \(\Gamma_P^2x^{C_F}\), while the size conditions ask for \(\log|W|\le(k-3)\log2\) (the injective coding alone gives only \(|W|\le2^{k-2}\)); this pushes the base rank to \(k\approx x^{9/2}\) (Proposition 2 of [[rank-scale-relation]]).

One reading is this: each word indexes a member of a family of automorphic forms on the smallest unitary group \(U(X_0)\), and its parameter describes the discrete series at the infinite places ([[discrete-series]], [[harish-chandra-modules]]). The interlacing of \((u,v)\) is the interlacing of a pair of discrete series parameters of \((U(k),U(k-1))\) (\(k\) is even and the \(u_i\) are half-integers; \(k-1\) is odd and the \(v_i\) are integers), the shape for which a Gan–Gross–Prasad period can be non-zero ([[bessel-periods]]); the whole sequence mixes the half-integers \(u_i\) with the integers \(e_j\), so it is not a parameter for \(U(r+1)\). Step \(j\) raises the rank from \(N_{j-1}\) to \(N_j=N_{j-1}+t+1\), which can be read as adding a Speh-type block of dimension \(t+1\) to the Arthur parameter ([[speh-representations]], [[theta-towers-stable-range]]). These readings assume hypothesis (W) of [[column-chain]], and the route itself does not use this vocabulary {{status:unverified}}.

## Sources

- paper-adriazola-route §6 (R3: at most \(2^{k-3}\) indices \(u\)), §9.1 (the ranks and \(r=k+m-1\)).
- paper-rubinstein-zeta §I.5 (\(k=x^{9/2+O(\varepsilon)}\)).
- alpoge-lean-archive: `Formalism/LocalRingCardinality/Params.lean` (`HCParam`, `factHCMono`, `sExp`, `sExp'`, `FactSShift`); `Formalism/LocalRingCardinality/SpanPowerMembership/CodeRecordDiscriminantLevel.lean` (`hcLet`, `hcWord`, `hcLet_mid`, `card_word_le`); `Formalism/LocalRingCardinality/DataParams₂.lean` (`wj`, `SizeData₂.aT_win`, `SizeData₂.top_u`, `SizeData₂.top_b`, `SizeData₂.Gam_eq`); `Formalism/LocalRingCardinality/DataParams.lean` (`ParameterChoice'.words_le`, `ParameterChoice'.SgWin`); `Formalism/SizeWindowBrackets/MatrixFamilyBoundsOfCardEqCeil.lean` (`WordCount`).
