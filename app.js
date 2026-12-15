const $=s=>document.querySelector(s), models=['Qwen 4','JGU Qwen3.6 35B'], methods=['A','B','C']
const [keys,...lines]=trialsCSV.split('\n').map(l=>l.split(','))
const rows=lines.map(r=>Object.fromEntries(keys.map((k,i)=>[k,r[i]])))
const titles=['Facilities','Facilities','Wheelchair access','Wheelchair access','Population','Population','Wind direction','Wind direction','Land value','Land value']
const ids=[...new Set(rows.map(r=>r.map))], settings=models.flatMap((name,i)=>methods.map(m=>({name,m,i})))
const set=(id,s)=>rows.filter(r=>r.map===id&&r.model_id==s.i&&r.method===s.m)
const count=g=>g.filter(r=>r.truth===r.decision).length
const vote=a=>a.find(v=>v&&a.filter(x=>x===v).length>=2)||'UNKNOWN'
const stats=settings.map(s=>{
 const groups=ids.map(id=>set(id,s)),all=groups.flat()
 return {groups,counts:groups.map(count),triple:groups.filter(g=>vote(g.map(r=>r.observed.split(' | ').sort().join(' | ')))===g[0].reference).length*10,
 tokens:all.reduce((a,r)=>a+Number(r.input)+Number(r.output),0)/30,time:all.reduce((a,r)=>a+Number(r.seconds),0)/30}
})
const vars=['Size','Shape','Colour hue','Value','Orientation','Texture']
$('#marks').innerHTML=vars.map((v,k)=>'<div><div class="symbols v'+k+'"><i></i><i></i><i></i></div>'+v+'</div>').join('')
$('#rules').innerHTML=['Size · ordinal or quantitative','Shape · nominal','Colour hue · nominal','Value · ordinal','Orientation · nominal, plus cyclic wind at points','Texture · ordinal'].map(t=>'<div>'+t+'</div>').join('')
const badge=t=>'<strong class="'+t+'">'+t+'</strong>'
$('#gallery').innerHTML=ids.map((id,i)=>{
 const r=set(id,settings[0])[0]
 return '<button data-id="'+id+'"><img loading="lazy" src="pic/'+id+'.png" alt="'+titles[i]+' map '+id+'"><div>'+badge(r.truth)+id+' · '+titles[i]+'</div><span>'+r.reference.split(' ').join(' · ')+'</span></button>'
}).join('')
const metrics=['Decision accuracy','Triple accuracy','Tokens / call','Seconds / call']
function draw(n){
 $('#tabs').innerHTML=metrics.map((t,i)=>'<button data-metric="'+i+'" aria-pressed="'+(i===n)+'">'+t+'</button>').join('')
 const values=stats.map(s=>[s.counts.filter(c=>c>=2).length*10,s.triple,s.tokens,s.time][n])
 const max=n<2?100:Math.max(...values)
 $('#chart').innerHTML=(n===0?'<div class="legend"><i></i>3/3 correct <i></i>2/3 correct <i></i>0–1/3 correct</div>':'')+settings.map((s,i)=>{
 const full=stats[i].counts.filter(c=>c===3).length, total=values[i], part=total/10-full
 const bar=(w,t)=>'<span style="width:'+w+'%">'+t+'</span>'
 return (s.m==='A'?'<h3>'+s.name+'</h3>':'')+'<div class="row"><label>'+['A · VLM','B · Text','C · SHACL'][i%3]+'</label><div class="track">'+(n===0?bar(full*10,full||'')+bar(part*10,part||''):bar(total/max*100,''))+'</div><output>'+total.toFixed(n===3?2:0)+(n<2?'%':n===3?' s':'')+'</output></div>'
 }).join('')+'<p>'+['Numbers inside bars count maps. Each bar spans ten maps.','Two identical complete sets of encodings must match the reference. Extra encodings count as errors.','Mean input plus output tokens across 30 calls, including truncated calls. Lower is better.','Mean elapsed time across 30 calls including local processing. Lower is better.'][n]+'</p>'
}
draw(0)
$('#matrix').innerHTML='<table><thead><tr><th>Map</th><th colspan="3">Qwen 4</th><th colspan="3">JGU Qwen3.6</th></tr><tr><th>Truth</th>'+settings.map(s=>'<th>'+s.m+'</th>').join('')+'</tr></thead><tbody>'+ids.map((id,i)=>'<tr><th>'+id+' '+badge(set(id,settings[0])[0].truth)+'</th>'+stats.map((s,k)=>'<td><button class="c'+s.counts[i]+'" data-id="'+id+'" data-k="'+k+'">'+s.counts[i]+'/3</button></td>').join('')+'</tr>').join('')+'</tbody></table>'
const cases=[
 ['bertin1','Decision error','Two votes accepted shape for numerical land value even though the model identified the encoding correctly.'],
 ['Ex03','Scale error','All three calls treated accessibility as unordered categories. The reference ranks inaccessible, restricted and accessible.'],
 ['Ex04','Right vote, wrong graph','All three votes passed. Two graphs described nominal hues instead of ordered lightness, which also passes the whitelist.'],
 ['Ex07','Decision error','All three calls recognized cyclic hue and accepted it. This task requires directly readable wind orientation.'],
 ['Ex03','No decision','All three calls exhausted the output budget before returning an answer. The rule match could not be assessed.'],
 ['bertin1','No graph','All three calls stopped at the token limit. No observations reached SHACL, so no verdict was possible.']]
$('#examples').innerHTML=cases.map(([id,title,body],k)=>'<article><small>'+settings[k].name+' / '+settings[k].m+'</small><h3>'+title+'</h3><p>'+body+'</p><button data-id="'+id+'" data-k="'+k+'">Inspect '+id+' ↗</button></article>').join('')
function inspect(id,k){
 const r=set(id,settings[0])[0]
 $('#detail').innerHTML='<div><a target="_blank" rel="noopener" href="pic/'+id+'.png"><img alt="'+id+'" src="pic/'+id+'.png"></a></div><div><h3>'+id+' · '+titles[ids.indexOf(id)]+'</h3>'+badge(r.truth)+' '+r.reference+settings.map((s,i)=>{
 const g=set(id,s)
 return '<details '+(i===k?'open':'')+'><summary>'+s.name+' · '+s.m+' '+badge(vote(g.map(r=>r.decision)))+'</summary>'+g.map(t=>'<p>R'+t.round+' · '+t.decision+' · '+(+t.input + +t.output)+' tokens · '+(+t.seconds).toFixed(2)+' s<br>'+(t.observed||({length:'Output limit',json:'Invalid JSON'}[t.status]||'Missing'))+'</p>').join('')+'</details>'
 }).join('')+'</div>'
 $('dialog').showModal()
 $('dialog').scrollTop=0
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(b.dataset.id)inspect(b.dataset.id,Number(b.dataset.k||0))
 if(b.dataset.metric!==undefined)draw(+b.dataset.metric)
})
$('#export').href=URL.createObjectURL(new Blob([trialsCSV.replace('model_id','model').replace(/^0,/gm,'Qwen 4,').replace(/^1,/gm,'JGU Qwen3.6 35B,')],{type:'text/csv'}))
