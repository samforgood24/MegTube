import {newDraft,splitScript,sum,makeVTT} from './engine.js';
import {renderMaster} from './render.js';
const uid=()=>crypto.randomUUID(), $=id=>document.getElementById(id);
export async function mount({user,root,initial,creator,desktop=false,mode='editor'}){
const db=await new Promise((ok,no)=>{const r=indexedDB.open('MegTubeMaxProjects',1);r.onupgradeneeded=()=>r.result.createObjectStore('projects');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const run=(fn,write=false)=>new Promise((ok,no)=>{const t=db.transaction('projects',write?'readwrite':'readonly'),r=fn(t.objectStore('projects'));t.oncomplete=()=>ok(r.result);t.onabort=()=>no(t.error)});
const list=()=>run(s=>s.getAll(IDBKeyRange.bound([user,''],[user,'\uffff'])));
let d,idx=0,pane='Scenes',urls=[],history=[],future=[],status,writing=Promise.resolve(),busy=false;
const fresh=()=>({...newDraft(),id:uid(),title:'Untitled film',format:'landscape',versions:[]});
const snapshot=()=>{const {versions,...rest}=d;return structuredClone(rest)};
function mark(){history.push(snapshot());if(history.length>30)history.shift();future=[]}
function save(){
 d.revision++;d.updated=Date.now();let copy=structuredClone(d);
 status.textContent='Saving…';
 writing=writing.catch(()=>{}).then(()=>run(s=>s.put(copy,[user,copy.id]),true));
 writing.then(()=>{if(d.id===copy.id&&d.revision===copy.revision)status.textContent='Saved locally'}).catch(()=>status.textContent='Save failed · check storage');
 return writing
}
function change(fn){if(busy)return;const before=d.scenes.map(a=>a.text).join(' ');mark();fn();if(before!==d.scenes.map(a=>a.text).join(' '))d.script=d.scenes.map(s=>s.text).join('\n\n');draw();save()}
function version(label){d.versions.push({label,at:new Date().toLocaleString(),data:snapshot()})}
function open(data){d=structuredClone(data);idx=0;history=[];future=[];pane='Scenes';draw()}
const el=(parent,tag,text='',cls='')=>{let a=document.createElement(tag);a.className=cls;a.textContent=text;parent.append(a);return a};
function btn(parent,label,handler,cls=''){let a=el(parent,'button',label,cls);a.type='button';a.onclick=async e=>{try{if(!busy)await handler(e)}catch(err){status.textContent=err.message;alert(err.message)}};return a}
function field(parent,label,value,fn,type='text'){
 const wrap=el(parent,'label',label),a=el(wrap,type==='textarea'?'textarea':'input');if(type!=='textarea')a.type=type;a.value=value??'';a.onchange=()=>fn(type==='number'?Number(a.value):a.value);return a
}
function pick(parent,label,accept,fn,dir=false){const b=btn(parent,label,()=>a.click()),a=el(parent,'input');a.type='file';a.hidden=true;a.accept=accept;if(dir)a.webkitdirectory=true;a.onchange=async()=>{try{if(a.files.length)await fn(dir?[...a.files]:a.files[0])}catch(e){alert(e.message)}}}
function blob(f){let u=URL.createObjectURL(f);urls.push(u);return u}
function media(parent,f,small=false){if(!f)return;let v=el(parent,f.type.startsWith('video')?'video':f.type.startsWith('audio')?'audio':'img');v.src=blob(f);if(v.tagName!=='IMG'){v.controls=!small;v.muted=small||v.tagName==='VIDEO'}return v}
function scene(text='New scene'){return {id:uid(),text,direction:'',duration:5,file:null}}
async function loadOld(json,files=[]){
 const x=json.currentProject||json;if(!Array.isArray(x.scenes))throw Error('Select a Studio checkpoint.');
 const n=fresh();n.title=String(x.title||json.project_title||'Imported project');n.reference=x.youtube_url||'';
 const match=path=>{if(!path)return null;let candidates=files.filter(f=>f.name===String(path).split(/[\\/]/).pop());return candidates.length===1?candidates[0]:null};
 n.scenes=x.scenes.map(a=>({...scene(String(a.narration||a.text||'')),direction:String(a.visual_prompt||a.direction||''),duration:Math.max(1,Math.min(30,Number(a.duration)||5)),file:match(a.visual_path||a.image_path),original:a.visual_path||a.image_path||''}));
 n.script=n.scenes.map(s=>s.text).join('\n\n')||String(x.script||'');n.source=n.scenes.some(s=>s.file||s.original)?'assets':'cards';
 
 n.narration=match(x.masterAudioUrl);n.music=match(x.musicPath);
 if(desktop&&!files.length&&location.protocol==='http:'){
 const localFile=async path=>{
 if(!path)return null;
 try{let r=await fetch('/api/media?path='+encodeURIComponent(path));if(!r.ok)return null;let b=await r.blob();if(!/^(audio|image|video)\//.test(b.type))return null;return new File([b],path.split(/[\\/]/).pop(),{type:b.type})}catch{return null}};
 for(const a of n.scenes)if(a.original)a.file=await localFile(a.original);
 if(x.masterAudioUrl)n.narration=await localFile(new URL(x.masterAudioUrl,location.href).searchParams.get('path'))
 }n.legacy=true;open(n);await save();status.textContent='Imported copy · check visuals and relink audio'
}
function preview(box,s){const frame=el(box,'div','','mxframe');if(s?.file&&d.source==='assets')media(frame,s.file);else el(frame,'h2',s?.text||'Start with a scene');if(d.brand)el(frame,'small',d.brand,'mxbrand');el(box,'p',s?'Scene '+(idx+1)+'   /   '+d.scenes.length+'     ·     '+s.duration+' s     ·     '+sum(d.scenes).toFixed(1)+' s total':'Choose a starting point or add your own media.')}
function draw(){
 urls.forEach(URL.revokeObjectURL);urls=[];root.replaceChildren();root.className='mxstudio';
 const top=el(root,'div','','mxtop');btn(top,'▤  Projects',()=>tab('Projects'));field(top,'',d.title,v=>{mark();d.title=v.trim()||'Untitled film';save()});status=el(top,'small','Local project');
 btn(top,'↶ Undo',()=>{if(history.length){future.push(snapshot());Object.assign(d,history.pop());draw();save()}}).disabled=!history.length;
 btn(top,'↷ Redo',()=>{if(future.length){history.push(snapshot());Object.assign(d,future.pop());draw();save()}}).disabled=!future.length;
 btn(top,'15-Step Creator',async()=>{version('Before 15-Step Creator');await save();creator(d,async updated=>{mark();Object.assign(d,updated);draw();await save()})});
 btn(top,desktop?'Export & auto finish':'Export',()=>tab('Export'),'prime');
 const body=el(root,'div','','mxbody'),rail=el(body,'nav'),left=el(body,'div','','mxleft'),center=el(body,'div','','mxcenter'),right=el(body,'div','','mxright');
 function tab(t){pane=t;draw()}
 for(let [icon,t] of [['✦','Agent'],['▤','Scenes'],['▧','Media'],['✧','Generate'],['◉','Voice'],['♫','Music'],['T','Text'],['◈','Effects'],['◷','Versions'],['◆','Brand'],['◇','Blender']]){let a=btn(rail,'',()=>tab(t),pane===t?'on':'');el(a,'b',icon);el(a,'span',t)}
 idx=Math.max(0,Math.min(idx,d.scenes.length-1));const s=d.scenes[idx];
 el(left,'h3',({Agent:'Versions',title:'New project',url:'Research',import:'Project library'})[pane]||pane);
 if(pane==='Projects'){
 btn(left,'＋ Blank project',()=>{open(fresh());save()});
 list().then(rows=>rows.sort((a,b)=>b.updated-a.updated).forEach(r=>btn(left,r.title+' · '+r.scenes.length,()=>open(r))));
 el(center,'h2','Create a new project');
 for(const [title,t] of [['From a title','title'],['From a YouTube URL','url'],['Import checkpoint','import']])btn(center,title,()=>tab(t));
 el(right,'h3','On this device');el(right,'p','Projects are stored in this browser profile. Keep a separate copy of your source files.');
 }else if(['title','url','import'].includes(pane)){
 el(center,'h2',pane==='title'?'Start with a title':pane==='url'?'YouTube reference':'Open a saved project');
 if(pane==='import'){pick(center,'Choose project folder','',files=>{const c=files.filter(f=>f.name==='project_state.json');if(c.length!==1)throw Error('Choose a single project folder.');return c[0].text().then(t=>loadOld(JSON.parse(t),files))},true);pick(center,'Open checkpoint only','.json',async f=>loadOld(JSON.parse(await f.text())));el(right,'p','Imports a new copy. Relink missing visuals and audio. Originals stay untouched.')}
 else{
 let link=pane==='url'?field(center,'YouTube URL',d.reference||'',()=>{}):null;
 const title=field(center,'Project title','',()=>{}),notes=field(center,'Your narration · one paragraph per scene (optional)','',()=>{},'textarea');
 
 btn(center,'Generate with Windows Studio',async()=>{
 const u=link?new URL(link.value):null;
 if(u&&(u.protocol!=='https:'||!/(^|\\.)(youtube\\.com|youtu\\.be)$/.test(u.hostname)))throw Error('Use a YouTube link');
 if(!u&&!title.value.trim())throw Error('Enter a title');
 if(!confirm('Send this brief to the connected Windows writing provider? Provider charges may apply.'))return;
 const brief={kind:'write',title:title.value.trim(),url:u?.href||'',notes:notes.value};
 busy=true;status.textContent='Preparing scenes…';
 try{
 const post=async(path,data)=>{const r=await fetch('/api/'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});const json=await r.json();if(r.status===422&&/configure a script provider/i.test(json.error||''))throw Error('Title-only generation needs a writing provider. Open Windows Studio → Preferences to configure one. Your title is still here.');if(!r.ok)throw Error(json.error||'Studio connection failed');return json};
 let result;
 if(desktop){const info=u?await post('scrape_youtube',{url:u.href,script_first:true}):{};
 result=await post('rewrite_script',{title:brief.title||info.title,transcript:info.transcript||'',duration:30,source_url:brief.url,unique_angle:brief.notes})}
 else result=await companion(brief);
 if(!result.scenes?.length)throw Error(result.error||'No scenes returned.');
 const n=fresh();n.title=brief.title||result.metadata?.title||'Generated story';n.reference=brief.url;n.scenes=result.scenes.map(a=>({...scene(a.narration),direction:a.visual_prompt||a.narration,duration:Number(a.duration)||5}));n.script=n.scenes.map(a=>a.text).join('\n\n');open(n);await save();tab('Export');busy=false;if(sum(n.scenes)<=90&&n.scenes.length<=18)root.querySelector('.mxright .prime')?.click()
 }finally{busy=false}
 });
 btn(center,'Build storyboard',()=>{const n=fresh();if(link){let u=new URL(link.value);if(u.protocol!=='https:'||!/(^|\.)(youtube\.com|youtu\.be)$/.test(u.hostname))throw Error('Enter a YouTube link');n.reference=u.href}
 n.title=title.value.trim()||'Video brief';if(!link&&!title.value.trim())throw Error('Enter a title');
 n.script=notes.value.trim()||[n.title,'What makes '+n.title+' worth exploring?','Here is how '+n.title+' works in practice.','What would you try first?'].join('\n\n');n.scenes=splitScript(n.script).map(a=>({...a,id:uid()}));open(n);save()},'prime');
 el(right,'p','Use Windows Studio and a paired Companion to generate a narrated script and render text cards. Build storyboard uses your own text or a starter outline.');
 if(link&&desktop)btn(right,'Start Windows Autopilot',()=>{const u=new URL(link.value);if(u.protocol==='https:'&&/(^|\.)(youtube\.com|youtu\.be)$/.test(u.hostname)&&confirm('Run the 15-step workflow? Connected providers may charge credits.'))window.runTurboAutopilot(u.href)});
 }
 }else{
 const versions=()=>{btn(left,'＋ Save version',()=>{version('Cut '+(d.versions.length+1));draw();save()});for(const v of [...d.versions].reverse())btn(left,v.label+' · '+v.at+' ↶ Restore',()=>{mark();Object.assign(d,structuredClone(v.data));draw();save()})};
 if(['Agent','Versions'].includes(pane))versions();
 else{
 btn(left,'＋ Scene',()=>change(()=>{d.scenes.push(scene());idx=d.scenes.length-1}));
 d.scenes.forEach((a,i)=>{let b=btn(left,'',()=>{idx=i;draw()},i===idx?'on clip':'clip');b.draggable=true;b.ondragstart=e=>e.dataTransfer.setData('application/x-mxscene',String(i));b.ondragover=e=>e.preventDefault();b.ondrop=e=>{e.preventDefault();const n=e.dataTransfer.getData('application/x-mxscene');if(n!==''&&d.scenes[Number(n)])change(()=>{const [item]=d.scenes.splice(Number(n),1);d.scenes.splice(i,0,item);idx=i})};media(b,a.file,true);el(b,'span',(i+1)+'   '+a.text.slice(0,32)+' · '+a.duration+'s')})
 }
 if(!s&&d.script)el(center,'p','Script retained. Open 15-Step Creator to review it.');if(!s){el(center,'h2','Make your first cut');for(const [label,t] of [['Start with a title','title'],['Use a YouTube reference','url'],['Open a Windows project','import']])btn(center,label,()=>tab(t));btn(center,'＋ Add a scene',()=>change(()=>d.scenes.push(scene())),'prime')}
 else preview(center,s);
 el(right,'h3',pane==='Agent'?'MegTube Agent':pane==='Scenes'?'Edit scene':pane);
 if(s?.original&&!s.file)el(right,'p','Missing visual · attach the original file below.');if(d.legacy)el(right,'small','Imported copy · verify missing media and audio before export.');
 if(pane==='Agent'){
 const q=field(right,'Local edit commands','Soften the music and shorten the intro by 3 seconds',()=>{},'textarea');
 btn(right,'Preview changes',()=>{const text=q.value.toLowerCase(),m=text.match(/music.*?(\d+)\s*%/),cut=text.match(/shorten.*?(\d+)\s*s/),v=m?Math.min(100,+m[1]):text.includes('soften')?Math.floor(d.musicLevel*.6):null,t=cut&&d.scenes.length?Math.max(1,d.scenes[0].duration-cut[1]):null;
 if(v===null&&!t)throw Error('Try “music 30%” or “shorten intro by 2 seconds”.');
 el(right,'p',(v!==null?'Music '+d.musicLevel+'% → '+v+'% ':'')+(t?'Intro → '+t+'s':''));
 btn(right,'Apply changes',()=>change(()=>{version('Before assistant edit');if(v!==null)d.musicLevel=v;if(t)d.scenes[0].duration=t}),'prime');btn(right,'Discard',draw)
 })
 }else if(pane==='Export'){
 el(right,'p','Keep this tab visible. Up to 18 scenes and 90 seconds.');btn(right,'Render preview',async()=>{if(d.scenes.map(a=>a.text).join(' ').trim().replace(/\s+/g,' ')!==d.script.trim().replace(/\s+/g,' '))throw Error('Review your changed script in Step 4 before export.');busy=true;try{const r=await renderMaster(d,{signal:new AbortController().signal,progress:n=>status.textContent='Rendering '+n+'%'});center.replaceChildren();const v=media(center,r.blob);v.muted=false;for(const [label,file,name] of [['Download master',r.blob,'video.'+r.extension],['Captions',new Blob([makeVTT(d.scenes)]),'captions.vtt']]){const a=el(right,'a',label);a.download=name;a.href=blob(file)}status.textContent='Render ready'}finally{busy=false}},'prime')
if(desktop){
 async function finish(flow){
 const shots=structuredClone(d.scenes),project=d;
 if(!shots.length||shots.length>18||shots.some(s=>!s.text?.trim()||s.text.length>480))throw Error('Use 1–18 spoken scenes up to 480 characters each.');
 const count=shots.filter(s=>!s.file&&!s.jobs?.length).length;
 if(flow&&count){
 const health=await fetch('/api/status',{cache:'no-store'}).then(r=>r.json());
 if(!health.extension_connected)throw Error('Flow Companion is offline. Return to Windows Studio, choose Connect Flow and pair the extension before submitting any jobs.');
 }
 if(flow&&count&&!confirm('Queue '+count+' missing videos with Flow? Credits may apply.'))return;
 const endpoint='http://127.0.0.1:8776/finish';
 busy=true;
 try{
 if(!(await fetch(endpoint,{method:'OPTIONS'}).catch(()=>null))?.ok)throw Error('Run Start Auto Studio.bat first.');
 version('Before automatic finish');await save();
 const form=new FormData();form.set('lines',JSON.stringify(shots.map(s=>s.text)));form.set('format',d.format);
 for(const [i,shot] of shots.entries()){
 let clip=shot.file;
 if(flow&&!clip){
 const src=project.scenes.find(s=>s.id===shot.id);
 if(!src||project!==d)throw Error('Reopen the original project.');
 let job=shot.jobs?.at(-1);
 if(!job){
 job={id:uid(),type:'video'};(src.jobs??=[]).push(job);await save();
 const request={project_title:'Max_'+d.id.replaceAll('-',''),scene_idx:i,prompt:shot.direction||shot.text,media_type:'video',model:'Veo 3.1 - Lite',aspect_ratio:{landscape:'16:9',shorts:'9:16',square:'1:1'}[d.format],job_id:job.id};
 const queued=await fetch('/api/queue_job',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(request)}).then(r=>r.json());
 if(!queued.job_id)throw Error('Check Companion before retrying scene '+(i+1));
 job.id=queued.job_id;await save()
 }
 status.textContent='Waiting for Flow · '+(i+1)+' / '+shots.length;
 for(let n=0;n<300;n++){
 const state=await fetch('/api/active_jobs',{cache:'no-store'}).then(r=>r.json());
 if(state.failed?.some(x=>x.job_id===job.id))throw Error('Scene '+(i+1)+' failed. Replace it or queue a new take manually.');
 const result=state.completed?.find(x=>x.job_id===job.id);
 if(result?.saved_path){
 const r=await fetch('/api/media?path='+encodeURIComponent(result.saved_path));
 if(!r.ok)throw Error('Relink scene '+(i+1));
 const data=await r.blob();clip=new File([data],job.id,{type:data.type||'video/mp4'});
 if(src.text===shot.text&&!src.file){src.file=clip;project.source='assets';await save()}break
 }
 if(!root.isConnected)throw Error('Studio closed');
 await new Promise(resolve=>setTimeout(resolve,3000))
 }
 if(!clip)throw Error('Still waiting. Resume to check existing jobs.')
 }
 if(clip)form.set('clip'+i,clip)
 }
 status.textContent='Creating voice, score and final cut…';
 const r=await fetch(endpoint,{method:'POST',headers:{'X-MegTube':'finish'},body:form});
 if(!r.ok)throw Error(await r.text());
 const master=await r.blob();center.replaceChildren();media(center,master).muted=false;
 const a=el(right,'a','Download MP4');a.href=blob(master);a.download='MegTube.mp4';status.textContent='Verified MP4 · saved in Auto exports'
 }finally{busy=false}
 }
 el(right,'h3','Auto finish');
 el(right,'p','Separate cut with Windows voice, timed captions, original music and transitions. Replaces audio for this export only. Short clips hold on the last frame.');
 btn(right,'Finish locally · no credits',()=>finish(false));
 el(right,'p','Missing visuals become caption cards. To generate them instead, pair Flow Companion.');
 btn(right,'Collect Flow clips & finish',()=>finish(true))
}

 }else if(['Voice','Music'].includes(pane)){
 const k=pane==='Music'?'music':'narration';if(d[k]){el(right,'b',d[k].name);media(right,d[k]);btn(right,'Remove',()=>change(()=>d[k]=null))}
 pick(right,d[k]?'Replace':'Add audio','audio/*',f=>change(()=>d[k]=f));
 field(right,'Volume (%)',d[k+'Level'],v=>change(()=>d[k+'Level']=Math.max(0,Math.min(100,v))),'number');
 if(k==='music')btn(right,'Duck under narration · '+(d.duck?'On':'Off'),()=>change(()=>d.duck=!d.duck));if(k==='music')for(const k of ['fadeIn','fadeOut'])field(right,k==='fadeIn'?'Fade in (s)':'Fade out (s)',d[k]||0,v=>change(()=>d[k]=Math.max(0,Math.min(10,v))),'number')
 }else if(pane==='Blender'){
 el(right,'p','Coastal drive · 4 seconds · Blender');
 const v=el(right,'video');v.src=desktop?new URL('./drive.mp4',import.meta.url).href:'/site/drive.mp4';v.controls=true;v.playsInline=true;
 btn(right,'Add 3D scene',async()=>{const r=await fetch(v.src);if(!r.ok)throw Error('Template unavailable');const data=await r.blob();change(()=>{version('Before 3D insert');const shot={...scene('Coastal drive'),duration:4,file:new File([data],'drive.mp4',{type:'video/mp4'})};idx=d.scenes.length?idx+1:0;d.scenes.splice(idx,0,shot);d.source='assets'})},'prime');
 pick(right,'Import Blender render','video/mp4',file=>change(()=>{d.scenes.push({...scene(file.name),file});idx=d.scenes.length-1;d.source='assets'}))
 }else if(pane==='Brand'){
 field(right,'Channel watermark',d.brand||'',v=>change(()=>d.brand=v.slice(0,48)));el(right,'p','Shown in the upper right of the video.');
 }else if(pane==='Effects'){
 btn(right,'Fade between scenes · '+(d.transition==='dip'?'On':'Off'),()=>change(()=>d.transition=d.transition==='dip'?'cut':'dip'));

 for(const f of ['landscape','shorts','square'])btn(right,f,()=>change(()=>d.format=f),d.format===f?'on':'');
 btn(right,'Camera drift · '+(d.motion==='drift'?'On':'Off'),()=>change(()=>d.motion=d.motion==='drift'?'still':'drift'));
 btn(right,'Captions · '+(d.captions?'On':'Off'),()=>change(()=>d.captions=!d.captions))
 }else if(s&&pane==='Generate'){
 const prompt=field(right,'Google Flow · scene prompt',s.direction||s.text,v=>{s.direction=v;save()},'textarea');
 el(right,'p','The paired Companion may run immediately and use provider credits.');
 for(const type of ['image','video'])btn(right,'Queue '+type,async()=>{
 if(!prompt.value.trim())throw Error('Write a prompt first.');
 const job={project_title:'Max_'+uid().replaceAll('-',''),scene_idx:idx,prompt:prompt.value.trim(),media_type:type,model:type==='video'?'Veo 3.1 - Lite':'Nano Banana 2.1',aspect_ratio:{landscape:'16:9',shorts:'9:16',square:'1:1'}[d.format]};
 if(!confirm('Send this prompt to Flow Companion for '+type+' generation?'))return;
 busy=true;try{const result=desktop?await fetch('/api/queue_job',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(job)}).then(r=>r.json()):await companion(job);
 if(!result.job_id)throw Error(result.error||'Check the paired Companion and Windows queue.');
 (s.jobs??=[]).push({id:result.job_id,key:result.key,type});draw();await save()}finally{busy=false}},'prime');
 for(const j of s.jobs||[]){el(right,'small','Submitted · '+j.type+' '+j.id.slice(-6));btn(right,'Check result',async()=>{
 let f;
 if(!desktop){
 if(!j.key)throw Error('Import the completed file from the Windows output folder.');
 const parts=[];let size=0,mime='';
 do{let result=await companion({kind:'take',key:j.key,offset:size});if(result.error)throw Error(result.error);
 if(!result.chunk)throw Error('Still waiting. Check the paired Companion.');
 const part=Uint8Array.from(atob(result.chunk),c=>c.charCodeAt(0));if(!part.length||size+part.length>188743680)throw Error('Choose the downloaded file manually.');
 parts.push(part);size+=part.length;mime=result.mime;if(result.last)break
 }while(true);f=new Blob(parts,{type:mime})
 }else{
 const data=await fetch('/api/active_jobs').then(r=>r.json()),job=data.completed.find(a=>a.job_id===j.id);if(!job?.saved_path)throw Error('No matching result yet. Check Companion.');const r=await fetch('/api/media?path='+encodeURIComponent(job.saved_path));if(!r.ok)throw Error('Relink from output folder');f=await r.blob()}
 if(!d.scenes.includes(s)||!right.isConnected)return;
 if(!center.querySelector('.mxtakes')){center.replaceChildren();el(center,'h3','Compare takes · Scene '+(idx+1));el(center,'div','','mxtakes')}
 const card=el(center.querySelector('.mxtakes'),'div');media(card,f);btn(card,'Use this take',()=>change(()=>{version('Before replacement');s.file=new File([f],j.id,{type:f.type});d.source='assets'}),'prime')})}
 
 if(s.jobs?.length)el(right,'p','Check each result to compare takes. Import manually if Companion has restarted.');
 pick(right,'Import finished take','video/*,image/*',f=>change(()=>{version('Before replacement');s.file=f;d.source='assets'}))
 }else if(s){
 field(right,'Caption / narration',s.text,v=>change(()=>s.text=v),'textarea');field(right,'Duration (seconds)',s.duration,v=>change(()=>s.duration=Math.max(1,Math.min(30,v))),'number');
 pick(right,s.file?'Replace visual':'Add visual','image/*,video/*',f=>change(()=>{s.file=f;d.source='assets'}));
 if(s.file)btn(right,'Remove visual',()=>change(()=>{s.file=null;if(!d.scenes.some(a=>a.file))d.source='cards'}));
 for(const [label,n] of [['Move earlier',-1],['Move later',1]])if(d.scenes[idx+n])btn(right,label,()=>change(()=>{d.scenes.splice(idx,1);idx+=n;d.scenes.splice(idx,0,s)}));
 btn(right,'Duplicate',()=>change(()=>d.scenes.splice(++idx,0,{...structuredClone(s),id:uid(),jobs:[]})));btn(right,'Delete scene',()=>change(()=>d.scenes.splice(idx,1)))
 }
 }
 const line=el(root,'div','','mxtracks');for(const k of ['Video','Narration','Music','Captions']){
 const row=el(line,'div');btn(row,k,()=>tab(({Video:'Scenes',Narration:'Voice',Captions:'Text'})[k]||k));
 if(k==='Video'||k==='Captions')d.scenes.forEach((a,i)=>{let b=btn(row,k==='Video'?a.duration+'s':a.text,()=>{idx=i;tab(k==='Video'?'Scenes':'Text')},idx===i?'on':'');b.style.flexGrow=a.duration;if(k==='Video')media(b,a.file,true)});
 else btn(row,d[k==='Music'?'music':'narration']?.name||'＋ Add '+k.toLowerCase(),()=>tab(k==='Music'?'Music':'Voice'))
 }
}
function companion(job){return new Promise((resolve,reject)=>{const id=uid();function done(e){if(e.source===window&&e.origin===location.origin&&e.data?.mxReply===id){clean();resolve(e.data.result)}}function clean(){clearTimeout(timer);window.removeEventListener('message',done)}const timer=setTimeout(()=>{clean();reject(Error('Check Companion and the queue before retrying.'))},180000);window.addEventListener('message',done);window.postMessage({mxJob:id,job},location.origin)})}
const rows=await list();
const project=new URLSearchParams(location.search).get('project');
open((project?rows.find(a=>a.id===project):rows.sort((a,b)=>b.updated-a.updated)[0])||fresh());
if(mode==='sample'){
 const n=fresh();n.title='Amalfi Road Trip';n.source='assets';
 for(const [text,url,duration] of [['The Amalfi Coast','/site/coast.webp',6],['A miniature road trip','/site/drive.mp4',4],['A final look at Positano','/site/coast.webp',5]]){
 const response=await fetch(url);if(!response.ok)throw Error('Sample media unavailable');const file=await response.blob();n.scenes.push({...scene(text),duration,file:new File([file],url.split('/').pop(),{type:file.type})})}
 n.script=n.scenes.map(a=>a.text).join('\n\n');open(n);idx=1;draw();mode='editor'
}
if(['title','url'].includes(mode)&&!desktop){
 const brief=JSON.parse(sessionStorage.getItem('mxBrief')||'null');
 if(brief?.user===user){
 const n=fresh(); n.reference=brief.mode==='url'?brief.value:'';
 n.title=brief.mode==='url'?'Reference study':brief.value.split('\n')[0].slice(0,90);
 n.script=brief.mode==='script'?brief.value:brief.mode==='title'?[n.title,'What should viewers know first?','Show one example.','Leave the audience with a next step.'].join('\n\n'):'';
 if(n.script){try{n.scenes=splitScript(n.script).map(a=>({...a,id:uid()}))}catch{alert('Use up to 18 paragraphs with 480 characters each. The script is retained in Step 3.')}}
 open(n);await save();sessionStorage.removeItem('mxBrief');mode=brief.mode==='url'?'url':'editor';
 }
}
if(initial)await loadOld(initial);
else if(!['editor','steps'].includes(mode)){pane=mode==='generate'?'Generate':mode;draw()}
return {loadOld,refresh:draw,openDraft:async draft=>{open({...fresh(),...structuredClone(draft),id:uid(),versions:[]});await save()}}
}
