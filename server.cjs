const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
process.chdir(__dirname)
const port=Number(process.env.PLAN_PORT||4317),file=port===4317?'progress.json':'progress-test.json'
let s=fs.existsSync(file)?JSON.parse(fs.readFileSync(file)):{start:null,days:{},running:null,rev:0}
// Ignore a preview timer that was reset before any study was logged.
if(!s.calendarVersion){
 if(!s.running&&Object.values(s.days).every(d=>!d.ms&&!d.done.some(Boolean)))s.start=null
 s.calendarVersion=1
}
const allowedProblems=new Set([2235,2413,1342,2469,709,1929,412,771,1207,1672,1528,1512,13,1603,14,1295,485,1480,724,303,217,219,349,242,383,387,1,167,350,49,290,451,169,409,1365,88,977,905,125,344,680,11,283,42,121,643,122,3,567,424,704,69,74,35,34,875,20,155,844,739,496,853,232,933,225,206,203,83,141,202,142,21,82,2,876,234,104,111,110,226,144,94,100,101,572,102,637,103,98,700,235,215,703,1046,347,692,1971,1791,547,733,463,130,200,1020,684,994,542,207,210,743,787,695,1091,78,90,46,47,39,40,79,131,22,216,208,211,17,93,70,509,1137,746,338,198,740,322,518,62,64,1143,72,213,494,55,45,56,986,435,452,136,191,190,54,48,238,152,53,918,15,18,33,153,209,76,19,138,543,124,133,127,973,205,295,128,525,150,84,199,297,417,802,416,139,57,1851,621,268,23,560,974,143,25,91,300,146,981,236,105,36,75,4])
const dayProblems=[[2235],[2413],[1342],[2469],[709],[1929],[412],[771,1207],[1672],[1528],[1512],[13],[1603],[14],[1295,485],[1480,724,303],[217,219,349],[242,383,387],[1,350,344],[49,290,451],[169,409,1365],[88,977,905],[125,167,680],[11,283,525],[121,643,122],[3,567,424],[704,69,74],[35,34,875],[20,155,844],[496,739,853],[232,933,225],[206,203,83],[141,202,142],[21,82,2],[876,234],[104,111,110],[144,94,226],[100,101,572],[102,637,103],[98,700,235],[215,703,1046],[347,692],[1791,1971,547],[733,463,130],[200,1020,684],[994,542],[207,210],[743,787],[695,1091],[78,90],[46,47],[39,40],[79,131],[22,216],[208,211],[17,93],[509,70,1137],[746,338],[198,740],[322,518],[62,64],[1143,72],[213,494],[55,45],[56,986],[435,452],[191,136,190],[54,48],[238,152],[53,918],[15,18],[33,153],[209,76],[19,138],[543,124],[133,127],[205,973,295],[128,84],[150,42],[199,297],[417,802],[416,139],[57,1851],[268,621,23],[560,974],[143,25],[91,300],[146,981],[236,105],[36,75,4]]
function attendance(n,when){
 const d=s.days[n]
 if(!s.start||!d||Date.parse(when)-Date.parse(s.start)!==(n-1)*86400000)return
 s.attendance??={}
 if(d.ms>=21600000&&d.done.length===6&&d.done.every(Boolean)&&dayProblems[n-1].every(id=>s.solved?.[id]))s.attendance[when]=true
 else delete s.attendance[when]
}
const date=()=>new Date().toLocaleDateString('sv-SE')
const index=()=>s.start?1+Math.round((Date.parse(date())-Date.parse(s.start))/86400000):1
function save(){
 s.rev++
 fs.writeFileSync(file+'.tmp',JSON.stringify(s,null,2))
 fs.renameSync(file+'.tmp',file)
}
function stop(now){
 let r=s.running,d=s.days[r.day]
 d.ms=Math.min(21600000,d.ms+Math.max(0,Math.min(now,r.until)-r.at))
 attendance(r.day,new Date(r.at).toLocaleDateString("sv-SE"))
 s.running=null
}
function expire(){if(s.running&&Date.now()>=s.running.until){stop(Date.now());save()}}
setInterval(expire,1000)
const files={'/':'index.html','/app.js':'app.js','/plan.js':'plan.js','/style.css':'style.css','/ridge.svg':'ridge.svg','/skyline.png':'skyline.png'}
let synthesizing=false
http.createServer(async(req,res)=>{
 const host=req.headers.host
 res.setHeader('Cache-Control','no-store')
 const fail=()=>{res.writeHead(400);res.end('Invalid request')}
 if(!['127.0.0.1:'+port,'localhost:'+port].includes(host))return fail()
 const url=req.url.split('?')[0]
 if(/^\/mochi\/\d{1,2}\.wav$/.test(url)&&req.method==='GET'){
 const file=path.join(__dirname,url.slice(1))
 if(!fs.existsSync(file))return fail()
 res.setHeader('Content-Type','audio/wav')
 return res.end(fs.readFileSync(file))
 }
 if(Object.hasOwn(files,url)&&req.method==='GET'){
 const f=files[url];res.setHeader('Content-Type',({'html':'text/html','js':'text/javascript','css':'text/css','svg':'image/svg+xml','png':'image/png'})[f.split('.')[1]]+'; charset=utf-8');return res.end(fs.readFileSync(f))}
 if(url==='/say'){
 if(req.method!=='POST'||req.headers.origin!=='http://'+host||req.headers['content-type']!=='text/plain')return fail()
 let text=''
 for await(const chunk of req){text+=chunk;if(text.length>180)return fail()}
 if(!/[a-z]/i.test(text))return fail()
 if(synthesizing){res.writeHead(429);return res.end()}
 synthesizing=true
 const job=require('node:child_process').execFile(process.execPath,['say.mjs'],{
 cwd:path.resolve(__dirname,'voicekit'),windowsHide:true,encoding:'buffer',timeout:120000,maxBuffer:5000000
 },(error,bytes)=>{
  synthesizing=false
  if(error||bytes.toString('ascii',0,4)!=='RIFF'){res.writeHead(500);return res.end()}
  res.setHeader('Content-Type','audio/wav');res.end(bytes)
 })
 job.stdin.on('error',()=>{});job.stdin.end(text)
 return
 }
 if(url!='/state')return fail()
 try{
 if(req.method==='POST'){
 if(req.headers.origin!=='http://'+host||req.headers['content-type']!=='application/json')return fail()
 let raw='';for await(const chunk of req){raw+=chunk;if(raw.length>60000)return fail()}
 const {action,day,task,value}=JSON.parse(raw)
 expire()
 if(!Number.isInteger(day)||day<1||day>90)return fail()
 const d=s.days[day]??={done:Array(6).fill(false),ms:0,note:''}
 if(action==='solve'&&allowedProblems.has(task)&&dayProblems[day-1].includes(task)){
 s.solved??={}
 if(value)s.solved[task]=true
 else delete s.solved[task]
 }else if(action==='check'&&Number.isInteger(task)&&task>=0&&task<6)d.done[task]=!!value
 else if(action==='note'&&typeof value==='string')d.note=value.slice(0,8000)
 else if(action==='start'&&!s.running&&day===index()&&d.ms<21600000){
 s.start??=date()
 let at=Date.now(),end=new Date(at);end.setHours(24,0,0,0)
 s.running={day,at,until:Math.min(+end,at+21600000-d.ms)}
 }else if(action==='pause'&&s.running?.day===day)stop(Date.now())
 else if(action==='reset'){if(s.running?.day===day)s.running=null;d.ms=0}
 attendance(day,date())
 save()
 }
 expire()
 res.setHeader('Content-Type','application/json')
 res.end(JSON.stringify({...s,today:index(),date:date()}))
 }catch(e){console.error(e);fail()}
}).listen(port,'127.0.0.1',()=>console.log('Summit at http://127.0.0.1:'+port))

