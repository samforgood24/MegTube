(() => {
  const root = document.documentElement;
  const extension = location.protocol === 'chrome-extension:' && typeof chrome.storage?.local?.get === 'function';
  const key = root.dataset.appearanceKey || 'maxtube-v8-appearance';
  const preferred = () => root.getAttribute('data-v8-default') || 'light';
  let theme = preferred();
  let control;
  function apply(value) {
    theme = value === 'dark' || value === 'light' ? value : preferred();
    root.dataset.v8Theme = theme;
    if (control) {
      control.textContent = theme === 'dark' ? 'Day mode' : 'Night mode';
      control.setAttribute('aria-pressed', String(theme === 'dark'));
    }
  }
  if (extension) {
    apply(theme);
    chrome.storage.local.get(key).then(data => apply(data[key])).catch(() => {});
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area === 'local' && changes[key]) apply(changes[key].newValue);
    });
  } else {
    try { apply(localStorage.getItem(key)); } catch { apply(theme); }
    window.addEventListener('storage', event => { if (event.key === key) apply(event.newValue); });
  }
  function mount() {
    control = document.createElement('button');
    control.type = 'button';
    control.className = 'v8-appearance-switch';

    control.addEventListener('click', () => {
      apply(theme === 'dark' ? 'light' : 'dark');
      if (extension) void chrome.storage.local.set({[key]: theme});
      else try { localStorage.setItem(key,theme); } catch { /* Continue for this page. */ }
    });
    (document.querySelector('.topbar-actions, .sub-header-row > div:first-child') || document.body).append(control);
    apply(root.dataset.v8Theme);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, {once:true});
  else mount();
})();



