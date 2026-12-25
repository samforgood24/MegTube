(() => {
  const form = document.getElementById('reference-video-form');
  if (!form) return;
  const button = form.querySelector('button');
  const status = document.getElementById('reference-video-status');
  const results = document.getElementById('reference-video-results');
  let batch, timer;
  function row(label, id, state) {
    const item = document.createElement('li');
    const saved = state.completed.find(job => job.job_id === id);
    const failed = state.failed.find(job => job.job_id === id);
    const queued = state.pending.some(job => job.job_id === id);
    item.textContent = label + ' · ' + (saved ? 'Saved locally' : failed
      ? 'Needs review. ' + (failed.error || '') : queued ? 'Queued or processing'
      : label === 'Video' ? 'Waiting for the validated reference' : 'Queue status unavailable');
    if (saved && saved.project_title === batch.project_title && saved.saved_path) {
      const name = saved.saved_path.split(/[\\/]/u).at(-1);
      if (name && /\.(png|mp4)$/iu.test(name)) {
        const link = document.createElement('a');
        link.href = `${API_ROOT}/flow_assets/${encodeURIComponent(batch.project_title)}/${encodeURIComponent(name)}`;
        link.download = name;
        link.textContent = ' Download';
        item.append(link);
      }
    }
    return item;
  }
  async function refresh() {
    const requested = batch;
    try {
      const response = await fetch(API_BASE+'/active_jobs', {signal:AbortSignal.timeout(6000)});
      const state = await response.json();
      if (!response.ok || !['completed','failed','pending'].every(name => Array.isArray(state[name]))) {
        throw Error('Queue status is unavailable. Check the companion before resubmitting.');
      }
      if (batch !== requested) return;
      results.replaceChildren(row('Reference image', batch.image_id, state), row('Video', batch.video_id, state));
      if (state.completed.some(job => job.job_id===batch.video_id)) status.textContent = 'Video saved.';
    } catch (error) {
      if (batch === requested) status.textContent = error.message;
    } finally {
      if (batch === requested) timer = setTimeout(refresh, 5000);
    }
  }
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (button.disabled) return;
    button.disabled = true;
    try {
      const response = await fetch(API_BASE+'/reference_video', {
        method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify(Object.fromEntries(new FormData(form))),signal:AbortSignal.timeout(10000)
      });
      const reply = await response.json();
      if (!response.ok) throw Error(reply.error || 'Queue did not accept this reference job.');
      clearTimeout(timer);
      batch = reply;
      status.textContent = 'Reference queued. Start the Flow companion to process it.';
      void refresh();
    } catch (error) {
      status.textContent = error.name === 'TimeoutError' ? 'Queue reply timed out. Check the companion before resubmitting.' : error.message;
    } finally {button.disabled = false;}
  });
})();
