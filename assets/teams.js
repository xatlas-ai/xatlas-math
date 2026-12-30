// Sources reviewed on 2026-12-29. Project roles are distinct from original research credit.
const atlasTeams = {
  checked:"2026-12-29",
  projects:{
  "fc": {
    "lean": "leanprover/lean4:v4.36.0",
    "mathlib": "fc4f59e577feb1a4956671bc04ac18aaaf8cd842",
    "repo": "google-deepmind/formal-conjectures",
    "revision": "5428d8b6dacbc7b18abb878fea80989a572c3e66",
    "name": [
      "Formal Conjectures · Google DeepMind 与社区",
      "Formal Conjectures · Google DeepMind and community"
    ],
    "body": [
      "将数学文献中的问题写成 Lean 声明。以下列出原问题研究者，形式化贡献者见各文件。",
      "Lean statements of research questions. Researchers are listed per problem; source files credit formalizers."
    ]
  },
  "ca": {
    "lean": "leanprover/lean4:v4.37.0-rc2",
    "mathlib": "6a02f40b222cc7c476f9f66f55b0fcb6f550909c",
    "repo": "fpvandoorn/carleson",
    "revision": "1e6035263958c4f205ad23aec2de548c7fa01f64",
    "name": [
      "波恩调和分析组与 Carleson 项目",
      "Bonn harmonic analysis and the Carleson project"
    ],
    "body": [
      "Floris van Doorn 等研究度量空间上的振荡算子与 Fourier 收敛。复验时从最终定理回溯到蓝图。",
      "Floris van Doorn and collaborators study oscillatory operators and Fourier convergence. Trace final theorems to their blueprint."
    ]
  },
  "sp": {
    "lean": "leanprover/lean4:v4.28.0",
    "mathlib": "8f9d9cff6bd728b17a24e163c9402775d9e6a365",
    "repo": "math-inc/Sphere-Packing-Lean",
    "revision": "1e98fb493088948ca7bbf47d7faed49cc5b39fc4",
    "name": [
      "Viazovska、Hariharan 与 Math, Inc.",
      "Viazovska, Hariharan and Math, Inc."
    ],
    "body": [
      "高维离散几何。EPFL 发起八维形式化，Math, Inc. 在此基础上完成并扩展至 24 维。",
      "High-dimensional discrete geometry. An EPFL initiative for dimension eight was completed and extended to 24 by Math, Inc."
    ]
  },
  "eq": {
    "lean": "leanprover/lean4:v4.29.1",
    "mathlib": "5e932f97dd25535344f80f9dd8da3aab83df0fe6",
    "repo": "teorth/equational_theories",
    "revision": "c680a76783d26778c910823416cc40a48df7518d",
    "name": [
      "陶哲轩与等式理论协作项目",
      "Terence Tao and the Equational Theories Project"
    ],
    "body": [
      "研究一个二元运算下等式间的蕴含与反例。这里选取计数和逻辑基础两项供复验。",
      "Implications and counterexamples for a single binary operation. Two foundational checks cover counting and logic."
    ]
  },
  "flt": {
    "lean": "leanprover/lean4:v4.37.0-rc1",
    "mathlib": "31ce06eaadf4a200c0e1407c5f10953cf606b8f8",
    "repo": "ImperialCollegeLondon/FLT",
    "revision": "86225c8a025d5407116db2fa120845c56600b885",
    "name": [
      "Kevin Buzzard 与帝国理工 FLT 团队",
      "Kevin Buzzard and Imperial College FLT"
    ],
    "body": [
      "把已有的费马大定理证明逐步形式化。关注依赖链与中间引理。",
      "Formalizing an established proof of Fermat’s Last Theorem, with emphasis on dependencies and intermediate lemmas."
    ]
  }
},
  records:[
    {"id":"M001","team":"fc","researchers":"Péter Frankl","stage":"set","path":"FormalConjectures/Wikipedia/UnionClosed.lean","names":["UnionClosed.union_closed"],"lines":[59],"scope":["题面排除仅含空集的族，允许空族但要求底类型非空。说明它与本站非空成员版本的平凡边界差异。","The source excludes the singleton family of the empty set but allows the empty family on a nonempty type. Explain this trivial boundary case."]},
    {"id":"M002","team":"fc","researchers":"Paul Erdős · #80","stage":"set","path":"FormalConjectures/ErdosProblems/80.lean","names":["Erdos80.erdos_80.parts.ii"],"lines":[99],"scope":["只征对数下界 parts.ii；多项式下界 parts.i 是另一命题。","Only part ii, the logarithmic bound. Do not substitute part i."]},
    {"id":"M003","team":"fc","researchers":"Otto Toeplitz","stage":"set","path":"FormalConjectures/Wikipedia/InscribedSquare.lean","names":["InscribedSquare.inscribed_square_problem"],"lines":[57],"scope":["须处理一般拓扑嵌入与比例 1。仅覆盖光滑曲线的成果作为引理。","Use general topological embeddings and ratio 1. Smooth curves alone are partial progress."]},
    {"id":"M007","team":"fc","researchers":"Paul Erdős · #99","stage":"set","path":"FormalConjectures/ErdosProblems/99.lean","names":["Erdos99.erdos_99"],"lines":[48],"scope":["不可增加最优构型类数有限的假设。","Do not assume finitely many minimizing configurations."]},
    {"id":"M008","team":"fc","researchers":"Paul Erdős · #103","stage":"set","path":"FormalConjectures/ErdosProblems/103.lean","names":["Erdos103.erdos_103"],"lines":[61],"scope":["趋于无穷是目标；最终至少为 2 只是子问题。","Divergence is the target. Eventual multiplicity ≥2 is a subproblem."]},
    {"id":"M009","team":"fc","researchers":"Paul Erdős · #600","stage":"set","path":"FormalConjectures/ErdosProblems/600.lean","names":["Erdos600.erdos_600.parts.i","Erdos600.erdos_600.parts.ii"],"lines":[53,62],"scope":["差与比的结论分开提交，两者都完成才能结题。","Submit gap and ratio separately. Both are needed to close the task."]},
    {"id":"M030","team":"fc","researchers":"J. Fiamčík · Noga Alon · Benny Sudakov · Ayal Zaks","stage":"set","path":"FormalConjectures/Paper/AcyclicEdgeColoringConjecture.lean","names":["AcyclicEdgeColoringConjecture.acyclic_edge_coloring_conjecture"],"lines":[58],"scope":["逐项核对正常边染色与无双色圈，不能只证明其中之一。","Verify properness and absence of two-colored cycles separately."],"group":"graph","title":["无圈边染色的 Δ+2 猜想","Acyclic edge coloring with Δ+2 colors"],"body":["每个最大度为 Δ 的有限简单图，能否用至多 Δ+2 色正常边染色，使任一圈至少使用三色？","Does every finite simple graph admit a proper edge coloring with at most Δ+2 colors and no bichromatic cycle?"],"source":"https://doi.org/10.1002/jgt.1010","progress":["原文给出 Δ≤3 的已知情形。可从核对低度图的延拓步骤开始，找出在哪一步产生双色圈。","The source records Δ≤3. Inspect where extending a low-degree coloring can introduce a bichromatic cycle."]},
    {"id":"M031","team":"fc","researchers":"Mehdi Behzad · Vadim Vizing","stage":"set","path":"FormalConjectures/Wikipedia/TotalColoringConjecture.lean","names":["TotalColoringConjecture.total_coloring_conjecture"],"lines":[51],"scope":["验证点点、边边、点边三类冲突，不限最大度。","Check vertex, edge and incidence conflicts with no degree restriction."],"group":"graph","title":["全染色猜想","Total coloring conjecture"],"body":["为有限简单图的顶点和边同时染色，相邻或关联对象异色。是否总能用至多 Δ+2 种颜色？","Can vertices and edges of every finite simple graph be colored with Δ+2 colors, with adjacent or incident objects distinct?"],"progress":["已知情形包括 Δ≤5 和完全图。可先标出这些论证对度数或对称性的依赖。","Known cases include Δ≤5 and complete graphs. Identify where the arguments use a degree bound or symmetry."]},
    {"id":"M032","team":"fc","researchers":"Nora Hartsfield · Gerhard Ringel","stage":"set","path":"FormalConjectures/Wikipedia/AntimagicGraph.lean","names":["AntimagicGraph.hartsfield_ringel_antimagic"],"lines":[62],"scope":["检查标签是 1 到边数的双射；排除 K₂，并保留单点图。","Check the bijection onto 1…m. Exclude K₂ but include the one-vertex graph."],"group":"graph","title":["反幻数图猜想","Antimagic graph conjecture"],"body":["对除 K₂ 外的有限连通简单图，能否将 1 至 m 各用一次标在 m 条边上，使各顶点关联边的标签和两两不同？","Can the edges of every finite connected simple graph other than K₂ be bijectively labeled 1…m so all incident sums differ?"],"progress":["已知情形包括正则图和至多有一个二度顶点的树。可先研究第二个二度顶点如何影响标签和。","Known cases include regular graphs and trees with at most one degree-two vertex. Try tracking how a second such vertex affects the sums."]},
    {"id":"M033","team":"fc","researchers":"John H. Conway","stage":"set","path":"FormalConjectures/Wikipedia/Conway99Graph.lean","names":["Conway99Graph.conway99Graph"],"lines":[67],"scope":["若构造，给出可由内核检查的邻接关系及两类计数。若否定，须证明不存在，而非报告搜索超时。","A construction needs a checked adjacency relation and both counts. A negative result must prove impossibility."],"group":"graph","title":["Conway 的 99 顶点图","Conway’s 99-graph problem"],"body":["是否存在一个 99 顶点简单图，每对相邻顶点恰有一个公共邻点，每对不相邻的不同顶点恰有两个？","Is there a simple graph on 99 vertices with one common neighbor per adjacent pair and two per distinct nonadjacent pair?"],"progress":["固定版本把存在性列为开放问题。可先将公共邻点计数写成邻接矩阵平方的非对角约束。","The pinned source lists existence as open. Encode common-neighbor counts as off-diagonal constraints on the square of the adjacency matrix."]},
    {"id":"M034","team":"fc","researchers":"Imre Bárány · David Larman","stage":"set","path":"FormalConjectures/Paper/BaranyLarmanColoredTverbergConjecture.lean","names":["BaranyLarmanColoredTverbergConjecture.barany_larman_colored_tverberg_conjecture"],"lines":[66],"scope":["用每种颜色的置换给出分组；保留重合点和所有 d,r≥1。","Use permutations within each color. Allow coincident locations and every d,r≥1."],"group":"geom","title":["彩色 Tverberg 猜想","Colored Tverberg conjecture"],"body":["在 d 维实空间中给定 d+1 种颜色、每种 r 个点，能否分成 r 组，每组每色一点，且各组凸包有公共点？","Can d+1 color classes of r points in real d-space be partitioned into r rainbow groups whose convex hulls share a point?"],"source":"https://doi.org/10.1112/jlms/s2-45.2.314","progress":["已知 r 或 r+1 为素数的情形。上游列出 d=3、r=8 作为切入点，即 4 种颜色各 8 个点；此特例不等于一般证明。","Known when r or r+1 is prime. The source highlights d=3, r=8: four classes of eight points. This case alone would be partial progress."]},
    {"id":"M035","team":"fc","researchers":"Noga Alon · Michael Tarsi","stage":"set","path":"FormalConjectures/Other/EvenOddLatinSquares.lean","names":["EvenOddLatinSquares.alon_tarsi"],"lines":[90],"scope":["符号取所有行和列置换符号的乘积；必须覆盖全部正偶数阶。","Multiply signs of all row and column permutations and cover every positive even order."],"group":"comb","title":["拉丁方的奇偶不平衡","Alon–Tarsi parity conjecture"],"body":["对每个正偶数 n，偶拉丁方与奇拉丁方的数量是否不同？","Do the numbers of even and odd Latin squares differ for every positive even order?"],"progress":["已知 n=p±1（p 为奇素数）等情形。上游特别指出旧倍增论证有误，不能直接用该论证推广。","Known cases include n=p±1 for odd primes p. The source flags a faulty doubling argument; do not assume it extends these results."]},
    {"id":"M036","team":"fc","researchers":"Elias M. Stein","stage":"set","path":"FormalConjectures/Paper/FourierRestrictionConjecture.lean","names":["FourierRestrictionConjecture.fourier_restriction_conjecture.variants.dim_three_linfty"],"lines":[174],"scope":["保持原文件抛物面延拓的归一化；常数可依赖 q，不可依赖 f。本题不含端点 q=3。","Preserve the extension normalization. The constant may depend on q, never f. The endpoint q=3 is excluded."],"group":"analysis","title":["三维 Fourier 限制猜想的 L∞ 情形","Three-dimensional Fourier restriction: L∞ case"],"body":["对任意 q>3，抛物面延拓算子能否将单位圆盘上的 L∞ 函数有界地送到三维 Lᑫ 空间？","For every q>3, does the paraboloid extension operator map L∞ of the unit disk boundedly into Lᑫ of three-space?"],"source":"https://arxiv.org/abs/math/0311181","progress":["二维结果已知。建议先核对三维选定指数的估计，写明常数如何随指数变化。","The two-dimensional case is known. Start with one three-dimensional exponent and track the dependence of the constant on it."]},
    {"id":"M037","team":"fc","researchers":"Runze Wang","stage":"set","path":"FormalConjectures/Arxiv/2606.06831/DiamondEdgeColoring.lean","names":["Arxiv.«2606.06831».d_chromatic_index_le"],"lines":[70],"scope":["验证每个菱形的五条边色各异；菱形不必是诱导子图。","Require five distinct colors on every diamond, not just induced diamonds."],"group":"graph","title":["彩虹菱形边染色","Rainbow diamond edge coloring"],"body":["每个最大度为 Δ 的有限简单图是否可用至多 Δ(Δ+1)/2 色正常边染色，使所有 K₄ 去一边的子图都是彩虹的？","Can every finite simple graph of maximum degree Δ be properly edge colored with at most Δ(Δ+1)/2 colors so every copy of K₄ minus an edge is rainbow?"],"source":"https://arxiv.org/abs/2606.06831","progress":["Wang 的猜想 1.4：文中已处理 Δ≤5，并给出一般上界 9Δ²/16+Δ/2。可先尝试 Δ=6 时的 21 色目标。","Wang, Conjecture 1.4: the paper treats Δ≤5 and gives 9Δ²/16+Δ/2 in general. Try the target of 21 colors for Δ=6."]},
    {"id":"M038","team":"fc","researchers":"Otto Toeplitz · Joshua Evan Greene · Andrew Lobb","stage":"set","path":"FormalConjectures/Wikipedia/InscribedSquare.lean","names":["InscribedSquare.inscribed_rectangle_problem"],"lines":[67],"scope":["给定任意正宽高比与一般 Jordan 曲线，保持非退化。Greene 与 Lobb 的光滑情形是相关工作。","Keep arbitrary positive aspect ratio and nondegeneracy. Greene and Lobb cover the smooth setting."],"group":"geom","title":["指定长宽比的内接矩形","Inscribed rectangles with prescribed ratio"],"body":["任意平面 Jordan 曲线对每个给定正比例 r 是否都含有一个长宽比为 r 的内接矩形？","Does every planar Jordan curve admit an inscribed rectangle of each prescribed positive aspect ratio r?"],"source":"https://arxiv.org/abs/2005.09193","progress":["已知一般曲线存在某种比例的矩形，光滑曲线可指定比例。尝试取极限时需排除顶点合并。","A rectangle of some ratio exists in general, and smooth curves allow prescribed ratios. A limiting argument must rule out collapsing vertices."]},
    {"id":"M039","team":"fc","researchers":"OpenAI · Euclidean Ramsey configurations","stage":"formalize","path":"FormalConjectures/Paper/EuclideanRamseyCircle.lean","names":["EuclideanRamseyCircle.at_most_five_circle_points_ramsey"],"lines":[37],"scope":["上游标记研究已解，题面仍有占位。先查有无外部证明，再完成移植或独立形式化。保留颜色数与维数的量词顺序。","Marked solved mathematically but the linked statement has a placeholder. Check for existing proofs before porting. Preserve the order of colors and dimension."],"group":"geom","title":["五点以内共圆构型的 Ramsey 性质","Ramsey property for at most five concyclic points"],"body":["对平面上非空、至多五个不同的共圆点及任意至少两种颜色，形式化证明存在一个维度，使其欧氏空间的每种该有限染色都含等距单色副本。","For any nonempty configuration of at most five distinct concyclic points and any color count ≥2, formalize that some Euclidean dimension forces a monochromatic isometric copy."],"source":"https://github.com/openai/math/blob/adc7f1241b42e322a6451854ab7e4b4c146bf78a/preprints/A-classification-of-finite-Euclidean-Ramsey-configurations-September-23-2026/paper.pdf"},
    {"id":"M040","team":"eq","researchers":"Terence Tao · Equational Theories Project","stage":"replay","path":"equational_theories/Counting.lean","names":["FreeMagma.elementsOfNumNodesEq_card_eq_catalan_mul_pow"],"lines":[63],"scope":["区分内部运算节点与叶子。提交 n=0 和递推步的依赖说明及目标公理报告。","Distinguish operation nodes and leaves. Report dependencies for the base case and recurrence, with the axiom report."],"group":"algebra","title":["自由原群的表达式计数","Counting free magma terms"],"body":["复验有限字母表 X 上恰有 n 个二元运算的表达式数为 Catalan(n)·#X^(n+1)。","Replay the formula Catalan(n)·#X^(n+1) for terms with n binary operations on a finite alphabet X."]},
    {"id":"M041","team":"eq","researchers":"Terence Tao · Equational Theories Project","stage":"replay","path":"equational_theories/Completeness.lean","names":["Soundness","Completeness"],"lines":[35,160],"scope":["分别复验可靠性和完备性；说明构造的商模型用在哪里。","Replay soundness and completeness separately. Identify where the quotient model is used."],"group":"algebra","title":["原群等式推理的可靠性与完备性","Soundness and completeness of magma equations"],"body":["在项目的上下文 Γ 与等式 E 下，复核语法可推导和对所有模型成立之间的双向对应。","Check both directions between derivability from Γ and semantic entailment of a law E across all magmas."]},
    {"id":"M042","team":"ca","researchers":"Floris van Doorn · Carleson project","stage":"replay","path":"Carleson/Classical/ClassicalCarleson.lean","names":["classical_carleson"],"lines":[131],"scope":["检查几乎处处收敛与逐点处处收敛的区别；记录目标的全部传递公理。","Check almost-everywhere versus everywhere convergence and record transitive axioms."],"group":"analysis","title":["连续周期函数 Fourier 级数的几乎处处收敛","Almost-everywhere Fourier convergence"],"body":["复核连续 2π 周期复值函数的对称 Fourier 部分和几乎处处收敛到原函数。","Recheck almost-everywhere convergence of symmetric Fourier sums to a continuous 2π-periodic complex function."]},
    {"id":"M043","team":"ca","researchers":"Lars Becker · Floris van Doorn · Asgar Jamneshan · Rajula Srivastava · Christoph Thiele","stage":"replay","path":"Carleson/MetricCarleson/Main.lean","names":["metric_carleson"],"lines":[205],"scope":["核对蓝图 1.1.1 中的空间、核及算子假设。保留 1<q≤2 与共轭指数。","Match blueprint 1.1.1, including space, kernel and operator hypotheses, 1<q≤2 and the conjugate exponent."],"group":"analysis","title":["倍增度量测度空间的 Carleson 算子","Carleson operators on doubling spaces"],"body":["复验指定的受限型积分界：当函数模由 F 的示性函数控制时，在 G 上积分并用两集合的测度估计。","Replay the restricted integral estimate on G for inputs bounded by the indicator of F under the specified hypotheses."],"source":"https://arxiv.org/abs/2508.05563"},
    {"id":"M044","team":"sp","researchers":"Maryna Viazovska · Sidharth Hariharan · Math, Inc.","stage":"replay","path":"SpherePacking/Dim8/MainTheorem.lean","names":["SpherePacking.Dim8.MainTheorem"],"lines":[27],"scope":["独立复跑密度上界与 E₈ 可达性所合成的等式。此目标不含唯一性。","Check the upper bound and E₈ attainment. This target does not assert uniqueness."],"group":"geom","title":["八维球堆积最优密度","Optimal packing density in dimension eight"],"body":["复验八维球堆积常数等于 E₈ 堆积密度的 Lean 证明。","Reproduce the Lean proof that the eight-dimensional packing constant equals the E₈ density."],"source":"https://arxiv.org/abs/1603.04246"},
    {"id":"M045","team":"sp","researchers":"Henry Cohn · Abhinav Kumar · Stephen D. Miller · Danylo Radchenko · Maryna Viazovska · Math, Inc.","stage":"replay","path":"SpherePacking/Dim24/MainTheorem.lean","names":["SpherePacking.Dim24.MainTheorem"],"lines":[35],"scope":["分别核对最优性和周期堆积中的唯一性；不要推广为所有堆积的唯一性。","Audit optimality and uniqueness among periodic packings separately. Do not generalize uniqueness to all packings."],"group":"geom","title":["24 维 Leech 堆积及周期唯一性","Leech packing and periodic uniqueness"],"body":["复核 24 维最优密度，并核对等密度周期堆积与适当缩放的 Leech 堆积等距的结论。","Check optimal density in dimension 24 and the isometry claim for equal-density periodic packings up to scaling."],"source":"https://arxiv.org/abs/1603.06518"},
    {"id":"M046","team":"flt","researchers":"Kevin Buzzard · Imperial College London FLT","stage":"audit","path":"FermatsLastTheorem.lean","names":["PNat.pow_add_pow_ne_pow"],"lines":[24],"scope":["在固定版本复现公理清单，定位至少一个未完依赖并给出依赖路径。已知含 sorryAx 和 knownin1980s；交付是审计报告，不是无条件证明。","Reproduce the axiom report and trace at least one incomplete dependency. The snapshot lists sorryAx and knownin1980s. Deliver an audit, not an unconditional proof."],"group":"number","title":["费马大定理 Lean 工程的依赖审计","Audit dependencies in the FLT formalization"],"body":["数学结论已知。审计正整数版本 xⁿ+yⁿ≠zⁿ（n>2）与项目中尚未完成的依赖，区分形式化进度与数学证明。","The mathematical theorem is known. Trace unfinished dependencies of the positive-integer version for n>2, distinguishing formalization progress from mathematical truth."],"source":"https://imperialcollegelondon.github.io/FLT/"}
  ]
};
if (typeof module!=="undefined") module.exports=atlasTeams;
