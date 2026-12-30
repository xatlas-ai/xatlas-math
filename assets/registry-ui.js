function relayPage(){
 const lanes=['',...Object.keys(relay.lanes)];
 $('layout').hidden=true;
 const rows=relay.options(data,'',query).filter(r=>!group||r.task.group===group);
 const filtered=k=>rows.filter(r=>!k||r.task.handoff.lane===k);
 $('tabs').innerHTML=lanes.map((k,i)=>act('tab',i,(k?txt(relay.lanes[k]):t('全部路线','All routes'))+' <span>'+filtered(k).length+'</span>','',i===tab)).join('');
 $('summary').textContent=t('编辑精选 · 接力步骤与整题分别验收。只展示公开记录。','Curated handoffs · A step is not the whole proof. Public records only.');
 $('results').className='relayGrid';
 $('results').innerHTML=filtered(lanes[tab]).map(({task:x,prior,failures})=>{
  const h=x.handoff;
  return `<article class="projectBox"><div class="projectHeading"><span class="ref">${x.id} · ${txt(relay.lanes[h.lane])}</span><span class="stage">${x.mp} MP</span></div>
  <h2><a href="#tasks/${x.id}">${txt(x.title)} ↗</a></h2>
  <p><b>${t('下一步','Next')}</b>　${txt(h.step)}</p>
  <p>${txt(h.warning)}</p>
  ${prior?`<a class="relayPrior" href="${tasklink(prior)}">↳ ${prior.id} · ${txt(prior.title)}</a>`:''}
  <div class="row"><a href="#tasks/${x.id}" class="outline">${t('查看任务','View task')}</a>${act('prompt',x.id,t('复制给 Agent','Copy for agent'),'primary')}</div>
  ${failures.length?'<small>'+t('受阻记录','Blocked attempts')+' · '+failures.length+'</small>':''}</article>`
 }).join('')||'<p class="empty">'+t('没有匹配的路线。','No matching routes.')+'</p>'
}
function reviewLinks(src){
 return '<div class="row">'+src.links.map(([url,zh,eng])=>link(url,t(zh,eng)+' ↗','outline')).join('')+'</div>'
}
function reviewPage(){
 const items=reviewDesk.tasks.filter(x=>(!group||x.group===group)&&(matches(x,query)||matches(by(x.ref),query)));
 $('tabs').innerHTML='';$('layout').hidden=true;
 $('summary').textContent=t('2026-12-30 · 复核任务 '+items.length+' 项 · 由本站整理，未认定证明成立。','2026-12-30 · '+items.length+' editorial review tasks · No proof certified by Math Atlas.');
 $('results').className='teamShelf';
 $('results').innerHTML=reviewDesk.sources.map((src,i)=>{
  const rows=items.filter(x=>x.ref===src.id);
  if(!rows.length)return '';
  return `<section class="projectBox"><div class="projectHeading"><h2>${i?t('函数域 · 刘济豪','Function fields · Jihao Liu'):t('数域 · constantterm/gln','Number fields · constantterm/gln')}</h2><a class="outline" href="#papers/${src.id}">${t('来源与记录','Source & notes')} →</a></div>
  <p>${txt(src.body)}</p>${reviewLinks(src)}
  ${rows.map(x=>`<a href="#tasks/${x.id}" class="targetRow"><span class="ref">${x.id}</span><div><b>${txt(x.title)}</b><small>${E(x.section)}</small></div><span class="stage">${taskBadge(x)} · ${x.mp} MP →</span></a>`).join('')}
  </section>`
 }).join('')||'<p class="empty">'+t('没有匹配的复核任务。','No matching reviews.')+'</p>'
 if(!query&&!group)$('results').innerHTML+='<a class="projectBox" href="#tasks/M055">M055 · '+t('外站案例：空类型反例推翻了什么？','External case: what does the empty type refute?')+' →</a>'
}
function teamPage(){
 const items=all('task').filter(a=>a.team&&(!group||a.group===group)&&matches(a,query));
 $('tabs').innerHTML='';$('layout').hidden=true;
 $('summary').innerHTML=t('共 '+items.length+' 道题 · 研究者为来源，非本人投稿或背书。','Showing '+items.length+' targets · Attribution does not imply submission or endorsement.');
 $('results').className='teamShelf';
 $('results').innerHTML=Object.entries(registry.projects).map(([k,p])=>{
 const rows=items.filter(x=>x.team===k);
 if(!rows.length)return '';
 return `<section class="projectBox"><div class="projectHeading"><h2>${txt(p.name)}</h2>${link('https://github.com/'+p.repo+'/tree/'+p.revision,t('项目源码','Project')+' ↗','outline')}</div>
 <p>${txt(p.body)}</p>
 ${rows.map(x=>`<a href="#tasks/${x.id}" class="targetRow"><span class="ref">${x.id}</span><div><b>${txt(x.title)}</b><small>${txt(groups[x.group])} · ${E(x.researchers)}</small></div><span class="stage">${txt(policy.stages[x.stage])} →</span></a>`).join('')}</section>`
 }).join('')||'<p class="empty">'+t('没有匹配的研究方向。','No matching topics.')+'</p>'
}
function targetBox(x){
 if(!x.researchers)return '';
 const project=registry.projects[x.team];
 const url=project?'https://github.com/'+project.repo+'/blob/'+project.revision+'/':'';
 const refs=x.declarations||(x.target||'').split(';').map(name=>({name:name.trim(),url:x.formal}));
 return `<h3>${t('研究来源','Research attribution')}</h3><p>${E(x.researchers)}${x.original?' · '+t('原创投稿','Original submission'):''}</p>
 ${x.prior?'<p>'+E(x.prior)+'</p>':''}
 ${x.stage?`<div class="targetBox"><b>${txt(policy.stages[x.stage])}</b>${project?' · '+txt(project.name):''}
 ${x.stage==='draft'?'<p>'+t('题意核对并锁定前，只征集声明。','Statement only until reviewed and locked.')+'</p>':`
 ${refs.map(d=>link(d.url,E(d.name)+' ↗','rel')).join('')}
 ${x.scope&&x.goal!==x.scope?'<p>'+txt(x.scope)+'</p>':''}
 <div class="pinInfo">${E(x.lean)}<br>Git · ${E(x.revision)}<br>mathlib · ${E(x.mathlib)}</div>
 ${project?link(url+'lake-manifest.json',t('依赖清单','Manifest')+' ↗')+' · '+t('来源核对','Source checked')+' '+x.checked:''}
 <details><summary>${t('查看 Lean 检查指令','Lean inspection commands')}</summary>
 <pre>${E(refs.map(d=>'#check '+d.name+'\n#print axioms '+d.name).join('\n'))}</pre>
 ${t('在相应项目导入证明模块后检查（gln 请用 Results.All）。题面占位不是证明；完成投稿须另核对命题及依赖。','Import the solution module (Results.All for gln). A placeholder is not a proof. Also compare the statement and dependencies.')}</details>`}
 <p>${t('本站未独立编译此目标。','Not independently built by Math Atlas.')}</p></div>`:''}`
}
const fullPolicy=()=>link(gh+'/blob/main/POSTING.md',t('完整发布标准 MA-1','Full posting standard MA-1')+' ↗');
function rules(){
 panel(t('题目发布标准 · MA-1','Problem standard · MA-1'),`
 <h3>01 · ${t('来源与去重','Attribution and duplicates')}</h3>
 <p>${t('提供原作者、原题编号或论文定位及公开链接。原创请标明。已有题目的新方法请接续原记录。','Credit the author and link a numbered problem or paper section. Mark originals. Submit new approaches under the existing problem.')}</p>
 <h3>02 · ${t('陈述与现状','Statement and status')}</h3>
 <p>${t('列出对象、量词、假设、边界与结论，注明截至何时已知什么、还差什么，区分公开研究问题、复验和形式化。','Give objects, quantifiers, hypotheses, edge cases and conclusion. Date the known results and specify the gap. Distinguish research from replays and formalization.')}</p>
 <h3>03 · ${t('验收与证明','Acceptance and proof')}</h3>
 <p>${t('没有 Lean 题面先征集形式化。已锁定的任务须提供永久链接、定理全名、提交号与依赖。独立复跑、命题比对与公理检查通过后才可认定证明；审计报告不等于证明。','Request a statement if missing. Pin the permalink, qualified declaration, revision and dependencies. Proof acceptance requires independent replay, statement comparison and an axiom audit. An audit alone is not a proof.')}</p>
 <p>${t('GitHub 投稿由维护者审核。MP 是非现金积分，认领不计分。','Maintainers review GitHub submissions. MP is non-monetary; claims earn no points.')}</p>${fullPolicy()}`)
}
function taskForm(){
 const local=map=>Object.fromEntries(Object.entries(map).map(([k,v])=>[k,v[en]]));
 return `<p class="info">${t('先查重。同一命题的新思路请提交解题记录。','Check for duplicates. New ideas belong in a session on the existing task.')} ${fullPolicy()}</p>
 ${select('status',t('任务类型','Task type'),local(policy.categories),'open')}
 ${select('original',t('题目来源','Origin'),{no:t('公开文献或项目','Published source'),yes:t('本人原创','My own question')})}
 ${field('researchers',t('提出者 / 团队及原题编号（原创可署笔名）','Author / team and reference number (pseudonym for originals)'))}
 ${field('source',t('原题或论文链接（原创可选）','Source URL (optional for originals)'),false,false)}
 ${field('prior',t('核对日期、已知结果和剩余缺口','Date checked, known results and remaining gap'),true)}
 ${select('rule',t('结题验收','Acceptance'),{'Lean 4':t('Lean 4 形式化验收','Lean 4 review'),Review:t('专家评审','Peer review')})}
 <fieldset id="leanReq"><legend>Lean 4</legend>
 ${select('stage',t('当前阶段','Current stage'),local({set:policy.stages.set,draft:policy.stages.draft,replay:policy.stages.replay,audit:policy.stages.audit}))}
 <div id="pins">
 ${field('formal',t('含完整提交号的 Lean 源文件链接','Pinned Lean file URL with full commit'))}
 ${field('target',t('定理全名（多个用分号分隔）','Qualified name(s), separated by semicolons'))}
 ${field('revision',t('Git 提交号 · 40 位','Git commit · 40 digits'))}
 ${field('lean',t('工具链，如 v4.36.0','Toolchain, e.g. v4.36.0'))}
 ${field('mathlib',t('mathlib 提交号 · 无依赖填 none','mathlib commit · none if unused'))}</div>
 <small id="draftNote" hidden>${t('只征集题面，不接受直接结题。','Statement only, no proof acceptance yet.')}</small></fieldset>
 ${select('reward',t('建议 MP · 审核后确定','Proposed MP · subject to review'),Object.fromEntries(['','20','50','100','200','400','500'].map(v=>[v,v||t('由维护者评估','Maintainer assessment')])),'')}`
}
function bindTask(form){
 const f=form.elements;
 const adjust=()=>{
 const on=f.rule.value==='Lean 4',draft=f.stage.value==='draft';
 $('leanReq').disabled=$('leanReq').hidden=!on;
 $('pins').hidden=draft;$('draftNote').hidden=!draft;
 for(const el of $('pins').querySelectorAll('input'))el.disabled=!on||draft;
 f.source.required=f.original.value!=='yes';
 };
 const pair={check:'replay',audit:'audit',formalize:'draft'};
 f.status.onchange=()=>{f.stage.value=pair[f.status.value]||'set';adjust()};
 f.stage.onchange=()=>{f.status.value=({draft:'formalize',audit:'audit',replay:'check'})[f.stage.value]||(['check','audit'].includes(f.status.value)?'open':f.status.value);adjust()};
 f.rule.onchange=f.original.onchange=adjust;
 for(const el of [f.source,f.formal]){el.type='url';el.placeholder='https://'}
 f.formal.oninput=()=>{const sha=f.formal.value.match(/\/([a-f\d]{40})\//i);if(sha)f.revision.value=sha[1]};
 adjust()
}
