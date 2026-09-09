import {spawn} from 'node:child_process';
import path from 'node:path';
export async function chrome(root){
 const proc=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--disable-gpu','--no-sandbox','--disable-gpu-sandbox','--hide-scrollbars','--no-first-run','--no-default-browser-check','--remote-debugging-pipe',`--user-data-dir=${path.join(root,'_preview/pipe-profile')}`],{stdio:['ignore','ignore','pipe','pipe','pipe'],windowsHide:true});
 let seq=0,buffer='';const pending=new Map();const events=[];
 proc.stderr.on('data',()=>{});
 proc.stdio[4].on('data',chunk=>{buffer+=chunk;let pos;while((pos=buffer.indexOf('\0'))>=0){const msg=JSON.parse(buffer.slice(0,pos));buffer=buffer.slice(pos+1);if(msg.id&&pending.has(msg.id)){const {resolve,reject,timer}=pending.get(msg.id);clearTimeout(timer);pending.delete(msg.id);msg.error?reject(new Error(JSON.stringify(msg.error))):resolve(msg.result);}else events.push(msg);}});
 const send=(method,params={},sessionId)=>new Promise((resolve,reject)=>{const id=++seq;const timer=setTimeout(()=>{pending.delete(id);reject(new Error('CDP timeout: '+method));},20000);pending.set(id,{resolve,reject,timer});proc.stdio[3].write(JSON.stringify({id,method,params,...(sessionId?{sessionId}:{})})+'\0');});
 await send('Browser.getVersion');
 const {targetId}=await send('Target.createTarget',{url:'about:blank'});
 const {sessionId}=await send('Target.attachToTarget',{targetId,flatten:true});
 const cdp=(method,params={})=>send(method,params,sessionId);
 await cdp('Page.enable');await cdp('Runtime.enable');await cdp('Network.enable');
 return {cdp,events,eval:async expression=>(await cdp('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true})).result.value,close:async()=>{await send('Browser.close').catch(()=>{});proc.kill();}};
}
