// A dated editorial review, not an assertion of correctness or author participation.
const langlands=(()=>{
 const revision='2e2c0bfdd88ec0fd0bc137d3b503558aeb2d7474';
 const base='https://github.com/constantterm/gln/blob/'+revision+'/';
 const report='https://math.mit.edu/~drew/gln/';
 const pdf='https://jihaoliu.org/pdf/2612.0205.pdf';
 const code={kind:'paper',id:'GLN',publisher:'GitHub',version:' · 2e2c0bf',author:'constantterm',group:'number',url:base+'Challenge.lean',related:[],
 title:['数域 GLₙ：朗兰兹互反律等命题的 Lean 工程','GLₙ over number fields: Lean sources for Langlands reciprocity and related claims'],
 body:['Sutherland 核验快照 · 2026-12-29 15:31 UTC：8 项中 5 项通过，Comparator 运行中，2 项因 con-ron 容量限制未得结论。机器核验针对作者所写命题，尚需核对数学含义。','Sutherland snapshot · 2026-12-29 15:31 UTC: 5 of 8 passed, Comparator running, 2 inconclusive due to con-ron limits. These checks target the author’s statements. Mathematical interpretation needs separate review.'],
 links:[[report,'MIT 核验进度','MIT verification'],[base+'comparator.json','比对清单','Comparator manifest'],[base+'Results/All.lean','证明入口','Solution imports']]};
 const draft={kind:'paper',id:'2612.0205',publisher:'LiuXiv',version:'v2',author:'Jihao Liu · 刘济豪',group:'number',url:pdf,related:[],
 title:['函数域上的整体朗兰兹互反律与函子性','Global Langlands Reciprocity and Functoriality over Function Fields'],
 body:['刘济豪 · 396 页草稿。定理 1.3 主张准分裂群的互反性，定理 1.2 要求指定集合 U 上逐处匹配 Satake 参数。本站尚未核验证明。请先核对版本和定理编号。','Jihao Liu · 396-page draft. Theorem 1.3 claims reciprocity for quasi-split groups; Theorem 1.2 asks for Satake matching at every place in U. Proof not verified here. Check the version and numbering first.'],
 links:[[pdf+'#page=3','主定理 · 第 3 页','Main statements · p. 3'],[pdf+'#page=391','推导 · 第 391 页','Final argument · p. 391']]};
 const sources=[code,draft], tasks=[], notes=[];
 const rows=[
 [47,'check',200,'Results.All · comparator.json',
 ['独立复验：题面与证明是否一致？','Replay: do the solution and challenge agree?'],
 ['从 3,858 项清单选一项 Results 主定理。区分题面占位、证明模块及实际使用的公理。','Pick a Results theorem from the 3,858 targets. Distinguish challenge placeholders, solution imports and actual axioms.'],
 ['记录提交、比对器和内核版本、所选声明、输入哈希、比对结论与公理报告。仅检查一个目标不能代表全部；资源不足记为未得结论。','Record revision, comparator and kernel versions, target, hashes, comparison and axiom report. Limit conclusions to tested targets. Resource failures are inconclusive.'],
 [['Results.words',37621],['Results.galois_to_automorphic',37661]]],
 [48,'audit',200,'Challenge.lean · 8273, 8289, 37621, 37661',
 ['互反律：局部对应的前提有实例吗？','Reciprocity: is the local correspondence premise inhabited?'],
 ['检查 Galois 到自守方向所需的局部数据。能否从 Results.words 的 LLC 分量提取所需见证，并应用于同一组参数？','Check the local data required in the Galois-to-automorphic direction. Can the LLC component of Results.words provide the right witness for the same parameters?'],
 ['展开 IsLocalLanglandsData，列出量词和域的对应，交付见证提取引理或精确的类型障碍。即使该前提成立，仍须检查 Geometric 等谓词。','Unfold IsLocalLanglandsData and map quantifiers and fields. Supply a witness lemma or a precise type obstruction. Predicates such as Geometric still need review.'],
 [['Results.words',37621],['LocalCorrespondence.LLC',8289],['Results.galois_to_automorphic',37661]]],
 [49,'audit',200,'Challenge.lean · 19504–19517',
 ['分量表示的连续性是否可推出？','Does continuity follow for the constituent representations?'],
 ['Issue #118 指出 summands 字段使用普通群同态。核对同一见证的不可约性、特征多项式分解及相容性是否已足以恢复连续性。','Issue #118 notes that summands uses ordinary group homomorphisms. Can irreducibility, characteristic-polynomial factorization and compatibility recover continuity for the same witnesses?'],
 ['给出完整推导及使用的拓扑假设，或标明仍缺的引理和受影响的外层结论。仅缺少显式 Continuous 字段不是反例。','Give a derivation with topological hypotheses or identify a missing lemma and affected outer claim. Absence of an explicit Continuous field is not a counterexample.'],
 [],'https://github.com/constantterm/gln/issues/118'],
 [50,'audit',200,'Challenge.lean · 23632, 31131, 37630–37632',
 ['Ramanujan 与 Selberg：归一化是否相同？','Ramanujan and Selberg: check normalizations'],
 ['分别展开酉尖点表示的 tempered 与 Satake 条件、经典形式的特征值下界。固定一个经典情形，核对度量和算子符号。','Separate temperedness and Satake conditions for unitary cusp forms from the classical eigenvalue bound. Fix a classical case and inspect the metric and operator sign.'],
 ['给出经典文献页码与 Lean 定义对照表，列出平凡谱的排除、尺度换算和缺少的桥接引理。只对所选情形下结论。','Map the Lean definitions to cited pages, excluding trivial spectrum and accounting for scaling and missing bridge lemmas. State only the scope checked.'],
 [['Results.ramanujan_selberg',37630]]],
 [51,'audit',200,'Thm 1.2 · Prop 2.4(1), 2.5 · (25.11) · pp. 3–4, 15–16, 391',
 ['从互反律到函子性：逐处核对 Satake 参数','Reciprocity to functoriality: place-by-place Satake audit'],
 ['固定 v∈U，逐步追踪 U⊆Uπ、复合参数的非分歧性及 Δ 到 Δ/Δ₀ 的投影。定理 1.3 能否在同一个 U 上给出定理 1.2 所需的匹配？','Fix v∈U. Track U⊆Uπ, unramifiedness under composition and the projection Δ→Δ/Δ₀. Does Theorem 1.3 give the matching needed by 1.2 on all of U?'],
 ['按行对照式 (25.11) 和定理 1.3，核对 Frobenius 约定、共轭类和超特殊不变向量。列明例外集合；“几乎处处”不够。','Compare (25.11) and Theorem 1.3 line by line, including Frobenius convention, conjugacy classes and hyperspecial fixed vectors. Track exceptions; almost everywhere is insufficient.'],null,pdf+'#page=391'],
 [52,'audit',200,'Prop 2.5 · Steps 1–2 · pp. 15–16',
 ['复合参数为何仍满足半单性条件？','Why does the composite parameter remain semisimple?'],
 ['核查命题 2.5 中从几何部分的有限像到复合参数像的 Zariski 闭包单位分支约化的论证。','Audit Proposition 2.5 from finiteness of the geometric image of the auxiliary map to reductivity of the identity component of the composite image closure.'],
 ['交出有限指数子群、商映射与闭包的逐步推导，分别说明复拓扑和 ℓ 进拓扑的使用位置，标明任何附加假设。','Trace finite-index subgroups, quotient maps and closures. Separate complex and ℓ-adic topology and report additional assumptions.'],null,pdf+'#page=15'],
 [53,'audit',200,'Thm 25.5–25.6 · Prop 3.8 · pp. 390–391',
 ['D₄ 的三重对称性：分类是否覆盖？','D₄ triality: does the case split cover the hypotheses?'],
 ['检查表中 Δ=C₃ 或 S₃ 时的 ³D₄、⁶D₄ 如何应用定理 25.5，并追踪到定理 1.3。','For Δ=C₃ or S₃, check the invocation of Theorem 25.5 for ³D₄ and ⁶D₄, then trace the use in Theorem 1.3.'],
 ['对照 25.5、25.6 和 3.8 的假设，覆盖小特征和 U=X，并检查有限可分扩域后的适用性。报告覆盖情况或最小缺失条件。','Compare hypotheses in 25.5, 25.6 and 3.8, including small characteristic, U=X and finite separable extensions. Document coverage or the smallest missing assumption.'],null,pdf+'#page=390'],
 [54,'formalize',100,'Thm 1.2–1.3 · (25.11)',
 ['Lean 题面征集：保留所有 v∈U 的量词','Lean statement: preserve the quantifier over all v∈U'],
 ['先形式化一个条件引理：显式给出 U 的包含关系和两条逐处相等式，推出同一 Π 对 U 中每个 v 的匹配。','Start with a conditional lemma: use explicit inclusions of U and two pointwise equalities to derive matching for the same Π at every v∈U.'],
 ['交付可编译声明、定义映射和依赖清单。区分 ∃Π ∀v 与 ∀v ∃Π；以抽象参数代替的数学事实必须列为假设。此任务不证明互反律。','Provide a compiling statement, dictionary and dependency list. Distinguish ∃Π ∀v from ∀v ∃Π. List abstracted inputs as hypotheses. This does not prove reciprocity.'],null,pdf+'#page=3']
 ];
 for(const [n,status,mp,section,title,body,goal,refs,url] of rows){
  const src=n<51?code:draft,id='M0'+n;
  const task={id,status,mp,section,title,body,goal,kind:'task',group:'number',rule:[47,54].includes(n)?'Lean 4':'Review',
   ref:src.id,source:src.url,version:src.version,researchers:src.author,progress:src.body,topic:'朗兰兹 Langlands',checked:'2026-12-30',url};
  if(n===54)task.stage='draft';
  if(n===49)task.source=base+'Challenge.lean#L19504-L19517';
  if(refs?.length){
   const declarations=refs.map(([name,line])=>({name,url:base+'Challenge.lean#L'+line}));
   Object.assign(task,{revision,project:'constantterm/gln',lean:'leanprover/lean4:v4.34.1',mathlib:'d13f23b723b8a846827a245b89c10fc7d3f11612',
    target:declarations.map(d=>d.name).join('; '),formal:declarations[0].url,declarations,stage:n===47?'replay':'semantic'});
  }
  tasks.push(task);src.related.push(id);
 }
 function note(n,title,body,goal,url){
  const {ref,source,section,version,topic}=tasks.find(t=>t.id==='M0'+n);
  notes.push({kind:'session',id:'S'+n,task:'M0'+n,type:'method',author:'Math Atlas',editorial:true,group:'number',ref,source,section,version,topic,title,body,goal,url});
 }
 note(47,['已复算：输入哈希与目标清单','Reproduced: input hashes and target inventory'],
 ['2026-12-30 · 两个文件的 SHA-256 均与 MIT 核验页一致。Challenge.lean 共 37,779 行；清单含 3,858 个不同名称，29 个 Results 名称与源码索引一致，另有 3,829 个辅助目标。未运行 Lean 内核。','2026-12-30 · Both SHA-256 digests match the MIT page. Challenge.lean has 37,779 lines. Of 3,858 unique names, 29 Results names match the source index; 3,829 are auxiliary. No kernel run here.'],
 ['用固定版本原始文件运行 python checks/M047.py <目录>。再分开比对 Challenge 与 Results.All；不要把题面中的 sorry 当作证明模块的公理报告。','Run python checks/M047.py <folder> on the pinned raw files. Compare Challenge and Results.All separately; a challenge placeholder is not a solution axiom report.'],
 'https://github.com/xatlas-ai/xatlas-math/blob/main/checks/M047.py');
 note(51,['已定位：定理 1.2 的最后一步','Located: the final implication in Theorem 1.2'],
 ['第 391 页先用 2.4(1) 取得 Uπ 上的参数，再用 2.5 得到 U 上的式 (25.11)，投影后调用 1.3。两条逐处相等式只有在同一共轭类空间中才能传递。这里只核对了引用路线。','Page 391 uses 2.4(1) on Uπ, then 2.5 for (25.11) on U, projects and invokes 1.3. Transitivity requires the same conjugacy-class space. This is a citation trace only.'],
 ['为投影前后参数分别标注值域，核对非分歧集合包含关系及同一个全局 Π 的选取。','Label the two codomains, check containment of unramified loci, and track a single global Π.']);
 return {sources,tasks,notes};
})();
if(typeof module!=='undefined')module.exports=langlands;
