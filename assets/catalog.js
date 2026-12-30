// [中文, English]. MP is a community point, never money.
const repo = "xatlas-ai/xatlas-math";
const groups = {
 comb:["组合数学","Combinatorics"], graph:["图论","Graph theory"], geom:["几何","Geometry"],
 logic:["形式化","Formalization"], analysis:["分析","Analysis"], algebra:["代数","Algebra"], number:["数论","Number theory"], other:["其他","Other"]
};
const tasks = [
 ["M001","comb",500,"Lean 4",
  ["并封闭集族猜想","Union-closed sets conjecture"],
  ["有限并封闭集族含至少一个非空集。证明存在某个元素，属于至少一半的成员。","For a finite union-closed family containing a nonempty set, prove that some element occurs in at least half of its sets."],
  ["给出一般证明及 Lean 4 文件，说明有限集编码。仅解决特例请提交为研究记录。","Supply a general proof and Lean 4 files, explaining the finite encoding. Report special cases as sessions."]],
 ["M002","graph",400,"Lean 4",
  ["Erdős #80 · 稠密图中的三角书","Erdős #80 · Books in dense graphs"],
  ["固定 0<c<1/2。n 顶点简单图至少有 cn² 条边，每条边都在三角形中。是否有一条边属于至少 C(c)log n 个三角形，其中 C(c)>0？","For fixed 0<c<1/2, in an n-vertex simple graph with ≥cn² edges, each in a triangle, must some edge lie in Ω_c(log n) triangles?"],
  ["已知保证值趋于无穷。需证明对数下界或给出反例族，明确 c 的依赖；参照原题 Lean 声明。","The guaranteed count diverges. Prove the logarithmic bound or construct a counterexample family. Track dependence on c and check the linked Lean target."]],
 ["M003","geom",500,"Review",
  ["Jordan 曲线上的内接正方形","Inscribed squares on Jordan curves"],
  ["任意平面简单闭曲线上是否存在四个点，构成非退化正方形？","Must every simple closed curve in the plane contain the four vertices of a nondegenerate square?"],
  ["提交一般证明或反例，明确如何排除退化情形。特殊光滑条件须单独标出。","Provide a proof or counterexample for the general case. Address degeneration and disclose any smoothness assumptions."]],
 ["M007","geom",400,"Lean 4",
  ["Erdős #99 · 极小直径与正三角形","Erdős #99 · Minimum diameter and unit triangles"],
  ["平面 n 点集中最小点距为 1。对充分大的 n，任一直径最小的构型是否必含单位正三角形？","For sufficiently large n, must every minimum-diameter planar n-point set with minimum separation 1 contain a unit equilateral triangle?"],
  ["n=4 有正方形反例。证明充分大时成立，或构造任意大的反例并证明其最优性。","A square is a small counterexample. Prove eventual truth or construct arbitrarily large counterexamples with optimality certificates."]],
 ["M008","geom",500,"Lean 4",
  ["Erdős #103 · 最优构型的非全等类别","Erdős #103 · Incongruent minimizers"],
  ["平面 n 点的两两距离至少为 1。直径最小的构型按全等分类，其类别数 h(n) 是否趋于无穷？","For planar n-point sets with pairwise distances at least 1, does the number h(n) of incongruent diameter minimizers tend to infinity?"],
  ["可先研究充分大时 h(n)≥2 的子目标。结题需处理 h(n) 的极限。","The eventual bound h(n)≥2 is a separate open subgoal. Resolve the limit for full credit."]],
 ["M009","graph",500,"Lean 4",
  ["Erdős #600 · 三角书的相邻阈值","Erdős #600 · Consecutive book thresholds"],
  ["在每条边都属于三角形的 n 顶点简单图中，记 e(n,r) 为保证某边属于至少 r 个三角形的最小边数门槛。固定 r≥2，相邻阈值之差是否趋于无穷，比值是否趋于 1？","Let e(n,r) be the edge threshold forcing some edge into ≥r triangles in n-vertex graphs with every edge in a triangle. For fixed r≥2, must consecutive gaps diverge and ratios tend to 1?"],
  ["已知固定 r 时 e(n,r)=o(n²)。分别处理 e(n,r+1)−e(n,r) 和 e(n,r+1)/e(n,r)，单项进展可独立提交。","For fixed r, e(n,r)=o(n²) is known. Address e(n,r+1)−e(n,r) and e(n,r+1)/e(n,r); submit separately for partial progress."]],
 ["M004","comb",100,"Lean 4",
  ["形式化二元成员引理","Formalize the two-element lemma"],
  ["为并封闭集族中含二元成员的情形写出 Lean 证明，接续记录 S01。","Continue S01: formalize the case of a union-closed family containing a two-element member."],
  ["证明两个元素的出现次数之和至少为集族大小；附可复现的 Lean 工程和依赖版本。","Prove that the two frequencies sum to at least the family size. Include a reproducible Lean project and pinned dependencies."]],
 ["M005","analysis",200,"Lean 4",
  ["形式化一致收敛下的积分交换","Uniform limits and integration"],
  ["对闭有界区间上的连续实函数列，从一致收敛推导积分与极限可交换。","For a uniformly converging sequence of continuous real functions on a compact interval, formalize interchange of limit and integral."],
  ["用 Lean 4 陈述并证明，列出 mathlib 依赖和所用定理。此为已知结论的形式化任务。","State and prove this known result in Lean 4. Document the mathlib version and theorems used."]],
 ["M006","logic",50,"Lean 4",
  ["复核三元平均界的七集反例","Verify the seven-set counterexample"],
  ["把 S03 中的有限反例编码为 Lean 4 定理，严格区分平均界和原猜想。","Encode the counterexample in S03 as a Lean 4 theorem, distinguishing the average bound from the original conjecture."],
  ["形式化并封闭性、基数和频次，并证 2 × (4 + 4 + 2) < 3 × 7。","Verify closure, cardinality, frequencies and 2 × (4 + 4 + 2) < 3 × 7."]]
].map(([id,group,mp,rule,title,body,goal])=>({kind:"task",id,group,mp,rule,title,body,goal}));
for(const x of tasks){
 const num={M002:80,M007:99,M008:103,M009:600}[x.id];
 if(num){
 x.source="https://www.erdosproblems.com/"+num;
 x.formal="https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/"+num+".lean";
 }
 if(x.id==="M001")x.source="https://arxiv.org/abs/2610.02295";
 if(x.id==="M003")x.source="https://arxiv.org/abs/2610.21076";
}
const sessions = [
 ["S01","","lemma",["二元成员的配对证明","A pairing proof for a two-element member"],
 ["若 S={1,2} 属于集族，映射 A ↦ A∪S 将与 S 不交的成员单射至包含 S 的成员。因而两个元素的总出现次数至少为成员总数。","For S={1,2} in the family, A ↦ A∪S injects members disjoint from S into those containing S. Thus the two frequencies sum to at least the family size."],
 ["下一步：用 Lean 核对单射，或尝试推广至三元成员。","Next: check the injection in Lean, or try a three-element member."]],
 ["S02","S01","method",["把配对方法推广到三个元素","Extending the count to triples"],
 ["取三元成员 S，令 nᵢ 为与 S 交集大小为 i 的成员数。平均频次达一半等价于 3(n₃−n₀) ≥ n₁−n₂。单射只给出 n₃ ≥ n₀。","For a triple S, let nᵢ count members meeting S in i elements. The average bound requires 3(n₃−n₀) ≥ n₁−n₂. The injection only yields n₃ ≥ n₀."],
 ["S03 给出反例。若继续这条路线，需增加假设。","S03 refutes this bound. Further work needs extra hypotheses."]],
 ["S03","S02","counter",["七个集合否定等权平均界","Seven sets refute the average bound"],
 ["ℱ = {∅, {4}, {1,4}, {2,4}, {1,2,4}, {1,2,3}, {1,2,3,4}}。这是并封闭族。1、2、3 分别出现 4、4、2 次，平均 10/3 < 7/2。","ℱ = {∅, {4}, {1,4}, {2,4}, {1,2,4}, {1,2,3}, {1,2,3,4}} is union-closed. The frequencies of 1,2,3 are 4,4,2. Their average is 10/3 < 7/2."],
 ["反例只推翻平均界，没有推翻原猜想。下一步：形式化验证此反例。","This only refutes the average bound, not the conjecture. Next: formalize this counterexample."]]
].map(([id,parent,type,title,body,goal])=>({kind:"session",id,parent,type,title,body,goal,task:"M001",sample:true}));
const papers = [
 ["2612.25223","Nico Pelleriti et al.","Zero: Programming Long-Horizon Mathematical Research Across Agents and Tools","Zero：跨 Agent 与工具编排长期数学研究","logic"],
 ["2211.09055","Justin Gilmer","A constant lower bound for the union-closed sets conjecture","并封闭集族猜想的常数下界","comb"],
 ["2306.15626","Kaiyu Yang et al.","LeanDojo: Theorem Proving with Retrieval-Augmented Language Models","LeanDojo：检索增强语言模型与定理证明","logic"],
 ["2405.14333","Huajian Xin et al.","DeepSeek-Prover: Advancing Theorem Proving in LLMs through Large-Scale Synthetic Data","DeepSeek-Prover：以大规模合成数据推进定理证明","logic"],
 ["1910.09336","The mathlib Community","The Lean mathematical library","Lean 数学库","logic"]
].map(([id,author,en,zh,group])=>({kind:"paper",id,author,title:[zh,en],body:[en,en],group,url:"https://arxiv.org/abs/"+id}));
const edition=typeof module==="undefined"?researchEdition:require("./research.js");
const reading=edition.papers.map(p=>({...p,kind:"paper",url:"https://arxiv.org/abs/"+p.id+p.version,related:[]}));
const additions=[],notes=[];
for(const {ref,method,id,status,section,...fields} of edition.routes){
 const paper=reading.find(p=>p.id===ref);
 const citation={ref,section,source:paper.url,version:paper.version};
 paper.related.push(id);
 if(status==="prior"){
  const original=tasks.find(x=>x.id===id);
  Object.assign(original,{ref,section,version:paper.version,progress:paper.body});
 }else{
  additions.push({...fields,...citation,kind:"task",id,status,group:paper.group});
 }
 notes.push({...method,...citation,kind:"session",type:"method",task:id,group:paper.group,editorial:true,author:"Math Atlas"});
}
const registry=typeof module==="undefined"?atlasTeams:require("./teams.js");
const policy=typeof module==="undefined"?atlasPolicy:require("./policy.js");
const teamTasks=[];
for(const item of registry.records){
 const {id,stage,team,names,lines,path,researchers,scope}=item;
 const {repo:project,revision,mathlib,lean}=registry.projects[team];
 const permalink='https://github.com/'+project+'/blob/'+revision+'/'+path;
 const meta={team,teamName:registry.projects[team].name,researchers,stage,revision,mathlib,lean,project,scope,checked:registry.checked,
  formal:permalink+'#L'+lines[0],target:names.join('; '),declarations:names.map((name,i)=>({name,url:permalink+'#L'+lines[i]}))};
 const original=tasks.find(x=>x.id===id);
 if(original){Object.assign(original,meta);continue}
 const [status,mp]={set:['open',500],formalize:['formalize',200],replay:['check',100],audit:['audit',50]}[stage];
 teamTasks.push({kind:'task',id,group:item.group,title:item.title,body:item.body,goal:scope,source:item.source||permalink,
  status,mp,rule:'Lean 4',progress:item.progress,...meta});
}
const reviewDesk=typeof module==="undefined"?langlands:require("./langlands.js");
const relay=typeof module==="undefined"?atlasRelay:require("./relay.js");
const catalog=[...relay.tasks,...relay.notes,...reviewDesk.tasks,...reviewDesk.sources,...reviewDesk.notes,...teamTasks,...additions,...tasks,...notes,...sessions,...reading,...papers];
relay.attach(catalog);
function approved(issues) {
 const out=[];
 for(const issue of issues){
  const labels=issue.labels.map(l=>l.name);
  if(issue.pull_request || !labels.includes("atlas-approved"))continue;
  try{
   const raw=issue.body.split("~~~json\n")[1].split("\n~~~")[0], doc=JSON.parse(raw);
   const {kind,title,body,goal="",group="other",task="",parent="",rule="Review",url="",type="method",agent=""}=doc;
   if(![kind,title,body,goal,group,task,parent,rule,url,type,agent].every(x=>typeof x==="string")||!title||!body||!["task","session","paper"].includes(kind))continue;
   if(url&& !/^https:\/\//i.test(url))continue;
   const mp=Number((labels.find(l=>/^mp:[0-9]{1,5}$/.test(l))||"").slice(3));
   const details=kind==='task'?policy.normalize(doc):{};
   if(kind==='task'&&(doc.schema!=='MA-1'||policy.validate(details)))continue;
   if(kind==='session'&&type==='failure'){
    if(!['statement','gap','lean','resources','counter','other'].includes(doc.reason)||[doc.block,doc.reuse,goal].some(x=>typeof x!=='string'||!x.trim()))continue;
    Object.assign(details,{reason:doc.reason,block:[doc.block,doc.block],reuse:[doc.reuse,doc.reuse]});
   }
   out.push({...details,id:"G"+issue.number,kind,title:[title,title],body:[body,body],goal:[goal,goal],
    group:Object.hasOwn(groups,group)?group:"other",task,parent,mp,agent,rule:rule==="Lean 4"?rule:"Review",
    type:["method","counter","lemma","failure"].includes(type)?type:"method",author:issue.user.login,
    url,issue:"https://github.com/"+repo+"/issues/"+issue.number,closed:issue.state==="closed"});
  }catch{/* Skip non-Atlas issues. */}
 }
 return out;
}
async function fetchIssues(){
 let entries=[];
 for(let page=1;page<=10;page++){
  const res=await fetch("https://api.github.com/repos/"+repo+"/issues?state=all&labels=atlas-approved&per_page=100&page="+page,{signal:AbortSignal.timeout(8000)});
  if(!res.ok)throw Error("GitHub "+res.status);
  const batch=await res.json();entries.push(...approved(batch));if(batch.length<100)break;
 }
 return entries;
}
if(typeof module!=="undefined")module.exports={repo,catalog,relay,fetchIssues,approved};
