import {FORMATS, recordingType, sum, validateTimeline} from './engine.js';

const palettes = {plum:['#211035','#7139a0','#f4e0ff'],ink:['#0d1b30','#29517b','#eaf8ff'],dawn:['#3a1e2d','#914646','#fff3eb']};
const released = video => {video.pause();video.removeAttribute('src');video.load()};
export function openVisual(file, urls) {
  return new Promise((resolve,reject)=>{
    const url=URL.createObjectURL(file);
    urls.push(url);
    const video=file.type.startsWith('video/');
    const el=document.createElement(video?'video':'img');
    if (video) {el.muted=true;el.playsInline=true;el.preload='auto'}
    const event=video?'loadeddata':'load';
    const cleanup=()=>{clearTimeout(timer);el.removeEventListener(event,loaded);el.removeEventListener('error',failed)};
    const failed=()=>{cleanup();if(video) released(el);reject(Error('The browser cannot play '+file.name+'. Try JPEG, PNG, or a supported MP4.'))};
    const loaded=()=>{cleanup();resolve(el)};
    const timer=setTimeout(failed,12000);
    el.addEventListener(event,loaded);
    el.addEventListener('error',failed);
    el.src=url;
  });
}
function drawText(ctx, text, x, y, width, line, limit) {
  let buffer='', parts=[];
  for (const word of text.split(/\s+/)) {
    const test=buffer?buffer+' '+word:word;
    if (ctx.measureText(test).width>width && buffer) {parts.push(buffer);buffer=word}
    else buffer=test;
  }
  if(buffer) parts.push(buffer);
  if(parts.length>limit) parts=parts.slice(0,limit-1).concat(parts[limit-1]+'…');
  parts.forEach((p,i)=>ctx.fillText(p,x,y+i*line,width));
}
function sceneAt(draft, seconds) {
  let start=0;
  let index=draft.scenes.findIndex(s=>{if(seconds<start+s.duration)return true; start+=s.duration;return false});
  if(index<0){index=draft.scenes.length-1;start-=draft.scenes[index].duration}
  return [index,Math.max(0,seconds-start)];
}
export async function renderMaster(draft,{signal,progress}) {
  validateTimeline(draft);
  if (document.hidden) throw Error('Keep Studio visible to render your video.');
  if (!HTMLCanvasElement.prototype.captureStream || !window.MediaRecorder) throw Error('Try current Chrome on Android or Windows, or use Windows Studio. This browser cannot record a canvas.');
  const Audio=window.AudioContext||window.webkitAudioContext;
  const hasInputAudio=Boolean(draft.narration || draft.music);
  if(hasInputAudio && !Audio) throw Error('This browser cannot mix audio. Try a current browser or a silent export.');
  const type=recordingType(t=>MediaRecorder.isTypeSupported(t),Boolean(Audio));
  if(!type) throw Error('This browser has no compatible video encoder.');
  const canvas=document.createElement('canvas');
  [canvas.width,canvas.height]=FORMATS[draft.format];
  const w=canvas.width,h=canvas.height,ctx=canvas.getContext('2d',{alpha:false});
  const duration=sum(draft.scenes);
  const [background,accent,ink]=palettes[draft.palette]||palettes.plum;
  const gradient=ctx.createLinearGradient(0,0,w,h);
  gradient.addColorStop(0,background);gradient.addColorStop(1,accent);
  const resources=[],urls=[],sources=[];
  let recording,stream,raf,context,speaker,poster,visibility,deadline;
  let speech;let previous=-1,sourceError=null,interrupted=false;
  const ready=()=>{if(signal.aborted||document.hidden) throw Error('Render canceled. The previous completed export was preserved.')};
  function paint(i,elapsed) {
    const s=draft.scenes[i],asset=resources[i];
    const pct=Math.min(1,elapsed/s.duration);
    ctx.globalAlpha=1;ctx.fillStyle=gradient;ctx.fillRect(0,0,w,h);
    if(asset) {
      const video=asset instanceof HTMLVideoElement;
      const aw=video?asset.videoWidth:asset.naturalWidth,ah=video?asset.videoHeight:asset.naturalHeight;
      const move=draft.motion==='drift'?1+.08*pct:1;
      const scale=Math.max(w/aw,h/ah)*move;
      ctx.drawImage(asset,(w-aw*scale)/2,(h-ah*scale)/2,aw*scale,ah*scale);
    } else {
      ctx.fillStyle=ink;ctx.textAlign='left';
      ctx.font='700 '+Math.round(w*.036)+'px system-ui';
      ctx.fillText('SCENE '+String(i+1).padStart(2,'0'),w*.09,h*.18);
      ctx.font='700 '+Math.round(w*.075)+'px system-ui';
      drawText(ctx,s.text,w*.09,h*.34,w*.82,w*.088,Math.floor(h*.49/(w*.088)));
    }
    if (asset && draft.captions) {
      ctx.fillStyle='#100c1ded';ctx.fillRect(w*.05,h*.77,w*.9,h*.18);
      ctx.fillStyle='#fff';ctx.textAlign='center';ctx.font='600 '+Math.round(w*.035)+'px system-ui';
      drawText(ctx,s.text,w*.5,h*.82,w*.82,w*.042,3);
    }
    if(draft.brand){ctx.textAlign='right';ctx.font='700 '+Math.round(w*.027)+'px system-ui';ctx.fillStyle='#171124aa';ctx.fillRect(w*.95-ctx.measureText(draft.brand).width-18,h*.045,ctx.measureText(draft.brand).width+28,w*.045);ctx.fillStyle='#fff';ctx.fillText(draft.brand,w*.95,h*.045+w*.032)}
    if(i>0 && draft.transition==='dip' && elapsed<.35) {
      ctx.fillStyle='rgba(12,6,20,'+(1-elapsed/.35)+')';ctx.fillRect(0,0,w,h);
    }
  }
  try {
    if(Audio) {
      context=new Audio();
      await context.resume();
      speaker=context.createMediaStreamDestination();
      // Maintain a continuous clock for the recording, including silent text-card exports.
      const clock=context.createConstantSource();
      clock.offset.value=0;
      clock.connect(speaker);
      sources.push(clock);
    }
    for(const scene of draft.scenes) {
      ready();
      const visual=draft.source==='assets'?await openVisual(scene.file,urls):null;
      resources.push(visual);
      if(visual instanceof HTMLVideoElement && (!Number.isFinite(visual.duration)||visual.duration+.12<scene.duration))
        throw Error('A source clip is shorter than its scene or has no readable duration. Adjust Step 10 or change the file.');
    }
    for(const [file,level,loop] of [[draft.narration,draft.narrationLevel,false],[draft.music,draft.musicLevel,true]]) {
      if(!file) continue;
      const sample=context.createBufferSource();
      try {sample.buffer=await context.decodeAudioData(await file.arrayBuffer())}
      catch {throw Error('Unable to decode '+file.name+'. Try a supported WAV or MP3.')}
      if(!loop && sample.buffer.duration>duration+.2) throw Error('The narration exceeds the timeline. Extend scene timings in Step 10 or upload a shorter track.');
      sample.loop=loop;if(!loop)speech=sample.buffer;
      const volume=context.createGain();
      volume.gain.value=level/100;
      if(loop){const t=context.currentTime,fi=Math.min(duration/2,draft.fadeIn||0),fo=Math.min(duration/2,draft.fadeOut||0);
        if(fi){volume.gain.setValueAtTime(0,t);volume.gain.linearRampToValueAtTime(level/100,t+fi)}
        if(fo){volume.gain.setValueAtTime(level/100,t+duration-fo);volume.gain.linearRampToValueAtTime(0,t+duration)}
      }
      if(loop&&speech&&draft.duck){
       const duck=context.createGain(),pcm=speech.getChannelData(0),step=Math.floor(speech.sampleRate/10);
       for(let i=0;i<pcm.length;i+=step){let power=0;for(let j=i;j<Math.min(i+step,pcm.length);j+=8)power+=pcm[j]*pcm[j];duck.gain.setTargetAtTime(power*8/step>.0003 ? .28 : 1,context.currentTime+i/speech.sampleRate,.06)}
       duck.gain.setTargetAtTime(1,context.currentTime+speech.duration,.2);sample.connect(volume).connect(duck).connect(speaker)
      }else sample.connect(volume).connect(speaker);
      sources.push(sample);
    }
    ready();
    paint(0,0);
    poster=await new Promise(r=>canvas.toBlob(r,'image/png'));
    stream=canvas.captureStream(24);
    if(speaker) for(const track of speaker.stream.getAudioTracks()) stream.addTrack(track);
    recording=new MediaRecorder(stream,{mimeType:type,videoBitsPerSecond:3600000});
    const chunks=[];
    recording.addEventListener('dataavailable',e=>{if(e.data.size)chunks.push(e.data)});
    const result=await new Promise((resolve,reject)=>{
      const abort=()=>{interrupted=true;if(recording.state!=='inactive')recording.stop()};
      visibility=()=>{if(document.hidden)abort()};
      document.addEventListener('visibilitychange',visibility);
      signal.addEventListener('abort',abort,{once:true});
      const finish=()=>signal.removeEventListener('abort',abort);
      recording.addEventListener('error',()=>{finish();reject(Error('The video encoder stopped. Reduce the duration or use Windows Studio.'))},{once:true});
      recording.addEventListener('stop',()=>{
        finish();
        const blob=new Blob(chunks,{type:recording.mimeType||type});
        if(sourceError) reject(sourceError);
        else if(interrupted) reject(Error('Render interrupted. Keep this tab in view until the export finishes.'));
        else if(blob.size<1024) reject(Error('No usable video was recorded.'));
        else resolve({blob,poster,duration,extension:type.includes('mp4')?'mp4':'webm'});
      },{once:true});
      let lastUpdate=-1000, frameAt=-1;
      const start=performance.now();
      const stop=()=>{if(recording.state!=='inactive'){progress(100);recording.stop()}};
      try {
        deadline=setTimeout(stop,duration*1000);
        recording.start(250);
        sources.forEach(s=>s.start());
      } catch(error) {finish();reject(error);return}
      function frame(now) {
        if(recording.state==='inactive') return;
        const t=Math.max(0,(now-start)/1000);
        if(t>=duration){stop();return}
        const due=Math.floor(t*24);
        if(due===frameAt){raf=requestAnimationFrame(frame);return}
        frameAt=due;
        try {
          const [i,elapsed]=sceneAt(draft,t);
          if(i!==previous) {
            if(resources[previous] instanceof HTMLVideoElement) resources[previous].pause();
            if(resources[i] instanceof HTMLVideoElement) resources[i].play().catch(()=>{
              if(recording.state==='inactive')return;
              sourceError=Error('Scene '+(i+1)+' could not play. Attach a supported clip or still in Step 8.');
              recording.stop();
            });
            previous=i;
          }
          paint(i,elapsed);
          // A subtle playback line guarantees frame updates even on completely static cards.
          ctx.fillStyle='#ffffff96';
          ctx.fillRect(0,h-2,Math.min(w,w*t/duration+2),2);
        } catch (error) {sourceError=error;recording.stop();return}
        if(now-lastUpdate>=200){progress(Math.floor(100*t/duration));lastUpdate=now}
        raf=requestAnimationFrame(frame);
      }
      raf=requestAnimationFrame(frame);
    });
    const made=new File([result.blob],'rendered master.'+result.extension,{type:result.blob.type.replace(/;.*/,'')});
    const playable=await openVisual(made,urls);
    try{
      if(!(playable.videoWidth>0) || !(playable.videoHeight>0))
        throw Error('The encoder did not produce a playable video.');
      if (Number.isFinite(playable.duration) && Math.abs(playable.duration-duration)>.32)
        throw Error('The encoded video is '+playable.duration.toFixed(2)+' seconds. The target is '+duration.toFixed(2)+'. Close other intensive work before retrying.');
      result.measured=Number.isFinite(playable.duration)?Number(playable.duration.toFixed(3)):null;
    } finally {released(playable)}
    return result;
  } finally {
    cancelAnimationFrame(raf);
    clearTimeout(deadline);
    if(visibility)document.removeEventListener('visibilitychange',visibility);
    if(recording && recording.state!=='inactive')recording.stop();
    stream?.getTracks().forEach(track=>track.stop());
    resources.forEach(el=>{if(el instanceof HTMLVideoElement)released(el)});
    urls.forEach(url=>URL.revokeObjectURL(url));
    if(context && context.state!=='closed') await context.close().catch(()=>{});
  }
}
