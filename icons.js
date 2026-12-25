// MegTube Pro — Unified Vector Icon & Official AI Brand Identity Registry (Zero Emojis)
(function (globalScope) {
  const ICON_PATHS = {
    hub: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    pipeline: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    dashboard: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
    mcp: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
    account: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    unlock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    refresh: '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    checkCircle: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    film: '<rect x="2" y="2" width="20" height="20" rx="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/>',
    mic: '<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>',
    scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    palette: '<circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
    upload: '<polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>',
    folder: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
    globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    volume: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',
    terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    arrowRight: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    key: '<path d="m21 2-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',
    video: '<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    crown: '<path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/>',
    skip: '<polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/>',
    panelSplit: '<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="12" y1="3" x2="12" y2="21"/>',
    close: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    youtube: '<path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>'
  };

  function mtIcon(name, size = 15, cls = "") {
    const inner = ICON_PATHS[name] || ICON_PATHS.sparkles;
    return `<svg class="mt-ico ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  }

  function mtGoogleSvg(size = 15) {
    return `<svg class="mt-brand-svg" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z"/><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.7z"/><path fill="#FBBC05" d="M5.3 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.6 7.4C.6 9.4 0 11.6 0 14s.6 4.6 1.6 6.6l3.7-2.8z" transform="translate(0,-2)"/><path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5l-3.7 2.8C3.5 20.4 7.4 23 12 23z"/></svg>`;
  }

  const AGENT_MARKS = {
    antigravity: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#0B192C"/><circle cx="12" cy="12" r="7.5" stroke="#00E5FF" stroke-opacity="0.35" stroke-width="1.3"/><path d="M12 5.5 17.5 17h-2.6l-2.9-6.3L9.1 17H6.5L12 5.5Z" fill="#00E5FF"/></svg>`,
    claude_code: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#23160E"/><path d="M12 5v14M5 12h14M7.2 7.2l9.6 9.6M16.8 7.2l-9.6 9.6" stroke="#F59E0B" stroke-width="1.9" stroke-linecap="round"/></svg>`,
    claude_desktop: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#24150E"/><circle cx="12" cy="12" r="2.2" fill="#FB923C"/><path d="M12 4.5v3.3M12 16.2v3.3M4.5 12h3.3M16.2 12h3.3M6.7 6.7l2.4 2.4M14.9 14.9l2.4 2.4M17.3 6.7l-2.4 2.4M9.1 14.9l-2.4 2.4" stroke="#FB923C" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    openclaude: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#1C1230"/><polygon points="12,4.5 18.5,8.25 18.5,15.75 12,19.5 5.5,15.75 5.5,8.25" stroke="#A855F7" stroke-width="1.6" fill="#A855F7" fill-opacity="0.16"/><circle cx="12" cy="12" r="2.4" fill="#E9D5FF"/></svg>`,
    cursor: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#0E201D"/><path d="M12 4.5 19 8.5v7L12 19.5 5 15.5v-7L12 4.5Z" stroke="#34D399" stroke-width="1.5" fill="#10B981" fill-opacity="0.14"/><path d="M10.2 8.5 16 12l-3.2 1.1L11.6 16l-1.4-7.5Z" fill="#6EE7B7"/></svg>`,
    windsurf: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#0B1F27"/><path d="M5.5 15c2-4.5 5.5-6.5 13-6.5-2.5 2-4 4-4.5 6.5-3.2 0-5.8.2-8.5 0Z" fill="#22D3EE"/><path d="M7 18c2.2-2 5-3 10-3" stroke="#67E8F9" stroke-width="1.6" stroke-linecap="round"/></svg>`,
    vscode: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#0D1E36"/><path d="m16.5 4.5-8.8 8-3.2-2.4-1.5 1 4.2 3.4-4.2 3.4 1.5 1 3.2-2.4 8.8 3V4.5Zm0 3.2v8.6L11.2 12l5.3-4.3Z" fill="#38BDF8"/></svg>`,
    codex: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#141923"/><path d="M12 5a7 7 0 1 0 6.06 3.5" stroke="#E2E8F0" stroke-width="1.6" stroke-linecap="round"/><path d="M9.5 9.5 14.5 12l-5 2.5v-5Z" fill="#10B981"/></svg>`,
    muse: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#101B33"/><path d="M5.5 16.5V7.5L9.5 13l2.5-3.8L14.5 13l4-5.5v9" stroke="#60A5FA" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="5.2" r="1.4" fill="#A78BFA"/></svg>`
  };

  function mtAgentLogo(agentId, size = 22) {
    const raw = AGENT_MARKS[agentId] || `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none"><rect width="24" height="24" rx="6" fill="#161F30"/><circle cx="12" cy="12" r="5" stroke="#38BDF8" stroke-width="1.6"/></svg>`;
    return raw.replace('width="22" height="22"', `width="${size}" height="${size}"`);
  }

  let brandMarkCount = 0;
  function mtBrandLogoSvg(size = 26) {
    const gradientId = 'mtPrismPlate' + (++brandMarkCount);
    return `<svg xmlns="http://www.w3.org/2000/svg" class="mt-brand-emblem" width="${size}" height="${size}" viewBox="0 0 128 128" aria-hidden="true"><defs><linearGradient id="${gradientId}" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#d9d8ff"/><stop offset=".54" stop-color="#a6a1ff"/><stop offset="1" stop-color="#7972ed"/></linearGradient></defs><rect x="3" y="3" width="122" height="122" rx="31" fill="#101126"/><rect x="4" y="4" width="120" height="120" rx="30" fill="none" stroke="#3d3b66" stroke-width="2"/><path fill="url(#${gradientId})" d="M29 89V40a4 4 0 0 1 6-3.5l29 17 29-17a4 4 0 0 1 6 3.5v49H83V60L64 71 45 60v29z"/><path fill="#eeedff" d="m56 76 17 10-17 10z"/><path d="M91 27h8m-4-4v8" stroke="#e7e4ff" stroke-width="2" stroke-linecap="round"/></svg>`;
  }

  function hydrateMtIcons(rootEl) {
    const scope = rootEl || document;
    scope.querySelectorAll("[data-mt-icon]").forEach((el) => {
      const name = el.getAttribute("data-mt-icon");
      const sz = parseInt(el.getAttribute("data-mt-size") || "15", 10);
      if (name === "brand") el.innerHTML = mtBrandLogoSvg(sz);
      else if (name === "google") el.innerHTML = mtGoogleSvg(sz);
      else el.innerHTML = mtIcon(name, sz);
    });
  }

  globalScope.mtIcon = mtIcon;
  globalScope.mtGoogleSvg = mtGoogleSvg;
  globalScope.mtAgentLogo = mtAgentLogo;
  globalScope.mtBrandLogoSvg = mtBrandLogoSvg;
  globalScope.hydrateMtIcons = hydrateMtIcons;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => hydrateMtIcons(document));
  } else {
    hydrateMtIcons(document);
  }
})(typeof window !== "undefined" ? window : globalThis);
