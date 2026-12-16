const $=s=>document.querySelector(s), models=['Qwen 4','DeepSeek V4.1 Flash'], methods=['A','B','C']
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
const geometries=['Point','Line','Area'], variables=['Size','Value','Texture','Hue','Orientation','Shape']
const levels=['Nominal','Ordinal','Quantitative','Cyclic'], colors=['#7954d8','#178373','#cf6811','#246fc6']
const patterns=[[0,1],[0,2],[1,1],[2,1],[3,0],[4,0],[5,0],[4,3]]
function graph(filter){
 const active=geometries.filter(g=>filter==='All'||filter===g)
 const wind=active.includes('Point'), pairs=patterns.slice(0,wind?8:7)
 const curve=(x,y,X,Y,color,width)=>'<path d="M'+x+' '+y+' C'+x+' '+(y+Y)/2+' '+X+' '+(y+Y)/2+' '+X+' '+Y+'" fill="none" stroke="'+color+'" stroke-width="'+width+'"/>'
 const top=geometries.map((g,i)=>active.includes(g)?variables.map((_,j)=>curve(120+i*240,144,60+j*120,254,'#bec9d5',1.6)).join(''):'').join('')
 const bottom=pairs.map(([v,l])=>curve(60+120*v,360,90+l*180,526,colors[l],3)).join('')
 const node=(x,y,w,label,icon,color,enabled=true)=>'<div class="node" style="left:'+x/7.2+'%;top:'+y+'px;width:'+w/7.2+'%;--ink:'+color+';opacity:'+(enabled?1:.35)+'">'+icon+label+'</div>'
 const icons=['<circle cx="32" cy="18" r="11"/>','<path d="M4 29L23 7L59 24" stroke="currentColor" fill="none" stroke-width="5"/>','<path d="M7 8L46 4L57 26L18 33Z"/>']
 $('#graph').innerHTML='<svg aria-hidden="true" viewBox="0 0 720 592">'+top+bottom+'</svg>'+
 ['Geometry type','Visual variable','Data level'].map((t,i)=>'<div class="tier" style="top:'+ [0,188,473][i]+'px">'+t+'</div>').join('')+
 geometries.map((g,i)=>node(120+i*240,44,206,g,'<svg width="64" height="36" fill="currentColor" aria-hidden="true">'+icons[i]+'</svg>','#52657d',active.includes(g))).join('')+
 variables.map((v,i)=>node(60+i*120,254,112,v,'<div class="symbols v'+[0,3,5,2,4,1][i]+'"><i></i><i></i><i></i></div>','#376fa6')).join('')+
 levels.map((l,i)=>node(90+i*180,526,168,l,'',colors[i],i!==3||wind)).join('')
 $('#filters').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===filter))
 $('#counts').innerHTML='<div>Suitable combinations<output>'+(7*active.length+Number(wind))+'</output></div><div>Variable–level patterns<output>'+pairs.length+'</output></div>'
 $('#wind').textContent=wind?'P08 · The blue Orientation → Cyclic link applies only to wind direction at point stations.':'P08 applies only to points. No cyclic encoding is defined for this geometry.'
}
for(const name of ['All',...geometries]){
 const button=document.createElement('button')
 button.textContent=name
 button.onclick=()=>graph(name)
 $('#filters').append(button)
}
graph('All')
const prompts={"A": "Inspect only thematic encodings in this map. Ignore decoration and reference features.\nIdentify geometry (Point locations, Line linear features, Area regions), visualVariable\n(Size symbol dimensions, Value lightness, Texture pattern density, ColourHue hue,\nOrientation direction, Shape symbol form), dataLevel (Nominal unordered categories,\nOrdinal ordered categories, Quantitative numerical magnitudes, Cyclic wind directions).\nFor this experiment classify wind direction at point stations as Cyclic, including\ncompass sectors and degree bearings. Wind speed is a separate quantity.\nUse legend and labels to determine data level independently of symbol appearance.\nReport actual encodings even if unusual. Use Unknown for missing evidence.\nReturn JSON only with encodings array of objects containing geometry, visualVariable,\ndataLevel and concise evidence. Use only the first word of each listed choice as its JSON value, without examples. Do not copy descriptions.\nEvaluate compatibility of each encoding. Include top-level explanation and overall_result\nPASS if all appropriate, FAIL if any inappropriate, UNKNOWN if insufficient evidence.", "B": "Inspect only thematic encodings in this map. Ignore decoration and reference features.\nIdentify geometry (Point locations, Line linear features, Area regions), visualVariable\n(Size symbol dimensions, Value lightness, Texture pattern density, ColourHue hue,\nOrientation direction, Shape symbol form), dataLevel (Nominal unordered categories,\nOrdinal ordered categories, Quantitative numerical magnitudes, Cyclic wind directions).\nFor this experiment classify wind direction at point stations as Cyclic, including\ncompass sectors and degree bearings. Wind speed is a separate quantity.\nUse legend and labels to determine data level independently of symbol appearance.\nReport actual encodings even if unusual. Use Unknown for missing evidence.\nReturn JSON only with encodings array of objects containing geometry, visualVariable,\ndataLevel and concise evidence. Use only the first word of each listed choice as its JSON value, without examples. Do not copy descriptions.\nEvaluate compatibility of each encoding. Include top-level explanation and overall_result\nPASS if all appropriate, FAIL if any inappropriate, UNKNOWN if insufficient evidence.\nUse exclusively the following allowed combinations. Each encoding must match one row exactly.\nInclude matched_rule_id per encoding or null if none.\nA01 Area Size Ordinal\nA02 Area Size Quantitative\nA03 Area Value Ordinal\nA04 Area Texture Ordinal\nA05 Area ColourHue Nominal\nA06 Area Orientation Nominal\nA07 Area Shape Nominal\nL01 Line Size Ordinal\nL02 Line Size Quantitative\nL03 Line Value Ordinal\nL04 Line Texture Ordinal\nL05 Line ColourHue Nominal\nL06 Line Orientation Nominal\nL07 Line Shape Nominal\nP01 Point Size Ordinal\nP02 Point Size Quantitative\nP03 Point Value Ordinal\nP04 Point Texture Ordinal\nP05 Point ColourHue Nominal\nP06 Point Orientation Nominal\nP07 Point Shape Nominal\nP08 Point Orientation Cyclic", "C": "Inspect only thematic encodings in this map. Ignore decoration and reference features.\nIdentify geometry (Point locations, Line linear features, Area regions), visualVariable\n(Size symbol dimensions, Value lightness, Texture pattern density, ColourHue hue,\nOrientation direction, Shape symbol form), dataLevel (Nominal unordered categories,\nOrdinal ordered categories, Quantitative numerical magnitudes, Cyclic wind directions).\nFor this experiment classify wind direction at point stations as Cyclic, including\ncompass sectors and degree bearings. Wind speed is a separate quantity.\nUse legend and labels to determine data level independently of symbol appearance.\nReport actual encodings even if unusual. Use Unknown for missing evidence.\nReturn JSON only with encodings array of objects containing geometry, visualVariable,\ndataLevel and concise evidence. Use only the first word of each listed choice as its JSON value, without examples. Do not copy descriptions.\nExtract observations only. Do not evaluate suitability or apply design rules."}
const choices=[...document.querySelectorAll('#promptBtns button:not(#copy)')]
const reader=$('#promptText')
choices.forEach((b,i)=>b.onclick=()=>{
 choices.forEach(c=>c.setAttribute('aria-pressed',c===b))
 reader.textContent=prompts[methods[i]]
 reader.scrollTop=0
 $('#copy').textContent='Copy prompt'
})
choices[0].click()
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(reader.textContent);$('#copy').textContent='Copied'}
 catch{
  const range=document.createRange()
  range.selectNodeContents(reader)
  getSelection().removeAllRanges()
  getSelection().addRange(range)
  $('#copy').textContent='Selected · Ctrl/Cmd+C'
 }
}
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
 return (s.m==='A'?'<h3>'+s.name+'</h3>':'')+'<div class="row"><label>'+['A · VLM','B · Text','C · SHACL'][i%3]+'</label><div class="track">'+(n===0?bar(full*10,full||'')+bar(part*10,part||''):bar(total/max*100,''))+'</div><output>'+total.toFixed(n===2?1:n===3?2:0)+(n<2?'%':n===3?' s':'')+'</output></div>'
 }).join('')+'<p>'+['Numbers inside bars count maps. Each bar spans ten maps.','Two identical complete sets of encodings must match the reference. Extra encodings count as errors.','Mean input plus output tokens across 30 calls, including truncated calls. Lower is better.','Mean elapsed time across 30 calls including local processing. Lower is better.'][n]+'</p>'
}
draw(0)
$('#matrix').innerHTML='<table><thead><tr><th>Map</th><th colspan="3">Qwen 4</th><th colspan="3">DeepSeek V4.1 Flash</th></tr><tr><th>Truth</th>'+settings.map(s=>'<th>'+s.m+'</th>').join('')+'</tr></thead><tbody>'+ids.map((id,i)=>'<tr><th>'+id+' '+badge(set(id,settings[0])[0].truth)+'</th>'+stats.map((s,k)=>'<td><button class="c'+s.counts[i]+'" data-id="'+id+'" data-k="'+k+'">'+s.counts[i]+'/3</button></td>').join('')+'</tr>').join('')+'</tbody></table>'
const cases=[
 ['bertin1','Decision error','Two votes accepted shape for numerical land value even though the model identified the encoding correctly.'],
 ['Ex03','Scale error','All three calls treated accessibility as unordered categories. The reference ranks inaccessible, restricted and accessible.'],
 ['Ex04','Right vote, wrong graph','All three votes passed. Two graphs described nominal hues instead of ordered lightness, which also passes the whitelist.'],
 ['Ex03','Correct but unstable extraction','All three direct judgments were correct, while the extracted measurement level varied across calls.'],
 ['Ex05','Rule application error','All three text-rule judgments passed a map whose hue encodes a quantitative population variable.'],
 ['Ex03','One wrong SHACL vote','One extracted graph led to PASS, while two led to FAIL. Majority voting recovered the correct decision.']]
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
$('#export').href=URL.createObjectURL(new Blob([trialsCSV.replace('model_id','model').replace(/^0,/gm,'Qwen 4,').replace(/^1,/gm,'DeepSeek V4.1 Flash,')],{type:'text/csv'}))
