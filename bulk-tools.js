(() => {
  const styles = ['Cinematic', 'Photorealistic', 'Editorial illustration', '3D animation', 'Watercolor', 'Use the style written in each prompt'];
  function text(value) { return String(value ?? '').trim(); }
  function batch(values, kind, suffix) {
    const title = text(values.get('title')).replace(/[^A-Za-z0-9 _-]+/g, '')
      .trim().replace(/\s+/gu, '_').replace(/^_+|_+$/gu, '').slice(0, 27);
    const style = text(values.get('style'));
    const model = text(values.get('model'));
    const ratio = text(values.get('ratio'));
    const prompts = text(values.get('prompts')).split(/\r?\n\s*\r?\n/u).map(text).filter(Boolean);
    if (!title) throw Error('Enter a project name with letters or numbers.');
    if (!styles.includes(style)) throw Error('Choose a visual style.');
    if (!model || model.length > 100) throw Error('Enter the model selected in Google Flow.');
    if (!['16:9', '9:16', '1:1'].includes(ratio)) throw Error('Choose an aspect ratio.');
    if (!prompts.length || prompts.length > 100 || prompts.some(p => p.length > 4000)) {
      throw Error('Use 1–100 prompts, at most 4,000 characters each. Put a blank line between prompts.');
    }
    const prefix = style === styles.at(-1) ? '' : 'Visual style: ' + style + '. ';
    return {append:true, project_title:title + '-' + suffix, jobs:prompts.map((prompt,index)=>({
      job_id:`bulk-${suffix}-${index}`, prompt:prefix+prompt, scene_idx:index,
      media_type:kind, model, aspect_ratio:ratio, variants:1
    }))};
  }

  function assetLink(job, project) {
    if (job.project_title !== project || typeof job.saved_path !== 'string') return null;
    const name = job.saved_path.split(/[\\/]/u).at(-1);
    if (!name || !/\.(png|jpe?g|webp|mp4)$/iu.test(name)) return null;
    const link = document.createElement('a');
    link.href = `${API_ROOT}/flow_assets/${encodeURIComponent(project)}/${encodeURIComponent(name)}`;
    link.download = name;
    link.textContent = 'Download ' + name;
    return link;
  }
  for (const panel of document.querySelectorAll('[data-bulk-kind]')) {
    const kind = panel.dataset.bulkKind;
    const isVideo = kind === 'video';
    panel.innerHTML = `<section class="glass-card bulk-workspace">
      <header class="card-header"><h3>${isVideo ? 'Bulk text-to-video' : 'Bulk image generation'}</h3></header>
      <p>Open Google Flow and the MegTube companion. Select the same model and aspect ratio in Flow, then queue your prompts. Completed jobs use the existing MegTube output folder.</p>
      <form class="bulk-workspace-form">
        <label>Project name <input class="flow-input" name="title" maxlength="60" required></label>
        <label>Visual style <select class="flow-select" name="style" required><option value="">Choose a style</option>${styles.map(s=>`<option>${s}</option>`).join('')}</select></label>
        <label>Model selected in Flow <input class="flow-input" name="model" maxlength="100" required></label>
        <label>Aspect ratio <select class="flow-select" name="ratio"><option>16:9</option><option>9:16</option><option>1:1</option></select></label>
        <label class="bulk-wide">Prompts <textarea class="flow-input" name="prompts" rows="8" required placeholder="One prompt per paragraph. Separate prompts with a blank line."></textarea></label>
        <label class="bulk-wide">Load prompts from a text file <input name="promptFile" type="file" accept=".txt,text/plain"></label>
        <p class="bulk-wide">Queueing appends jobs without clearing your existing queue. Flow access and credits apply.${isVideo ? ' This tool sends text-to-video jobs without reference images.' : ''}</p>
        <button class="flow-btn-primary" type="submit">Queue ${isVideo?'videos':'images'}</button>
        <p class="bulk-wide" role="status" aria-live="polite"></p>
      </form>
      <section data-bulk-results hidden>
        <h3>Latest batch</h3>
        <button class="flow-btn-secondary" type="button" data-bulk-refresh>Refresh results</button>
        <p data-bulk-progress role="status"></p>
        <ul data-bulk-jobs></ul>
      </section></section>`;
    const form = panel.querySelector('form'), button = form.querySelector('button'), status = form.querySelector('[role=status]');
    const results = panel.querySelector('[data-bulk-results]');
    const progress = results.querySelector('[data-bulk-progress]');
    const list = results.querySelector('[data-bulk-jobs]');
    const refresh = results.querySelector('[data-bulk-refresh]');
    const storageKey = 'maxtube-latest-batch-' + kind;
    let latest;
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (typeof saved?.project === 'string' && Array.isArray(saved.ids) && saved.ids.length <= 100
          && saved.ids.every(id => typeof id === 'string')) latest = saved;
    } catch {}

    async function refreshResults() {
      if (!latest || refresh.disabled) return;
      results.hidden = false;
      refresh.disabled = true;
      const requested = latest;
      try {
        const response = await fetch(API_BASE + '/active_jobs', {signal: AbortSignal.timeout(8000)});
        const queue = await response.json();
        if (!response.ok || !['pending', 'completed', 'failed'].every(key => Array.isArray(queue[key]))) {
          throw Error('The queue did not return job status.');
        }
        if (latest !== requested) return;
        const completed = new Map(queue.completed.map(job => [job.job_id, job]));
        const failed = new Map(queue.failed.map(job => [job.job_id, job]));
        const pending = new Set(queue.pending.map(job => job.job_id));
        let completeCount = 0;
        let failedCount = 0;
        const items = requested.ids.map((id, index) => {
          const item = document.createElement('li');
          const label = `Prompt ${index + 1}: `;
          if (completed.has(id)) {
            completeCount++;
            item.textContent = label + 'Saved locally. ';
            const link = assetLink(completed.get(id), requested.project);
            if (link) item.append(link);
          } else if (failed.has(id)) {
            failedCount++;
            item.textContent = label + 'Needs review. ' + text(failed.get(id).error);
          } else {
            item.textContent = label + (pending.has(id) ? 'Queued or processing.' : 'Status unavailable. Check the Flow companion and output folder before resubmitting.');
          }
          return item;
        });
        list.replaceChildren(...items);
        progress.textContent = `${requested.project} · ${completeCount}/${requested.ids.length} saved · ${failedCount} need review`;
      } catch (error) {
        if (latest === requested) progress.textContent = error.message;
      } finally {
        refresh.disabled = false;
      }
    }

    refresh.addEventListener('click', refreshResults);
    if (latest) void refreshResults();
    form.elements.promptFile.addEventListener('change', async event => {
      const file = event.target.files[0];
      if (!file) return;
      if (file.size > 1024 * 1024) {
        status.textContent = 'Choose a UTF-8 text file smaller than 1 MB.';
        event.target.value = '';
        return;
      }
      try {
        const prompts = await file.text();
        if (prompts.includes('\0') || prompts.includes('\uFFFD')) throw Error('Use a UTF-8 plain text file.');
        form.elements.prompts.value = prompts;
        status.textContent = 'Prompts loaded. Review them before queueing.';
      } catch (error) {
        status.textContent = error.message;
      } finally {
        event.target.value = '';
      }
    });
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if(button.disabled)return;
      button.disabled=true;
      status.textContent='Preparing your batch…';
      try {
        const payload = batch(new FormData(form), kind, crypto.randomUUID());
        const response = await fetch(API_BASE+'/queue_all_jobs', {
          method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload),
          signal:AbortSignal.timeout(15000)
        });
        const result = await response.json();
        if(!response.ok||result.status!=='success')throw Error(result.error||'MegTube did not acknowledge this batch.');
        latest = {project: payload.project_title, ids: payload.jobs.map(job => job.job_id)};
        try { localStorage.setItem(storageKey, JSON.stringify(latest)); } catch {}
        status.textContent = `Queued ${result.count} jobs in ${result.project_title}. Start the companion queue to process them.`;
        results.hidden = false;
        list.replaceChildren();
        void refreshResults();
      }catch(error){
        status.textContent = error.name==='TimeoutError' ? 'The queue response timed out. Check the companion before submitting again.' : error.message;
      }finally{button.disabled=false;}
    });
  }
})();
