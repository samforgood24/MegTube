(() => {
  const panel = document.getElementById('studio-account');
  if (!panel) return;
  const endpoint = '/api/studio-account';
  const status = panel.querySelector('[role=status]');
  const profile = panel.querySelector('#studio-google-profile');
  const signIn = panel.querySelector('#studio-google-sign-in');
  const actions = [...panel.querySelectorAll('[data-account-action]')];
  const local = panel.querySelector('#studio-local-profile');
  let csrf;

  async function load(message = '') {
    const response = await fetch(endpoint, {cache:'no-store', signal:AbortSignal.timeout(6000)});
    const data = await response.json();
    if (!response.ok) throw Error(data.error || 'Could not load the studio account.');
    csrf = data.csrf;
    profile.hidden = !data.profile;
    profile.textContent = data.profile ? `${data.profile.name} · ${data.profile.email}` : '';
    signIn.hidden = !data.googleConfigured || !!data.profile;
    local.hidden = !!data.profile;
    for (const action of actions) action.hidden = !data.profile;
    status.textContent = message || (data.googleConfigured || data.profile ? '' : 'Local profiles are available. Google sign-in needs an owner-configured OAuth client.');
  }

  for (const action of actions) action.addEventListener('click', async () => {
    for (const item of actions) item.disabled = true;
    try {
      const response = await fetch(endpoint + '/' + action.dataset.accountAction, {
        method:'POST', headers:{'X-MaxTube-CSRF':csrf}, signal:AbortSignal.timeout(6000)
      });
      if (!response.ok) throw Error('Account change failed. Reload the page and try again.');
      await load(action.dataset.accountAction === 'forget' ? 'Local profile removed.' : 'Signed out.');
    } catch (error) {
      status.textContent = error.message;
    } finally {
      for (const item of actions) item.disabled = false;
    }
  });

  local.addEventListener('submit', async event => {
    event.preventDefault();
    const button = local.querySelector('button');
    button.disabled = true;
    try {
      const values = new FormData(local);
      const response = await fetch(endpoint + '/local', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify({email:values.get('email'),password:values.get('password'),create:values.has('create')}),
        signal:AbortSignal.timeout(10000)
      });
      const data = await response.json();
      if (!response.ok || !data.profile) throw Error(data.error || 'Local sign-in failed.');
      local.reset();
      await load('Local profile signed in.');
    } catch (error) {
      status.textContent = error.message;
    } finally {
      button.disabled = false;
    }
  });

  if (location.hostname === 'localhost') {
    status.textContent = 'Open this studio at 127.0.0.1 to connect a Google account.';
    signIn.href = `http://127.0.0.1:${location.port}/web`;
    signIn.textContent = 'Open local account page';
    signIn.hidden = false;
    return;
  }
  const url = new URL(location.href);
  if (url.searchParams.get('desktop') === '1') {
    status.textContent = 'Use Open in Browser in the desktop studio to sign in.';
    return;
  }
  const result = url.searchParams.get('account');
  const messages = {
    setup:'Google sign-in needs an owner-configured OAuth client.',
    retry:'Google could not verify this sign-in. Start again.',
    cancelled:'Google sign-in was cancelled.',
    connected:'Google account connected.'
  };
  if (result) {
    document.getElementById('nav-tab-settings')?.click();
    url.searchParams.delete('account');
    history.replaceState(null, '', url);
  }
  load(messages[result]).catch(error => { status.textContent = error.message; });
})();
