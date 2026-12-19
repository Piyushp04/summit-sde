import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import {KokoroTTS} from 'kokoro-js'
import {env} from '@huggingface/transformers'
env.allowRemoteModels=true
const text=fs.readFileSync(0,'utf8').replace(/\bMochi\b/gi,'Moh-chee').replace(/\bPiyush\b/gi,'Pee-yoosh')
const tts=await KokoroTTS.from_pretrained(fs.existsSync('./model/config.json')?'./model':'onnx-community/Kokoro-82M-v1.0-ONNX',{dtype:'q8',device:'cpu'})
const raw='input-'+process.pid+'.wav',wav='output-'+process.pid+'.wav'
try{
 const audio=await tts.generate(text,{voice:'af_heart',speed:1.02})
 await audio.save(raw)
 execFileSync(process.env.MOCHI_PYTHON || (process.platform==='win32'?'python':'python3'),['convert.py',raw,wav],{windowsHide:true,timeout:45000})
 fs.writeFileSync(1,fs.readFileSync(wav))
}finally{for(const file of [raw,wav])fs.rmSync(file,{force:true})}

