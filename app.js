const $=id=>document.getElementById(id),mini=location.search.includes('widget'),paths={
logo:'M2 19 11 4l4 7-5 8H2Zm11 0 5-8 5 8Z',day:'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16m-12 5 3 3 5-5',map:'M3 5l6-2 6 3 6-2v15l-6 2-6-3-6 2ZM9 3v15m6-12v15',book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14',left:'m14 6-6 6 6 6',right:'m10 6 6 6-6 6',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l3 2',box:'M3 4h18v16H3zM12 12h7v6h-7z',play:'M7 4l13 8-13 8Z',pause:'M6 5h4v14H6zm8 0h4v14h-4z',reset:'M3 11a9 9 0 1 1 2 7M3 4v7h7',check:'m5 12 5 5 9-10',down:'m6 9 6 6 6-6',up:'M6 18 18 6M7 6h11v11',notes:'M4 4h11v3M4 4v16h16V10m-11 5 1-4L19 2l3 3-9 9Z',list:'m3 6 2 2 3-4M11 6h10M3 13l2 2 3-4m3 2h10M3 20h18',timer:'M20 14a8 8 0 1 1-16 0 8 8 0 0 1 16 0M10 2h4m-2 0v4m0 8 3-4m3-2 2-2',code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 3l-4 18',goal:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0'}
function ico(n){return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[n]+'" fill="'+(['logo','play','pause'].includes(n)?'currentColor':'none')+'" /></svg>'}
const pad=n=>String(n).padStart(2,'0'),week=d=>Math.floor((d-1)/7),nowDay=()=>Math.min(90,s.today),esc=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;')
let s,day,view='Today',opened=-1,queue=Promise.resolve(),tip='',widget,follow=true
const data=d=>s.days[d]||{done:[],ms:0,note:''},count=d=>data(d).done.filter(Boolean).length
function sync(action,extra={}){
 const payload={day,action,...extra}
 queue=queue.then(async()=>{
 const res=await fetch('/state',action?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),keepalive:true}:{cache:'no-store'})
 if(!res.ok)throw Error()
 const next=await res.json(),changed=!s||s.rev!==next.rev||s.date!==next.date
 $('error').innerText=''
 s=next
 if(action)updates?.postMessage(next.rev)
 if(!day||follow||mini)day=nowDay()
 if(changed||action){render();petUpdate(action,extra)}
 if(action==='check'&&extra.value&&!mini)reward(count(payload.day)===6?'Day cleared!  +10 XP':'Task cleared!  +10 XP')
 }).catch(e=>{console.error(e);$('error').innerText='Connection lost. Restart Summit and check your last change.'})
}
function nav(t,d){solo=false;view=t;day=d||nowDay();follow=!d||d===nowDay();opened=-1;render();window.scrollTo(0,0)}
function change(d){nav('Today',d)}
function link(url,title){return '<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+title+ico('up')+'</a>'}
const updates=typeof BroadcastChannel==='function'?new BroadcastChannel('summit-focus'):null
if(updates)updates.onmessage=()=>sync()
async function openMini(){
 if(widget&&!widget.closed){widget.focus();return}
 if(window.documentPictureInPicture){
  try{
   const floating=await window.documentPictureInPicture.requestWindow({width:224,height:64,preferInitialWindowPlacement:true})
   const doc=floating.document
   doc.title='Mochi · Focus timer'
   doc.body.style.cssText='margin:0;background:#1b1831'
   const frame=doc.createElement('iframe')
   frame.title=doc.title
   frame.style.cssText='border:0;display:block;width:100vw;height:100vh'
   frame.src=new URL('/?widget',location.href).href
   doc.body.append(frame)
   widget=floating
   floating.addEventListener('pagehide',()=>{if(widget===floating)widget=null},{once:true})
   return
  }catch{ /* A regular pop-up also works in browsers without floating windows. */ }
 }
 widget=window.open('/?widget','summitWidget','popup=yes,width=224,height=64,resizable=yes')
 if(!widget)document.querySelector('.timer .hint').innerHTML=link('/?widget','Open cat timer in a tab')
 else widget.focus()
}
function mochi(){
 return `<svg class="mochi" aria-hidden="true" viewBox="44 0 152 118" fill="none">
 <g fill="#ffe29e"><path class="spark" d="M34 34Q35 44 43 45Q35 46 34 56Q33 46 25 45Q33 44 34 34"/><path d="M201 57Q202 64 208 65Q202 66 201 73Q200 66 194 65Q200 64 201 57"/><circle cx="50" cy="24" r="2"/><circle cx="22" cy="75" r="2"/><path d="M207 15a14 14 0 1 0 12 21q-20 2-12-21"/></g>
 <g class="kitty" stroke="#492e42" stroke-width="3.2">
 <path fill="#ffefd9" d="M60 61Q59 40 67 15Q69 7 77 12L102 29Q120 25 138 29L163 12Q172 7 174 17Q181 42 180 61Q190 92 165 99H75Q49 92 60 61Z"/>
 <path fill="#ffb46f" stroke="none" d="M61 61Q61 39 68 15Q70 9 77 14L102 31Q110 29 119 29Q113 50 94 57Q79 63 61 61M142 28L164 13Q171 9 173 18Q178 36 178 52Q154 48 142 28"/>
 <path fill="#f4878c" stroke="none" d="M70 43L75 22L91 35ZM149 35L166 22L170 43Z"/>
 <g stroke="#a55549" stroke-width="4"><path d="M94 27l-6 6m15-2-5 7m56-16 5 5"/></g>
 <g stroke="none" fill="#ff9a9c"><ellipse cx="82" cy="76" rx="10" ry="5"/><ellipse cx="158" cy="76" rx="10" ry="5"/></g>
 <path stroke-width="2.2" d="m70 69-21-4m21 12-20 4m120-12 21-4m-21 12 20 4"/>
 <g class="gaze"><g class="eyes" fill="#41283a" stroke="none"><ellipse cx="94" cy="64" rx="6.7" ry="8.5"/><ellipse cx="146" cy="64" rx="6.7" ry="8.5"/><g fill="white"><circle cx="96" cy="61" r="2.6"/><circle cx="148" cy="61" r="2.6"/></g></g>
 </g><g class="grump" stroke="#572231" stroke-width="5"><path d="M76 47l28 11m60-11-28 11M111 82q9-10 18 0"/><path stroke="#ff544d" d="M166 7v10h-10m29 0h-10V7m0 29V26h10m-29 0h10v10"/></g><path class="sleepy" d="M87 64q7 8 14 0m38 0q7 8 14 0"/>
 <path class="smile" d="M109 74q6 7 11-2q5 9 11 2" stroke-width="2.7"/><path fill="#c56972" stroke="none" d="M115 68q5-4 10 0q-5 10-10 0"/>
 </g>
 <g fill="#ffefd9" stroke="#492e42" stroke-width="2.8"><path d="M64 103c-1-19 28-21 29-1 0 16-29 16-29 1ZM147 102c1-20 30-18 29 1 0 15-29 15-29-1Z"/><path stroke="#d89c7e" stroke-width="2" d="M74 112v-6m8 7v-6m75 6v-6m9 5v-6"/></g>
 <path class="love" fill="#ff91b5" d="M120 22C92 7 116-4 120 7C125-4 148 7 120 22"/>
 </svg>`
}
function catTimer(){
 const t=nowDay(),active=!!s.running,full=data(t).ms>=21600000,ended=s.today>90
 const state=ended?'Plan complete':full?'Goal reached!':active?'Focusing':data(t).ms?'On a break':'Ready to focus'
 return `<main class="catClock ${active?'awake':'resting'}">
 <div class="catStatus"><span>Day ${t}</span><b>${state}</b></div>
 <button class="pet" aria-label="Pet Mochi" title="Pet Mochi" onclick="activity(0)">${mochi()}</button>
 <div class="pocket"><strong id="digits" role="timer" aria-label="Time remaining"></strong><div class="catProgress" id="ring"><i></i></div>
 <div class="catActions"><span id="elapsed"></span><button class="catPlay" aria-label="${ended||full?state:active?'Pause timer':data(t).ms?'Resume timer':'Start timer'}" title="${state}" ${full||ended?'disabled':''} onclick="sync('${active?'pause':'start'}',{day:${t}})">${ico(active?'pause':full?'check':'play')}</button></div></div></main>`
}
function clock(){
 if(!$('digits'))return
 let t=nowDay(),r=s.running,ms=Math.min(21600000,data(t).ms+(r?.day===t?Math.max(0,Math.min(Date.now(),r.until)-r.at):0))
 let left=Math.ceil((21600000-ms)/1000)
 $('digits').textContent=pad(Math.floor(left/3600))+':'+pad(Math.floor(left/60)%60)+':'+pad(left%60)
 $('ring').style.setProperty('--p',mini?ms/21600000*100+'%':ms/21600000*360+'deg')
 $('elapsed').textContent=Math.floor(ms/3600000)+'h '+pad(Math.floor(ms/60000)%60)+'m focused'
}
function timer(){
const t=nowDay(),full=data(t).ms>=21600000,active=!!s.running
return `<section class="panel timer ${active?'ticking':''}"><div class="heading"><h2>${ico('timer')} Focus timer</h2><button class="widget" onclick="openMini()" title="Pop out Mochi’s focus timer" aria-label="Pop out cat timer"><span aria-hidden="true">🐱</span> Pop out ${ico('box')}</button></div>
${petPanel(active,full)}<div id="ring"><i class="orbit"></i><div><small>${full?'GOAL MET':active?'FOCUSING':day!==t?'DAY '+t:'REMAINING'}</small><strong id="digits"></strong><span id="elapsed"></span></div></div>
<div class="controls"><button class="primary" onclick="if(!s.running&&localStorage.getItem('mochi.float')!=='off')openMini();sync('${active?'pause':'start'}',{day:${t}})" ${full||s.today>90?'disabled':''}>${ico(active?'pause':'play')} ${s.today>90?'Plan ended':full?'Day complete':active?'Pause timer':data(t).ms?'Resume timer':'Start timer'}</button><button aria-label="Reset today’s timer" title="Reset today’s timer" onclick="if(confirm('Clear today’s focus time? Your tasks and notes will stay.')) sync('reset',{day:${t}})">${ico('reset')}</button></div>
${playroom()}<label class="followCat"><input type="checkbox" ${localStorage.getItem("mochi.float")!=="off"?"checked":""} onchange="localStorage.setItem('mochi.float',this.checked?'on':'off')"> Float Mochi when I start</label><p class="hint">${!s.start?'Starting the timer begins your 90 days.':day!==t?'Timer tracks day '+t+' only.':'Pause for breaks. New day at midnight.'}</p></section>`
}
function stamp(t){
 return (t>=3600?Math.floor(t/3600)+':':'')+pad(Math.floor(t/60)%60)+':'+pad(t%60)
}
function segment(id,t){
 const video=clips[id],[end,chapter,capped]=video.cuts[t]
 return {end,chapter,capped,title:video.name,range:stamp(t)+'–'+stamp(end),
  watch:'https://www.youtube.com/watch?v='+id+'&t='+t+'s',
  embed:'https://www.youtube.com/embed/'+id+'?start='+t+'&end='+end+'&autoplay=1&rel=0&playsinline=1'}
}
function playClip(event,id,start){
 if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
 event.preventDefault()
 const {end,chapter,capped,title,range,watch,embed}=segment(id,start)
 const player=document.createElement('dialog')
 player.className='clipDialog'
 player.setAttribute('aria-labelledby','clipname')
 player.innerHTML='<div class="heading"><h2 id="clipname"></h2><button aria-label="Close video" autofocus>×</button></div><div class="clipInfo"></div><iframe title="Lesson video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe><p></p><div class="fallback"></div>'
 player.querySelector('h2').textContent=chapter
 player.querySelector('.clipInfo').textContent=range+'  ·  '+stamp(end-start)+' assigned'+(capped?'  ·  First 20 min of this chapter':'')
 player.querySelector('p').textContent=title
 player.querySelector('.fallback').innerHTML=link(watch,'Open on YouTube')+'<span>If the player is blocked, use YouTube and stop manually at '+stamp(end)+'.</span>'
 player.querySelector('button').onclick=()=>player.close()
 player.addEventListener('close',()=>player.remove(),{once:true})
 document.body.append(player)
 player.showModal()
 player.querySelector('iframe').src=embed
}


function studyLinks(d,i){
 const g=guides[d-1],old=guides[prior(d)-1],weekEnd=d%7===0||d===90
 const review=weekEnd?2111:[286,400,524,765,1866,2227,2453][(d-1)%7]
 const study=['Lt54CX9DmS4',review]
 const [clip,caption,href,caption2]=[
 [g.learn,d>70?'Google mock':'Lesson',d>70?library.i[1]:g.notes,d>70?'Interview guide':d<=14?'Read guide':'Study notes'],
 [g.walk,g.alt?'Solution':'Example',g.practice,g.alt?'LeetCode':d===90?'Choose problem':'Reference'],
 [g.build,d>=16&&d<=70?'Walkthrough':'Example',g.lab,d<71?'Reference':'Further reading'],
 [g.foundation,'Watch',g.ref,'Read guide'],
 [old.walk,'After retry',old.practice,old.alt?'Retry problem':'Review notes'],
 [study,weekEnd?'Weekly review':'Study method',g.notes,'Topic recap']
 ][i]
 function video([id,t],name){
 const {watch,chapter,range}=segment(id,t)
 return '<a class="video" href="'+watch.replace('&','&amp;')+'" target="_blank" rel="noopener noreferrer" onclick="playClip(event, &quot;'+id+'&quot;, '+t+')" title="'+esc(chapter).replaceAll('"','&quot;')+'">'+ico('play')+name+' '+range+'</a>'
 }
 const timed=d===77||d===84
 const main=video(clip,caption),reading=link(href,caption2)
 const oa='https://www.amazon.jobs/content/en/how-we-hire/university/sde-oa'
 if(timed&&i===0)return '<div class="study">'+link(oa,'Amazon assessment guide')+main+'</div>'
 let extras=''
 if(i===0&&g.more!==href&&d<=70)extras+=link(g.more,d<=14?'CS50P notes':'MIT lecture')
 if((i===1||i===4)&&(i===1?g:old).alt){
 const item=i===1?g:old
 const second=i===1?bonus[d]:null
 let questions=reading,answers=main+link(item.alt,'Text + solution')
 if(second){
 questions=timed?link(second.practice,'Q1 · warm-up')+link(g.practice,'Q2 · main'):link(g.practice,'Final question')+link(second.practice,'Backup')+link(library.n[1],'More problems')
 answers=video(g.walk,timed?'Q2 solution':'Final solution')+link(item.alt,'Written solution')+video(second.walk,timed?'Q1 solution':'Backup solution')+link(second.alt,'Second written solution')
 }
 return '<div class="study">'+questions+'<button class="reveal" aria-expanded="false" onclick="const show=this.nextElementSibling.hidden;this.nextElementSibling.hidden=!show;this.setAttribute(\'aria-expanded\',show);this.textContent=show?\'Hide solutions\':\'Show solutions\'">Show solutions</button><div class="answers" hidden>'+answers+'</div></div>'
 }
 if(i===3&&d===1)extras+=link('https://git-scm.com/downloads/win','Get Git')
 for(const [id,t,label] of extraClips[d+'-'+i]||[])extras+=video([id,t],label)
 if(i===3&&d===51)extras+=link('https://refactoring.guru/extract-method','Extract method')
 if(i===3&&[78,79,80,81,82].includes(d))extras+=link('https://www.amazon.jobs/content/en/our-workplace/leadership-principles','Leadership Principles')
 if(i===3&&d===17)extras+=link('https://sqlbolt.com/lesson/select_queries_review','SQL review')
 if(i===5)extras+=video(g.learn,'Replay lesson')
 return '<div class="study">'+([1,4].includes(i)?reading+main:main+reading)+extras+'</div>'
}


function encouragement(w,done){
 const focus=[
 'Write your first programs. Small wins count.',
 'Build something you can explain without notes.',
 'Find the pattern, then explain why it works.',
 'Trace the pointers before you write the loop.',
 'Draw the links. Make every move intentional.',
 'Walk through a tiny tree before solving a big one.',
 'Follow one path, then explain your choices.',
 'Try a choice, undo it and learn from the result.',
 'Start with the smallest case you can solve.',
 'Challenge your idea with a counterexample.',
 'Think aloud. Let the interviewer follow your reasoning.',
 'Turn one mistake from your last mock into a strength.',
 'Trust your practice. Ask questions and test your code.'
 ]
 if(done===6)return 'All six tasks complete. Take a break. You earned it.'
 if(done===5)return 'One task left. Finish with a lesson you can use tomorrow.'
 return focus[w]
}
function targetHero(label,title,copy){
 return '<div class="hero destination">${sky()}<div class="eyebrow"><b>'+label+'</b><span>SDE INTERVIEW PREP</span></div><h1>'+title+'</h1><div class="motto">'+copy+'</div></div>'
}
function companies(){
 return '<div class="companies"><section class="panel sources"><h2>Google</h2><p>Talk through your solution, test edge cases and explain the cost.</p>'+link(library.v[1],'Engineer mock interview')+link('https://services.google.com/fh/files/misc/general_virtual_interviews_candidate_resource.pdf','Virtual interview guide')+'</section><section class="panel sources"><h2>Amazon</h2><p>Practice timed coding and prepare stories about decisions you made.</p>'+link('https://www.amazon.jobs/content/en/how-we-hire/university/sde-oa','SDE assessment prep')+link('https://www.amazon.jobs/content/en/our-workplace/leadership-principles','Leadership Principles')+'</section></div>'
}
function daily(){
let w=week(day),done=count(day)
return `<div class="hero">${sky()}<div class="eyebrow"><b>DAY ${pad(day)} / 90</b><span>WEEK ${w+1} &nbsp;·&nbsp; ${weeks[w].toUpperCase()}</span></div><h1>${plan[day-1][0]}</h1><div class="motto">${encouragement(w,done)}</div><div class="meta">${ico('clock')} 6 hours <i></i>${ico('list')} 6 tasks <i></i>${ico('goal')} ${day<15?'Beginner':day<71?'Core skills':'Interview prep'}</div>
<div class="arrows">${day!==nowDay()?'<button onclick="change(nowDay())">Today</button>':''}<button aria-label="Previous day" ${day===1?'disabled':''} onclick="change(day-1)">${ico('left')}</button><button aria-label="Next day" ${day===90?'disabled':''} onclick="change(day+1)">${ico('right')}</button></div></div>
<div class="columns ${solo?"solo":""}"><section class="panel tasks ${s.running?'inSession':''}"><div class="heading"><h2>${ico('list')} ${day===nowDay()?'Today’s tasks':'Day '+day+' tasks'}</h2><small>${done} / 6 done</small><button class="soloBtn" aria-pressed="${solo}" onclick="isolateTask()">${ico(solo?'list':'goal')}${solo?'All tasks':'Focus mode'}</button></div><div class="bar"><div style="width:${done/6*100}%"></div></div>
${tasks(day).map(([title,desc],i)=>`<article style="--order:${i}" data-index="${i}" data-current="${i===tasks(day).findIndex((_,j)=>!data(day).done[j])}" class="${data(day).done[i]?'done':''}"><div class="row"><button class="tick" role="checkbox" aria-label="Complete task ${i+1}" aria-checked="${!!data(day).done[i]}" onclick="sync('check',{task:${i},value:${!data(day).done[i]}})">${data(day).done[i]?ico('check'):''}</button><button class="details" aria-expanded="${opened===i}" onclick="opened=opened===${i}? -1:${i};render()"><span><strong>${title}</strong><span class="sub"><b class="tag t${i}">${labels[i]}</b>${ico('clock')}${mins[i]} min</span></span>${ico('down')}</button></div>${studyLinks(day,i)}${opened===i?'<div class="desc">'+desc+'</div>':''}</article>`).join('')}</section>
<aside>${timer()}<section class="panel notes"><div class="heading"><h2>${ico('notes')} Interview journal</h2><small id="saved">${data(day).note?'Saved':''}</small></div><textarea maxlength="8000" id="note" aria-label="Daily notes" placeholder="What can you explain better today?" oninput="saveNote(this.value)">${esc(data(day).note)}</textarea></section>${coaching(day)}</aside></div>`
}
let draft={},delay={}
function saveNote(value){
 const d=day;draft[d]=value;$('saved').innerText='Saving…'
 clearTimeout(delay[d]);delay[d]=setTimeout(()=>flush(d),400)
}
function flush(d){if(draft[d]!==undefined){clearTimeout(delay[d]);sync('note',{day:+d,value:draft[d]});delete draft[d]}}
window.addEventListener('pagehide',()=>Object.keys(draft).forEach(flush))
function deadline(){
 if(!s.start)return '90 days · Starts with your first timer session'
 const end=new Date(s.start+'T12:00:00')
 end.setDate(end.getDate()+89)
 return Math.max(0,91-s.today)+' days left including today · Ends '+end.toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'})
}
function roadmap(){
return `${targetHero('90 DAYS','Your path to SDE','Build the basics. Solve problems. Practice the interview.')}<p>540 hours · Python to entry-level SDE interviews · ${s.start?'Started '+s.start:'Starts with your first timer session'}</p><p>Open a week to choose a day. Try each problem before the solution. On review days, repeat skills you cannot explain yet.</p>`+weeks.map((w,k)=>`<details id="week${k}" ${k===week(nowDay())?'open':''}><summary>Week ${k+1} &nbsp; · &nbsp; ${w}<span class="weekscore">${plan.slice(k*7,k*7+7).filter((_,i)=>count(k*7+i+1)===6).length} / ${Math.min(7,90-k*7)} days</span></summary>${plan.slice(k*7,k*7+7).map(([title],i)=>{let d=k*7+i+1;return `<button class="route ${d===nowDay()?'current':''}" onclick="change(${d})"><small>Day ${pad(d)}</small>${title}<span>${count(d)===6?'✓':count(d)+'/6'}</span></button>`}).join('')}</details>`).join('')
}
function resources(){return `${targetHero('RESOURCES','Interview library','Learn from engineers and practice with company guides.')}${companies()}<section class="panel sources"><h2>Practice and applications</h2>${shelf.map(([n,u])=>link(u,n)).join("")}</section><p>Select a time range in Today to play the assigned segment. The external YouTube link starts at the same point and requires a manual stop. Use this library for complete courses and extra practice. MIT lectures are optional extensions.</p>`+[['Start here','epmg'],['Algorithms & math','xanu'],['Projects & system design','qdfs'],['Interview practice','ivr']].map(([title,keys])=>'<section class="panel sources"><h2>'+title+'</h2>'+[...keys].map(key=>link(library[key][1],library[key][0])).join('')+'</section>').join('')+'<p>Reddit reflects individual experiences. Mock timing and scores are practice targets. Interview formats vary by role.</p>'}
function render(){
 if(mini){document.title='Mochi · Focus timer';document.body.classList.add('mini');$('root').innerHTML=catTimer();clock();return}
 const total=plan.reduce((a,_,i)=>a+count(i+1),0),pct=Math.floor(total/540*100)
 document.body.classList.toggle('studying',!!s.running)
 if(solo){
 opened=tasks(day).findIndex((_,i)=>!data(day).done[i])
 if(opened<0)solo=false
 }
 const focus=document.activeElement?.id==='note',pos=$('note')?.selectionStart,end=$('note')?.selectionEnd
 const expanded=[...document.querySelectorAll('details[open]')].map(el=>el.id),old=!!$('week0')
 $('root').innerHTML=`<header><div class="wrap"><div class="brand">${ico('logo')}Summit<span class="sde">SDE</span></div><nav>${['Today','Roadmap','Resources'].map((t,i)=>`<button class="${view===t?'active':''}" onclick="nav('${t}')">${ico(['day','map','book'][i])}${t}</button>`).join('')}</nav><div class="progress"><span>Level ${1+Math.floor(total/6)} · ${total*10} XP <b>${pct}%</b></span><div class="bar"><div style="width:${total/5.4}%"></div></div></div></div></header><main class="wrap">${view==='Today'?daily():view==='Roadmap'?roadmap():resources()}${view!=="Today"?'<button class="sidePet pet" title="Bring Mochi along" onclick="openMini()">'+mochi()+'</button>':""}<footer>Summit &nbsp; · &nbsp; Independent SDE interview prep &nbsp; · &nbsp; Saved locally</footer></main>`
 if(solo)document.querySelectorAll('article').forEach(el=>el.hidden=Number(el.dataset.index)!==opened)
 listVoices()
 if(old)document.querySelectorAll('details').forEach(el=>el.open=expanded.includes(el.id))
 if($('note')&&draft[day]!==undefined)$('note').value=draft[day]
 if(focus&&$('note')){$('note').focus({preventScroll:true});$('note').setSelectionRange(pos,end)}
 if($('ring')&&s.start){
 const h=document.querySelector('.hint')
 h.textContent=(day!==nowDay()?'Timer tracks day '+nowDay()+' only. ':'')+deadline()
 }
 if($('week0'))document.querySelector('main p').textContent='540 hours · '+deadline()
 clock()
}



const tests=[
'Write a menu from scratch. Add three durations, total them and quit. Handle an empty list.',
'Save sessions as JSON and reload them. Test a missing file, invalid minutes and a normal round trip.',
'Count topics in one pass. Explain dictionary lookup cost. Join two SQL tables and verify totals manually.',
'Find the first value ≥ k in a sorted list with duplicates. Test an absent target. Explain a SQLite query plan.',
'Reverse a linked list. Test zero and one node. Show how concurrent updates can lose data.',
'Print each tree level separately. Trace the queue. Show a local JSON response backed by SQLite.',
'Choose BFS or Dijkstra for routes with different costs. Test a malformed POST and a valid one.',
'Generate unique subsets of [1,1,2]. Explain duplicate handling. Run your API from a clean checkout using only its README.',
'Solve a minimum-cost grid path two ways. Draw the cache invalidation path for a new session.',
'Solve an unlabeled problem. Demo the API, tests, index and one failure recovery.',
'Run an unseen round with a peer. Record hints. Prepare a one-page résumé and two stories about project decisions.',
'Complete a timed pair without hints. Recode the weaker answer tomorrow. Match project evidence to three job descriptions.',
'Run a full mock with another person. Defend a design trade-off, demo the project and tell a specific story about fixing a bug.'
]
const shelf=[
['Python data structures','https://docs.python.org/3/tutorial/datastructures.html'],
['SQLite query plans','https://www.sqlite.org/eqp.html'],
['Operating Systems · Three Easy Pieces','https://pages.cs.wisc.edu/~remzi/OSTEP/'],
['MDN · HTTP overview','https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview'],
['Flask · testing APIs','https://flask.palletsprojects.com/en/stable/testing/'],
['MIT · algorithm practice','https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/practice-problems/'],
['CSES · fresh problems','https://cses.fi/problemset/'],
['Microsoft · technical interviews','https://careers.microsoft.com/v2/global/en/technical-interviewing'],
['Amazon · SDE topics','https://www.amazon.jobs/content/en-gb/how-we-hire/interview-prep/software-development-topics'],
['Behavioral interview guide','https://www.techinterviewhandbook.org/behavioral-interview/'],
['Google · job search','https://www.google.com/about/careers/applications/jobs/results/'],
['Amazon · jobs','https://www.amazon.jobs/en/search']
]
function further(d){
 const set=[0,1,2,0,0,2,2,2,3,4,6,5,8,8][d-1]
 return d<=14?['CS50P · set '+set,'https://cs50.harvard.edu/python/psets/'+set+'/']:shelf[[0,0,0,1,2,3,4,4,5,8,7,9,6][week(d)]]
}
function marks(d){return JSON.parse(localStorage.getItem('summit.mock.'+d)||'[null,null,null,null]')}
function recent(){
 const a=Array.from({length:20},(_,i)=>marks(i+71)).filter(r=>r.every(Number.isInteger)).slice(-5)
 return a.filter(r=>r[0]===5&&Math.min(...r)>=3&&r.reduce((x,y)=>x+y)>=16).length+' strong rounds in '+a.length+' recent attempts'
}
function rate(i,v){
 const a=marks(day);a[i]=v===''?null:Number(v)
 localStorage.setItem('summit.mock.'+day,JSON.stringify(a))
 $('recent').textContent=recent()
}
function coaching(d){
 const w=week(d),[title,url]=further(d)
 return '<section class="panel sources coaching"><h2>Week '+(w+1)+' · Prove it</h2><p>'+tests[w]+'</p><p>Use the final practice and project blocks this week. Log gaps and retry during Recall tomorrow. Optional study link</p>'+link(url,title)+
 (d>=50?'<p>Twice a week use Review to tailor your résumé to a suitable opening and track follow-ups.</p>'+shelf.slice(10).map(([n,u])=>link(u,n)).join(''):'')+
 (d<=70?'':'<h2>Mock · Day '+d+'</h2><p>Score one unseen 45-minute round. For timed pairs use the weaker attempt. Give 0 for missing, 3 for partial or prompted and 5 for independent and complete.</p>'+
 ['Correct code','Time and space analysis','Clear explanation','Edge cases and tests'].map((name,i)=>'<label>'+name+'<select onchange="rate('+i+',this.value)"><option value="">—</option>'+[0,1,2,3,4,5].map(n=>'<option '+(marks(d)[i]===n?'selected':'')+'>'+n+'</option>').join('')+'</select></label>').join('')+
 '<p id="recent">'+recent()+'</p><p>Aim for 4 strong rounds in 5. Strong means 16/20 or better, full correctness and no category below 3. Practice target only. Scores stay in this browser.</p>')+'</section>'
}


let solo=false,petIndex=0
function isolateTask(){
 if(!solo&&count(day)===6){reward('All tasks complete!');return}
 solo=!solo;opened=-1;render()
 document.querySelector('.columns').scrollIntoView({block:'start'})
}
function sky(){
 return '<div class="art"></div><div class="stars"></div><div class="rail"><div class="express">'+('<b></b>'.repeat(5))+'</div></div><div class="meteor"></div><button class="scene" onclick="nightfall(this)">'+(document.body.classList.contains('midnight')?'☀ Sunset':'☾ Night')+'</button><div class="breeze" aria-hidden="true">'+Array.from({length:19},(_,i)=>'<i style="left:'+((i*37)%108)+'%;animation-delay:-'+(i*1.53)+'s;animation-duration:'+(7+i%8)+'s"></i>').join('')+'</div><button class="motion" aria-label="Toggle animations" aria-pressed="'+!document.body.classList.contains('still')+'" onclick="toggleMotion(this)">'+(document.body.classList.contains('still')?'▶ Motion':'Ⅱ Motion')+'</button>'
}
function nightfall(btn){
 const night=document.body.classList.toggle('midnight')
 localStorage.setItem('summit.night',night?'1':'0')
 btn.textContent=night?'☀ Sunset':'☾ Night'
}
function toggleMotion(btn){
 const off=document.body.classList.toggle('still')
 btn.textContent=off?'▶ Motion':'Ⅱ Motion'
 btn.setAttribute('aria-pressed',!off)
 localStorage.setItem('summit.still',off?'1':'0')
}

function reward(msg){
 document.querySelector('.reward')?.remove()
 const toast=document.createElement('div')
 toast.className='reward';toast.role='status';toast.textContent='✦  '+msg
 document.body.append(toast)
 if(!document.body.classList.contains('still')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
 for(let i=0;i<24;i++){
 const p=document.createElement('i');toast.append(p)
 let angle=i*Math.PI/12
 p.animate([{transform:'translate(0,0)'},{transform:'translate('+Math.cos(angle)*150+'px,'+Math.sin(angle)*95+'px) rotate(300deg)',opacity:0}],{duration:850,easing:'ease-out',fill:'forwards'})
 }
 setTimeout(()=>toast.remove(),2100)
}
if(typeof document!=='undefined'&&document.body)document.body.classList.toggle('still',localStorage.getItem('summit.still')==='1')
document.body.classList.toggle('midnight',localStorage.getItem('summit.night')==='1')

const tricks=[
 ['♡','Pet','Prrrr. Okay, one more scratch.','hopCat'],
 ['🐟','Feed','Salmon! I saved you the tiny bit.','munch'],
 ['🧶','Fetch','Got it! Again, again!','chase'],
 ['🎵','Dance','One, two, paws in the air!','danceCat'],
 ['🫧','Bath','I am ninety percent fluff!','shakeCat'],
 ['💤','Nap','Wake me after this loop…','doze'],
 ['📚','Read','I found a bug on page three.','studyCat'],
 ['🕹️','Hunt','Catch the mouse before I do!','chase'],
 ['🌸','Stretch','Roll your shoulders with me.','stretchCat'],
 ['✨','Magic','Abracatdabra!','magicCat'],
 ['🥁','Drums','Tap tap. Your turn, keyboard!','munch'],
 ['🍵','Tea','Take a sip of water with me.','studyCat'],
 ['🎲','Surprise','Guess what I learned!','danceCat']
]
let voiceOn=localStorage.getItem('mochi.voice')==='1',petReset,awayAt=0,lastFocus=null,petMessage='',petMood='',idleStep=0
const affection=()=>Number(localStorage.getItem('mochi.hearts'))||0
const accessories=['','🎀','👑','🎧','🌻','🎓','🍊','🦋']
function petPanel(active,full){
 return '<div class="petTalk"><button class="sound" aria-pressed="'+voiceOn+'" onclick="voiceSwitch(this)" title="Speak on tab changes and pet interactions">'+(voiceOn?'🔊 Voice on':'🔇 Voice off')+'</button><span id="chat" role="status">'+(petMessage||(full?'Six hours! You did it, my love!':active?'I’m keeping my eyes on you.':'Tap my nose to say hi!'))+'</span></div><div class="buddy awake"><button class="pet" aria-label="Pet Mochi" onclick="activity(0)">'+mochi()+'<i class="hat">'+accessories[Number(localStorage.getItem('mochi.hat'))||0]+'</i><i class="prop"></i></button></div>'
}
function playroom(){
 return voiceControls()+customSpeech()+soundButtons()+'<div class="petTools"><button onclick="toggleToys(this)" aria-expanded="false">🐾 Play with Mochi</button><button onclick="dress()" title="Cycle through accessories">Dress up</button><span id="bond">♥ '+affection()+'</span></div><div id="toys" hidden>'+tricks.map(([icon,name],i)=>'<button onclick="activity('+i+')"><b>'+icon+'</b>'+name+'</button>').join('')+'</div><div id="hunt" hidden></div>'
}
function toggleToys(b){$('toys').hidden=!$('toys').hidden;b.setAttribute('aria-expanded',!$('toys').hidden)}
function dress(){
 const n=((Number(localStorage.getItem('mochi.hat'))||0)+1)%accessories.length
 localStorage.setItem('mochi.hat',n);document.querySelector('.hat').textContent=accessories[n]
 react('danceCat',n?'How do I look?':'Back to fluffy ears!',1800)
}
function voiceSwitch(btn){
 
 voiceOn=!voiceOn;localStorage.setItem('mochi.voice',voiceOn?'1':'0')
 btn.textContent=voiceOn?'🔊 Voice on':'🔇 Voice off';btn.setAttribute('aria-pressed',voiceOn)
 if(voiceOn)speak('Yay! It’s Mochi! Let’s study together!');else stopSpeaking()
}
function englishVoices(){
 const list=(window.speechSynthesis?.getVoices?.()||[]).filter(v=>/^en([-_]|$)/i.test(v.lang))
 const rank=v=>{const n=['aria','jenny','sonia','zira','samantha','karen','moira','female','susan','hazel'].findIndex(k=>v.name.toLowerCase().includes(k));return n<0?99:n}
 return list.sort((a,b)=>rank(a)-rank(b))
}
function voiceControls(){
 return '<div class="voiceSettings"><select id="mochiVoice" aria-label="Mochi voice" onchange="localStorage.setItem(&quot;mochi.speaker.v4&quot;,this.value);previewVoice()"><option value="">Mochi · Trained English</option><option value="anime">Mochi · Anime + meows</option><option value="blend">Mochi · English + meows</option><option value="sweet">Mochi · Sweet (neural)</option><option value="nya">Mochi · Meows only</option></select><button onclick="previewVoice()">♫ Preview</button></div>'
}
function listVoices(){
 const menu=$('mochiVoice')
 if(!menu?.options)return
 menu.length=5
 for(const v of englishVoices())menu.add(new Option(v.name,v.voiceURI))
 menu.value=localStorage.getItem('mochi.speaker.v4')||''
 if(menu.selectedIndex<0)menu.selectedIndex=0
}
function customSpeech(){
 return '<div class="sayBox"><input id="sayText" aria-label="English sentence for Mochi" maxlength="150" placeholder="Teach Mochi a sentence…" oninput="sayDraft=this.value" value="'+esc(sayDraft).replaceAll('"','&quot;')+'"><button onclick="sayIt(this)">Say it</button><small role="status" id="sayStatus"></small></div>'
}
let sayDraft='',lastURL
async function sayIt(btn){
 const field=$('sayText'),status=$('sayStatus'),text=field.value.trim()
 if(!/[a-z]/i.test(text)){status.textContent='Enter a sentence in English first.';field.focus();return}
 btn.disabled=true;status.textContent='Generating locally… This may take a moment.'
 try{
 const res=await fetch('/say',{method:'POST',headers:{'Content-Type':'text/plain'},body:text})
 if(!res.ok)throw Error(res.status===429?'Mochi is already speaking. Try again shortly.':'Could not generate speech. Check the local voice service.')
 const audio=new Audio()
 stopSpeaking()
 if(lastURL)URL.revokeObjectURL(lastURL)
 lastURL=URL.createObjectURL(await res.blob())
 audio.src=lastURL;audio.volume=.74;spoken=audio
 status.innerHTML='<button onclick="replayLine()">Replay</button>'
 audio.onplaying=()=>document.body.classList.add('talking')
 audio.onended=()=>{if(spoken===audio)stopSpeaking()}
 try{await audio.play()}catch{status.prepend('Tap Replay to listen. ')}
 }catch(e){status.textContent=e.message}
 finally{btn.disabled=false}
}
function replayLine(){
 if(!lastURL)return
 stopSpeaking();spoken=new Audio(lastURL);spoken.volume=.74
 spoken.onended=()=>document.body.classList.remove('talking')
 spoken.onplaying=()=>document.body.classList.add('talking')
 spoken.play()
}
function soundButtons(){
 return '<div class="soundToys"><button onclick="samplePet(false)">🐾 Meow</button><button onclick="samplePet(true)">🌸 Japanese</button></div>'
}
const JP=['Arigatō gozaimasu! · Thank you!','Onii-chan! · Big brother!','Ohayō gozaimasu! · Good morning!','Kanpai! · Cheers!','Dō shita no? · What’s wrong?','Sumimasen · Excuse me','Baka! · You silly!','Ii desu yo! · Sure!','Dō shitan desu ka? · What happened?','Dōzo · Here you go!','Onee-sama! · Big sister!','Suki deshita · I liked you','Suki da yo! · I like you!','Are? · Huh?','Hee hee!']
const catSounds=[30,33,38,31,36,34,32,35,37],jpSounds=[54,40,43,53,47,42,44,46,49,45,48,41,50,51,52]
let catAt=0,jpAt=0
function samplePet(japanese){
 const id=japanese?jpSounds[jpAt++%15]:catSounds[catAt++%9]
 react(id===46?'angry':id===37?'doze':'danceCat',japanese?JP[id-40]:id===33?'Nya, nya!':'Meow! ♡',3000,false,'♡')
 playMochi([id])
}
function previewVoice(){
 const line='Hi, Piyush! It’s me, Mochi! Ready for a little study date?'
 const pick=localStorage.getItem('mochi.speaker.v4')||'';react('hopCat',pick==='nya'?'Nyaa!':pick==='anime'?'Nyaa! Hee hee! ♡':line,4800,false,'♡')
 speak(line,true)
}
const recordings={"Hi, Piyush! It’s me, Mochi! Ready for a little study date?":0,"Yay! It’s Mochi! Let’s study together!":1,"Focus time! Let’s go!":2,"Six hours! You did it, my love!":3,"Break time. Stretch your paws.":4,"One down! High paw!":5,"All six! You did it!":6,"Hey! Paws off that tab! Focus time!":7,"Excuse me! Your timer is still running!":8,"I saw that! Back to the mission!":9,"Focus!":10,"You caught all three! Back to work.":11,"Prrrr. Okay, one more scratch.":12,"Salmon! I saved you the tiny bit.":13,"Got it! Again, again!":14,"One, two, paws in the air!":15,"I am ninety percent fluff!":16,"Wake me after this loop…":17,"I found a bug on page three.":18,"Catch the mouse before I do!":19,"Roll your shoulders with me.":20,"Abracatdabra!":21,"Tap tap. Your turn, keyboard!":22,"Take a sip of water with me.":23,"Guess what I learned!":24}
let spoken=null
function stopSpeaking(){
 if(spoken){spoken.onended=null;spoken.pause();spoken=null}
 window.speechSynthesis?.cancel()
 document.body.classList.remove('talking')
}
const sampleRates=[1.053,1.085,1.12]
function playMochi(ids,rate=1,fallback){
 stopSpeaking()
 const audio=spoken=new Audio()
 audio.volume=.74
 audio.onplaying=()=>{if(spoken===audio)document.body.classList.add('talking')}
 function next(){
  if(spoken!==audio)return
  if(!ids.length){spoken=null;document.body.classList.remove('talking');return}
  const n=ids.shift()
  audio.src='/mochi/'+n+'.wav'
  audio.preservesPitch=false
  audio.playbackRate=n<25?rate:1
  audio.play().catch(()=>{
   if(spoken!==audio)return
   spoken=null;document.body.classList.remove('talking')
   if(fallback)fallback()
   else if($('chat'))$('chat').textContent='Tap Preview to enable sound.'
  })
 }
 audio.onended=next;next()
}
function speak(line,preview=false){
 if(!voiceOn&&!preview)return
 const id=recordings[line],mode=localStorage.getItem('mochi.speaker.v4')||''
 if(typeof Audio==='undefined'||id===undefined||!['','anime','blend','sweet','nya'].includes(mode))return systemSpeech(line,preview)
 const meows=[30,33,32,38,34,36,33,36,34,32,36,38,31,33,32,33,34,37,35,36,31,38,33,35,30]
 const replies=[[30,54],[33],[32],[52,38],[35],[40],[43],[46],[44],[48],[36],[54],[31],[40],[38],[43],[53],[37],[35],[36],[31],[54],[33],[49],[32]]
 if(id===1&&new Date().getHours()<12)replies[1]=[42]
 if(id===12)replies[12]=[catSounds[catAt++%9]]
 const seq=!mode?[60+id]:mode==='sweet'?[id]:mode==='nya'?[id===12?replies[12][0]:meows[id]]:mode==='blend'?[id,meows[id]]:replies[id]
 const group=[4,8,17,20,23].includes(id)?0:[2,5,6,11,14,15,21].includes(id)?2:1
 playMochi(seq,mode==='blend'?sampleRates[group]:1,()=>systemSpeech(line,preview))
}
function systemSpeech(line,preview=false){
 stopSpeaking()
 if(!voiceOn&&!preview)return
 if(!window.speechSynthesis){if($('chat'))$('chat').textContent='Speech unavailable. Try Chrome or Edge.';return}
 speechSynthesis.cancel()
 const voices=englishVoices()
 const v=voices.find(item=>item.voiceURI===localStorage.getItem('mochi.speaker.v4'))||voices[0]
 const u=new SpeechSynthesisUtterance(line)
 if(v)u.voice=v
 u.lang=v?.lang||'en-US'
 u.pitch=1.22;u.rate=.93;u.volume=.58
 u.onstart=()=>document.body.classList.add('talking')
 u.onend=()=>document.body.classList.remove('talking')
 u.onerror=e=>{
  u.onend()
  if($('chat')&&!['canceled','interrupted'].includes(e.error))$('chat').textContent='Try another voice or press Preview again.'
 }
 speechSynthesis.speak(u)
}
window.speechSynthesis?.addEventListener?.('voiceschanged',listVoices)
englishVoices()
function react(mood,line,duration=3600,sound=false,prop=''){
 clearTimeout(petReset);petMood=mood;petMessage=line
 const body=document.body
 body.dataset.mood='';void body.offsetWidth;body.dataset.mood=mood
 if($('chat'))$('chat').textContent=line
 const item=document.querySelector('.prop');if(item)item.textContent=prop
 if(sound)speak(line)
 if(duration)petReset=setTimeout(()=>{
  petMessage='';petMood='';body.dataset.mood=''
  if($('chat'))$('chat').textContent=s?.running?'One small step at a time.':'Ready when you are!'
  if(item)item.textContent=''
 },duration)
}
function bond(){
 const n=affection()+1;localStorage.setItem('mochi.hearts',n)
 if($('bond'))$('bond').textContent='♥ '+n
}
function activity(i,quiet=false){
 if(i===12)i=Math.floor(Math.random()*12)
 const [icon,name,line,mood]=tricks[i]
 if(!quiet)bond()
 if(mini&&localStorage.getItem('mochi.away')&&s?.running){react('angry','Focus!',0,true);return}
 react(mood,line,i===5?9500:3400,!quiet,icon)
 const cat=document.querySelector('.pet')
 if(cat){cat.classList.remove('purr');void cat.offsetWidth;if(i===0)cat.classList.add('purr')}
 if(i===7&&$('hunt'))huntMouse()
}
let huntEnd
function huntMouse(){
 const field=$('hunt');field.hidden=false;let hits=0
 field.innerHTML='<button aria-label="Catch the mouse">🐭</button><small>0 / 3</small>'
 const mouse=field.firstChild
 function jump(){mouse.style.left=(4+Math.random()*75)+'%';mouse.style.top=Math.random()*42+'%'}
 jump();clearTimeout(huntEnd)
 huntEnd=setTimeout(()=>{field.hidden=true},15000)
 mouse.onclick=()=>{field.lastChild.textContent=++hits+' / 3';jump();if(hits===3){
 clearTimeout(huntEnd);field.hidden=true;bond();react('danceCat','You caught all three! Back to work.',4000,true,'🏆')
 }}
}
function petUpdate(action,extra){
 const active=!!s.running
 if(lastFocus!==null&&active!==lastFocus){
  awayAt=0
  if(!mini)localStorage.removeItem('mochi.away')
  react(active?'studyCat':'stretchCat',active?'Focus time! Let’s go!':data(nowDay()).ms>=21600000?'Six hours! You did it, my love!':'Break time. Stretch your paws.',3600,!mini,active?'💻':'🌸')
 }
 lastFocus=active
 if(action==='check'&&extra.value&&!mini){
  bond();react('danceCat',count(day)===6?'All six! You did it!':'One down! High paw!',3300,true,'⭐')
  document.querySelector('article[data-index="'+extra.task+'"]')?.classList.add('cleared')
 }
 if(!mini&&active&&document.hidden)leftPlanner()
 if(!mini&&!document.hidden&&localStorage.getItem('mochi.away'))localStorage.removeItem('mochi.away')
 if(mini&&active&&localStorage.getItem('mochi.away'))react('angry','Get back here!',0)
}
function leftPlanner(){
 if(mini||!s?.running||awayAt)return
 awayAt=Date.now();localStorage.setItem('mochi.away',String(awayAt))
 const lines=['Hey! Paws off that tab! Focus time!','Excuse me! Your timer is still running!','I saw that! Back to the mission!']
 react('angry',lines[idleStep++%lines.length],0,true)
}
function backToPlanner(){
 if(mini||document.hidden||!awayAt)return
 const secs=Math.floor((Date.now()-awayAt)/1000);awayAt=0;localStorage.removeItem('mochi.away')
 if(s?.running)react('angry','Hey! '+(secs>59?Math.floor(secs/60)+' min':secs+'s')+' away. Back to the mission!',4200)
}
if(typeof document.addEventListener==='function'){
 document.addEventListener('pointermove',e=>{
  if(document.body.classList.contains('still')||matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const cat=document.querySelector('.mochi');if(!cat)return
  const box=cat.getBoundingClientRect(),x=e.clientX-box.left-box.width/2,y=e.clientY-box.top-box.height/2
  const len=Math.max(65,Math.hypot(x,y))
  cat.querySelector('.gaze').setAttribute('transform','translate('+x*8/len+' '+y*5/len+')')
 })
 document.addEventListener('visibilitychange',()=>document.hidden?leftPlanner():backToPlanner())
 window.addEventListener('focus',backToPlanner)
 window.addEventListener('storage',e=>{
  if(e.key==='mochi.away'&&mini&&s?.running)react(e.newValue?'angry':'hopCat',e.newValue?'Focus!':'Welcome back!',e.newValue?0:2000)
  if(e.key==='mochi.voice')voiceOn=e.newValue==='1'
  if(e.key==='mochi.hearts'&&$('bond'))$('bond').textContent='♥ '+affection()
 })
 setInterval(()=>{
  if(!document.hidden&&!awayAt&&!petMood&&$('chat')&&!document.body.classList.contains('still')){
   const pool=s?.running?[6,11,8,6]:[2,3,5,9,10,1]
   activity(pool[Math.floor(Math.random()*pool.length)],true)
  }
 },45000)
}
sync();setInterval(clock,250);setInterval(()=>sync(),2500)


