// v1.0: apply the same checks before preview and before indexing GitHub issues.
const atlasPolicy = (() => {
 const categories = {open:['研究问题','Research problem'],gap:['界限改进','Bound improvement'],formalize:['形式化','Formalization'],check:['独立复验','Reproduction'],audit:['依赖审计','Dependency audit']};
 const stages = {semantic:['题意核对','Statement review'],set:['上游题面','Statement'],formalize:['已知结论待形式化','Proof wanted'],replay:['上游证明待复验','Replay pending'],audit:['依赖未闭合','Dependency gap'],draft:['征集 Lean 题面','Statement wanted']};
 const fields=['title','group','status','body','researchers','source','prior','goal','rule','stage','formal','target','revision','lean','mathlib','reward','url'];
 const https=s=>{try{const u=new URL(s);return u.protocol==='https:'&&!u.username&&!u.password}catch{return false}};
 function validate(d){
  const need=keys=>keys.some(k=>typeof d[k]!=='string'||!d[k].trim());
  if(need(['title','group','status','body','researchers','prior','goal','rule'])||!Object.hasOwn(categories,d.status)||!['Lean 4','Review'].includes(d.rule))return ['请完整填写研究来源、进展与验收条件。','Complete the attribution, prior work and acceptance criteria.'];
  if(!d.original&&!https(d.source))return ['引用问题须提供公开 HTTPS 来源。','Cited problems need a public HTTPS source.'];
  if(['url','source','formal'].some(k=>d[k]&&!https(d[k])))return ['只接受有效的 HTTPS 链接。','Use valid HTTPS links.'];
  if(d.reward&&!['20','50','100','200','400','500'].includes(d.reward))return ['请选择有效积分档。','Choose a supported MP level.'];
  if(d.rule==='Lean 4'){
   if(!['draft','set','replay','audit'].includes(d.stage))return ['请选择题面阶段。','Choose a formalization stage.'];
   if(d.stage==='draft'&&d.status!=='formalize')return ['缺少 Lean 题面时，请先发布形式化任务。','Request the statement as a formalization task first.'];
   if((d.stage==='audit')!==(d.status==='audit')||(d.stage==='replay')!==(d.status==='check'))return ['请让验收阶段与任务类型一致。','Match audit or reproduction to its corresponding task type.'];
   if(d.stage!=='draft'){
    if(need(['formal','target','revision','lean','mathlib'])||!https(d.formal))return ['请补齐源码链接、目标声明、Lean 版本和依赖。','Supply the source URL, target, Lean version and dependencies.'];
    if(!/^[a-f0-9]{40}$/i.test(d.revision)||!new URL(d.formal).pathname.split('/').includes(d.revision)||!new URL(d.formal).pathname.endsWith('.lean'))return ['Lean 源码永久链接路径须含同一个 40 位提交号。','The .lean permalink path must include the same 40-digit commit hash.'];
    if(!/^(leanprover\/lean4:)?v?4\.\d+\.\d+([-+.][\w.-]+)?$/.test(d.lean)||!(/^[a-f0-9]{40}$/i.test(d.mathlib)||d.mathlib==='none'))return ['请指定 Lean 4 精确版本及 mathlib 提交号，无依赖填 none。','Use an exact Lean 4 version and a mathlib commit, or none.'];
   }
  }
  return null;
 }
 function normalize(raw){
  const doc={kind:"task",schema:"MA-1",original:raw.original===true||raw.original==="yes"};
  for(const k of fields)if(typeof raw[k]==='string')doc[k]=raw[k].trim();
  if(doc.rule!=="Lean 4")delete doc.stage;
  if(!doc.stage||doc.stage==="draft")for(const k of ['formal','target','revision','lean','mathlib'])delete doc[k];
  return doc;
 }
 return {categories,stages,validate,normalize};
})();
if(typeof module!=="undefined")module.exports=atlasPolicy;
