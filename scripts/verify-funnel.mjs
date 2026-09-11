import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {chrome} from './chrome-pipe.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const preview=path.join(root,'_preview');fs.mkdirSync(preview,{recursive:true});
const pages=['index.html','start/ghl/index.html','start/n8n/index.html','start/elevenlabs/index.html','templates/index.html','templates/ghl-missed-call-textback/index.html','guide/ghl-missed-call-textback/index.html','guide/ghl-review-request/index.html'];
const widths=[360,390,430,1280];
const label=p=>p==='index.html'?'index':p.replace('/index.html','').replaceAll('/','-');
const commands=[];const results=[];
const exe='C:/Program Files/Google/Chrome/Application/chrome.exe';
// Run the requested CLI checks, then apply CDP viewport emulation below.
// Windows Chrome has a minimum native window width and otherwise clips these PNGs.
if(!process.argv.includes('--dom-only'))for(const p of pages)for(const w of widths){
 const out=path.join(preview,`${label(p)}-${w}.png`);
 const args=['--headless=new','--disable-gpu','--no-sandbox','--disable-gpu-sandbox','--hide-scrollbars','--no-first-run','--no-default-browser-check',`--user-data-dir=${path.join(preview,'chrome-profile')}`,`--window-size=${w},2400`,'--virtual-time-budget=2000',`--screenshot=${out}`,pathToFileURL(path.join(root,p)).href];
 commands.push(`& '${exe}' ${args.map(a=>a.includes(' ')?`'${a}'`:a).join(' ')}`);
 const run=spawnSync(exe,args,{windowsHide:true,timeout:25000,encoding:'utf8'});
 assert.equal(run.status,0,`CLI failed ${p} ${w}: ${run.stderr}`);assert(fs.existsSync(out));
 console.log(`CLI ${p} ${w}`);
}
if(commands.length)fs.writeFileSync(path.join(preview,'chrome-commands.ps1'),commands.join('\n')+'\n');
const c=await chrome(root);
const evaluate=expression=>c.eval(expression);
const ready=async()=>{for(let i=0;i<40;i++){if(await evaluate('document.readyState==="complete"'))break;await new Promise(r=>setTimeout(r,50));}await evaluate('document.fonts.ready.then(()=>true)');await evaluate('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true))))');};
const probe=`(()=>{const w=innerWidth;return {viewport:w,scrollWidth:document.documentElement.scrollWidth,bodyWidth:document.body.scrollWidth,fontLoaded:document.fonts.check('800 20px Archivo'),badElements:[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&(r.right>w+1||r.left< -1)&&getComputedStyle(e).position!=='absolute'}).slice(0,8).map(e=>({tag:e.tagName,class:e.className,text:e.textContent.slice(0,70)})),errors:[]}})()`;
try{
 for(const scheme of ['light','dark'])for(const p of pages)for(const w of widths){
  await c.cdp('Emulation.setDeviceMetricsOverride',{width:w,height:2400,deviceScaleFactor:1,mobile:w<700});
  await c.cdp('Emulation.setEmulatedMedia',{features:[{name:'prefers-color-scheme',value:scheme},{name:'prefers-reduced-motion',value:'reduce'}]});
  await c.cdp('Page.navigate',{url:pathToFileURL(path.join(root,p)).href});await ready();
  const data=await evaluate(probe);assert.equal(data.viewport,w);assert(data.scrollWidth<=w,JSON.stringify({p,w,scheme,data}));assert(data.bodyWidth<=w);assert(data.fontLoaded);
  const suffix=scheme==='light'?'':'-dark';const name=`${label(p)}-${w}${suffix}`;
  const shot=await c.cdp('Page.captureScreenshot',{format:'png',clip:{x:0,y:0,width:w,height:2400,scale:1},captureBeyondViewport:true});fs.writeFileSync(path.join(preview,name+'.png'),Buffer.from(shot.data,'base64'));
  // Expanded walkthroughs and below-the-fold content are measured and captured too.
  await evaluate("document.querySelectorAll('details.guide').forEach(d=>d.open=true)");await ready();
  const expanded=await evaluate(probe);assert(expanded.scrollWidth<=w,JSON.stringify({p,w,scheme,expanded}));
  await evaluate("document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager')");await ready();
  const height=await evaluate('document.documentElement.scrollHeight');
  const full=await c.cdp('Page.captureScreenshot',{format:'png',clip:{x:0,y:0,width:w,height,scale:1},captureBeyondViewport:true});fs.writeFileSync(path.join(preview,name+'-full.png'),Buffer.from(full.data,'base64'));
  results.push({page:p,width:w,scheme,...data,expandedScrollWidth:expanded.scrollWidth,height,screenshot:name+'.png',fullScreenshot:name+'-full.png'});
  console.log(`PASS ${p} ${w} ${scheme}: ${data.scrollWidth}; expanded ${expanded.scrollWidth}`);
 }
 // Exercise every template option and both lazy video players.
 await c.cdp('Page.navigate',{url:pathToFileURL(path.join(root,'index.html')).href});await ready();
 const choices=await evaluate(`(()=>{const s=document.getElementById('kit-choice');return [...s.options].map(o=>{s.value=o.value;s.dispatchEvent(new Event('change'));return {slug:s.value,url:document.getElementById('kit-link').href}})})()`);
 for(const t of choices)assert.equal(new URL(t.url).searchParams.get('template_requested'),t.slug);
 await evaluate("document.querySelectorAll('.play').forEach(b=>b.click())");
 const videos=await evaluate("[...document.querySelectorAll('.video iframe')].map(i=>i.src)");
 assert.equal(videos.length,2);assert(videos[0].includes('vHD78hnFU-8'));assert(videos[1].includes('Wp2MyAfUkZk'));
 const exceptions=c.events.filter(e=>e.method==='Runtime.exceptionThrown');assert.equal(exceptions.length,0,JSON.stringify(exceptions));
 const report={checkedAt:new Date().toISOString(),results,choices,videos,exceptions,limitations:['Remote playback and email delivery are not proven by local rendering; no form was submitted.'],maxLocalBytes:0};
 // Check file targets, preservation of original outbound URLs, and size without external embeds.
 const baseline=JSON.parse(fs.readFileSync(path.join(root,'scripts/source-contract.json'),'utf8'));
 for(const p of pages){for(const price of baseline.prices[p]||[])assert(fs.readFileSync(path.join(root,p),'utf8').includes(price),'Changed source price: '+price);const html=fs.readFileSync(path.join(root,p),'utf8');assert(!/[\u2014]|&mdash;/.test(html));
  for(const url of baseline.pages[p].outbound){if(url==='https://link.msgsndr.com/js/form_embed.js')continue;assert(html.includes(url),`Original outbound missing: ${p}: ${url}`);}
  for(const [,href] of html.matchAll(/href="([^\"]+)"/g)){if(/^(https?:|#)/.test(href))continue;const u=new URL(href,pathToFileURL(path.join(root,p)));const dest=fileURLToPath(u);assert(fs.existsSync(dest),`Missing local target ${p}: ${href}`);if(u.hash&&dest.endsWith('.html'))assert(fs.readFileSync(dest,'utf8').includes(`id="${u.hash.slice(1)}"`),`Missing anchor ${href}`);}
  const weight=Buffer.byteLength(html)+fs.statSync(path.join(root,'assets/archivo-latin.woff2')).size+(p==='index.html'?fs.statSync(path.join(root,'assets/garrett.jpg')).size:0);assert(weight<300000);report.maxLocalBytes=Math.max(report.maxLocalBytes,weight);
 }
 fs.writeFileSync(path.join(preview,'verification.json'),JSON.stringify(report,null,2));console.log(`All ${pages.length*widths.length*2} page/width/scheme checks passed; max local page weight ${report.maxLocalBytes} bytes.`);
}finally{await c.close();}
