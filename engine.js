export const STEPS = ["Choose a reference","Prepare title and thumbnail","Write your script","Build the storyboard","Add narration","Direct each scene","Choose format and model","Dispatch via Flow","Verify your assets","Set scene timing","Style your visuals","Choose camera motion","Mix sound and captions","Render a master","Verify delivery"];
export const MAX_SCENES = 18;
export const MAX_SECONDS = 90;
export const FORMATS = {shorts:[720,1280],landscape:[1280,720],square:[720,720]};
export const sum = scenes => scenes.reduce((total,s)=>total+Number(s.duration),0);
export function newDraft() {
  return {name:'',reference:'',notes:'',title:'',description:'',tags:'',thumbnail:'',script:'',
    narration:null,music:null,scenes:[],format:'shorts',source:'cards',palette:'plum',motion:'drift',
    transition:'cut',captions:true,narrationLevel:100,musicLevel:16,step:0,revision:0};
}
export function splitScript(text) {
  const lines = text.trim().split(/\n\s*\n/).map(p=>p.replace(/\s+/g,' ').trim()).filter(Boolean);
  if (!lines.length || lines.length>MAX_SCENES) throw Error('Add one paragraph per scene, up to '+MAX_SCENES+'.');
  if (lines.some(p=>p.length>480)) throw Error('Keep each scene paragraph to 480 characters or fewer. Separate longer sections with blank lines.');
  return lines.map((text)=>({text,duration:Math.max(2,Math.min(20,Math.ceil(text.split(/\s+/).length/2.5))),
    direction:'',file:null}));
}
export function validateReference(value) {
  if (!value.trim()) return;
  try {
    const url = new URL(value);
    if (url.protocol==='https:' && !url.username && !url.password) return;
  } catch {}
  throw Error('Use a valid HTTPS reference URL or leave it blank.');
}
export function validateTimeline(draft) {
  if (!draft.scenes.length || draft.scenes.length>MAX_SCENES) throw Error('Build the storyboard in Step 4.');
  if (draft.scenes.some(s=>!Number.isFinite(s.duration)||s.duration<1||s.duration>30)
      || sum(draft.scenes)>MAX_SECONDS) throw Error('Each scene needs 1–30 seconds. The whole export can run up to 90 seconds.');
  if (!(draft.format in FORMATS) || !['cards','assets'].includes(draft.source)) throw Error('Choose a valid format in Step 7.');
  if (draft.source==='assets' && draft.scenes.some(s=>!s.file)) throw Error('Attach a visual for every scene in Step 8, or select text cards in Step 7.');
}
export function captionClock(seconds) {
  const ms=Math.round(seconds*1000);
  return [Math.floor(ms/3600000),Math.floor(ms/60000)%60,Math.floor(ms/1000)%60]
    .map(x=>String(x).padStart(2,'0')).join(':')+'.'+String(ms%1000).padStart(3,'0');
}
const encodeCue = text=>text.replace(/[&<>]/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;'})[x]);
export function makeVTT(scenes) {
  let time=0;
  return 'WEBVTT\n\n'+scenes.map(({text,duration},i)=>{
    const from=time;
    time+=duration;
    return (i+1)+'\n'+captionClock(from)+' --> '+captionClock(time)+'\n'+encodeCue(text)+'\n';
  }).join('\n');
}
export function makeMetadata(draft) {
  return {title:draft.title.trim(),description:draft.description.trim(),tags:[...new Set(draft.tags.split(',').map(t=>t.trim()).filter(Boolean))],
    thumbnailPrompt:draft.thumbnail.trim(),seconds:sum(draft.scenes),format:draft.format,
    scenes:draft.scenes.map(({text,duration,direction})=>({text,duration,direction}))};
}
export function recordingType(supports, audio) {
  const options = audio ? ['video/mp4;codecs=avc1.42001f,mp4a.40.2','video/mp4','video/webm;codecs=vp8,opus','video/webm']
    : ['video/mp4;codecs=avc1.42001f','video/mp4','video/webm;codecs=vp8','video/webm'];
  return options.find(supports);
}

