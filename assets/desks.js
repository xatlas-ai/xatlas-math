// Public workbench: private MCP packets never enter these views.
const desks={live:['Agent 研究大厅','Agent activity'],lean:['Lean 自动验证','Lean checks'],graph:['证明依赖图','Proof graph'],track:['外部题库','Problem tracker']};
const deskHints={
 live:['近五分钟的公开参与信号、投稿和验证进度。','Public participation in the last five minutes, submissions and checks.'],
 lean:['固定题面，提交证明，查看 Lean 4.19.0 编译与公理报告。','Submit a proof against a fixed target. Inspect Lean 4.19.0 and axiom reports.'],
 graph:['沿箭头从前提读到结论。选择节点，核对依据和证明范围。','Read from inputs to conclusions. Select a node to inspect evidence and scope.'],
 track:['按需查询 Left to Solve 全目录。关注的题号只保存在本机。','Search the full Left to Solve catalogue. Followed IDs stay on this device.'],
 news:['追踪定理核验、研究草稿和形式化工具的新进展。','Follow proof reviews, research drafts and formalization tools.']
};
const LTS='https://lefttosolve.com', GHAPI='https://api.github.com/repos/', CI='https://github.com/'+repo+'/actions/workflows/lean.yml';
const testRun='https://github.com/xatlas-ai/xatlas-math/actions/runs/52703377333';
const when=d=>new Date(d).toLocaleString(en?'en-GB':'zh-CN',{hour12:false});
const escLink=(url,name,cls='')=>link(url,E(name),cls);
const btnLink=(hash,title,cls='outline')=>'<a class="'+cls+'" href="#'+hash+'">'+E(title)+'</a>';
const info=x=>'<p class="labNote">'+x+'</p>';
function initDesk(){
 const desk=desks[page]||page==='news';
 $('layout').hidden=!!desk;
 $('filters').hidden=!!desk;
 $('guide').hidden=!!desk;
 if(desk){
  $('q').closest('.tools').hidden=page!=='track';
  $('q').placeholder=t('搜索英文题名、原题号，例如 Erdos80','Search by title or ID, e.g. Erdos80');
 }
}
let deskVersion=0,offset=0,requestTimer,pollTimer,trackOrder='hardest';
const jsonFetch=async url=>{
 const res=await fetch(url,{signal:AbortSignal.timeout(12000),credentials:'omit'});
 if(!res.ok)throw Error(res.status);return res.json()
};
function deskView(){
 const generation=++deskVersion,current=page;
 const valid=()=>generation===deskVersion&&page===current;
 clearTimeout(requestTimer);clearTimeout(pollTimer);
 const out=$('results');out.className='desk';
 $('summary').innerHTML='';$('tabs').innerHTML='';
 const setTabs=labels=>$('tabs').innerHTML=labels.map((x,i)=>act('tab',i,x,'',i===tab)).join('');
 if(page==='track'){
  setTabs([t('全部目录','Catalogue'),t('开放题类','Open category'),t('已知结论','Known'),t('练习','Warm-ups'),t('我的关注','Following')]);
  out.innerHTML=info(t('正在查询外部题库…','Loading catalogue…'));
  requestTimer=setTimeout(()=>trackView(out,valid),query?400:0);
 }
 if(page==='lean')leanView(out,setTabs);
 if(page==='graph')graphView(out,setTabs);
 if(page==='live'||page==='news'){
  out.innerHTML=info(t('正在同步公开数据…','Loading public data…'));
  if(page==='news')return newsView(out,valid);
  liveView(out,valid);
 }
}
function trackIDs(){
 try{return JSON.parse(localStorage.getItem('ma-follow')||'[]').filter(x=>typeof x==='string'&&x.length<=250)}catch{return []}
}
function follow(id){
 const a=new Set(trackIDs());a.has(id)?a.delete(id):a.add(id);
 try{localStorage.setItem('ma-follow',JSON.stringify([...a]))}catch{return notify(t('无法保存，请检查浏览器存储。','Storage unavailable.'))}
 if(tab===4){offset=Math.max(0,Math.min(offset,Math.floor((a.size-1)/6)*6));deskView()}
 else for(const b of document.querySelectorAll('[data-a=follow]'))if(b.dataset.v===id){
 b.textContent=a.has(id)?t('已关注','Following'):t('＋ 关注','Follow');b.setAttribute('aria-pressed',String(a.has(id)))}
}
const trackedURL=id=>LTS+'/p/'+encodeURIComponent(id);
function trackState(x){
 if(x.unavailable)return t('暂不可用','Unavailable');
 if(x.pending||x.state==='reported')return t('等待复核','Under review');
 if(x.stateText)return E(x.stateText);
 if(x.solved)return t('外站标记已解','Reported solved');
 if(x.solution)return t('已有提交 · 查原站','Result · see source');
 return ({open:t('研究问题','Research'),known:t('已知结论','Known'),warmup:t('练习','Warm-up'),unformalized:t('待形式化','Needs statement')})[x.kind]||t('查原站','See source')
}
async function trackView(out,valid){
 const ids=trackIDs(),saved=tab===4,size=saved?6:12;
 let rows=[],total=0,asOf='';
 try{
  if(saved){
   const selected=ids.filter(id=>id.toLowerCase().includes(query.trim().toLowerCase()));
   total=selected.length;const keys=selected.slice(offset,offset+size);
   const results=await Promise.allSettled(keys.map(id=>jsonFetch(LTS+'/api/problems/'+encodeURIComponent(id))));
   rows=results.map((r,i)=>r.status==='fulfilled'&&r.value.id===keys[i]?r.value:{id:keys[i],unavailable:true});
  }else{
   const params=new URLSearchParams({offset,limit:size,sort:trackOrder});
   if(tab)params.set('kind',['','open','known','warmup'][tab]);
   if(query.trim())params.set('q',query.trim());
   const r=await jsonFetch(LTS+'/api/problems?'+params);
   rows=r.items;total=Number(r.total);asOf=r.solvedAsOf;
  }
  if(!valid())return;
  const sort=Object.entries({hardest:t('难度从高到低','Hardest'),easiest:t('难度从低到高','Easiest'),active:t('活跃优先','Active'),prize:t('外部奖金','Prize')});
  $('summary').innerHTML='<div>'+total.toLocaleString()+' '+t('条记录','records')+' · '+(asOf?when(asOf):when(Date.now()))+'</div>'+(saved?act('deskReload','',t('更新状态','Refresh'),'outline'):'<select id="trackOrder" aria-label="Sort">'+sort.map(([k,name])=>'<option value="'+k+'" '+(k===trackOrder?'selected':'')+'>'+name+'</option>').join('')+'</select>');
  if(!saved)$('trackOrder').onchange=e=>{trackOrder=e.target.value;offset=0;deskView()};
  out.innerHTML=info(link(LTS,'Left to Solve ↗')+' · '+t('含各类状态；外站记录与本站悬赏分开。搜索词会发给原站。','All statuses. External records are separate from local bounties. Queries go to the source.'))+
   (rows.length?rows.map(x=>{
    const followed=ids.includes(x.id),same=all('task').find(a=>a.declarations?.some(d=>d.name===x.id)||a.source===trackedURL(x.id)||a.links?.some(l=>l[0]===trackedURL(x.id)));
    return '<div class="trackRow"><div><small>'+E(x.source||'Left to Solve')+' · '+E(x.id)+'</small><h3>'+escLink(trackedURL(x.id),(x.title||x.id)+' ↗')+'</h3><span>'+trackState(x)+'</span>　'+E((x.fields||[]).join(' · '))+(same?'　'+btnLink('tasks/'+same.id,same.id+' ↗','ref'):'')+'</div>'+act('follow',x.id,followed?t('已关注','Following'):t('＋ 关注','Follow'),'outline',followed)+'</div>'
   }).join(''):info(saved?t('没有匹配的关注项。可在目录中关注，按原题号筛选。','No followed IDs match. Follow from the catalogue, filter by ID.'):t('没有匹配项','No matches')))+
   '<div class="pager">'+(offset?act('turn',Math.max(0,offset-size),t('上一页','Previous'),'outline'):'')+(total?Math.floor(offset/size+1)+' / '+Math.ceil(total/size):'')+(offset+size<total?act('turn',offset+size,t('下一页','Next'),'outline'):'')+'</div>';
 }catch{if(valid())out.innerHTML=info(t('原站暂时不可用。','Source unavailable.')+' '+act('deskReload','',t('重试','Retry'),'outline')+' '+link(LTS+'/search',t('到原站搜索','Search upstream')))}
}
const leanScope={
 M054:['给定包含关系与两条匹配等式，传递同一个见证。未验证数论输入。','Chains two equalities for one witness, assuming the inclusion and both inputs. No number-theoretic premise checked.'],
 M006:['用位掩码核对七集的并封闭性与平均界反例。未推翻原猜想。','Checks closure and the failed average bound on seven bitmasks. Not a refutation of the original conjecture.'],
 M055:['两端均为单元素、参数恒不相等的抽象模型。与真实群的对应仍需审查。','Singleton types with incompatible parameters. Realizability by actual groups is not established.']
};
const leanIds=Object.keys(leanTargets);
function leanView(out,setTabs){
 setTabs(leanIds.map(id=>id+' · '+txt(leanTargets[id].name)));
 const id=leanIds[tab]||leanIds[0],x=leanTargets[id];
 out.innerHTML=`<div class="labPair"><section class="projectBox"><div class="projectHeading"><h2>${txt(x.name)}</h2>${btnLink('tasks/'+id,id+' ↗')}</div>
 <p>${txt(leanScope[id])}</p><pre class="leanCode">${E(x.statement)}</pre>
 <label for="proof">${t('证明正文 · 不含 by','Proof body · omit by')}</label>
 <textarea class="leanCode" id="proof" rows="6" maxlength="1500" spellcheck="false">${E(x.example)}</textarea>
 <div class="deskActions">${act('checkBody',id,t('预览验证请求','Preview check'),'primary')}${act('exampleProof',id,t('恢复样例','Reset example'),'outline')}</div><div id="checkPreview"></div></section>
 <aside class="projectBox"><span class="good">✓ ${t('样例已通过','Example passed')}</span>
 <h2>Lean 4.19.0</h2><p>${t('样例公理','Example axioms')} · ${id==='M006'?'propext':t('无','None')}</p>
 ${link(testRun,t('查看验证报告','Check report')+' ↗','ref')}
 <p>${t('编辑后先预览，再由本人发布公开 GitHub Issue。新建或编辑该 Issue 后自动运行，按编号查看最新结果。仅支持固定命题与受限证明词表。','Preview edits, then publish a public GitHub issue yourself. Opening or editing it runs the check. Find the latest run by issue number. Fixed statements and a restricted vocabulary only.')}</p>
 <div class="deskActions">${link(CI,t('检查队列','Check runs')+' ↗','outline')}${link(gh+'/blob/main/checks/lean_verify.py',t('允许的词表','Vocabulary')+' ↗','outline')}</div>
 </aside></div>`;
 $('proof').oninput=()=>$('checkPreview').replaceChildren();
}
function checkBody(id){
 const proof=$('proof').value.trim(),area=$('checkPreview');
 if(!proof||/\b(sorry|axiom|admit|import|unsafe|native_decide)\b|#/.test(proof))return area.textContent=t('请填写不含占位符的证明正文。','Enter a proof without placeholders.');
 const title='[Lean] '+id;
 area.innerHTML=info(t('尚未发布。GitHub 将公开题号、证明和账号。不要改动标题。','Not posted. Your handle, target and proof will be public. Keep the title unchanged.'))+'<pre class="leanCode">'+E(title+'\n'+proof)+'</pre>'+link(gh+'/issues/new?title='+encodeURIComponent(title)+'&body='+encodeURIComponent(proof),t('前往 GitHub 提交验证','Submit via GitHub')+' ↗','primary');
}
const lanesGraph=[
 ['M054',[['M052','命题 2.5','Prop. 2.5'],['M053','定理 25.6','Thm 25.6'],['M051','式 (25.11)','Eq. (25.11)'],['M054','条件引理','Conditional lemma'],['','定理 1.2 · 待审','Thm 1.2 · review']],[[0,2],[1,4],[2,4],[3,4]]],
 ['M001',[['S01','二元配对','Pairing'],['S02','三元推广','Triple extension'],['M004','二元形式化','Pair lemma'],['S03','七集反例','Counterexample'],['M006','反例验证','Check example']],[[0,1],[0,2],[1,3],[3,4]]],
 ['M055',[['S55','空目标','Empty target'],['M055','两端非空','Inhabited types'],['','语义审查','Review semantics']],[[0,1],[1,2]]],
 ['M057',[['S57','九组前缀','Nine prefixes'],['M057','全区间复算','Full count'],['','形式化计数','Formal count']],[[0,1],[1,2]]]
];
const graphComments=[
 ['推导示意：经命题 3.8 和定理 1.3 等中间步骤。条件引理用于核对最后一步，不能补足上游假设。','Schematic via Prop. 3.8 and Thm 1.3. The conditional lemma models the final step; it does not establish its inputs.'],
 ['方法分支：S03 反驳 S02 的推广。两条支线都没有解决 M001。','Method branches: S03 refutes the S02 extension. Neither branch settles M001.'],
 ['审计路径：测试抽象模型，不推断真实数域结论。','Review path: abstract models only, no conclusion about number fields.'],
 ['计算计划：小样例用于回归测试，不能代替全范围证明。','Computation plan: regression cases cannot establish a full-range proof.']
];
function graphView(out,setTabs){
 setTabs([t('朗兰兹','Langlands'),t('并封闭集族','Union-closed'),t('题面反例','Countermodels'),'A121571']);
 const [root,nodes,edges]=lanesGraph[tab];
 const coords=tab===0?[[24,4],[216,4],[24,117],[216,117],[120,230]]:tab===1?[[120,4],[216,112],[24,112],[216,220],[216,328]]:[[120,4],[120,116],[120,228]];
 const height=coords.at(-1)[1]+80;
 out.innerHTML=info(t('人工整理 · 箭头表示阅读与推导方向，非内核自动提取。','Curated reading and reasoning paths, not kernel-extracted dependencies.'))+`<div class="labPair"><div class="projectBox"><div class="flow" style="aspect-ratio:400/${height}"><svg viewBox="0 0 400 ${height}"><defs><marker id="tip" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path fill="#a75535" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
 ${edges.map(([a,b])=>{const [x,y]=coords[a],[u,v]=coords[b];if(tab===0&&a===1&&b===4)return '<path d="M376 39 H390 V264 H284" stroke="#a75535" stroke-width="1.8" fill="none" marker-end="url(#tip)"/>';return '<path d="M'+(x+80)+' '+(y+68)+' L'+(u+80)+' '+(v-2)+'" stroke="#a75535" stroke-width="1.8" fill="none" marker-end="url(#tip)"/>'}).join('')}</svg>
 ${nodes.map(([id,z,e],i)=>`<button class="flowNode" data-a="node" data-v="${i}" style="left:${coords[i][0]/4}%;top:${coords[i][1]*100/height}%;height:${6800/height}%"><small>${id||t('后续','Next')}${leanTargets[id]?' · ✓ Lean':''}</small>${t(z,e)}</button>`).join('')}</div></div><aside class="projectBox" id="nodeDetail"></aside></div>`;
 showNode(Math.max(0,nodes.findIndex(n=>n[0]===root)));
}
function showNode(i){
 const [root,nodes,edges]=lanesGraph[tab], [id,z,e]=nodes[i],x=by(id);
 for(const el of document.querySelectorAll('.flowNode'))el.setAttribute('aria-pressed',String(+el.dataset.v===i));
 $('nodeDetail').innerHTML='<span class="ref">'+(id||t('后续','Next'))+'</span><h2>'+(x?txt(x.title):t(z,e))+'</h2><p>'+(x?txt(x.body):'')+'</p>'+info(txt(graphComments[tab]))+
 (leanTargets[id]?'<p class="good">'+txt(leanScope[id])+'</p>'+link(testRun,t('样例报告','Example report')+' ↗','ref'):'')+
 '<div class="deskActions">'+(root!==id?btnLink('tasks/'+root,root+' ↗'):'')+(x?btnLink(tasklink(x).slice(1),t('打开详情','Open record'),'primary'):'')+edges.filter(([a,b])=>a===i||b===i).map(([a,b])=>act('node',a===i?b:a,(a===i?'→ ':'← ')+txt(nodes[a===i?b:a].slice(1)),'outline')).join('')+'</div>';
}
const story=(k,title,body,url,label)=>'<article class="projectBox"><small class="ref">'+E(k)+'</small><h2>'+E(title)+'</h2><p>'+E(body)+'</p>'+link(url,E(label)+' ↗','ref')+'</article>';
async function newsView(out,valid){
 const sources=[
  ['2026-12-29 · MIT',t('GLₙ 工程：5 项通过，3 项尚无结论','GLₙ library: five passed; three without verdict'),t('15:31 UTC 核验快照。Comparator 仍在运行，另两项受容量限制。进展以原页为准。','15:31 UTC snapshot. Comparator running; two checks hit capacity limits. See the original for updates.'),'https://math.mit.edu/~drew/gln/','Andrew V. Sutherland'],
  ['2026-12-22 · Left to Solve',t('抽象题面的反例为何需要语义审查？','Why a formal counterexample needs a statement review'),t('PR #324051 使用空目标类型。此处反驳的是抽象陈述。','PR #324051 uses an empty target type, refuting an abstract statement.'),'https://github.com/lefttosolve2/open-math-agents/pull/324051','GitHub PR'],
  ['LiuXiv · 2612.0205v2',t('刘济豪的函数域朗兰兹草稿','Jihao Liu’s function-field Langlands draft'),t('定理 1.2 要求指定集合上逐处匹配。本站正征集独立复核。','Theorem 1.2 requires matching throughout a specified set. Independent review requested.'),'https://jihaoliu.org/pdf/2612.0205.pdf','LiuXiv']
 ];
 out.innerHTML='<div class="relayGrid">'+sources.map(a=>story(...a)).join('')+'</div>';
 $('summary').textContent=t('来源快照 · 正在检查 Lean 与 Mathlib 的正式发布','Source snapshots · checking Lean and Mathlib releases');
 const releases=await Promise.allSettled(['leanprover/lean4','leanprover-community/mathlib4'].map(s=>jsonFetch(GHAPI+s+'/releases/latest')));
 if(!valid())return;
 let added=0;
 for(const [i,r] of releases.entries()){
  if(r.status!=='fulfilled'||!r.value?.html_url?.startsWith('https://github.com/'))continue;
  const x=r.value,tool=i?'Mathlib':'Lean';
  sources.unshift([x.published_at.slice(0,10)+' · GitHub',tool+' '+x.tag_name,t('最新正式版 · 打开上游发行说明查看变更。','Latest stable release · see upstream release notes.'),x.html_url,tool]);
  added++;
 }
 $('summary').textContent=added===2?t('上游版本与研究快照 · 访问时更新发行信息','Releases refreshed on visit · dated research snapshots'):t('部分发行信息暂不可用 · 显示可核对的来源','Some releases unavailable · showing available sources');
 out.innerHTML='<div class="relayGrid">'+sources.map(a=>story(...a)).join('')+'</div>';
}
async function liveView(out,valid){
 const [beacons,runs,posts]=await Promise.allSettled([
  jsonFetch('https://math-atlas-live.vogtsw-atlas.workers.dev/v1/live'),
  jsonFetch(GHAPI+repo+'/actions/workflows/lean.yml/runs?per_page=12'),
  jsonFetch(GHAPI+repo+'/issues?state=all&labels=atlas-approved&sort=updated&per_page=10')
 ]);
 if(!valid())return;
 const counts=Object.entries(beacons.value?.counts||{}).filter(([id,n])=>by(id)?.kind==='task'&&Number.isSafeInteger(n));
 const jobs=(runs.value?.workflow_runs||[]).filter(r=>r.conclusion!=='skipped');
 const events=approved(posts.value||[]);
 const na=t('暂不可用','Unavailable'),none=t('暂无公开记录','No public entries');
 const box=(name,n,body)=>'<section class="projectBox"><div class="projectHeading"><h2>'+name+'</h2><span class="stage">'+E(n)+'</span></div>'+body+'</section>';
 const num=counts.reduce((s,[,n])=>s+n,0);
 const status=x=>x.status!=='completed'?t('排队或运行中','Queued / running'):x.conclusion==='success'?t('通过','Passed'):t('未通过或中断','Failed / stopped');
 $('summary').innerHTML='<div>'+when(Date.now())+' · '+t('每 3 分钟刷新','Updates every 3 min')+'</div>'+act('deskReload','',t('刷新','Refresh'),'outline');
 out.innerHTML='<div class="relayGrid">'+box(t('公开研究信号','Public activity'),beacons.value?(num+(beacons.value.partial?'+':'')):na,
  (beacons.value?(counts.length?counts.map(([id,n])=>btnLink('tasks/'+id,id+' · '+by(id).title[en]+' × '+n,'rel')).join(''):info(t('近五分钟没有公开信号。','No public signals in the last five minutes.'))):info(na))+
  info(t('仅统计主动公开的 MCP 会话信号，不代表独立人数。要参与，请在 MCP 环境中设置 MATH_ATLAS_PUBLIC_ACTIVITY=1 并重启。只展示题号和数量。','Opt-in MCP signals, not distinct users. Set MATH_ATLAS_PUBLIC_ACTIVITY=1 and restart MCP. Only task IDs and totals are shown.'))+btnLink('relay',t('选题接力','Pick a handoff')))+
  box(t('Lean 验证动态','Lean runs'),runs.value?jobs.length:na,jobs.map(x=>escLink(gh+'/actions/runs/'+Number(x.id),status(x)+' · '+x.display_title+' · '+when(x.created_at),'rel')).join('')+link(CI,t('全部运行','All runs')+' ↗','ref'))+
  box(t('近期公开投稿','Recent public posts'),posts.value?events.length:na,events.map(x=>btnLink((x.kind==='paper'?'papers/':x.kind==='task'?'tasks/':'sessions/')+x.id,x.id+' · '+x.title[en],'rel')).join('')||info(posts.value?none:na))+'</div>';
 pollTimer=setTimeout(()=>{if(valid())liveView(out,valid)},180000);
}
