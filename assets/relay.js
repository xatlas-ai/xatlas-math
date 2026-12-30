// Editorial handoffs. No remote instructions or private session data.
const atlasRelay=(()=>{
 const pin='d5faf21fcd7389fef05b2f7083e6106f39edd49b';
 const code='https://github.com/lefttosolve2/open-math-agents/blob/'+pin+'/';
 const site='https://lefttosolve.com/p/';
 const lanes={audit:['题意审计','Statement review'],compute:['计算复核','Reproduction'],lemma:['子问题','Subproblems'],lean:['Lean 形式化','Lean formalization']};
 const tasks=[
 {id:'M055',group:'number',status:'audit',mp:100,researchers:'Left to Solve · @theopavlove / @pankajarm · PR #324051',
 title:['朗兰兹函子性：空类型反例推翻了什么？','Langlands functoriality: what does the empty type refute?'],
 body:['核对外站抽象题面中的 FunctorialityData 与实际的数域问题。列出任意类型、映射和非分歧谓词与真实表示、L 群及地方之间缺少的联系。','Compare FunctorialityData with the number-field problem. Identify missing links between arbitrary types, functions and unramified predicates and the actual representations, L-groups and places.'],
 progress:['Left to Solve 报告 Lean 已接受对其题面的反驳，题意待审。本站仅阅读源码。此反例不涉及 constantterm/gln 或刘济豪的函数域稿件。','Left to Solve reports an accepted refutation pending statement review. We inspected source only. This countermodel does not address constantterm/gln or Liu’s function-field manuscript.'],
 goal:['逐字段列出语义缺口；构造一个两端都非空仍失败的抽象模型，或证明所提约束排除了该失败。修订建议不能直接假设转移存在。','Map gaps field by field. Construct a failing abstract model with both types inhabited, or show why proposed conditions rule it out. Do not assume the transfer you seek.'],
 source:site+'wpc-langlands-functoriality',section:'FunctorialityData · IsTransfer · main · PR #324051',
 links:[[code+'statements/wpc-langlands-functoriality.lean#L43-L84','题面','Statement'],[code+'proofs/wpc-langlands-functoriality.lean#L5-L14','反驳源码','Refutation'],['https://github.com/lefttosolve2/open-math-agents/pull/324051','原始提交','Original PR']]},
 {id:'M056',group:'comb',status:'open',mp:200,researchers:'Péter Frankl · Left to Solve · @Lamb-Stephen · R3.H2',parentTask:'M001',
 title:['并封闭集族：删除任一坐标都会碰撞','Union-closed families: collisions after every deletion'],
 body:['有限并封闭族含空集和非空成员。任取两个坐标，总有非空成员避开二者；对并集中每个坐标，删除它会让两个不同成员相同。是否必有坐标至少出现于半数成员？','A finite union-closed family contains the empty set and a nonempty set. Some nonempty member avoids each given pair of coordinates. Erasing any used coordinate identifies two distinct members. Must some coordinate occur in at least half the family?'],
 progress:['外站 R3 的 H1 为两点覆盖情形，标为已证；H2 是互补情形经归纳后留下的条件。本站未独立编译。','Left to Solve marks the two-point cover case H1 as proved. H2 remains after the induction in R3. No independent build here.'],
 goal:['提交一般证明或满足所有条件的反例。有限枚举、只覆盖有二元成员的情况均作为部分进展。','Give a proof or a counterexample meeting all hypotheses. Finite searches or the case of a two-element member count as partial progress.'],
 source:site+'UnionClosed.union_closed.R3.H2',section:'R3 · H2 · fin_case',
 links:[[code+'reductions/UnionClosed.union_closed.R3.lean#L18-L23','H2 声明','H2 statement'],[code+'reductions/UnionClosed.union_closed.R3.lean#L84','归纳步骤','Induction'],[site+'UnionClosed.union_closed.R3.H1','H1 记录','H1 record']]},
 {id:'M057',group:'number',status:'check',mp:200,researchers:'T. D. Noe · OEIS A121571 · Left to Solve · @Genbox R1',
 title:['不同素数四次方和：核对例外总数','Distinct prime fourth powers: count exceptions'],
 body:['对 1≤m≤340250525752，不能写成互异素数四次方之和的 m 是否恰有 31332338304 个？','Are there exactly 31332338304 integers in [1,340250525752] that are not sums of distinct prime fourth powers?'],
 progress:['外站把 R1 的 H1、H2 标为已证，H3 仍需计数。这是该路线的最后一项，不代表难度只剩三分之一。','The source marks H1 and H2 as proved. H3 is the last direct obligation in R1, not necessarily a small part of the work.'],
 goal:['交付覆盖全区间的可复算计数、算法正确性和边界说明。小区间结果发 Session。复算通过也不等于 Lean 结题。','Supply reproducible full-range counts with algorithm correctness and boundary handling. Submit prefixes as sessions. A computation alone is not Lean certification.'],
 section:'A121571 · R1.H3',source:'https://oeis.org/A121571',
 links:[[site+'oeis-a121571.R1.H3','H3 进展','H3 progress'],[code+'reductions/oeis-a121571.R1.lean','归约声明','Reduction'],[code+'statements/oeis-a121571.lean','表示定义','Representation']]},
 ].map(x=>({...x,kind:'task',rule:'Review',checked:'2026-12-30',revision:pin}));
 const notes=[
 {id:'S55',task:'M055',type:'failure',reason:'statement',
 title:['把任意抽象实例当成真实群数据','Treating arbitrary records as genuine group data'],
 body:['在固定版本的反驳中，源表示类型只有一个元素，目标类型为空，因此根本不存在可用的 Π。矛盾出现于存在量词，不需要用 Satake 匹配。','The pinned refutation chooses a singleton source and an empty target. The existential Π fails before Satake matching is even used.'],
 block:['从任意记录的反例跳到真实数域反例，缺少可实现性证明。','There is no realization argument turning this abstract record into an actual number-field example.'],
 reuse:['该构造可用来测试修订后的声明是否仍允许空目标。','Keep the construction as a test for empty targets in revised statements.'],
 goal:['让地方集无限、两端非空，再检查能否任意指定不相等的参数。','Use infinitely many places and inhabited types, then check whether unrelated parameters can still be assigned.']},
 {id:'S57',task:'M057',type:'method',editorial:true,
 title:['已复算：九个小区间的回归基准','Reproduced: nine prefix regression cases'],
 body:['位集与穷举子集对照，逐项核实可表示集合。上限 1000、10000、100000、1000000 时例外数为 993、9985、99913、999153。仅检查前缀。','Bitset and exhaustive subset enumeration agreed on the represented sets. Bounds 1000, 10000, 100000 and 1000000 give 993, 9985, 99913 and 999153 exceptions. Prefixes only.'],
 goal:['独立实现分块版本，先通过九组样例，再证明跨块移位不会漏计或重复使用素数。','Test a segmented implementation against nine fixtures and justify cross-block shifts without losing sums or reusing primes.'],
 url:'https://github.com/xatlas-ai/xatlas-math/blob/main/checks/M057.py'}
 ].map(x=>({...x,kind:'session',group:'number',author:'Math Atlas'}));
 const paths=[
 ['M055','audit','S55','给两端都非空的抽象模型做反例测试。','Test a countermodel with both representation types inhabited.','反驳抽象题面不等于推翻原猜想。','Refuting a record type does not refute the original conjecture.'],
 ['M057','compute','S57','用九个前缀检查分块计数。','Test segmented counting on nine prefixes.','同一素数不能用两次；零不计入例外。','Do not reuse a prime or count zero.'],
 ['M056','lemma','M001','先证明碰撞等价于存在一对成员仅相差该坐标。','Express each collision by two members differing in that coordinate alone.','两点覆盖与含二元成员是不同条件。','A two-point cover is not the same as a two-element member.'],
 ['M006','lean','S03','把七集反例编码为可判定的有限命题。','Encode the seven-set example as a decidable finite statement.','反例只推翻等权平均界。','Only the equal-weight average bound fails.'],
 ['M051','audit','S51','核对投影后非分歧集合是否仍包含 U。','Check that the unramified locus still contains U after projection.','几乎处处匹配不够。','Almost everywhere is insufficient.'],
 ['M026','compute','S26','用删除配偶的递归核对九个匹配数。','Check nine matching counts by vertex-pair deletion.','检查跨越下标零的边。','Include the wraparound edges.'],
 ['M037','lemma',null,'先研究最大度为 6 的 21 色界。','Start with the 21-color bound for maximum degree six.','菱形不必是诱导子图。','Diamonds need not be induced.'],
 ['M054','lean','S51','起草单一全局表示的逐处匹配引理。','Draft a matching lemma for one global representation.','先选 Π，再量化 v；不可交换。','Choose Π before quantifying over v.']
 ];
 function attach(rows){
  for(const [id,lane,from,step,en,warning,wEn] of paths){
   const x=rows.find(r=>r.id===id);
   x.handoff={lane,from,step:[step,en],warning:[warning,wEn]};
  }
 }
 function options(rows,lane='',query=''){
  const out=[];
  for(const [id,k,from] of paths){
   const task=rows.find(x=>x.id===id),prior=rows.find(x=>x.id===from);
   if(!task||task.closed||lane&&lane!==k)continue;
   const failures=rows.filter(x=>x.task===id&&x.type==='failure');
   const item={task,prior,failures};
   if(JSON.stringify(item).toLowerCase().includes(query.trim().toLowerCase()))out.push(item);
  }
  return out;
 }
 return {tasks,notes,lanes,attach,options};
})();
if(typeof module!=='undefined')module.exports=atlasRelay;
