const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
process.chdir(__dirname)
const port=Number(process.env.PLAN_PORT||4317),file=port===4317?'progress.json':'../work/test.json'
let s=fs.existsSync(file)?JSON.parse(fs.readFileSync(file)):{start:null,days:{},running:null,rev:0}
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
 s.running=null
}
function expire(){if(s.running&&Date.now()>=s.running.until){stop(Date.now());save()}}
setInterval(expire,1000)
const files={'/':'index.html','/app.js':'app.js','/plan.js':'plan.js','/style.css':'style.css','/ridge.svg':'ridge.svg'}
http.createServer(async(req,res)=>{
 const host=req.headers.host
 res.setHeader('Cache-Control','no-store')
 const fail=()=>{res.writeHead(400);res.end('Invalid request')}
 if(!['127.0.0.1:'+port,'localhost:'+port].includes(host))return fail()
 const url=req.url.split('?')[0]
 if(Object.hasOwn(files,url)&&req.method==='GET'){
 const f=files[url];res.setHeader('Content-Type',({'html':'text/html','js':'text/javascript','css':'text/css','svg':'image/svg+xml'})[f.split('.')[1]]+'; charset=utf-8');return res.end(fs.readFileSync(f))}
 if(url!='/state')return fail()
 try{
 if(req.method==='POST'){
 if(req.headers.origin!=='http://'+host||req.headers['content-type']!=='application/json')return fail()
 let raw='';for await(const chunk of req){raw+=chunk;if(raw.length>60000)return fail()}
 const {action,day,task,value}=JSON.parse(raw)
 expire()
 if(!Number.isInteger(day)||day<1||day>90)return fail()
 const d=s.days[day]??={done:Array(6).fill(false),ms:0,note:''}
 if(action==='check'&&Number.isInteger(task)&&task>=0&&task<6)d.done[task]=!!value
 else if(action==='note'&&typeof value==='string')d.note=value.slice(0,8000)
 else if(action==='start'&&!s.running&&day===index()&&d.ms<21600000){
 s.start??=date()
 let at=Date.now(),end=new Date(at);end.setHours(24,0,0,0)
 s.running={day,at,until:Math.min(+end,at+21600000-d.ms)}
 }else if(action==='pause'&&s.running?.day===day)stop(Date.now())
 else if(action==='reset'){if(s.running?.day===day)s.running=null;d.ms=0}
 save()
 }
 expire()
 res.setHeader('Content-Type','application/json')
 res.end(JSON.stringify({...s,today:index(),date:date()}))
 }catch(e){console.error(e);fail()}
}).listen(port,'127.0.0.1',()=>console.log('Summit at http://127.0.0.1:'+port))
