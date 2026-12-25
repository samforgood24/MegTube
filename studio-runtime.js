;/* icons.js */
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

;/* app.js */
// MegTube AI 8.0 Pro - Web Studio Client Application
const API_BASE = (typeof window !== "undefined" && window.location && window.location.origin && window.location.origin.startsWith("http"))
  ? `${window.location.origin}/api`
  : "http://127.0.0.1:8765/api";
const API_ROOT = API_BASE.replace(/\/api\/?$/, "");

function resolveMediaUrl(url) {
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("data:") || url.startsWith("blob:")) {
    return url;
  }
  const baseHost = API_BASE.replace(/\/api\/?$/, "");
  return `${baseHost}${url.startsWith("/") ? "" : "/"}${url}`;
}

// State
let currentProject = {
  youtube_url: "",
  intel: null,
  script: "",
  scenes: [],
  selectedFormat: "image",
  selectedStyle: "auto_match",
  audioSegments: [],
  queue: []
};

// DOM Cache
const navItems = document.querySelectorAll(".nav-item");
const tabPanes = document.querySelectorAll(".tab-pane");
const pageHeading = document.getElementById("page-heading");
const pageSubheading = document.getElementById("page-subheading");
const bridgeStatusText = document.getElementById("bridge-status-text");
const extensionStatusText = document.getElementById("extension-status-text");

// Tab Headings Mapping
const TAB_HEADINGS = {
  "tab-bulk-images": { title: "Bulk Images", sub: "Create and collect scene images through the Flow companion" },
  "tab-bulk-videos": { title: "Bulk Flow Videos", sub: "Send styled text-to-video jobs to the Flow companion" },
  "tab-reference-video": { title: "Reference Video", sub: "Create a still image and use it as the video's start frame" },
  "tab-hub": { title: "Studio Hub", sub: "Open a project, review a cut or start a new story" },
  "tab-dashboard": { title: "Studio Dashboard", sub: "Autonomous YouTube to Google Flow Video Automation" },
  "tab-step1-scrape": { title: "Step 1: Reference research", sub: "Review captions and reference material before writing your own story" },
  "tab-step2-metadata": { title: "Step 2: Metadata & Thumbnails", sub: "Title, description, tags, and thumbnail from the script" },
  "tab-step3-script": { title: "Step 3: Narration script", sub: "Choose the pace and write a strong opening" },
  "tab-step4-segment": { title: "Step 4: Storyboard Cuts", sub: "4-8s Narrative Scene Fragments & Timing Offsets" },
  "tab-step5-voice": { title: "Step 5: Neural Voiceover", sub: "Check pronunciation, emotion and timing" },
  "tab-step6-prompts": { title: "Step 6: Consistent Prompts", sub: "Character Anchor & Environment Anchor Continuity" },
  "tab-step7-modal": { title: "Step 7: Format & Model Gate", sub: "Select AI Images vs Video, Generation Model & Variants" },
  "tab-step8-extension": { title: "Step 8: Extension Autopilot", sub: "Push Prompts to Chrome Sidebar & Real-Time Sync" },
  "tab-step9-verify": { title: "Step 9: Media review", sub: "Find missing assets and retry individual shots" },
  "tab-step10-merger": { title: "Step 10: Timeline Merger", sub: "Synchronize Visuals & Timed Audio Narration" },
  "tab-step11-effects": { title: "Step 11: Visual Effects", sub: "Cinematic LUT Color Grading & Framing Overlays" },
  "tab-step12-motion": { title: "Step 12: Camera Motion", sub: "25 Ken Burns S-Curve & 0-3s Kinetic Hook Text" },
  "tab-step13-music": { title: "Step 13: Background Music", sub: "Soothing BGM Ducked to -20 dB to -24 dB (-22 dB Default)" },
  "tab-step14-render": { title: "Step 14: Master Video Render", sub: "1080p Broadcast MP4 with Animated Subtitles" },
  "tab-step15-delivery": { title: "Step 15: Final PC Delivery", sub: "Packaged Master Folder, YouTube SEO Bundle & Playback" },
  "tab-mcp-hub": { title: "AI Agent Hub", sub: "Connect MegTube Pro & Ultra Directly to AI Coding Assistants" },
  "tab-account": { title: "Plans & Billing", sub: "Profile, Usage Quota, Payment Cards & Subscription Invoices" },
  "tab-settings": { title: "Preferences", sub: "AI Models, Studio Audio & Workspace Settings" }
};

const STEP_SLUGS = {
  1: "tab-step1-scrape",
  2: "tab-step2-metadata",
  3: "tab-step3-script",
  4: "tab-step4-segment",
  5: "tab-step5-voice",
  6: "tab-step6-prompts",
  7: "tab-step7-modal",
  8: "tab-step8-extension",
  9: "tab-step9-verify",
  10: "tab-step10-merger",
  11: "tab-step11-effects",
  12: "tab-step12-motion",
  13: "tab-step13-music",
  14: "tab-step14-render",
  15: "tab-step15-delivery"
};

let currentStepNumber = 1;

// Global active angle and thumbnail states
let activeTwistedAngle = null;
let activeAiThumbPrompt = "";
let activeBadgeText = "UNTOLD TRUTH";

// 15 Reverse-Engineering Master Prompts Suite
const MASTER_VIRAL_PROMPTS = {
  1: {
    step: 1,
    title: "Step 1: Full-Video YouTube Reverse-Engineering Intake",
    subtitle: "Reverse-Engineers Title, Description, Tags, Thumbnail, Video Theme, Frames & Transcript",
    formula: "Extract the pasted YouTube URL's entire blueprint: Title hook pattern & triggers, Description SEO chapters & entities, 30 format-locked tags, Thumbnail composition & dominant color palette, sampled video frames (0%-100%), Video Theme, and true WPM cadence.",
    prompt: `You are the MaxTube Master YouTube Video Reverse-Engineering System.
Forensically reverse-engineer every component of the target YouTube URL:
1. Title DNA: Extract exact hook formula, numeric/curiosity triggers, core entities, and character count budget.
2. Description SEO DNA: Isolate 150-char search fold hook, topic keywords, chapters/timestamps, and remove promo clutter.
3. Tags DNA: Extract competitor seed keywords + long-tail search queries strictly matched to video format (Shorts vs Long-Form).
4. Thumbnail Forensics: Map focal layout quadrant, brightness/contrast mood, dominant hex/color palette, text zone, and art medium.
5. Video Theme & Frame Medium: Classify true genre/theme, measure source WPM & cut frequency, and lock character/environment style.`
  },
  2: {
    step: 2,
    title: "Step 2: Reverse-Engineered Metadata & Thumbnail Replica",
    subtitle: "Rebuilds Title Formula, SEO Description, 30 Niche Tags & Reference-Matched Thumbnail",
    formula: "Apply the URL's reverse-engineered Title DNA, Description SEO hierarchy, format-locked 30 tags (no false #shorts on long videos), and Thumbnail Forensics (layout, palette & style medium) into 4 twisted high-CTR packages.",
    prompt: `You are a YouTube packaging reverse-engineer. Using Step 1's Reverse-Engineering Blueprint:
1. Recreate the URL's Title Formula across 4 high-CTR twisted angles keeping core search entities intact.
2. Build Description SEO preserving the competitor's chapter cadence and first-150-char search fold hook without spam URLs.
3. Blend competitor seed tags + long-tail queries matched to video theme and duration (<=60s Shorts vs >60s Long-Form).
4. Formulate Next-Gen Thumbnail Replica prompts cloning the reference thumbnail's focal side, palette colors, text zone, and detected art medium.`
  },
  3: {
    step: 3,
    title: "Step 3: Reverse-Engineered Script Architecture",
    subtitle: "Matches URL Theme, 0-3s Hook Structure, WPM Pacing & ±10% Duration Lock",
    formula: "Recreate the reverse-engineered video's exact structural pacing, opening hook trigger, narrative act arc, and duration (±10% at source WPM) with original copyright-free writing and complete grammatical sentences.",
    prompt: `REVERSE-ENGINEERED SCRIPT & HOOK DIRECTIVES:
1. Hook Replication (0-3s): Open using the reverse-engineered tension trigger from Step 1 immediately—strictly NO filler greetings.
2. Duration & WPM Lock: Match the competitor video's measured length (±10%) at target WPM with complete grammatical sentences (never chop mid-phrase).
3. Theme & Arc Alignment: Follow the extracted 5-Act story curve (Hook -> Escalation -> Turning Point -> Climax -> Resolution Loop).
4. Audience Curiosity Loop: Weave in extracted key facts and audience curiosity questions from the URL research dossier.`
  },
  4: {
    step: 4,
    title: "Step 4: Reverse-Engineered Storyboard & Emotion Beats",
    subtitle: "Sentence-Clean Cuts Aligned to Source Rhythm + Scene Emotion Tags",
    formula: "Break the reverse-engineered script strictly at clean sentence/clause pauses matching the source video's visual cut rhythm, assigning camera angles and scene-level emotional acting cues.",
    prompt: `Reverse-engineer visual cut pacing from the competitor timeline:
1. Cut strictly at natural sentence/phrase boundaries—never end a scene mid-sentence ('The.' / 'all.').
2. Match cut rhythm (4-8s per cut) to hold visual momentum across the entire video duration.
3. Annotate every scene with camera angle, shot type, and real emotional delivery state matching the video's theme.`
  },
  5: {
    step: 5,
    title: "Step 5: Complete-Pass Continuous Voice + Emotion Sculpting",
    subtitle: "Synthesizes Complete Voice at Once, Then Applies Per-Scene Emotions",
    formula: "Synthesize the ENTIRE unbroken script AT ONCE so prosody and breath flow continuously across every sentence, then apply scene-by-scene emotional dynamics (whispered suspense, reveal pauses, urgent climax lift, warm empathy) matched to the video theme.",
    prompt: `COMPLETE VOICE + EMOTION REVERSE-ENGINEERING DIRECTIVES:
1. Synthesize the complete script AT ONCE in one continuous unbroken performance (zero cold-start clipped scenes).
2. Align exact word boundaries cleanly via native WordBoundary or local Whisper alignment at breath valleys.
3. Sculpt per-scene emotion curves matching the reverse-engineered Video Theme: intimate quiet drops for suspense (-2.8 dB), dramatic reveal stillness pauses, energetic climax projection (+2.2 dB), warm booth air, and zero robotic flatness.`
  },
  6: {
    step: 6,
    title: "Step 6: Reverse-Engineered Visual Theme & Frame-Locked Prompts",
    subtitle: "Locks Prompts to URL Theme, Extracted Palette, Art Medium & Continuity Anchors",
    formula: "Lock every visual generation prompt to the reverse-engineered Video Theme, Thumbnail Color Palette, Frame-Detected Art Medium (2D Stick-Figure / 3D Sketch / Anime / Photorealistic), and Character/Environment anchors.",
    prompt: `REVERSE-ENGINEERED VISUAL PROMPT SCHEMA:
1. Video Theme & Mood Lock: Inherit the exact reverse-engineered genre mood and lighting atmosphere across every scene.
2. Medium & Palette Fidelity: Strictly match the art medium detected from sampled competitor frames + extracted thumbnail palette.
3. Continuity Anchors: Embed persistent Character Anchor & Environment Anchor inside all prompts without leakage.
4. Clean Visual Frame: --no text, no watermark, no logo, no blur (and anti-realism tags whenever animated style is locked).`
  },
  7: {
    step: 7,
    title: "Step 7: Reverse-Engineered Format, Aspect & Model Gate",
    subtitle: "Auto-Matches 16:9 Long-Form vs 9:16 Shorts & Optimal Flow Model",
    formula: "Lock aspect ratio (9:16 for <=60s Shorts vs 16:9 widescreen for long-form) and model selection from the reverse-engineered video blueprint with 1 curated asset budget per scene cut.",
    prompt: `Reverse-Engineered Format & Model Gate:
1. Aspect Match: Auto-align 9:16 vertical vs 16:9 widescreen from the source YouTube URL format.
2. Style-Optimal Model: Route to Nano Banana 2.1 / Veo models compatible with the locked theme & medium.
3. 1-Card Budgeting: Queue 1 high-coherence asset per scene beat cleanly.`
  },
  8: {
    step: 8,
    title: "Step 8: Stealth Chrome Extension Autopilot Dispatch",
    subtitle: "Human-Paced 6-9s Randomized Injection & Single-Click Leftover Retry",
    formula: "Dispatch theme-locked visual prompts through the Extension Bridge to Chrome Sidepanel with 6-9s randomized stealth intervals, max-2 active throttle, and 1-click leftover recovery.",
    prompt: `Stealth Google Flow Extension Dispatch:
1. Preserve exact scene_idx mapping and style/theme prompt integrity on the Bridge queue.
2. Enforce 6-9s randomized stealth pacing without invasive page DOM mutation or attribute tampering.
3. Webhook captures generated renders directly into the project folder in real time.`
  },
  9: {
    step: 9,
    title: "Step 9: 100% Scene Coverage & Theme Consistency Audit",
    subtitle: "Disk Asset Integrity Audit + Contextual Theme-Matched Self-Healing",
    formula: "Audit every reverse-engineered scene index on disk; recover missed scenes cleanly or synthesize theme-matched 1080p keyframes so timeline assembly hits 100% completion.",
    prompt: `Reverse-Engineered Quality Audit Gate:
1. Inspect physical files for 100% scene_idx coverage and valid image/video integrity.
2. Re-queue failed Flow cards cleanly via single-use Retry or run Brain Auto-Fix tuned to the video theme & palette.`
  },
  10: {
    step: 10,
    title: "Step 10: Seamless Master Audio-Visual Timeline Merger",
    subtitle: "Syncs Scene Cuts to Unbroken Complete Voiceover Without AAC Seams",
    formula: "Pair every visual card to exact continuous voice timestamps from Step 5 and use the unbroken master_voiceover.wav stream on final assembly to prevent inter-scene AAC clicks.",
    prompt: `Master Timeline & Continuous Voice Sync:
1. Lock every clip duration strictly to the exact word-aligned scene timestamps from the complete continuous voiceover.
2. Preserve unbroken continuous narration audio through timeline concatenation without re-encoding gaps.`
  },
  11: {
    step: 11,
    title: "Step 11: Reverse-Engineered Theme Color Grading & VFX",
    subtitle: "Auto-Selects LUT Grade Matching Competitor Thumbnail & Video Palette",
    formula: "Apply color grading LUT matched to the reverse-engineered video theme & thumbnail contrast mood (Thriller Bleach, Warm Gold Documentary, Teal & Orange Cinema) without distorting animated artwork.",
    prompt: `Theme-Matched Color Grading & Finishing:
1. Apply the reverse-engineered LUT recommended by Step 1 Video Theme & Thumbnail Palette analysis.
2. Maintain consistent visual contrast and clean framing from scene 1 through the finale.`
  },
  12: {
    step: 12,
    title: "Step 12: Camera Motion & Theme Hook Kinetic Overlay",
    subtitle: "Adaptive S-Curve Motion Cadence & Reverse-Engineered 0-3s Kinetic Badge",
    formula: "Drive smooth S-curve Ken Burns motion aligned with the source video's pacing energy and render the reverse-engineered opening hook badge over 0-3s.",
    prompt: `Kinetic Camera & Opening Hook Directives:
1. Match S-curve zoom/pan energy to the reverse-engineered video pacing profile.
2. Display concise high-contrast 0-3s kinetic hook badge derived from Step 2 packaging.`
  },
  13: {
    step: 13,
    title: "Step 13: Theme-Matched Soundscape & Emotional Ducking",
    subtitle: "Auto-Matches BGM Mood to URL Theme & Ducks -22 dB Under Voice",
    formula: "Select soundtrack mood directly from the reverse-engineered Video Theme, layer 0-3s hook/transition SFX, and lock BGM strictly at -22 dB under the emotion-directed complete narration.",
    prompt: `Reverse-Engineered Soundtrack & Audio Mix:
1. Auto-select BGM mood matching Step 1 Video Theme (Dark Ambient Mystery / Epic Orchestral / Soothing Lo-Fi).
2. Lock BGM ducking cleanly at -22 dB beneath continuous emotional narration + strategic impact/transition SFX.`
  },
  14: {
    step: 14,
    title: "Step 14: Broadcast Render & Mobile Thumbnail Preflight",
    subtitle: "NVENC/x264 CRF 18 Render + Reverse-Engineered Caption Preset & Mobile Check",
    formula: "Run pre-render viral audit against target duration, theme captions, and mobile thumbnail safe zone before rendering fast-start 1080p master MP4 + optional vertical Shorts.",
    prompt: `Master Render & Preflight Directives:
1. Burn reverse-engineered caption style matching the video theme (Thriller Crimson, Documentary Cream, Hormozi Gold, etc.).
2. Encode 1080p CRF 18 master MP4 paired seamlessly with the continuous emotion-directed master audio track.`
  },
  15: {
    step: 15,
    title: "Step 15: Reverse-Engineered YouTube SEO Delivery Bundle",
    subtitle: "Complete 1080p MP4, Replica Thumbnail, SEO Metadata & Research Blueprint",
    formula: "Export final_video.mp4, high-CTR recreated thumbnail, reverse-engineered title/description/tags metadata.txt, subtitles.srt, and 01_Research/research_dossier.json ready to upload.",
    prompt: `Final Reverse-Engineered YouTube Release Package:
1. Package final_video.mp4, recreated 16:9 thumbnail.jpg, metadata.txt (title, chapters description, 30 format-matched tags), and research_dossier.json.
2. Verify all files are ready for 1-click desktop playback or direct YouTube upload.`
  }
};

// Clear stale prompt and input text on step entry
function clearStepPromptAndInputs(stepNumber, options = {}) {
  const force = Boolean(options.force);
  switch (stepNumber) {
    case 1:
      if (options.clearAll) {
        const inp = document.getElementById("scrape-url-input");
        if (inp) inp.value = "";
      }
      break;

    case 2:
      if (force || !currentProject.intel) {
        const tInp = document.getElementById("twisted-title-input");
        if (tInp && !currentProject.title) tInp.value = "";
        const dInp = document.getElementById("twisted-desc-input");
        if (dInp && !currentProject.title) dInp.value = "";
        const pInp = document.getElementById("ai-thumb-prompt-input");
        if (pInp && !activeAiThumbPrompt) pInp.value = "";
      }
      break;

    case 3:
      if (force || !currentProject.script) {
        const scriptNew = document.getElementById("script-new-text");
        if (scriptNew) {
          scriptNew.placeholder = "Paste original narration or generate it with your configured provider.";
        }
      }
      break;

    case 4:
      if (force || !currentProject.scenes || currentProject.scenes.length === 0) {
        const tbody = document.getElementById("storyboard-tbody");
        if (tbody) {
          tbody.innerHTML = `<tr><td colspan="4" class="empty-cell" style="color:#fbbf24;">Fragmenting viral script into 4-8s cinematic scene cuts...</td></tr>`;
        }
      }
      break;

    case 5:
      if (force || !currentProject.audioSegments || currentProject.audioSegments.length === 0) {
        const audioContainer = document.getElementById("audio-segments-container");
        if (audioContainer) {
          audioContainer.innerHTML = `<div class="empty-state-box" style="border:1px dashed rgba(168,85,247,0.4); color:#c084fc;">
            Generate voiceover to check the recorded timing of every scene.
          </div>`;
        }
      }
      break;

    case 6:
      if (force || !currentProject.prompts || currentProject.prompts.length === 0) {
        const promptsContainer = document.getElementById("prompts-container");
        if (promptsContainer) {
          promptsContainer.innerHTML = `<div class="empty-state-box" style="border:1px dashed rgba(52,211,153,0.4); color:#34d399;">
            <strong>Master Prompt Active:</strong> Formulating consistent visual prompts with Character & Environment Anchors...
          </div>`;
        }
      }
      break;
  }
}

// Automatically create step output using master prompt in backend pipeline
async function executeStepMasterPromptPipeline(stepNumber, options = {}) {
  const force = Boolean(options.force);
  const mp = MASTER_VIRAL_PROMPTS[stepNumber];
  if (!mp) return;

  switch (stepNumber) {
    case 1: {
      const url = document.getElementById("scrape-url-input")?.value.trim();
      if (url && (force || !currentProject.intel)) {
        showToast("Step 1 Master Prompt: Reverse-engineering competitor intel...", "info");
        await runScraper(url);
      }
      break;
    }

    case 2:
      if (currentProject.packaging) applyStudioPackaging(currentProject.packaging);
      document.getElementById("btn-proceed-to-step3").textContent = currentProject.packaging
        ? "Approve packaging and open storyboard" : "Write or validate narration";
      break;
    case 3:
      if (force && !await buildStudioScript()) throw new Error("Script validation did not pass.");
      break;
    case 4:
      if (currentProject.scenes.length) populateStoryboardTable(currentProject.scenes);
      break;
    case 5:
      syncVoiceoverGate();
      if (currentProject.scenes.length && (force || !hasVerifiedVoiceover())) {
        await generateStudioVoiceover();
      }
      break;

    case 6: {
      const scenes = currentProject.scenes;
      if (scenes && scenes.length > 0) {
        const hasPrompts = currentProject.prompts && currentProject.prompts.length >= scenes.length;
        if (force || !hasPrompts) {
          showToast("Step 6 Master Prompt: Formulating Consistent Prompts with Anchors...", "info");
          const btnGenPrompts = document.getElementById("btn-generate-flow-prompts");
          if (btnGenPrompts) {
            btnGenPrompts.innerText = "Generating Google Flow Prompts...";
            btnGenPrompts.disabled = true;
          }

          const charInp = document.getElementById("character-anchor-input");
          const envInp = document.getElementById("environment-anchor-input");
          const detectedKey = currentProject.detected_style_key || currentProject.research?.recommended_remake_style_key || currentProject.research?.detected_style_key || "3d_sketch";
          const isAnim = detectedKey !== "photorealistic" && detectedKey !== "dark_cinematic";
          if (charInp && !charInp.value.trim()) {
            const recChar = currentProject.research?.recommended_character_anchor;
            charInp.value = recChar ||
              "Keep only the subjects described in the narration consistent. Add people only when the narration calls for them.";
          }
          if (envInp && !envInp.value.trim()) {
            const recEnv = currentProject.research?.recommended_environment_anchor;
            envInp.value = recEnv || (isAnim
              ? `Handcrafted 3D illustrated concept-art environment with ink-sketched architectural depth and painterly lighting`
              : `Cinematic broadcast environment, volumetric atmospheric lighting, deep cyan and warm amber accent rim lights, 35mm anamorphic depth of field`);
          }

          const charAnchor = charInp?.value.trim() || "";
          const envAnchor = envInp?.value.trim() || "";
          const format = currentProject.selectedFormat || "image";
          let style = currentProject.selectedStyle || "auto_match";
          if (style === "auto_match") style = detectedKey || "3d_sketch";
          const aspectRatio = currentProject.aspect_ratio || "16:9";
          const model = currentProject.selectedModel || "Nano Banana 2.1";

          try {
            const res = await fetch(`${API_BASE}/generate_prompts`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                scenes,
                format,
                style,
                detected_style_key: detectedKey,
                visual_style_profile: currentProject.research?.visual_style_profile || currentProject.intel?.visual_style_profile || {},
                video_theme: currentProject.video_theme || "",
                reverse_engineering_blueprint: currentProject.reverse_blueprint || {},
                aspect_ratio: aspectRatio,
                character_anchor: charAnchor,
                environment_anchor: envAnchor,
                model,
                topic: currentProject.title || currentProject.intel?.title || "",
                key_facts: currentProject.research?.key_facts || []
              })
            });

            let prompts = [];
            if (res.ok) {
              const data = await res.json();
              prompts = data.prompts || [];
            } else {
              prompts = generateFallbackPrompts(scenes, style, format, charAnchor, envAnchor);
            }
            currentProject.prompts = prompts;
            renderPromptCards(prompts);
            showToast(`Step 6 Master Prompt: ${prompts.length} Consistent Prompts Formulated!`, "success");
          } catch (err) {
            console.error("Prompt generation error:", err);
            const prompts = generateFallbackPrompts(scenes, style, format, charAnchor, envAnchor);
            currentProject.prompts = prompts;
            renderPromptCards(prompts);
          } finally {
            if (btnGenPrompts) {
              btnGenPrompts.innerText = "Formulate Google Flow Prompts";
              btnGenPrompts.disabled = false;
            }
          }
        }
      }
      break;
    }

    case 7:
      showToast("Project format: " + studioAspect(), "info");
      break;
    case 8:
      await refreshQueueTable();
      break;

    case 9: {
      showToast("Checking visual files for this project…", "info");
      await runAuditGate();
      break;
    }

    case 10: {
      showToast("Step 10 Master Prompt: Assembling Frame-Accurate Timeline...", "info");
      populateTimelineMerger();
      break;
    }

    case 11:
    case 12:
    case 13:
      break;

    case 14: {
      showToast("Step 14 Master Directives: 1080p Broadcast Render Engine Ready.", "info");
      break;
    }

    case 15: {
      const projTitleEl = document.getElementById("delivery-project-title");
      if (projTitleEl) {
        projTitleEl.innerText = document.getElementById("twisted-title-input")?.value || currentProject.title || "Viral Video Project";
      }
      showToast("Step 15 Master Packaging: Ready for Desktop Delivery & Upload.", "success");
      break;
    }
  }
}

// CapCut UI Audio Feedback Synthesizer (v8.0)
let uiSoundEnabled = localStorage.getItem("maxtube_ui_sfx") !== "false";
let _capcutAudioCtx = null;

function playCapCutTone(type = "click") {
  if (!uiSoundEnabled) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!_capcutAudioCtx) _capcutAudioCtx = new AC();
    if (_capcutAudioCtx.state === "suspended") _capcutAudioCtx.resume();
    const now = _capcutAudioCtx.currentTime;
    const osc = _capcutAudioCtx.createOscillator();
    const gain = _capcutAudioCtx.createGain();
    if (type === "transition") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(380, now);
      osc.frequency.exponentialRampToValueAtTime(660, now + 0.08);
      gain.gain.setValueAtTime(0.03, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.connect(gain); gain.connect(_capcutAudioCtx.destination);
      osc.start(now); osc.stop(now + 0.095);
    } else if (type === "success") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.06);
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(gain); gain.connect(_capcutAudioCtx.destination);
      osc.start(now); osc.stop(now + 0.17);
    } else {
      osc.type = "sine";
      osc.frequency.setValueAtTime(560, now);
      gain.gain.setValueAtTime(0.02, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      osc.connect(gain); gain.connect(_capcutAudioCtx.destination);
      osc.start(now); osc.stop(now + 0.05);
    }
  } catch (e) {}
}
window.playCapCutTone = playCapCutTone;

// Stepper Navigation with View Transitions, Checkpoint Save & Master Pipeline Synthesis
function studioStepBlocker(stepNumber) {
  if (stepNumber >= 9 && usesStep8Reference() &&
      (!step8Verified || step8Verified.signature !== step8Signature() || !currentProject.scenes.every((scene, index) => scene.visual_path === step8Verified.clips[index]))) {
    return "Verify the current Step 8 video scenes before continuing.";
  }
  const scenes = currentProject.scenes || [];
  if (stepNumber >= 9 && usesImportedClips() && !hasVerifiedImport()) {
    return "Import and verify an MP4 for every scene in Step 8.";
  }
  if (stepNumber >= 4 && (!scenes.length || !currentProject.packaging ||
      document.getElementById("script-new-text").value.trim() !== currentProject.script)) {
    return "Validate your current narration in Step 3 and review packaging before continuing.";
  }
  if (stepNumber >= 6 && !hasVerifiedVoiceover()) {
    return "Generate narration for every scene in Step 5 before continuing.";
  }
  if (stepNumber >= 10 && !scenes.every(scene => scene.visual_path || scene.image_path)) {
    return "Complete the visual asset check in Step 9 before continuing.";
  }
  if (stepNumber === 15 && (!lastRenderedVideoPath || currentProject.renderedScope !== currentProject.assetProject)) {
    return "Render this version of the project in Step 14 before opening delivery.";
  }
  return "";
}

async function goToStep(stepNumber, options = {}) {
  const blocker = studioStepBlocker(stepNumber);
  if (blocker) {
    showToast(blocker, "error");
    return false;
  }
  if (stepNumber >= 9 && usesStep8Reference() && step8Verified) {
    try {
      const response = await fetch(API_BASE + "/step8_video?batch=" + encodeURIComponent(step8Verified.batch), {cache:"no-store"});
      const status = await response.json();
      if (!response.ok || status.state !== "ready") throw Error(status.error || "Step 8 clips are unavailable.");
    } catch (error) {
      showToast(error.message, "error");
      return false;
    }
  }
  const prevStep = currentStepNumber || 1;
  const direction = stepNumber >= prevStep ? "forward" : "backward";
  currentStepNumber = stepNumber;
  const tabId = STEP_SLUGS[stepNumber] || "tab-step1-scrape";
  const stepper = document.getElementById("stepper-nav-wrapper");
  if (stepper) stepper.style.display = "block";

  // Update pills
  for (let s = 1; s <= 15; s++) {
    const pill = document.getElementById(`step-pill-${s}`);
    if (pill) {
      pill.classList.toggle("active", s === stepNumber);
      const complete = {
        1: Boolean(currentProject.intel?.title), 2: Boolean(currentProject.packaging),
        3: Boolean(currentProject.script && currentProject.scenes.length),
        5: Boolean(currentProject.scenes.length && currentProject.scenes.every(scene => scene.audio_path)),
        14: Boolean(lastRenderedVideoPath && currentProject.renderedScope === currentProject.assetProject)
      };
      pill.classList.toggle("completed", Boolean(complete[s]));
    }
  }

  // Switch tab pane with directional View Transition + CapCut tone
  await switchTab(tabId, direction);
  if (currentStepNumber !== stepNumber) return;

  // Scroll active stepper item into view
  const activePill = document.getElementById(`step-pill-${stepNumber}`);
  if (activePill && activePill.scrollIntoView) {
    activePill.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }

  // Crash-safe step checkpoint persistence
  try {
    const projTitle = document.getElementById("twisted-title-input")?.value.trim() || currentProject.title || "Untitled";
    fetch(`${API_BASE}/checkpoint`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ project_title: projTitle, step: stepNumber, currentProject })
    }).catch(() => {});
  } catch (e) {}

  // 1. Clear old / stale prompt and input text for destination step
  clearStepPromptAndInputs(stepNumber, options);

  // 2. Automatically execute master prompt backend pipeline for destination step
  await executeStepMasterPromptPipeline(stepNumber, options);
  return true;
}

// Expose globally
window.goToStep = goToStep;
window.executeStepMasterPromptPipeline = executeStepMasterPromptPipeline;
window.clearStepPromptAndInputs = clearStepPromptAndInputs;
window.MASTER_VIRAL_PROMPTS = MASTER_VIRAL_PROMPTS;

// Navigation with progressive View Transitions API
function switchTab(tabId, direction = "forward") {
  playCapCutTone("transition");
  const applyDomUpdate = () => {
    const isPipelineStep = tabId.startsWith("tab-step");
    document.getElementById("step-skill-link").hidden = !isPipelineStep;
    if (isPipelineStep) document.getElementById("step-skill-link").href = "./skills-step-" + currentStepNumber + ".md";
    const stepper = document.getElementById("stepper-nav-wrapper");
    if (stepper) {
      stepper.style.display = isPipelineStep ? "block" : "none";
    }

    const sidebarNavItems = document.querySelectorAll(".sidebar-nav .nav-item");
    sidebarNavItems.forEach(item => {
      if (item.dataset.tab === "tab-pipeline") {
        item.classList.toggle("active", isPipelineStep);
      } else {
        item.classList.toggle("active", item.dataset.tab === tabId);
      }
    });

    const allPanes = document.querySelectorAll(".tab-pane");
    allPanes.forEach(pane => {
      pane.classList.toggle("active", pane.id === tabId);
    });

    const headingInfo = TAB_HEADINGS[tabId] || { title: "MegTube", sub: "v8.0 Pro Studio" };
    if (pageHeading) pageHeading.innerText = headingInfo.title;
    if (pageSubheading) pageSubheading.innerText = headingInfo.sub;
    if (tabId === "tab-mcp-hub" && typeof loadMcpStatus === "function" && !window._lastMcpStatus) {
      loadMcpStatus();
    }
  };

  if (typeof document.startViewTransition === "function") {
    try {
      const transition = document.startViewTransition({ update: applyDomUpdate, types: [direction] });
      transition.ready.catch(() => {}); // A newer navigation can skip the animation.
      return transition.updateCallbackDone;
    } catch (e) {
      // Fallback for browsers lacking object signature support
      const transition = document.startViewTransition(applyDomUpdate);
      transition.ready.catch(() => {});
      return transition.updateCallbackDone;
    }
  }
  applyDomUpdate();
}

// Wire sidebar navigation items
document.querySelectorAll(".sidebar-nav .nav-item").forEach(item => {
  item.addEventListener("click", () => {
    if (item.dataset.tab === "tab-pipeline") {
      goToStep(currentStepNumber || 1);
    } else {
      switchTab(item.dataset.tab);
    }
  });
});

// Wire horizontal stepper pills
document.querySelectorAll(".stepper-item").forEach(item => {
  item.addEventListener("click", () => {
    const targetStep = parseInt(item.dataset.stepTarget, 10);
    if (targetStep) goToStep(targetStep);
  });
});

// Step card clicks on Dashboard
document.querySelectorAll(".step-card").forEach(card => {
  card.addEventListener("click", () => {
    const step = parseInt(card.dataset.step, 10) || 1;
    goToStep(step);
  });
});

// Bridge Daemon Status Poller
async function pollBridgeStatus() {
  try {
    const res = await fetch(`${API_BASE}/status`);
    if (res.ok) {
      const data = await res.json();
      const port = new URL(API_BASE).port;
      bridgeStatusText.innerText = port ? `Bridge: Online (${port})` : "Bridge: Online";
      bridgeStatusText.parentElement.style.color = "#10b981";
      document.getElementById("stat-status-badge").innerText = "ONLINE";
      document.getElementById("stat-pending-prompts").innerText = data.pending_count || 0;
      document.getElementById("stat-captured-assets").innerText = data.completed_count || 0;

      // Check extension connectivity
      const isExtConnected = (data.last_ping_delta || 0) < 15;
      extensionStatusText.innerText = isExtConnected ? "Extension: Connected" : "Extension: Awaiting Sidepanel";
      extensionStatusText.style.color = isExtConnected ? "#38bdf8" : "#94a3b8";

      // Update live MCP Agent telemetry pill
      if (typeof updateWebMcpTelemetryUI === "function") {
        updateWebMcpTelemetryUI(data.mcp_telemetry || {}, data.mcp_connected);
      }
    }
  } catch (e) {
    bridgeStatusText.innerText = "Bridge: Offline";
    bridgeStatusText.parentElement.style.color = "#f43f5e";
    document.getElementById("stat-status-badge").innerText = "OFFLINE";
  }
}
setInterval(pollBridgeStatus, 3000);
pollBridgeStatus();

// Topbar actions
document.getElementById("btn-open-flow-web").addEventListener("click", () => {
  window.open("https://flow.google.com/", "_blank");
});
document.getElementById("btn-sync-all-extension").addEventListener("click", syncAllToExtension);

// Dashboard Quick Analyze
document.getElementById("dash-btn-analyze").addEventListener("click", () => {
  const url = document.getElementById("dash-yt-url").value.trim();
  if (!url) return showToast("Please paste a valid YouTube URL!", "error");
  document.getElementById("scrape-url-input").value = url;
  goToStep(1);
});

// STEP 1: YouTube Scraper
document.getElementById("btn-run-scrape").addEventListener("click", () => {
  const url = document.getElementById("scrape-url-input").value.trim();
  if (!url) return showToast("Please enter a YouTube video URL!", "error");
  runScraper(url);
});

async function runScraper(url) {
  const progressBox = document.getElementById("scrape-progress-box");
  const progressFill = document.getElementById("scrape-progress-fill");
  const progressLabel = document.getElementById("scrape-progress-label");
  const resultsCard = document.getElementById("scrape-results-card");

  progressBox.style.display = "block";
  resultsCard.style.display = "none";
  progressFill.style.width = "20%";
  progressLabel.innerText = "Connecting to YouTube and extracting intelligence...";

  try {
    const res = await fetch(`${API_BASE}/scrape_youtube`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url, script_first: true })
    });

    progressFill.style.width = "75%";
    progressLabel.innerText = "Parsing transcript and analyzing viral hooks...";

    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.status !== "success") {
      throw new Error(data.error || `HTTP ${res.status}: Failed to extract video intelligence`);
    }

    progressFill.style.width = "100%";
    progressLabel.innerText = "Analysis Complete!";

    resetStudioProduction();
    currentProject.packaging = null;
    currentProject.youtube_url = url;
    currentProject.intel = data;
    document.getElementById("intel-transcript-heading").textContent = ({
      youtube_captions: "Transcript from YouTube captions",
      speech_recognition: "Transcript from speech recognition",
      description_summary: "Source notes from the description (captions unavailable)",
      youtube_auto_captions: "YouTube automatic captions"
    })[data.transcript_source] || "Source transcript unavailable";
    if (typeof applyReverseEngineeringBlueprint === "function") {
      applyReverseEngineeringBlueprint(data);
    }

    // Populate Results
    const sourceThumbnail = document.getElementById("intel-thumb-img");
    sourceThumbnail.hidden = !data.thumbnail;
    if (data.thumbnail) sourceThumbnail.src = data.thumbnail;
    else sourceThumbnail.removeAttribute("src");
    document.getElementById("intel-duration").innerText = data.duration ? formatTime(data.duration) : "Duration unavailable";
    document.getElementById("intel-title").innerText = data.title || "Competitor Video";
    const srcTag = data.metadata_source === "youtube_api" ? " • YouTube Data API" : data.fallback_mode ? " • Limited YouTube preview" : " • YouTube extractor";
    document.getElementById("intel-description").textContent = data.description || "No source description was returned.";
    const unavailable = data.unavailable_fields || [];
    document.getElementById("intel-metadata-status").textContent = unavailable.length
      ? "Source fields unavailable: " + unavailable.join(", ") + "." : "";
    const chapters = document.getElementById("intel-chapters");
    chapters.replaceChildren();
    for (const chapter of data.chapters?.length ? data.chapters : [{title:"No published chapters returned."}]) {
      const item = document.createElement("li");
      item.textContent = Number.isFinite(chapter.start_time) ? formatTime(chapter.start_time) + " " + chapter.title : chapter.title;
      chapters.append(item);
    }
    const views = Number.isFinite(data.view_count) && !unavailable.includes("view_count")
      ? `${data.view_count.toLocaleString()} views` : "View count unavailable";
    document.getElementById("intel-views").textContent = views + srcTag;

    // Tags
    const tagsCloud = document.getElementById("intel-tags-cloud");
    tagsCloud.innerHTML = "";
    if (!data.tags?.length) tagsCloud.textContent = "No source tags were returned.";
    (data.tags || []).forEach(t => {
      const span = document.createElement("span");
      span.className = "tag-pill";
      span.innerText = `#${t}`;
      tagsCloud.appendChild(span);
    });

    // Alt Titles
    const altTitlesList = document.getElementById("intel-alt-titles");
    altTitlesList.innerHTML = "";
    (data.viral_titles || [
      "The SHOCKING Truth About " + data.title,
      "What They NEVER Told You About This...",
      "Why Everyone Is Wrong About " + data.title,
      "The Insane Secret Behind " + data.title,
      "This Changed Everything Forever."
    ]).forEach(title => {
      const div = document.createElement("div");
      div.className = "alt-title-item";
      div.innerText = `${title}`;
      div.addEventListener("click", () => {
        document.getElementById("intel-title").innerText = title;
        showToast(`Selected title: "${title}"`, "info");
      });
      altTitlesList.appendChild(div);
    });

    // Transcript
    document.getElementById("intel-transcript-text").innerText = data.transcript || "Source speech unavailable. Paste a verified transcript or supply your own narration in Step 3.";

    // POPULATE TWISTED ANGLES & METADATA STUDIO
    const sourcePreview = document.getElementById("step2-ref-thumb-img");
    if (data.thumbnail) sourcePreview.src = data.thumbnail;
    else sourcePreview.removeAttribute("src");
    sourcePreview.style.display = data.thumbnail ? "block" : "none";
    document.getElementById("step2-ref-thumb-ph").style.display = data.thumbnail ? "none" : "";

    // Pre-fill Step 3 Script & Duration Lock
    document.getElementById("script-original-text").value = data.transcript || "";
    const dur = Math.round(Number(data.duration));
    const durationSelect = document.getElementById("rewrite-duration");
    durationSelect.querySelector("[data-source-duration]")?.remove();
    if (dur > 0 && ![...durationSelect.options].some(option => Number(option.value) === dur)) {
      const option = new Option("Match source (" + formatTime(dur) + ")", String(dur));
      option.dataset.sourceDuration = "true";
      durationSelect.add(option);
    }
    durationSelect.value = dur > 0 ? String(dur) : "auto";
    const targetWords = Math.round((dur / 60) * 140);
    const minWords = Math.round(targetWords * 0.90);
    const maxWords = Math.round(targetWords * 1.10);
    const minDur = Math.round(dur * 0.90);
    const maxDur = Math.round(dur * 1.10);
    const pacingPill = document.getElementById("script-target-pacing-text");
    if (pacingPill) {
      pacingPill.textContent = dur > 0
        ? `Locked to ${formatTime(dur)} (±10%: ${formatTime(minDur)} - ${formatTime(maxDur)}) | Target: ${targetWords} words (${minWords}-${maxWords})`
        : "Source duration unavailable. Select a duration for the new narration.";
    }

    setTimeout(() => {
      progressBox.style.display = "none";
      resultsCard.style.display = "block";
    }, 400);

  } catch (err) {
    progressBox.style.display = "none";
    showToast(`Scrape failed: ${err.message}.`, "error");

  }
}

// Global active angle and thumbnail states (initialized at top level)

// Queue AI Thumbnail to Google Flow
document.getElementById("btn-queue-thumb-flow")?.addEventListener("click", async () => {
  if (!currentProject.packaging) return showToast("Validate the script to create its thumbnail brief.", "error");
  const prompt = document.getElementById("ai-thumb-prompt-input")?.value.trim() || activeAiThumbPrompt;
  const badge = activeBadgeText || currentProject.packaging.title.split(/\s+/).slice(0, 5).join(" ");
  if (!prompt) {
    return showToast("Please enter an AI thumbnail prompt!", "error");
  }

  const btn = document.getElementById("btn-queue-thumb-flow");
  const origText = btn.innerText;
  btn.innerText = "Queueing to Flow...";
  btn.disabled = true;

  try {
    const res = await fetch(`${API_BASE}/queue_thumbnail`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prompt,
        badge_text: badge,
        project_title: assetProject()
      })
    });
    const data = await res.json();
    if (!res.ok || data.status !== "success") {
      throw new Error(data.error || "Failed to queue thumbnail");
    }
    btn.innerText = "Queued to Google Flow!";
    showToast("AI Thumbnail prompt queued for Google Flow generation! Check Extension Sidepanel.", "success");
    setTimeout(() => {
      btn.innerText = origText;
      btn.disabled = false;
    }, 2500);
  } catch (err) {
    btn.innerText = origText;
    btn.disabled = false;
    showToast(`Queue failed: ${err.message}`, "error");
  }
});

// Copy Helpers for YouTube Studio & Clipboard
window.copyTwistedTitle = function() {
  const t = document.getElementById("twisted-title-input")?.value || "";
  if (!t) return showToast("No title to copy", "error");
  navigator.clipboard.writeText(t);
  showToast("Title copied to clipboard!", "success");
};

window.copyTwistedDescription = function() {
  const d = document.getElementById("twisted-desc-input")?.value || "";
  if (!d) return showToast("No description to copy", "error");
  navigator.clipboard.writeText(d);
  showToast("SEO Description copied to clipboard!", "success");
};

window.copyTwistedTags = function() {
  const pills = document.querySelectorAll("#twisted-tags-cloud .tag-pill");
  const tags = Array.from(pills).map(p => p.innerText.replace(/^#/, "").trim()).filter(Boolean);
  if (!tags.length) return showToast("No tags to copy", "error");
  const csv = tags.join(", ");
  navigator.clipboard.writeText(csv);
  showToast(`Copied ${tags.length} comma-separated tags for YouTube Studio!`, "success");
};

window.copyAiThumbPrompt = function() {
  const p = document.getElementById("ai-thumb-prompt-input")?.value || "";
  if (!p) return showToast("No thumbnail prompt to copy", "error");
  navigator.clipboard.writeText(p);
  showToast("AI Thumbnail Prompt copied to clipboard!", "success");
};

// STEP 3: Viral Script Rewriter (Unique-Angle Aware)
function assetProject() {
  return currentProject.assetProject ||= "studio-" + crypto.randomUUID();
}

function studioAspect() {
  return currentProject.aspect_ratio || "16:9";
}

function resetStudioProduction() {
  currentProject.packaging = null;
  document.getElementById("script-package-angle").textContent = "Validate your narration to create its angle and packaging.";
  for (const id of ["twisted-title-input", "twisted-desc-input", "ai-thumb-prompt-input", "custom-thumb-badge-input"]) {
    document.getElementById(id).value = "";
  }
  for (const id of ["twisted-tags-cloud", "thumb-concepts-row", "ai-thumb-badge-preview"]) {
    document.getElementById(id).replaceChildren();
  }
  Object.assign(currentProject, {
    assetProject: "studio-" + crypto.randomUUID(), visualAssetProject: "", script: "", scenes: [],
    audioSegments: [], prompts: [], queue: []
  });
  currentProject.masterAudioUrl = "";
  syncVoiceoverGate();
  document.getElementById("script-new-text").value = "";
  populateStoryboardTable([]);
}

function packagingInputs() {
  const intel = currentProject.intel || {};
  return {
    title: intel.title || currentProject.title || "Original Video",
    duration: Number(document.getElementById("rewrite-duration").value) || intel.duration || 60,
    description: intel.description || "",
    tags: intel.tags || [],
    visual_style_profile: intel.visual_style_profile || {},
    reverse_engineering_blueprint: currentProject.reverse_blueprint || intel.reverse_engineering_blueprint || {}
  };
}

function packageCurrentNarration(script) {
  const sentences = Array.from(new Intl.Segmenter(undefined, {granularity: "sentence"}).segment(script),
    entry => entry.segment.trim()).filter(Boolean);
  const lead = sentences[0] || script.trim();
  const words = Array.from(new Intl.Segmenter(undefined, {granularity: "word"}).segment(script))
    .filter(entry => entry.isWordLike).map(entry => entry.segment.toLowerCase());
  const stop = new Set("the a an to of and their they our we she he it with in on at for from as by be is was were are that this these those but after before every then when you its".split(" "));
  const frequencies = new Map();
  for (let i = 1; i < words.length; i++) {
    const pair = words.slice(i - 1, i + 1);
    if (pair.some(word => stop.has(word) || !/\p{L}/u.test(word))) continue;
    const tag = pair.join(" ");
    frequencies.set(tag, (frequencies.get(tag) || 0) + 1);
  }
  const tags = [...frequencies].sort((left, right) => right[1] - left[1]).slice(0, 12).map(([word]) => word);
  if (!tags.length) tags.push(...new Set(words.filter(word => !stop.has(word) && /\p{L}/u.test(word))));
  if (!tags.length) throw new Error("Enter a narration with a recognizable subject.");
  return {
    title: lead.replace(/[.!?。！？]+$/u, "").slice(0, 100),
    description: sentences.slice(0, 3).join(" ").slice(0, 5000),
    tags: tags.slice(0, 12),
    unique_angle: lead,
    thumbnail_prompt: "Original YouTube thumbnail, " + studioAspect() + ". Show this story moment: " + lead
      + " Use one clear focal point and a composition readable at phone size. No text or watermark.",
    source: "script"
  };
}

function applyStudioPackaging(metadata) {
  currentProject.packaging = metadata;
  document.getElementById("script-package-angle").textContent = metadata.unique_angle || "";
  currentProject.title = metadata.title || "";
  document.getElementById("twisted-title-input").value = currentProject.title;
  document.getElementById("twisted-desc-input").value = metadata.description || "";
  const chips = document.getElementById("twisted-tags-cloud");
  chips.replaceChildren();
  for (const tag of metadata.tags || []) {
    const chip = document.createElement("span");
    chip.className = "tag-pill";
    chip.textContent = "#" + tag;
    chips.append(chip);
  }
  activeAiThumbPrompt = metadata.ai_thumbnail_prompt || metadata.thumbnail_prompt || "";
  document.getElementById("ai-thumb-prompt-input").value = activeAiThumbPrompt;
  activeBadgeText = metadata.badge_text || "";
  document.getElementById("custom-thumb-badge-input").value = activeBadgeText;
  document.getElementById("ai-thumb-badge-preview").textContent = activeBadgeText;
  const concepts = document.getElementById("thumb-concepts-row");
  concepts.replaceChildren();
  for (const concept of metadata.thumbnail_concepts || []) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn-mini";
    button.textContent = concept.angle;
    button.addEventListener("click", () => {
      document.getElementById("ai-thumb-prompt-input").value = concept.prompt;
      activeBadgeText = concept.badge_text || "";
      document.getElementById("custom-thumb-badge-input").value = activeBadgeText;
      document.getElementById("ai-thumb-badge-preview").textContent = activeBadgeText;
    });
    concepts.append(button);
  }
}

async function buildStudioScript(approvedScript = "") {
  const btn = document.getElementById("btn-generate-script");
  if (btn.disabled) return false;
  btn.disabled = true;
  btn.textContent = approvedScript ? "Validating narration…" : "Writing narration…";
  const scope = assetProject();
  try {
    const res = await fetch(API_BASE + "/rewrite_script", {
      method: "POST", headers: {"Content-Type": "application/json"},
      body: JSON.stringify({
        ...packagingInputs(),
        transcript: document.getElementById("script-original-text").value.trim(),
        source_url: document.getElementById("scrape-url-input").value.trim(),
        approved_script: approvedScript,
        language: document.getElementById("rewrite-lang").value,
        aspect_ratio: studioAspect(),
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Script validation failed.");
    if (!data.script?.trim() || !Array.isArray(data.scenes)) {
      throw new Error("A validated script and storyboard are required.");
    }
    const metadata = data.metadata?.source === "script" && data.metadata.title && data.metadata.description
      && data.metadata.tags?.length && data.metadata.thumbnail_prompt
      ? data.metadata : packageCurrentNarration(data.script);
    if (scope !== assetProject()) return false;
    if (currentProject.scenes.length) resetStudioProduction();
    currentProject.script = data.script;
    currentProject.scenes = data.scenes;
    applyStudioPackaging(metadata);
    document.getElementById("script-new-text").value = data.script;
    document.getElementById("stat-total-scenes").textContent = data.scenes.length;
    const pacing = document.getElementById("script-word-count-display");
    if (pacing) pacing.textContent = data.script.trim().split(/\s+/).length + " words";
    populateStoryboardTable(data.scenes);
    showToast("Script validated. Its title, description, tags, and thumbnail brief are ready in Step 2.", "success");
    return true;
  } catch (error) {
    showToast(error.message, "error");
    return false;
  } finally {
    btn.disabled = false;
    btn.textContent = "Generate narration";
  }
}

document.getElementById("btn-generate-script").addEventListener("click", async () => {
  if (await buildStudioScript()) await goToStep(2);
});

function populateStoryboardTable(scenes) {
  const tbody = document.getElementById("storyboard-tbody");
  tbody.innerHTML = "";
  document.getElementById("storyboard-scene-count").innerText = scenes.length;
  const totalSeconds = scenes.reduce((total, scene) => total + Number(scene.duration || 6), 0);
  document.getElementById("storyboard-average").textContent =
    scenes.length ? "Average scene length: " + (totalSeconds / scenes.length).toFixed(1) + "s" : "Average scene length: —";

  scenes.forEach((sc, idx) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>S${String(idx + 1).padStart(2, '0')}</strong></td>
      <td><textarea class="flow-input storyboard-narration" data-scene-idx="${idx}" style="height:55px; resize:vertical;" readonly title="Edit narration in Step 3 and revalidate.">${escapeHtml(sc.narration || "")}</textarea></td>
      <td><span class="scene-dur-cell">${sc.duration || 6}s</span></td>
      <td><input type="text" class="flow-input storyboard-visual" data-scene-idx="${idx}" value="${escapeHtml(sc.visual_prompt || "")}"></td>
      <td>
        <button type="button" class="btn-mini btn-resynth-scene" data-scene-idx="${idx}" style="background:rgba(0,229,255,0.16); border:1px solid rgba(0,229,255,0.4); color:#00e5ff; padding:5px 8px; cursor:pointer; font-size:11px;">Preview</button>
      </td>
    `;
    tbody.appendChild(tr);

    const narrationEl = tr.querySelector(".storyboard-narration");
    const visualEl = tr.querySelector(".storyboard-visual");
    const resynthBtn = tr.querySelector(".btn-resynth-scene");
    if (narrationEl) {
      narrationEl.addEventListener("input", () => {
        if (scenes[idx]) scenes[idx].narration = narrationEl.value;
      });
    }
    if (visualEl) {
      visualEl.addEventListener("input", () => {
        if (scenes[idx]) scenes[idx].visual_prompt = visualEl.value;
      });
    }
    if (resynthBtn) {
      resynthBtn.addEventListener("click", async () => {
        playCapCutTone("click");
        const orig = resynthBtn.innerText;
        resynthBtn.innerText = "Synth...";
        resynthBtn.disabled = true;
        try {
          const projectTitle = document.getElementById("twisted-title-input")?.value.trim() || currentProject.title || "Video Project";
          const voice = document.getElementById("voice-persona")?.value || "en-US-BrianMultilingualNeural";
          const emotion = document.getElementById("voice-emotion")?.value || "Cinematic Storyteller (ElevenLabs Style)";
          const res = await fetch(`${API_BASE}/regenerate_single_voice`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              project_title: projectTitle,
              scene_idx: idx,
              narration: narrationEl?.value || sc.narration || "",
              voice,
              emotion
            })
          });
          const data = await res.json();
          if (!res.ok || data.status !== "success") throw new Error(data.error || "Audio synth failed");
          scenes[idx].duration = data.duration;
          scenes[idx].audio_path = data.audio_path;
          const durCell = tr.querySelector(".scene-dur-cell");
          if (durCell) durCell.innerText = `${data.duration}s`;
          if (data.audio_url) {
            const audio = new Audio(`${API_BASE.replace(/\/api$/, '')}${data.audio_url}?v=${Date.now()}`);
            audio.play().catch(() => {});
          }
          playCapCutTone("success");
          showToast(`Scene ${idx + 1} synthesized (${data.duration}s)`, "success");
        } catch (err) {
          showToast("Scene preview error: " + err.message, "error");
        } finally {
          resynthBtn.innerText = orig;
          resynthBtn.disabled = false;
        }
      });
    }
  });
}

// STEP 5: Voiceover Engine
function hasVerifiedVoiceover() {
  const scenes = currentProject.scenes || [];
  return scenes.length > 0 && scenes.every(scene => Boolean(scene.audio_path));
}

function syncVoiceoverGate() {
  const ready = hasVerifiedVoiceover();
  document.getElementById("voiceover-gate-badge").textContent = ready ? "Step 5 Complete" : "Step 5 Pending";
  document.getElementById("voiceover-gate-title").textContent = ready ? "Voiceover Audio Ready" : "Voiceover Required";
  document.getElementById("voiceover-gate-help").textContent = ready
    ? "The current scenes have passed narration timing validation."
    : "Generate verified narration for every scene before continuing.";
  document.getElementById("btn-proceed-to-step6").disabled = !ready;
}

async function generateStudioVoiceover() {
  const btn = document.getElementById("btn-generate-audio");
  const container = document.getElementById("audio-segments-container");
  if (btn.disabled) return false;

  const scenes = currentProject.scenes;
  if (!scenes || scenes.length === 0) {
    showToast("Validate narration in Step 3 and create a storyboard first.", "error");
    return false;
  }

  const voice = document.getElementById("voice-persona")?.value || "en-US-AndrewMultilingualNeural";
  const ttsEngine = document.getElementById("voice-tts-engine")?.value || "edge_tts";
  const language = (typeof getActiveTargetLanguage === "function" ? getActiveTargetLanguage() : (document.getElementById("rewrite-lang")?.value || "English"));
  const emotion = document.getElementById("voice-emotion")?.value || "Auto-Dynamic Story Arc (Emotional Realism)";
  const rate = parseFloat(document.getElementById("voice-rate")?.value || "1.0");
  const scope = assetProject();
  for (const scene of scenes) {
    delete scene.audio_path;
    delete scene.audio_url;
  }
  currentProject.audioSegments = [];
  currentProject.masterAudioUrl = "";
  syncVoiceoverGate();

  btn.innerText = "Creating Complete Emotional Voice...";
  btn.disabled = true;
  container.innerHTML = `<div class="empty-state-box">Creating complete continuous voiceover (${ttsEngine}) with ${voice} [${language}] & applying dynamic per-scene emotion [${emotion}]...</div>`;

  try {
    const payloadScenes = scenes.map((sc, idx) => ({
      scene_idx: idx,
      narration: sc.narration || "",
      emotion: sc.emotion || undefined,
      duration: sc.plannedVoiceDuration ||= (sc.duration || 6)
    }));

    const requestVoice = async (engine, pacingRate) => {
      const response = await fetch(`${API_BASE}/generate_voice`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({scenes: payloadScenes, voice, language, tts_engine: engine,
          emotion, rate: pacingRate, project_title: scope, enforce_pacing: true})
      });
      return {response, data: await response.json()};
    };

    let {response, data} = await requestVoice(ttsEngine, rate);
    if (scenes !== currentProject.scenes || scope !== assetProject()) return false;
    let usedWindowsFallback = false;
    const defaultMissedPacing = ttsEngine === "edge_tts" && response.status === 422 &&
      /^Recorded narration is /.test(data.error || "");
    // The local Windows fallback is verified for English. Keep the selected
    // engine and its validation errors for other languages and explicit engines.
    if (defaultMissedPacing && /^English(?:\s|$)/i.test(language)) {
      const firstError = data.error;
      container.textContent = "Default narration missed the timing target. Checking Windows voiceover.";
      ({response, data} = await requestVoice("sapi5", 1));
      if (!response.ok) {
        throw new Error(firstError + " Windows voiceover also failed: " + (data.error || "Unknown error."));
      }
      usedWindowsFallback = true;
    }
    if (!response.ok || data.status !== "success") {
      throw new Error(data.error || "Voiceover synthesis failed.");
    }
    if (scenes !== currentProject.scenes || scope !== assetProject()) return false;
    if (!Array.isArray(data.scenes) || data.scenes.length !== scenes.length ||
        !data.scenes.every(scene => scene?.audio_path && Number(scene.duration) > 0)) {
      throw new Error("The voice engine did not return verified audio for every scene.");
    }

    // Merge generated audio metadata back into the live scene model
    (data.scenes || []).forEach((seg, idx) => {
      if (currentProject.scenes[idx]) {
        currentProject.scenes[idx].audio_path = seg.audio_path;
        currentProject.scenes[idx].audio_url = seg.audio_url;
        currentProject.scenes[idx].duration = seg.duration || currentProject.scenes[idx].duration;
        currentProject.scenes[idx].start_time = seg.start_time;
        currentProject.scenes[idx].end_time = seg.end_time;
      }
    });
    currentProject.audioSegments = data.scenes || [];
    currentProject.projectDir = data.project_dir || currentProject.projectDir;
    currentProject.masterAudioUrl = data.master_audio_url || "";

    container.innerHTML = "";
    (data.scenes || []).forEach((seg, idx) => {
      const row = document.createElement("div");
      row.className = "metric-card";
      row.style.marginBottom = "10px";
      row.innerHTML = `
        <span class="metric-icon"></span>
        <div style="flex:1; min-width:0;">
          <strong>Scene ${String(idx + 1).padStart(2, '0')} • ${escapeHtml(seg.emotion_label || 'Dynamic Storyteller')}</strong>
          <p style="color:#94a3b8; font-size:12px; margin:4px 0;">"${escapeHtml(seg.narration || "")}"</p>
          ${seg.audio_url ? `<audio controls preload="none" style="width:100%; height:34px;" src="${resolveMediaUrl(seg.audio_url)}"></audio>` : ""}
        </div>
        <span style="color:#10b981; font-weight:700; font-size:12px;">${Number(seg.duration || 0).toFixed(1)}s</span>
      `;
      container.appendChild(row);
    });

    if (data.master_audio_url) {
      const master = document.createElement("div");
      master.className = "metric-card";
      master.style.marginBottom = "12px";
      master.innerHTML = `
        <span class="metric-icon"></span>
        <div style="flex:1; min-width:0;">
          <strong>Complete Emotion-Directed Master Track (${Number(data.total_duration || 0).toFixed(1)}s)</strong>
          ${usedWindowsFallback ? "<p>Windows SAPI5 passed the timing check after the default voice missed the target.</p>" : ""}
          <audio controls preload="none" style="width:100%; height:34px; margin-top:6px;" src="${resolveMediaUrl(data.master_audio_url)}"></audio>
        </div>
      `;
      container.prepend(master);
    }
    showToast(`Complete voiceover with dynamic emotions ready for ${(data.scenes || []).length} scene(s)!`, "success");
    return true;
  } catch (e) {
    if (scenes !== currentProject.scenes || scope !== assetProject()) return false;
    const message = e.message.replaceAll("â€“", "–");
    container.innerHTML = `<div class="empty-state-box">Voiceover synthesis failed: ${escapeHtml(message)}</div>`;
    showToast("Voiceover failed: " + message, "error");
    return false;
  } finally {
    btn.innerText = "Generate Voiceover";
    btn.disabled = false;
    syncVoiceoverGate();
  }
}

document.getElementById("btn-generate-audio").addEventListener("click", generateStudioVoiceover);

document.getElementById("btn-preview-edge-voice")?.addEventListener("click", async () => {
  const btn = document.getElementById("btn-preview-edge-voice");
  const bar = document.getElementById("edge-voice-preview-bar");
  const audioEl = document.getElementById("edge-voice-preview-audio");
  const infoEl = document.getElementById("edge-voice-word-info");
  const scenes = currentProject.scenes || [];
  const sampleText = scenes.length
    ? scenes.slice(0, 3).map(s => (s.narration || "").trim()).filter(Boolean).join(" ")
    : "Welcome to MegTube 8.0 Pro powered by HyperFrames motion graphics and expressive Edge-TTS voice synthesis.";

  const voice = document.getElementById("voice-persona")?.value || "en-US-AndrewMultilingualNeural";
  const ttsEngine = document.getElementById("voice-tts-engine")?.value || "edge_tts";
  const language = (typeof getActiveTargetLanguage === "function" ? getActiveTargetLanguage() : (document.getElementById("rewrite-lang")?.value || "English"));
  const emotion = document.getElementById("voice-emotion")?.value || "Auto-Dynamic Story Arc (Emotional Realism)";
  const rateNum = parseFloat(document.getElementById("voice-rate")?.value || "1.0") || 1.0;
  const edgeRate = `${rateNum >= 1 ? "+" : ""}${Math.round((rateNum - 1) * 100)}%`;
  const projectTitle = document.getElementById("twisted-title-input")?.value.trim() || currentProject.title || "HyperFrames_Voice";

  if (btn) {
    btn.disabled = true;
    btn.innerText = "Synthesizing Edge-TTS...";
  }
  try {
    const res = await fetch(`${API_BASE}/hyperframes/edge_tts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: scenes.length ? "" : sampleText,
        scenes: scenes.length ? scenes.map((s, idx) => ({ scene_idx: idx, narration: s.narration || "", emotion: s.emotion })) : null,
        voice,
        language,
        tts_engine: ttsEngine,
        emotion,
        rate: edgeRate,
        project_title: projectTitle
      })
    });
    const d = await res.json();
    if (!res.ok || (d.status !== "success" && d.status !== "completed")) {
      throw new Error(d.error || `HTTP ${res.status}`);
    }
    if (bar) bar.style.display = "flex";
    if (audioEl && d.audio_url) {
      audioEl.src = resolveMediaUrl(d.audio_url);
      audioEl.load();
    }
    if (infoEl) {
      infoEl.textContent = `${Number(d.duration || 0).toFixed(2)}s · ${(d.words || []).length} word timings (HyperFrames synced)`;
    }
    showToast(`Edge-TTS complete! ${(d.words || []).length} word timings ready.`, "success");
  } catch (e) {
    showToast("Edge-TTS preview failed: " + e.message, "error");
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerText = "Preview Edge-TTS + Word Timings";
    }
  }
});

// STEP 6 -> Step 7 navigation is handled by #btn-proceed-to-step7

// STEP 4: Visuals & Prompt Engine
document.querySelectorAll(".choice-card").forEach(card => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".choice-card").forEach(c => c.classList.remove("active"));
    card.classList.add("active");
    const format = card.dataset.format;
    currentProject.selectedFormat = format;

    const styleBox = document.getElementById("style-selection-box");
    styleBox.style.display = format === "stock" ? "none" : "block";
  });
});

document.querySelectorAll(".style-chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".style-chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    currentProject.selectedStyle = chip.dataset.style;
  });
});

document.getElementById("btn-generate-flow-prompts").addEventListener("click", async () => {
  const scenes = currentProject.scenes;
  if (!scenes || scenes.length === 0) return showToast("Please generate a script in Step 3 first!", "error");

  const format = currentProject.selectedFormat || "image";
  let style = currentProject.selectedStyle || "auto_match";
  if (style === "auto_match") style = currentProject.detected_style_key || "banana";
  const detectedKey = currentProject.detected_style_key || style;
  const charAnchor = document.getElementById("character-anchor-input")?.value.trim() ||
    "Keep only the subjects described in the narration consistent. Add people only when the narration calls for them.";
  const envAnchor = document.getElementById("environment-anchor-input")?.value.trim() || "";
  const aspectRatio = currentProject.aspect_ratio || "16:9";
  const model = currentProject.selectedModel || "Nano Banana 2.1";

  const btn = document.getElementById("btn-generate-flow-prompts");
  btn.innerText = "Generating Google Flow Prompts...";
  btn.disabled = true;

  try {
    const res = await fetch(`${API_BASE}/generate_prompts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        scenes, 
        format, 
        style,
        detected_style_key: detectedKey,
        visual_style_profile: currentProject.research?.visual_style_profile || currentProject.intel?.visual_style_profile || {},
        video_theme: currentProject.video_theme || "",
        reverse_engineering_blueprint: currentProject.reverse_blueprint || {},
        aspect_ratio: aspectRatio,
        character_anchor: charAnchor,
        environment_anchor: envAnchor,
        model,
        topic: currentProject.title || currentProject.intel?.title || "",
        key_facts: currentProject.research?.key_facts || []
      })
    });

    let prompts = [];
    if (res.ok) {
      const data = await res.json();
      prompts = data.prompts || [];
    } else {
      prompts = generateFallbackPrompts(scenes, style, format, charAnchor, envAnchor);
    }

    renderPromptCards(prompts);
  } catch (e) {
    const prompts = generateFallbackPrompts(scenes, style, format, charAnchor, envAnchor);
    renderPromptCards(prompts);
  } finally {
    btn.innerText = "Formulate Google Flow Prompts";
    btn.disabled = false;
  }
});

function generateFallbackPrompts(scenes, style, format, charAnchor, envAnchor) {
  let effStyle = style === "auto_match" ? (currentProject.detected_style_key || "3d_sketch") : style;
  const styleKeywords = {
    "3d_sketch": "stylized 3D sketch illustration artwork, sculpted 3D concept-art characters with crisp ink-line contour hatching, painterly digital sketchbook shading, zero photorealism",
    stick_figure_dark: "2D minimalist stick-figure animation on dark slate-black background (#0b0f17), crisp white-ink stickman character with round head and thin stick limbs, subtle red/cyan prop accents, flat 2D illustration, zero photorealism",
    stick_figure_whiteboard: "2D hand-drawn black-ink stick-figure animation on crisp bright white whiteboard background, clean round-head stickman with thin stick limbs, minimal color highlights, flat 2D sketch illustration",
    cartoon_2d: "2D flat vector cartoon animation style, bold clean ink outlines, crisp cel-shaded solid colors, stylized character design",
    anime_2d: "2D hand-drawn Japanese anime cel animation keyframe, clean ink linework, dramatic cel shading, painted anime background",
    paper_craft: "Layered 2D cardstock paper cutout animation diorama aesthetic, tactile craft paper edges, handcrafted miniature paper stage",
    banana: "Nano Banana 2.1 Google Flow signature aesthetic, volumetric atmosphere, crisp detail, 8k broadcast resolution",
    photorealistic: "award-winning National Geographic 8k photograph, Hasselblad H6D-100c, 85mm f/1.4 prime lens, photorealistic natural lighting",
    anime: "Makoto Shinkai and Ufotable hybrid anime style, vibrant luminous colors, detailed painted anime backgrounds, 2D cel animation frame",
    "3d": "Pixar and DreamWorks 3D animation style, Octane stylized render, expressive cartoon anatomy, warm stylized lighting",
    sketch: "detailed charcoal and pencil cross-hatching concept sketch, vintage parchment texture, production storyboard art",
    cartoon: "classic comic graphic novel art style, bold clean linework, cel-shaded dynamic framing",
    dark_cinematic: "neo-noir cinematic still, brooding volumetric shadows, 35mm anamorphic lens flare, moody contrast"
  };

  const isAnim = effStyle !== "photorealistic" && effStyle !== "dark_cinematic";
  const kw = styleKeywords[effStyle] || styleKeywords.banana;
  const shotSequence = [
    "Dynamic wide composition",
    "Clean medium close-up shot",
    "Wide establishing tracking view",
    "Low-angle dramatic push-in frame",
    "Close-up detail focus frame",
    "High-angle overhead perspective"
  ];
  const optSuffix = isAnim
    ? "--no photorealistic, no real human, no photograph, no live-action, no Arri Alexa, no text, no watermark, no logo"
    : "Arri Alexa LF optics, photorealistic depth of field, 8k resolution --no text, no watermark, no logo, no blur, no deformed limbs";

  return scenes.map((sc, idx) => {
    const shot = shotSequence[idx % shotSequence.length];
    const narrationClean = (sc.narration || "").replace(/[^\w\s]/g, " ").slice(0, 110).trim();
    const charPart = charAnchor ? `Character Anchor: ${charAnchor}. ` : "";
    const envPart = envAnchor ? `Environment Anchor: ${envAnchor}. ` : "";
    const fullPrompt = `${shot}: ${narrationClean}. ${charPart}${envPart}${kw}, ${optSuffix}`;

    return {
      scene_idx: idx,
      prompt: fullPrompt,
      media_type: format === "video" ? "video" : "image"
    };
  });
}

function renderPromptCards(prompts) {
  const container = document.getElementById("prompts-container");
  container.innerHTML = "";
  document.getElementById("flow-prompt-count").innerText = prompts.length;

  prompts.forEach((p, idx) => {
    // Update local scene prompt
    if (currentProject.scenes[idx]) {
      currentProject.scenes[idx].visual_prompt = p.prompt;
    }

    const sc = currentProject.scenes[idx] || {};
    const visualSrc = sc.visual_path || sc.image_path || sc.image_url || "";
    const hasVisual = Boolean(visualSrc);

    const card = document.createElement("div");
    card.className = "prompt-scene-card";
    card.innerHTML = `
      <div class="scene-card-top">
        <span class="scene-pill-badge">Scene ${String(idx + 1).padStart(2, '0')}</span>
        <span style="font-size:11px; color:#94a3b8;">${(p.media_type || 'image').toUpperCase()}</span>
      </div>
      <div class="scene-visual-preview" id="scene-preview-box-${idx}" style="margin: 8px 0; border-radius: 8px; overflow: hidden; background: rgba(0,0,0,0.3); border: 1px dashed rgba(255,255,255,0.15); min-height: 80px; display: flex; align-items: center; justify-content: center; position: relative;">
        ${hasVisual ? `
          <img src="${resolveMediaUrl(visualSrc)}" style="width: 100%; height: 110px; object-fit: cover;" alt="Scene ${idx+1}">
          <span style="position: absolute; top: 6px; right: 6px; background: rgba(16,185,129,0.85); color: #fff; font-size: 10px; font-weight: 600; padding: 2px 8px; border-radius: 12px;">Ready</span>
        ` : `
          <div style="text-align: center; padding: 10px 8px; color: #f59e0b; font-size: 12px;">
            <div style="font-size: 18px; margin-bottom: 2px;"></div>
            <div style="font-weight:600; margin-bottom:4px;">Visual Missing / Pending</div>
            <button class="btn-mini" style="background:#d97706; color:#fff; font-size:10px; padding:3px 10px; border-radius:4px;" onclick="regenerateSceneVisual(${idx})">Generate on Flow</button>
          </div>
        `}
      </div>
      <textarea class="prompt-textarea" id="prompt-edit-${idx}">${p.prompt}</textarea>
      <div class="prompt-card-actions" style="display:flex; gap:6px; flex-wrap:wrap; margin-top:8px;">
        <button class="btn-mini" onclick="copyPromptText(${idx})">Copy</button>
        <button class="btn-mini" style="background:#0284c7; color:#fff;" onclick="pushSinglePrompt(${idx})">Queue for Flow</button>
        <button class="btn-mini" style="background:#d97706; color:#fff;" onclick="regenerateSceneVisual(${idx})" title="Re-queue this exact scene to Google Flow">Regenerate</button>
        <label class="btn-mini" style="background:#475569; color:#fff; cursor:pointer; margin:0;" title="Upload custom image file from disk">
          Upload
          <input type="file" accept="image/*" style="display:none;" onchange="uploadCustomSceneImage(event, ${idx})">
        </label>
      </div>
    `;
    container.appendChild(card);

    const promptEdit = card.querySelector(".prompt-textarea");
    if (promptEdit) {
      promptEdit.addEventListener("input", () => {
        if (currentProject.scenes[idx]) {
          currentProject.scenes[idx].visual_prompt = promptEdit.value;
        }
      });
    }
  });
}

window.copyPromptText = function(idx) {
  const text = document.getElementById(`prompt-edit-${idx}`).value;
  navigator.clipboard.writeText(text);
  showToast("Prompt copied to clipboard!", "success");
};

window.pushSinglePrompt = async function(idx) {
  const text = document.getElementById(`prompt-edit-${idx}`).value.trim();
  if (!text) return showToast("Scene prompt is empty.", "error");
  try {
    const res = await fetch(`${API_BASE}/queue_job`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        scene_idx: idx,
        prompt: text,
        project_title: assetProject(),
        media_type: currentProject.selectedFormat === "video" ? "video" : "image"
      })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    showToast(`Scene ${idx + 1} pushed to Chrome Extension queue!`, "success");
    refreshQueueTable();
  } catch (e) {
    showToast("Error pushing to queue: " + e.message, "error");
  }
};

window.regenerateSceneVisual = async function(idx) {
  const sc = currentProject.scenes[idx] || {};
  const prompt = (sc.visual_prompt || sc.narration || document.getElementById(`prompt-edit-${idx}`)?.value || "").trim();
  if (!prompt) return showToast(`Scene ${idx + 1} has no prompt text.`, "error");

  try {
    const res = await fetch(`${API_BASE}/queue_job`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        scene_idx: idx,
        prompt: prompt,
        project_title: assetProject(),
        media_type: currentProject.selectedFormat === "video" ? "video" : "image"
      })
    });
    if (res.ok) {
      showToast(`Scene ${idx + 1} re-queued for generation!`, "success");
      refreshQueueTable();
    } else {
      showToast(`Failed to queue scene ${idx + 1}`, "error");
    }
  } catch (e) {
    showToast(`Error queuing scene ${idx + 1}: ${e.message}`, "error");
  }
};

window.uploadCustomSceneImage = async function(event, idx) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = async () => {
    try {
      const base64Data = reader.result;
      const res = await fetch(`${API_BASE}/upload_asset`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scene_idx: idx,
          project_title: assetProject(),
          asset_data_uri: base64Data,
          media_type: "image"
        })
      });
      const data = await res.json();
      if (res.ok && data.status === "success") {
        if (!currentProject.scenes[idx]) currentProject.scenes[idx] = {};
        currentProject.scenes[idx].visual_path = data.saved_path;
        currentProject.scenes[idx].image_path = data.saved_path;
        currentProject.scenes[idx].image_url = data.url;

        showToast(`Custom image applied to Scene ${idx + 1}!`, "success");
        const previewBox = document.getElementById(`scene-preview-box-${idx}`);
        if (previewBox) {
          previewBox.innerHTML = `
            <img src="${data.url}" style="width: 100%; height: 110px; object-fit: cover;" alt="Scene ${idx+1}">
            <span style="position: absolute; top: 6px; right: 6px; background: rgba(16,185,129,0.85); color: #fff; font-size: 10px; font-weight: 600; padding: 2px 8px; border-radius: 12px;">Ready</span>
          `;
        }
        refreshQueueTable();
      } else {
        showToast("Upload failed: " + (data.error || "Unknown error"), "error");
      }
    } catch (e) {
      showToast("Upload error: " + e.message, "error");
    }
  };
  reader.readAsDataURL(file);
};

// STEP 8: Chrome Extension Queue & Autopilot
async function syncAllToExtension() {
  const scenes = currentProject.scenes;
  if (!scenes || scenes.length === 0) return showToast("Please create scenes in Step 2 & 4 first!", "error");
  if (usesStep8Reference()) {
    showToast("Use Queue scene images and videos in Step 8 for image-to-video.", "info");
    return false;
  }

  const project = visualAssetProject();
  const mediaType = currentProject.selectedFormat === "video" ? "video" : "image";
  const jobs = scenes.filter(sc => !sc.visual_path && !sc.image_path).map(sc => ({
    scene_idx: sc.scene_idx,
    job_id: project + "-" + mediaType + "-" + sc.scene_idx,
    prompt: (sc.visual_prompt || sc.narration || "").trim(),
    media_type: mediaType,
    manual_start: mediaType === "video",
    model: currentProject.selectedModel || (mediaType === "video" ? "Veo 3.1 - Lite" : "Nano Banana 2.1"),
    aspect_ratio: studioAspect(),
    variants: currentProject.selectedVariants || 1,
    style_preset: currentProject.selectedStyle || ""
  })).filter(j => j.prompt);

  if (jobs.length === 0) return showToast("No non-empty scene prompts to sync.", "error");

  try {
    const res = await fetch(`${API_BASE}/queue_all_jobs`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jobs, project_title: project, append: true })
    });
    if (res.ok) {
      showToast(`Synced ${jobs.length} scene prompts to the Chrome Extension!`, "success");
      refreshQueueTable();
      return true;
    } else {
      showToast(`Sync failed (HTTP ${res.status}). Verify Bridge daemon is active.`, "error");
    }
  } catch (e) {
    showToast(`Error syncing to bridge: ${e.message}. Ensure Run_Web_Studio.bat or MegTube is running on port 8765.`, "error");
  }
}

window.addManualJobToQueue = async function() {
  const input = document.getElementById("manual-prompt-input");
  if (!input) return;
  const text = input.value.trim();
  if (!text) return showToast("Please enter a custom prompt first.", "error");

  const mediaTypeSelect = document.getElementById("manual-media-type");
  const mediaType = mediaTypeSelect ? mediaTypeSelect.value : "image";
  const model = mediaType === "video" ? "Veo 3.1 - Lite" : "Nano Banana 2.1";

  try {
    const res = await fetch(`${API_BASE}/queue_job`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        scene_idx: (currentProject.scenes?.length || 0) + 1,
        prompt: text,
        project_title: currentProject.intel?.title || "Manual_Batch",
        media_type: mediaType,
        model: model
      })
    });
    if (res.ok) {
      input.value = "";
      showToast("Custom prompt queued successfully!", "success");
      refreshQueueTable();
    } else {
      showToast(`Failed to enqueue prompt (HTTP ${res.status})`, "error");
    }
  } catch (e) {
    showToast(`Error adding prompt: ${e.message}`, "error");
  }
};

window.addBulkManualJobsToQueue = async function() {
  const input = document.getElementById("manual-prompt-input");
  let rawText = (input ? input.value : "").trim();

  if (!rawText) {
    const prompted = window.prompt("Paste your bulk prompts below (one prompt per line):");
    if (prompted && prompted.trim()) {
      rawText = prompted.trim();
    }
  }

  if (!rawText) return showToast("Please enter or paste at least one prompt line.", "error");

  const rawLines = rawText.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);
  const cleanedLines = [];
  for (let line of rawLines) {
    line = line.replace(/^(?:scene|prompt|shot|image|video|cut)?\s*#?\d+[\s:.-]+/i, "").trim();
    line = line.replace(/^[-*•]\s+/, "").trim();
    if (line.length > 0) cleanedLines.push(line);
  }

  if (cleanedLines.length === 0) return showToast("No valid prompt lines detected.", "error");

  const mediaTypeSelect = document.getElementById("manual-media-type");
  const mediaType = mediaTypeSelect ? mediaTypeSelect.value : "image";
  const model = mediaType === "video" ? "Veo 3.1 - Fast" : "Nano Banana 2.1";
  const projectTitle = currentProject.intel?.title || "Manual_Batch";
  const startIdx = (currentProject.scenes?.length || 0) + 1;

  const jobs = cleanedLines.map((p, idx) => ({
    scene_idx: startIdx + idx,
    prompt: p,
    project_title: projectTitle,
    media_type: mediaType,
    model: model
  }));

  try {
    const res = await fetch(`${API_BASE}/queue_all_jobs`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jobs: jobs,
        append: true,
        project_title: projectTitle,
        media_type: mediaType,
        model: model
      })
    });
    if (res.ok) {
      if (input) input.value = "";
      showToast(`Queued ${jobs.length} bulk scene prompts successfully!`, "success");
      refreshQueueTable();
    } else {
      showToast(`Failed to enqueue bulk prompts (HTTP ${res.status})`, "error");
    }
  } catch (e) {
    showToast(`Error adding bulk prompts: ${e.message}`, "error");
  }
};

window.clearExtensionQueue = async function() {
  if (!confirm("Clear all prompts from the active queue?")) return;
  try {
    const res = await fetch(`${API_BASE}/clear_queue`, { method: "POST" });
    if (res.ok) {
      showToast("Queue cleared successfully.", "success");
      refreshQueueTable();
    }
  } catch (e) {
    showToast(`Error clearing queue: ${e.message}`, "error");
  }
};

document.getElementById("btn-hero-sync").addEventListener("click", syncAllToExtension);
document.getElementById("btn-hero-open-flow").addEventListener("click", () => {
  window.open("https://flow.google.com/", "_blank");
});

async function refreshQueueTable() {
  try {
    const res = await fetch(`${API_BASE}/active_jobs`);
    if (res.ok) {
      const data = await res.json();
      const pending = data.pending || [];
      const completed = data.completed || [];
      const all = [...pending.map(p => ({ ...p, status: "pending" })), ...completed.map(c => ({ ...c, status: "completed" }))];

      // Automatically correlate completed assets to project scenes and update live previews
      completed.forEach(c => {
        if(!c.project_title||![currentProject.visualAssetProject,currentProject.assetProject].includes(c.project_title))return;const sIdx = c.scene_idx;
        if (sIdx !== undefined && sIdx !== null && currentProject.scenes[sIdx]) {
          if (c.saved_path) {
            currentProject.scenes[sIdx].visual_path = c.saved_path;
            currentProject.scenes[sIdx].image_path = c.saved_path;
            const pBox = document.getElementById(`scene-preview-box-${sIdx}`);
            if (pBox && !pBox.querySelector("img, video")) {
              pBox.innerHTML = `
                <img src="${resolveMediaUrl(c.saved_path)}" style="width: 100%; height: 110px; object-fit: cover;" alt="Scene ${sIdx + 1}">
                <span style="position: absolute; top: 6px; right: 6px; background: rgba(16,185,129,0.85); color: #fff; font-size: 10px; font-weight: 600; padding: 2px 8px; border-radius: 12px;">Ready</span>
              `;
            }
          }
        }
      });

      const tbody = document.getElementById("extension-queue-tbody");
      if (all.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="empty-cell">No prompts in queue. Click 'Sync to Extension' above.</td></tr>`;
        return;
      }

      tbody.innerHTML = "";
      all.forEach((item, idx) => {
        const sIdx = item.scene_idx ?? idx;
        const promptEscaped = escapeHtml(item.prompt || "");
        const tr = document.createElement("tr");
        const statusLabel = item.status === "completed" ? "Completed & Saved" : "Queued for Flow";
        tr.innerHTML = `
          <td><strong>S${String(sIdx + 1).padStart(2, '0')}</strong></td>
          <td style="max-width:240px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${promptEscaped}">${promptEscaped}</td>
          <td>${item.media_type || 'image'}</td>
          <td style="color:${item.status === 'completed' ? '#10b981' : '#f59e0b'}; font-weight:600;">${statusLabel}</td>
          <td>
            <div style="display:flex; gap:4px; align-items:center;">
              <button class="btn-mini" style="background:#0284c7; color:#fff; padding:3px 8px; font-size:11px;" onclick="regenerateSceneVisual(${sIdx})" title="Re-queue this prompt to Flow">Re-queue</button>
              <label class="btn-mini" style="background:#475569; color:#fff; padding:3px 8px; font-size:11px; cursor:pointer; margin:0;" title="Upload custom image file">
                Upload
                <input type="file" accept="image/*" style="display:none;" onchange="uploadCustomSceneImage(event, ${sIdx})">
              </label>
            </div>
          </td>
        `;
        tbody.appendChild(tr);
      });
    }
  } catch (e) {}

  // Also refresh downloaded assets gallery
  refreshAssetsGallery();
}

async function refreshAssetsGallery() {
  try {
    const res = await fetch(`${API_BASE}/assets`);
    if (res.ok) {
      const data = await res.json();
      const assets = data.assets || [];
      const gallery = document.getElementById("flow-assets-gallery");

      if (assets.length === 0) {
        gallery.innerHTML = `<div class="empty-state-box">Assets generated on Google Flow will appear here as they are downloaded.</div>`;
        return;
      }

      gallery.innerHTML = "";
      assets.forEach((a, i) => {
        const tile = document.createElement("div");
        tile.className = "gallery-tile";
        if (a.url.endsWith(".mp4")) {
          tile.innerHTML = `<video src="${resolveMediaUrl(a.url)}" controls></video><span class="gallery-label">Scene ${i+1}</span>`;
        } else {
          tile.innerHTML = `<img src="${resolveMediaUrl(a.url)}" alt="Scene"><span class="gallery-label">Scene ${i+1}</span>`;
        }
        gallery.appendChild(tile);
      });
    }
  } catch (e) {}
}

setInterval(refreshQueueTable, 4000);

// Delivery & Render State
let lastRenderedTitle = "";
let lastRenderedVideoPath = "";
let lastRenderedFolder = "";
let lastRenderedThumb = "";

// Final Video Render (Step 14)
document.getElementById("btn-final-render").addEventListener("click", async () => {
  const btn = document.getElementById("btn-final-render");
  if (!currentProject.packaging || document.getElementById("script-new-text").value.trim() !== currentProject.script) {
    return showToast("Validate the edited narration before rendering.", "error");
  }
  const scenes = currentProject.scenes;

  if (!scenes || scenes.length === 0) {
    showToast("Generate a script and storyboard scenes first.", "error");
    goToStep(3);
    return;
  }
  if (!currentProject.audioSegments || currentProject.audioSegments.length === 0) {
    showToast("Synthesize the voiceover before rendering.", "error");
    goToStep(5);
    return;
  }

  const transitionMap = {
    mix: "Smart Dynamic (Auto-Adaptive)",
    fade: "Smooth Crossfade (Hollywood Standard)",
    zoom: "Kinetic Zoom In Punch",
    wipe: "Cinematic Vertical Wipe"
  };
  const subtitleMap = {
    hormozi: "1. Hormozi Gold Punch",
    mrbeast: "2. MrBeast Electric Yellow",
    minimal: "18. Subtle Ghost Minimal",
    neon: "4. Cyberpunk Neon Cyan & Pink"
  };
  const musicMap = {
    epic: "Epic Tension",
    dark: "Mysterious Ambient",
    lofi: "Lo-Fi Chill (Legacy)",
    none: "Mute"
  };

  const transitions = transitionMap[document.getElementById("render-transitions")?.value] || "Smart Dynamic (Auto-Adaptive)";
  const subtitles = subtitleMap[document.getElementById("render-subtitles")?.value] || "1. Hormozi Gold Punch";
  const bgmMood = musicMap[document.getElementById("bg-music")?.value || "lofi"] || "Lo-Fi Chill";
  const projectTitle = document.getElementById("twisted-title-input")?.value.trim() || currentProject.title || assetProject();
  const bgmVolume = parseFloat(document.getElementById("bgm-volume-slider")?.value || "0.08");
  const visualEffect = document.getElementById("effects-lut-select")?.value || "CapCut Teal & Orange Cinema";
  const letterbox = document.getElementById("effects-letterbox-select")?.value || "none";
  const motionPreset = document.getElementById("motion-style-select")?.value || "Dynamic Ken Burns (S-Curve)";
  const kineticBadge = document.getElementById("kinetic-badge-text")?.value || "";
  const thumbBadgeText = document.getElementById("custom-thumb-badge-input")?.value.trim() || activeBadgeText || currentProject.packaging.title.split(/\s+/).slice(0, 5).join(" ");
  const renderEngine = document.getElementById("render-engine")?.value || "ffmpeg";
  const renderFormat = document.getElementById("render-format")?.value || "mp4";

  const originalLabel = btn.textContent;
  btn.disabled = true;
  btn.textContent = renderEngine === "hyperframes"
    ? `Rendering HyperFrames HTML5/GSAP (${renderFormat.toUpperCase()})...`
    : `Rendering Broadcast Master Video (${renderFormat.toUpperCase()})...`;

  // Show Multi-Stage Progress Card
  const rProgCard = document.getElementById("render-progress-card");
  const rProgBar = document.getElementById("render-progress-bar");
  const rProgText = document.getElementById("render-stage-text");
  const rProgPct = document.getElementById("render-pct-text");
  if (rProgCard) rProgCard.style.display = "block";
  if (rProgBar) rProgBar.style.width = "0%";
  if (rProgText) rProgText.textContent = "Rendering and validating the delivery files…";
  if (rProgPct) rProgPct.textContent = "In progress";

  try {
    const hdrs = { "Content-Type": "application/json" };
    const scriptAngle = currentProject.packaging?.unique_angle || "";
    const res = await fetch(`${API_BASE}/render_video`, {
      method: "POST",
      headers: hdrs,
      body: JSON.stringify({
        scenes: scenes.map((sc, idx) => ({
          scene_idx: idx,
          scene_id: sc.scene_id,
          start_time: sc.start_time,
          end_time: sc.end_time,
          narration: sc.narration || "",
          duration: sc.duration || 6,
          audio_path: sc.audio_path || "",
          visual_path: sc.visual_path || sc.image_path || ""
        })),
        project_title: projectTitle,
        language: (typeof getActiveTargetLanguage === "function" ? getActiveTargetLanguage() : (document.getElementById("rewrite-lang")?.value || "English")),
        aspect_ratio: studioAspect(),
        asset_project: assetProject(),
        visual_asset_project: visualAssetProject(),
        expected_media_type: step8Output?.value === "images" ? "image" : "video",
        step8_video_batch: usesStep8Reference() ? step8Verified?.batch : undefined,
        metadata: {
          ...currentProject.packaging,
          selected_title: projectTitle,
          description: document.getElementById("twisted-desc-input").value.trim(),
          tags: Array.from(document.querySelectorAll("#twisted-tags-cloud .tag-pill"), chip => chip.textContent.replace(/^#/, "")),
          thumbnail_prompt: document.getElementById("ai-thumb-prompt-input").value.trim(),
          unique_angle: scriptAngle,
          competitor_title: currentProject.intel?.title || ""
        },
        render_engine: renderEngine,
        render_format: renderFormat,
        transitions,
        subtitles,
        bgm_mood: bgmMood,
        bgm_volume: bgmVolume,
        visual_effect: visualEffect,
        letterbox: letterbox,
        motion_preset: motionPreset,
        kinetic_badge: kineticBadge,
        badge_text: thumbBadgeText,
        unique_angle: scriptAngle,

        enable_sfx: !!(document.getElementById("sfx-hook-boom")?.checked
          || document.getElementById("sfx-transitions")?.checked
          || document.getElementById("sfx-climax-riser")?.checked),
        enable_transition_sfx: !!document.getElementById("sfx-transitions")?.checked,
        enable_hook_sfx: !!document.getElementById("sfx-hook-boom")?.checked,
        enable_climax_sfx: !!document.getElementById("sfx-climax-riser")?.checked,
        sfx_volume: parseFloat(document.getElementById("sfx-volume-slider")?.value || "0.35"),
        export_shorts_vertical: !!document.getElementById("chk-export-shorts")?.checked,
        extract_viral_shorts: !!document.getElementById("chk-extract-viral-shorts")?.checked
      })
    });

    const data = await res.json();
    if (!res.ok || data.status !== "success") {
      throw new Error((data.error || "Render failed.") + (data.missing_scenes?.length ? " Scenes: " + data.missing_scenes.join(", ") : ""));
    }

    if (rProgBar) rProgBar.style.width = "100%";
    if (rProgPct) rProgPct.textContent = "100%";
    if (rProgText) rProgText.textContent = "Stage 4/4: Broadcast Master Video Rendering Complete!";
    playCapCutTone("success");

    lastRenderedTitle = projectTitle;
    lastRenderedVideoPath = data.video_path;
    currentProject.renderedScope = currentProject.assetProject;
    lastRenderedFolder = data.folder || "";
    lastRenderedThumb = data.thumbnail_path || "";

    // Dual-Aspect & Top 3 Viral Shorts Output
    const shortPill = document.getElementById("delivery-pill-short");
    const playShortBtn = document.getElementById("delivery-btn-play-short");
    if (data.short_video_path && data.short_video_url) {
      if (shortPill) shortPill.style.display = "inline-flex";
      if (playShortBtn) {
        playShortBtn.style.display = "inline-flex";
        playShortBtn.onclick = () => {
          window.open(data.short_video_url, "_blank");
        };
      }
    } else {
      if (shortPill) shortPill.style.display = "none";
      if (playShortBtn) playShortBtn.style.display = "none";
    }

    const viralBox = document.getElementById("delivery-viral-shorts-box");
    const viralList = document.getElementById("delivery-viral-shorts-list");
    if (viralBox && viralList) {
      if (Array.isArray(data.short_clips) && data.short_clips.length > 0) {
        viralBox.style.display = "block";
        viralList.innerHTML = "";
        data.short_clips.forEach((clip, idx) => {
          const btnClip = document.createElement("button");
          btnClip.className = "flow-pill-btn";
          btnClip.style.cssText = "border-color:#00e5ff; color:#e0faff; font-size:12px;";
          btnClip.textContent = `Play Viral Short #${idx + 1}`;
          btnClip.onclick = () => window.open(`${API_BASE.replace(/\/api$/, '')}${clip.url}`, "_blank");
          viralList.appendChild(btnClip);
        });
      } else {
        viralBox.style.display = "none";
      }
    }

    // Update Step 15 UI
    const delTitle = document.getElementById("delivery-project-title");
    const delFolder = document.getElementById("delivery-folder-path");
    const delThumb = document.getElementById("delivery-thumb-img");
    if (delTitle) delTitle.textContent = projectTitle;
    if (delFolder) delFolder.textContent = data.folder || "";
    if (delThumb && data.thumbnail_path) {
      delThumb.src = `${API_BASE}/media?path=${encodeURIComponent(data.thumbnail_path)}&v=${Date.now()}`;
    }

    const gate14 = document.getElementById("gate14-banner");
    if (gate14) gate14.style.display = "flex";

    showToast("Broadcast master video rendered successfully!", "success");
    await loadStudioHubProjects(false);

    setTimeout(() => {
      goToStep(15);
    }, 1200);

  } catch (e) {
    if (rProgText) rProgText.textContent = "Render Error: " + e.message;
    showToast("Render failed: " + e.message, "error");
  } finally {
    btn.disabled = false;
    btn.textContent = originalLabel;
  }
});

// Utilities
function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

// ==========================================================================
// TUBE ACADEMY STUDIO HUB - REAL-TIME PROJECT PIPELINE & ACTIONS
// ==========================================================================

let hubProjects = [];
let hubActiveFilter = "all";
let pendingDeletePath = null;
let currentPreviewFolder = null;

// Modal Elements
const videoModal = document.getElementById("web-video-modal");
const videoPlayer = document.getElementById("modal-video-player");
const modalVideoTitle = document.getElementById("modal-video-title");
const modalVideoPath = document.getElementById("modal-video-path");
const btnModalOpenFolder = document.getElementById("btn-modal-open-folder");
const btnCloseVideoModal = document.getElementById("btn-close-video-modal");

const deleteModal = document.getElementById("web-delete-modal");
const modalDeleteName = document.getElementById("modal-delete-project-name");
const btnCloseDeleteModal = document.getElementById("btn-close-delete-modal");
const btnCancelDelete = document.getElementById("btn-cancel-delete");
const btnConfirmDelete = document.getElementById("btn-confirm-delete");

const toastEl = document.getElementById("web-toast");
let toastTimeout = null;

function showToast(message, type = "info") {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.className = "web-toast visible";
  if (type === "success") toastEl.classList.add("toast-success");
  if (type === "error") toastEl.classList.add("toast-error");

  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toastEl.classList.remove("visible", "toast-success", "toast-error");
  }, 3500);
}

// Load Real Projects from ExtensionBridge API
async function loadStudioHubProjects(showFeedback = false) {
  const grid = document.getElementById("tube-cards-grid");
  if (!grid) return;

  try {
    const res = await fetch(`${API_BASE}/projects`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    
    hubProjects = data.projects || [];
    const counts = data.counts || { all: hubProjects.length, making: 0, needs_you: 0, finished: 0, failed: 0 };

    // Update pill count labels
    const cntAll = document.getElementById("hub-cnt-all");
    const cntMaking = document.getElementById("hub-cnt-making");
    const cntNeedsYou = document.getElementById("hub-cnt-needs_you");
    const cntFinished = document.getElementById("hub-cnt-finished");
    const cntFailed = document.getElementById("hub-cnt-failed");

    if (cntAll) cntAll.textContent = counts.all;
    if (cntMaking) cntMaking.textContent = counts.making;
    if (cntNeedsYou) cntNeedsYou.textContent = counts.needs_you;
    if (cntFinished) cntFinished.textContent = counts.finished;
    if (cntFailed) cntFailed.textContent = counts.failed;

    renderHubCards();

    if (showFeedback) {
      showToast(`Discovered ${hubProjects.length} real projects on disk!`, "success");
    }
  } catch (err) {
    console.error("Failed to load studio projects:", err);
    grid.innerHTML = `<div class="grid-empty">Could not connect to Bridge daemon on port 8765.<br><small>${err.message}</small></div>`;
    if (showFeedback) showToast("Failed to load projects: " + err.message, "error");
  }
}

// Render cards according to active filter
function renderHubCards() {
  const grid = document.getElementById("tube-cards-grid");
  if (!grid) return;

  const filtered = hubProjects.filter(p => {
    if (hubActiveFilter === "all") return true;
    const statusKey = (p.status || "").toLowerCase().replace(/\s+/g, "_");
    return statusKey === hubActiveFilter;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="grid-empty">
        <p style="font-size:16px; font-weight:600; color:#cbd5e1; margin-bottom:8px;">No projects found for filter: "${hubActiveFilter}"</p>
        <p style="color:#64748b; font-size:12px;">Create a new video from Step 1 or scan disk to discover projects.</p>
      </div>`;
    return;
  }

  grid.innerHTML = "";
  filtered.forEach(p => {
    const card = document.createElement("article");
    card.className = "tube-card";

    const status = (p.status || "Finished").toLowerCase();
    const statusClass = `status-${status.replace(/\s+/g, '_')}`;
    const dotClass = `dot-${status.replace(/\s+/g, '_')}`;

    // Thumbnail markup
    let thumbMarkup = "";
    if (p.thumbnail) {
      const thumbUrl = `${API_BASE}/media?path=${encodeURIComponent(p.thumbnail)}&v=${p.mtime ? Math.floor(p.mtime) : Date.now()}`;
      thumbMarkup = `
        <div class="tube-thumb-box" data-video="${encodeURIComponent(p.video_path || '')}" data-folder="${encodeURIComponent(p.folder || '')}" data-title="${escapeHtml(p.title || 'Untitled')}">
          <img src="${thumbUrl}" class="tube-thumb-img" alt="${escapeHtml(p.title)}" loading="lazy" onerror="this.parentElement.innerHTML='<div class=\\'tube-thumb-fallback\\'><span class=\\'fallback-icon\\'></span><span class=\\'fallback-text\\'>The 3 thumbnails come at the last step</span></div>'">
          <div class="tube-thumb-overlay">
            <div class="tube-play-icon">${p.video_path ? '▶' : ''}</div>
          </div>
          <span class="tube-badge-pill">16:9 Broadcast HD Visuals</span>
        </div>`;
    } else {
      thumbMarkup = `
        <div class="tube-thumb-box" data-video="${encodeURIComponent(p.video_path || '')}" data-folder="${encodeURIComponent(p.folder || '')}" data-title="${escapeHtml(p.title || 'Untitled')}">
          <div class="tube-thumb-fallback">
            <span class="fallback-icon"></span>
            <span class="fallback-text">The 3 thumbnails come at the last step</span>
          </div>
          <div class="tube-thumb-overlay">
            <div class="tube-play-icon">${p.video_path ? '▶' : ''}</div>
          </div>
        </div>`;
    }

    // Progress blocks (8 blocks)
    let progBlocksHtml = "";
    const totalBlocks = 8;
    let filledBlocks = 0;
    if (status === "finished") filledBlocks = 8;
    else if (status === "making") filledBlocks = 4;
    else if (status === "needs_you") filledBlocks = 2;
    else filledBlocks = 1;

    for (let i = 0; i < totalBlocks; i++) {
      const isFilled = i < filledBlocks;
      const fillClass = isFilled ? (status === "finished" ? "filled-emerald" : "filled-gold") : "";
      progBlocksHtml += `<div class="tube-prog-block ${fillClass}"></div>`;
    }

    card.innerHTML = `
      <div class="tube-card-header">
        <span class="tube-card-id">#${p.id || '00'}</span>
        <span class="tube-status-badge ${statusClass}">${p.status || 'Finished'}</span>
      </div>

      ${thumbMarkup}

      <div class="tube-card-body">
        <h4 class="tube-card-title" title="${escapeHtml(p.title)}">${escapeHtml(p.title || 'UNTITLED PROJECT')}</h4>
        <div class="tube-card-step">
          <span class="tube-step-dot ${dotClass}"></span>
          <span>${escapeHtml((p.step || 'Finished Local Video').replace(/^â€¢\s*/, ''))}</span>
        </div>
        <div class="tube-progress-blocks">
          ${progBlocksHtml}
        </div>
      </div>

      <div class="tube-card-footer">
        <div class="tube-card-actions-left">
          <button type="button" class="tube-btn-view" data-action="view" data-video="${encodeURIComponent(p.video_path || '')}" data-title="${escapeHtml(p.title || '')}" data-folder="${encodeURIComponent(p.folder || '')}">
            ${p.video_path ? '▶ Play Master Video' : 'View Project'}
          </button>
          <button type="button" class="tube-btn-folder" data-action="folder" data-folder="${encodeURIComponent(p.folder || '')}" title="Open output directory on disk">
            Folder
          </button>
        </div>
        <button type="button" class="tube-btn-remove" data-action="remove" data-folder="${encodeURIComponent(p.folder || '')}" data-title="${escapeHtml(p.title || '')}" title="Delete project permanently from disk">
          Remove
        </button>
      </div>
    `;

    // Attach card event listeners
    attachCardListeners(card, p);

    grid.appendChild(card);
  });
}

function attachCardListeners(card, project) {
 const edit=document.createElement('button');edit.type='button';edit.className='mxback';edit.textContent='Edit in Studio';
 edit.onclick=async e=>{e.stopPropagation();try{const slug=project.folder.split(/[\\/]/).filter(Boolean).pop();const r=await fetch(API_BASE+'/checkpoint?project='+encodeURIComponent(slug));const x=await r.json();if(!x.found)throw Error('No editable checkpoint. Import the project folder or use the rendered video as a clip.');await openMax(x.state)}catch(e){alert(e.message)}};
 card.append(edit);
  // Thumbnail click
  const thumbBox = card.querySelector(".tube-thumb-box");
  if (thumbBox) {
    thumbBox.addEventListener("click", () => {
      if (project.video_path) {
        openVideoModal(project.title, project.video_path, project.folder);
      } else {
        openProjectFolder(project.folder);
      }
    });
  }

  // View button
  const btnView = card.querySelector(".tube-btn-view");
  if (btnView) {
    btnView.addEventListener("click", () => {
      if (project.video_path) {
        openVideoModal(project.title, project.video_path, project.folder);
      } else {
        showToast(`Project is still in progress: ${(project.step || "Open Studio to check progress").replace(/^â€¢\s*/, "")}`, "info");
        openProjectFolder(project.folder);
      }
    });
  }

  // Folder button
  const btnFolder = card.querySelector(".tube-btn-folder");
  if (btnFolder) {
    btnFolder.addEventListener("click", () => {
      openProjectFolder(project.folder);
    });
  }

  // Remove button
  const btnRemove = card.querySelector(".tube-btn-remove");
  if (btnRemove) {
    btnRemove.addEventListener("click", () => {
      openDeleteModal(project.folder, project.title);
    });
  }
}

// Video Preview Modal Functions
function openVideoModal(title, videoPath, folderPath) {
  if (!videoModal || !videoPlayer) return;
  modalVideoTitle.textContent = title || "Project Video Preview";
  modalVideoPath.textContent = videoPath || folderPath || "";
  currentPreviewFolder = folderPath;

  const streamUrl = `${API_BASE}/media?path=${encodeURIComponent(videoPath)}&v=${Date.now()}`;
  videoPlayer.src = streamUrl;
  videoModal.classList.add("active");
  if (typeof videoModal.showModal === "function") {
    try { videoModal.showModal(); } catch (e) {}
  }
  videoPlayer.play().catch(e => console.log("Auto-play prevented:", e));
}

function closeVideoModal() {
  if (!videoModal || !videoPlayer) return;
  videoPlayer.pause();
  videoPlayer.removeAttribute("src");
  videoPlayer.load();
  videoModal.classList.remove("active");
  if (typeof videoModal.close === "function") {
    try { videoModal.close(); } catch (e) {}
  }
}

if (btnCloseVideoModal) {
  btnCloseVideoModal.addEventListener("click", closeVideoModal);
}

if (btnModalOpenFolder) {
  btnModalOpenFolder.addEventListener("click", () => {
    if (currentPreviewFolder) openProjectFolder(currentPreviewFolder);
  });
}

if (videoModal) {
  videoModal.addEventListener("cancel", closeVideoModal);
  videoModal.addEventListener("click", (e) => {
    if (e.target === videoModal) closeVideoModal();
  });
}

// Delete Confirmation Modal Functions
function openDeleteModal(folderPath, projectTitle) {
  if (!deleteModal) return;
  pendingDeletePath = folderPath;
  if (modalDeleteName) modalDeleteName.textContent = projectTitle || folderPath;
  deleteModal.classList.add("active");
  if (typeof deleteModal.showModal === "function") {
    try { deleteModal.showModal(); } catch (e) {}
  }
}

function closeDeleteModal() {
  if (!deleteModal) return;
  pendingDeletePath = null;
  deleteModal.classList.remove("active");
  if (typeof deleteModal.close === "function") {
    try { deleteModal.close(); } catch (e) {}
  }
}

if (btnCloseDeleteModal) btnCloseDeleteModal.addEventListener("click", closeDeleteModal);
if (btnCancelDelete) btnCancelDelete.addEventListener("click", closeDeleteModal);

if (deleteModal) {
  deleteModal.addEventListener("cancel", closeDeleteModal);
  deleteModal.addEventListener("click", (e) => {
    if (e.target === deleteModal) closeDeleteModal();
  });
}

if (btnConfirmDelete) {
  btnConfirmDelete.addEventListener("click", async () => {
    if (!pendingDeletePath) return;
    const targetPath = pendingDeletePath;
    btnConfirmDelete.disabled = true;
    btnConfirmDelete.textContent = "Deleting...";

    try {
      const res = await fetch(`${API_BASE}/delete_project`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path: targetPath })
      });
      const data = await res.json();
      if (res.ok && data.status === "success") {
        showToast("Project deleted successfully!", "success");
        closeDeleteModal();
        await loadStudioHubProjects(false);
      } else {
        showToast("Failed to delete project: " + (data.message || "Unknown error"), "error");
      }
    } catch (e) {
      showToast("Error deleting project: " + e.message, "error");
    } finally {
      btnConfirmDelete.disabled = false;
      btnConfirmDelete.textContent = "Delete Permanently";
    }
  });
}

// Open folder in system file explorer via API
async function openProjectFolder(folderPath) {
  if (!folderPath) return;
  try {
    const res = await fetch(`${API_BASE}/open_folder`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: folderPath })
    });
    if (res.ok) {
      showToast("Opened project folder in Explorer", "info");
    }
  } catch (e) {
    showToast("Could not open folder: " + e.message, "error");
  }
}

// Filter Pills Click Listeners
document.querySelectorAll(".hub-pill").forEach(pill => {
  pill.addEventListener("click", () => {
    document.querySelectorAll(".hub-pill").forEach(p => p.classList.remove("active"));
    pill.classList.add("active");
    hubActiveFilter = pill.dataset.filter || "all";
    renderHubCards();
  });
});

// Scan Projects Button
const btnHubScan = document.getElementById("hub-btn-scan");
if (btnHubScan) {
  btnHubScan.addEventListener("click", () => loadStudioHubProjects(true));
}

// New Video Button
const btnHubNewVideo = document.getElementById("hub-btn-new-video");
if (btnHubNewVideo) {
  btnHubNewVideo.addEventListener("click", () => goToStep(1));
}

function escapeHtml(text) {
  if (!text) return "";
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// ==================== SETTINGS TAB ====================
async function loadSettings() {
  try {
    const res = await fetch(`${API_BASE}/settings`);
    if (!res.ok) return;
    const data = await res.json();
    const extPath = document.getElementById("cfg-ext-path");
    const port = document.getElementById("cfg-port");
    const provider = document.getElementById("cfg-provider");
    const model = document.getElementById("cfg-model");
    const baseUrl = document.getElementById("cfg-base-url");
    const key = document.getElementById("cfg-openai-key");
    const pexelsKey = document.getElementById("cfg-pexels-key");
    const youtubeKey = document.getElementById("cfg-youtube-key");
    if (extPath) extPath.value = data.extension_path || "";
    if (port) port.value = data.bridge_port || 8765;
    if (provider && data.provider) provider.value = data.provider;
    if (model) model.value = data.model || "";
    if (baseUrl) baseUrl.value = data.base_url || "";
    if (key && data.masked_key) key.placeholder = `Saved: ${data.masked_key} (leave blank to keep)`;
    if (pexelsKey) pexelsKey.placeholder = data.pexels_key_set ? "Saved (leave blank to keep)" : "Optional Pexels API key";
    if (youtubeKey) youtubeKey.placeholder = data.has_youtube_key ? `Saved: ${data.masked_youtube_key} (leave blank to keep)` : "AIzaSy... (leave blank to use scraper fallback)";
  } catch (e) {
    // Bridge offline: settings remain at defaults
  }
}

// Toggle YouTube API Key visibility
const btnToggleYtKey = document.getElementById("btn-toggle-yt-key");
if (btnToggleYtKey) {
  btnToggleYtKey.addEventListener("click", () => {
    const inp = document.getElementById("cfg-youtube-key");
    if (!inp) return;
    if (inp.type === "password") {
      inp.type = "text";
      btnToggleYtKey.textContent = "Hide";
    } else {
      inp.type = "password";
      btnToggleYtKey.textContent = "Show";
    }
  });
}

const cfgProviderSel = document.getElementById("cfg-provider");
if (cfgProviderSel) {
  cfgProviderSel.addEventListener("change", () => {
    const prov = cfgProviderSel.value;
    const modInp = document.getElementById("cfg-model");
    const urlInp = document.getElementById("cfg-base-url");
    if (!modInp) return;
    const cur = (modInp.value || "").trim().toLowerCase();
    if (prov === "openrouter") {
      if (urlInp && (!urlInp.value.trim() || urlInp.value.includes("googleapis") || urlInp.value.includes("openai.com"))) {
        urlInp.value = "https://openrouter.ai/api/v1";
      }
      if (!cur || !cur.includes("/") || cur.includes("gemini-2.0-flash-exp:free") || cur.includes("deepseek-chat:free")) {
        modInp.value = "openrouter/free";
      }
    } else if (prov === "google") {
      if (urlInp) urlInp.value = "https://generativelanguage.googleapis.com/v1beta/openai/";
      if (!cur || cur.includes("/") || cur.includes("gpt")) modInp.value = "gemini-2.5-flash";
    } else if (prov === "openai") {
      if (urlInp) urlInp.value = "";
      if (!cur || cur.includes("/") || cur.includes("gemini")) modInp.value = "gpt-4o-mini";
    }
  });
}

async function loadMcpStatus() {
  const box = document.getElementById("mcp-clients-list");
  const stEl = document.getElementById("mcp-install-status");
  try {
    const hdrs = {};
    const res = await fetch(`${API_BASE}/mcp_status`, { headers: hdrs });
    if (!res.ok) return;
    const d = await res.json();
    window._lastMcpStatus = d;
    const clients = Array.isArray(d.clients) ? d.clients : [];
    if (box) {
      box.innerHTML = clients.map(c => {
        const badgeColor = c.configured ? "#34d399" : (c.detected ? "#38bdf8" : "#64748b");
        const label = c.configured ? "Connected" : (c.detected ? "Detected" : "Not Found");
        return `<span style="padding:3px 8px; border-radius:999px; font-size:11px; border:1px solid ${badgeColor}; color:${badgeColor};">${escapeHtml(c.name)} (${label})</span>`;
      }).join("");
    }
    if (stEl) {
      stEl.textContent = `Server: ${d.server_path || "mcp_server/server.py"} · ${(d.tools || []).length} tools ready`;
    }
    if (typeof renderMcpHubWorkspace === "function") {
      renderMcpHubWorkspace(d);
    }
  } catch (e) {}
}

document.getElementById("btn-install-mcp-all")?.addEventListener("click", async () => {
  const btn = document.getElementById("btn-install-mcp-all");
  const stEl = document.getElementById("mcp-install-status");
  if (btn) btn.disabled = true;
  if (stEl) { stEl.textContent = "Installing MegTube MCP into AI clients..."; stEl.style.color = "#38bdf8"; }
  try {
    const res = await fetch(`${API_BASE}/mcp_install`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({})
    });
    const d = await res.json();
    if (res.ok && d.status === "success") {
      if (stEl) { stEl.textContent = `Configured ${d.installed_count} AI client(s)! Restart AI client to activate.`; stEl.style.color = "#4ade80"; }
      showToast(`Installed MegTube MCP for ${d.installed_count} AI client(s)!`, "success");
      await loadMcpStatus();
    } else {
      if (stEl) { stEl.textContent = `${d.error || "No clients installed"}`; stEl.style.color = "#f87171"; }
      showToast("MCP install note: " + (d.error || "Check logs"), "error");
    }
  } catch (e) {
    if (stEl) { stEl.textContent = `${e.message}`; stEl.style.color = "#f87171"; }
  } finally {
    if (btn) btn.disabled = false;
  }
});

document.getElementById("btn-copy-mcp-json")?.addEventListener("click", async () => {
  try {
    if (!window._lastMcpStatus) await loadMcpStatus();
    const txt = window._lastMcpStatus?.manual_snippets?.json || "";
    if (txt && navigator.clipboard) {
      await navigator.clipboard.writeText(txt);
      showToast("Copied MegTube MCP JSON configuration!", "success");
    }
  } catch (e) {
    showToast("Copy failed: " + e.message, "error");
  }
});

async function loadHyperFramesStatus() {
  const badge = document.getElementById("hf-status-badge");
  const detail = document.getElementById("hf-status-detail");
  if (!badge && !detail) return;
  try {
    const res = await fetch(`${API_BASE}/hyperframes/status`);
    if (!res.ok) return;
    const d = await res.json();
    const ready = !!(d.installed && d.ready);
    if (badge) {
      badge.textContent = ready ? `Ready v${d.version || "0.9"}` : (d.installed ? "Needs Chrome/FFmpeg" : "Not Installed");
      badge.style.background = ready ? "rgba(16,185,129,0.22)" : "rgba(245,158,11,0.22)";
      badge.style.color = ready ? "#34d399" : "#fbbf24";
    }
    if (detail) {
      const vc = d.edge_tts?.voices_cached ?? 0;
      detail.textContent = `Node ${d.node_version || "?"} · HyperFrames ${d.version || "missing"} · Chrome ${d.chrome_path ? "OK" : "missing"} · FFmpeg ${d.ffmpeg_path ? "OK" : "missing"} · ${vc} Edge-TTS voices ready`;
    }
  } catch (e) {}
}

document.getElementById("btn-install-hyperframes")?.addEventListener("click", async () => {
  const btn = document.getElementById("btn-install-hyperframes");
  const detail = document.getElementById("hf-status-detail");
  if (btn) {
    btn.disabled = true;
    btn.textContent = "Verifying / Installing HyperFrames Runtime...";
  }
  try {
    const res = await fetch(`${API_BASE}/hyperframes/install`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({})
    });
    const d = await res.json();
    await loadHyperFramesStatus();
    if (res.ok && d.status === "installed") {
      showToast("HyperFrames HTML5/GSAP runtime verified & ready!", "success");
    } else {
      if (detail && d.error) detail.textContent = `${d.error}`;
      showToast("HyperFrames setup note: " + (d.error || "Check logs"), "error");
    }
  } catch (e) {
    showToast("HyperFrames verify failed: " + e.message, "error");
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = "Verify / Install HyperFrames Runtime";
    }
  }
});

document.getElementById("btn-hyperframes-preview")?.addEventListener("click", async () => {
  const btn = document.getElementById("btn-hyperframes-preview");
  const scenes = currentProject.scenes || [];
  if (!scenes.length) {
    showToast("Generate scenes & voiceover first before previewing HyperFrames HTML5!", "error");
    return;
  }
  const subtitleMap = {
    hormozi: "1. Hormozi Gold Punch",
    mrbeast: "2. MrBeast Electric Yellow",
    minimal: "18. Subtle Ghost Minimal",
    neon: "4. Cyberpunk Neon Cyan & Pink"
  };
  const musicMap = {
    epic: "Epic Documentary",
    dark: "Mysterious Ambient",
    lofi: "Lo-Fi Chill (Legacy)",
    none: "Mute"
  };
  const subtitles = subtitleMap[document.getElementById("render-subtitles")?.value] || "1. Hormozi Gold Punch";
  const bgmMood = musicMap[document.getElementById("bg-music")?.value || "lofi"] || "Lo-Fi Chill";
  const bgmVolume = parseFloat(document.getElementById("bgm-volume-slider")?.value || "0.14");
  const projectTitle = document.getElementById("twisted-title-input")?.value.trim() || currentProject.title || "HyperFrames_Preview";

  if (btn) {
    btn.disabled = true;
    btn.textContent = "Building HyperFrames HTML5...";
  }
  try {
    const res = await fetch(`${API_BASE}/hyperframes/preview`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        project_title: projectTitle,
        language: (typeof getActiveTargetLanguage === "function" ? getActiveTargetLanguage() : (document.getElementById("rewrite-lang")?.value || "English")),
        aspect_ratio: "16:9",
        subtitles,
        bgm_mood: bgmMood,
        bgm_volume: bgmVolume,
        open_browser: true,
        scenes: scenes.map((sc, idx) => ({
          scene_idx: idx,
          narration: sc.narration || "",
          duration: sc.duration || 6,
          audio_path: sc.audio_path || "",
          visual_path: sc.visual_path || sc.image_path || ""
        }))
      })
    });
    const d = await res.json();
    if (!res.ok || d.status !== "started") {
      throw new Error(d.error || `HTTP ${res.status}`);
    }
    showToast(`HyperFrames HTML5 studio live at ${d.preview_url}`, "success");
  } catch (e) {
    showToast("HyperFrames preview error: " + e.message, "error");
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = "Preview HyperFrames HTML5";
    }
  }
});

loadHyperFramesStatus();

const btnTestBrain = document.getElementById("btn-test-brain");
if (btnTestBrain) {
  btnTestBrain.addEventListener("click", async () => {
    const statusEl = document.getElementById("brain-test-status");
    const apiKey = (document.getElementById("cfg-openai-key")?.value || "").trim();
    const provider = document.getElementById("cfg-provider")?.value || "openrouter";
    const model = (document.getElementById("cfg-model")?.value || "").trim();
    const baseUrl = (document.getElementById("cfg-base-url")?.value || "").trim();
    btnTestBrain.disabled = true;
    if (statusEl) { statusEl.textContent = "Testing AI Brain..."; statusEl.style.color = "#38bdf8"; }
    try {
      const res = await fetch(`${API_BASE}/settings/test`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ api_key: apiKey, provider, model, base_url: baseUrl })
      });
      const data = await res.json();
      if (res.ok && data.status === "success") {
        const modInp = document.getElementById("cfg-model");
        if (modInp && data.model) modInp.value = data.model;
        if (statusEl) { statusEl.textContent = `Connected (${data.provider} · ${data.model})`; statusEl.style.color = "#4ade80"; }
        showToast(`Brain AI Live: ${data.provider} (${data.model})`, "success");
      } else {
        if (statusEl) { statusEl.textContent = `${data.error || "Connection failed"}`; statusEl.style.color = "#f87171"; }
        showToast("AI Brain test failed: " + (data.error || "Unknown error"), "error");
      }
    } catch (e) {
      if (statusEl) { statusEl.textContent = `${e.message}`; statusEl.style.color = "#f87171"; }
    } finally {
      btnTestBrain.disabled = false;
    }
  });
}

const btnSaveSettings = document.getElementById("btn-save-settings");
if (btnSaveSettings) {
  btnSaveSettings.addEventListener("click", async () => {
    const apiKey = (document.getElementById("cfg-openai-key")?.value || "").trim();
    const pexelsKey = (document.getElementById("cfg-pexels-key")?.value || "").trim();
    const youtubeKey = (document.getElementById("cfg-youtube-key")?.value || "").trim();
    const provider = document.getElementById("cfg-provider")?.value || "openrouter";
    const model = (document.getElementById("cfg-model")?.value || "").trim();
    const baseUrl = (document.getElementById("cfg-base-url")?.value || "").trim();
    btnSaveSettings.disabled = true;
    try {
      const res = await fetch(`${API_BASE}/settings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          api_key: apiKey,
          pexels_api_key: pexelsKey,
          youtube_api_key: youtubeKey,
          provider,
          model,
          base_url: baseUrl
        })
      });
      const data = await res.json();
      if (res.ok && data.status === "success") {
        showToast("Settings saved successfully!", "success");
        if (youtubeKey) {
          const ytInput = document.getElementById("cfg-youtube-key");
          if (ytInput) ytInput.value = "";
        }
        await loadSettings();
      } else {
        showToast("Failed to save settings: " + (data.error || "Unknown error"), "error");
      }
    } catch (e) {
      showToast("Settings save failed: " + e.message, "error");
    } finally {
      btnSaveSettings.disabled = false;
    }
  });
}

loadSettings();
loadMcpStatus();

// Initialize Hub on application start
switchTab("tab-hub");
loadStudioHubProjects();
setInterval(() => {
  // Soft periodic refresh every 15s if hub tab is active
  const hubPane = document.getElementById("tab-hub");
  if (hubPane && hubPane.classList.contains("active")) {
    loadStudioHubProjects(false);
  }
}, 15000);

// ==========================================================================
// 15-STEP MODULAR PIPELINE EVENT LISTENERS & AUDIT GATE IMPLEMENTATIONS
// ==========================================================================

// Step 1 -> Step 2
document.getElementById("btn-proceed-to-step2")?.addEventListener("click", () => goToStep(3));

// Step 2 -> Step 3
document.getElementById("btn-proceed-to-step3")?.addEventListener("click", () => {
  const script = document.getElementById("script-new-text").value.trim();
  return goToStep(currentProject.packaging && currentProject.script === script ? 4 : 3);
});
document.getElementById("refresh-script-packaging")?.addEventListener("click", () => {
  const script = document.getElementById("script-new-text").value.trim();
  if (!script) { showToast("Write or paste the narration in Step 3 first.", "error"); return goToStep(3); }
  try {
    applyStudioPackaging(packageCurrentNarration(script));
    showToast("Title, description, tags and thumbnail prompt updated from this script.", "success");
  } catch (error) { showToast(error.message, "error"); }
});
const step8Output = document.getElementById("step8-output-mode");
const step8Button = document.getElementById("step8-open-production");
const step8Model = document.getElementById("step8-video-model");
const step8Note = document.getElementById("step8-output-note");
let step8Verified;
let step8CurrentBatch;
let step8Imported;
let step8ImportSceneList;
const step8ImportFiles = document.getElementById("step8-import-files");
const step8ImportButton = document.getElementById("step8-import-verify");

function usesImportedClips() {
  return step8Output.value === "imported";
}

function hasVerifiedImport() {
  return step8Imported?.signature === step8Signature() &&
    currentProject.scenes.every((scene, index) => scene.visual_path === step8Imported.clips[index]);
}

function showImportFields() {
  const scenes = currentProject.scenes;
  if (step8ImportSceneList === scenes) return;
  step8ImportSceneList = scenes;
  step8ImportFiles.replaceChildren();
  scenes.forEach((_, index) => {
    const label = document.createElement("label");
    label.className = "control-col";
    label.textContent = `Scene ${index + 1} MP4`;
    const input = document.createElement("input");
    input.className = "flow-input";
    input.type = "file";
    input.accept = ".mp4,video/mp4";
    label.append(input);
    step8ImportFiles.append(label);
  });
}

function readImportFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(Error("The selected clip could not be read."));
    reader.onabort = () => reject(Error("The selected clip could not be read."));
    reader.readAsDataURL(new Blob([file], {type: "video/mp4"}));
  });
}

step8ImportFiles.addEventListener("change", () => {
  step8Imported = null;
  step8Note.textContent = "Verify the selected files before continuing.";
  syncStep8Gate();
});

step8ImportButton.addEventListener("click", async () => {
  const inputs = [...step8ImportFiles.querySelectorAll("input")];
  const files = inputs.map(input => input.files[0]);
  const scenes = currentProject.scenes;
  if (!scenes.length || files.length !== scenes.length || files.some(file => !file)) {
    step8Note.textContent = "Choose one MP4 for every scene.";
    return;
  }
  const invalidIndex = files.findIndex(file => !/\.mp4$/i.test(file.name) || !file.size || file.size > 180 * 1024 * 1024);
  if (invalidIndex >= 0) {
    step8Note.textContent = `Scene ${invalidIndex + 1} requires a non-empty MP4 of 180 MiB or less.`;
    return;
  }

  step8Imported = null;
  currentProject.visualAssetProject = "studio-visual-" + crypto.randomUUID();
  currentProject.renderedScope = "";
  scenes.forEach(scene => { scene.visual_path = scene.image_path = ""; });
  const scope = visualAssetProject();
  const signature = step8Signature();
  step8ImportButton.disabled = true;
  inputs.forEach(input => { input.disabled = true; });
  syncStep8Gate();
  try {
    const clips = [];
    for (const [index, file] of files.entries()) {
      if (signature !== step8Signature()) return;
      step8Note.textContent = `Checking scene ${index + 1} of ${files.length}…`;
      const assetData = await readImportFile(file);
      const response = await fetch(API_BASE + "/upload_asset", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({scene_idx: index, project_title: scope, media_type: "video",
          job_id: `import-${scope}-${index}`, asset_data_uri: assetData})
      });
      const saved = await response.json();
      if (!response.ok || saved.scene_idx !== index || !/\.mp4$/i.test(saved.saved_path || "")) {
        throw Error(`Scene ${index + 1} could not be imported. ${saved.error || "Choose a readable MP4."}`);
      }
      clips.push(saved.saved_path);
    }
    if (signature !== step8Signature()) return;
    const audit = await fetch(API_BASE + "/brain_heal_cards", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({asset_project: scope, aspect_ratio: studioAspect(),
        scenes: scenes.map((scene, index) => ({...scene, visual_path: clips[index], image_path: clips[index]}))})
    });
    const audited = await audit.json();
    if (signature !== step8Signature()) return;
    if (!audit.ok || audited.scenes?.length !== clips.length ||
        !audited.scenes.every((scene, index) => scene.visual_path === clips[index])) {
      throw Error("A clip is unreadable or does not match its scene. Replace the file and verify again.");
    }
    scenes.forEach((scene, index) => { scene.visual_path = scene.image_path = clips[index]; });
    step8Imported = {signature, clips};
    step8Note.textContent = `Verified ${clips.length} saved MP4 ${clips.length === 1 ? "clip" : "clips"}. Continue to Step 9.`;
  } catch (error) {
    if (signature === step8Signature()) step8Note.textContent = error.message;
  } finally {
    inputs.forEach(input => { input.disabled = false; });
    step8ImportButton.disabled = false;
    syncStep8Gate();
  }
});
function visualAssetProject() {
  return currentProject.visualAssetProject || assetProject();
}
function configureSceneMedia(mode, model, variants) {
  const format = mode === "images" ? "image" : "video";
  const changed = (currentProject.sceneMode || "images") !== mode ||
    (currentProject.selectedModel || "Nano Banana 2.1") !== model ||
    (currentProject.selectedVariants || 1) !== variants;
  if (changed) {
    currentProject.visualAssetProject = "studio-visual-" + crypto.randomUUID();
    currentProject.renderedScope = "";
    for (const scene of currentProject.scenes) scene.visual_path = scene.image_path = "";
    step8Verified = null;
    step8Imported = null;
  }
  Object.assign(currentProject, {sceneMode:mode, selectedFormat:format, selectedModel:model, selectedVariants:variants});
}
function usesStep8Reference() {
  return ["video", "ingredients"].includes(document.getElementById("step8-output-mode")?.value);
}
function step8Signature() {
  return JSON.stringify([assetProject(), visualAssetProject(), studioAspect(), step8Output.value, step8Model.value, (currentProject.scenes || []).map(scene =>
    [scene.narration, scene.visual_prompt, scene.image_prompt, scene.prompt, scene.audio_path,
     scene.start_time, scene.actual_duration, scene.duration])]);
}
function syncStep8Gate() {
  const video = usesStep8Reference();
  const imported = usesImportedClips();
  const verified = imported ? hasVerifiedImport() : video && step8Verified?.signature === step8Signature();
  document.getElementById("step8-gate-badge").textContent = verified ? "Step 8 Complete" : "Step 8 Asset Check";
  document.getElementById("step8-gate-title").textContent = verified ? "Video Clips Verified" : "Verify Scene Assets";
  document.getElementById("step8-gate-help").textContent = imported
    ? "Studio requires one verified saved clip for each current scene before the audit."
    : video
    ? verified ? "Every scene has a verified clip from this batch." : "Continue once the companion has saved and verified every clip."
    : "Check the downloaded visuals for this project in Step 9.";
  document.getElementById("btn-proceed-to-step9").disabled = (video || imported) && !verified;
  step8Button.textContent = step8Output.value === "text" ? "Queue text-to-video scenes" : step8CurrentBatch?.signature === step8Signature()
    ? "Recheck existing batch" : "Queue scene images and videos";
}
function updateStep8OutputUi() {
  const video = step8Output.value !== "images";
  const imported = usesImportedClips();
  step8Model.parentElement.hidden = step8Button.hidden = !video || imported;
  step8Note.hidden = !video;
  document.getElementById("step8-import-panel").hidden = !imported;
  if (imported) showImportFields();
  step8Note.textContent = imported ? "Import one saved clip per scene. This mode does not queue Flow jobs." :
    step8Output.value === "text" ? "Flow generates one Veo clip per scene prompt." :
    step8Output.value === "ingredients" ? "Flow generates one visual ingredient, then one Veo clip per scene." :
    video ? "Flow generates a start frame, then one Veo clip per scene." : "";
  syncStep8Gate();
  for (const panel of document.querySelectorAll("#tab-step8-extension .btn-run-mp, #tab-step8-extension .autopilot-dashboard-grid")) {
    panel.style.display = video ? "none" : "";
  }
  document.getElementById("btn-hero-sync").hidden = video;
}
step8Output.addEventListener("change", () => {
  const mode = step8Output.value;
  configureSceneMedia(mode, mode === "images" ? step7ImageModel : step8Model.value, mode === "images" ? Number(step7ImageVariants) : 1);
  updateStep8OutputUi();
});
step8Button.addEventListener("click", async () => {
  if (step8Output.value === "text") {
    step8Button.disabled = true;
    try {
      step8Note.textContent = await syncAllToExtension()
        ? "Text-to-video scenes queued. Check the Flow companion before continuing." : "The queue did not accept the scenes.";
    } finally { step8Button.disabled = false; }
    return;
  }
  const signature = step8Signature();
  step8Verified = null;
  step8Button.disabled = true;
  syncStep8Gate();
  try {
    if (step8CurrentBatch?.signature !== signature) {
      step8Note.textContent = "Queuing reference images. Start the queue from the paired V8 companion.";
      const response = await fetch(API_BASE + "/step8_video", {
        method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({
          scenes:currentProject.scenes, project_title:currentProject.title, aspect_ratio:studioAspect(), video_model:step8Model.value,
          reference_mode:step8Output.value === "ingredients" ? "ingredients" : "frames"
        })
      });
      const batch = await response.json();
      if (!response.ok || !batch.batch) throw Error(batch.error || "The bridge did not return a batch ID.");
      step8CurrentBatch = {id: batch.batch, signature};
    }
    while (signature === step8Signature() && usesStep8Reference()) {
      const response = await fetch(API_BASE + "/step8_video?batch=" + encodeURIComponent(step8CurrentBatch.id), {cache:"no-store"});
      const status = await response.json();
      if (!response.ok || status.state === "blocked") throw Error(status.error || "Step 8 queue unavailable.");
      if (status.state === "ready") {
        if (!Array.isArray(status.clips) || status.clips.length !== currentProject.scenes.length ||
            !status.clips.every(clip => typeof clip === "string" && clip.trim()) ||
            new Set(status.clips).size !== status.clips.length) {
          throw Error("The bridge did not return one verified video clip per scene.");
        }
        status.clips.forEach((clip, index) => currentProject.scenes[index].visual_path = currentProject.scenes[index].image_path = clip);
        step8Verified = {signature, clips:status.clips, batch:step8CurrentBatch.id};
        step8Note.textContent = "All video scenes verified. Continue to Step 9.";
        return;
      }
      step8Note.textContent = "Waiting for scene " + status.scene + " of " + status.count + ". Start or check the paired companion.";
      await new Promise(resolve => setTimeout(resolve, 2500));
    }
    step8Note.textContent = "The scene settings changed. Queue the current scenes to continue.";
  } catch(error) {step8Note.textContent = error.message;}
  finally {
    step8Button.disabled = false;
    syncStep8Gate();
  }
});

// Step 3 -> Step 4
document.getElementById("btn-proceed-to-step4")?.addEventListener("click", async () => {
  const edited = document.getElementById("script-new-text").value.trim();
  if (!edited) return showToast("Enter or generate narration before building the storyboard.", "error");
  if ((edited !== currentProject.script || !currentProject.packaging) && !await buildStudioScript(edited)) return;
  if (currentProject.packaging) await goToStep(2);
});

// Step 4 -> Step 5
document.getElementById("btn-proceed-to-step5")?.addEventListener("click", () => goToStep(5));

// Step 5 -> Step 6
document.getElementById("btn-proceed-to-step6")?.addEventListener("click", () => goToStep(6));

// Step 6 -> Step 7
document.getElementById("btn-proceed-to-step7")?.addEventListener("click", () => goToStep(7));

// Step 7: Media mode and model selection
const step7Cards = [...document.querySelectorAll("input[name=visual-format-step7]")];
const step7Model = document.getElementById("modal-model-select");
const step7Variants = document.getElementById("modal-variants-select");
const step7ImageModels = [...step7Model.options].map(option => [option.text, option.value]);
let step7ImageModel = step7Model.value;
let step7ImageVariants = step7Variants.value;

function renderStep7Media() {
  const mode = step7Cards.find(input => input.checked)?.value || "image";
  const isImage = mode === "image";
  for (const input of step7Cards) input.closest(".choice-card").classList.toggle("active", input.checked);
  const options = isImage ? step7ImageModels : [["Veo 3.1 Lite", "Veo 3.1 - Lite"]];
  const model = isImage ? step7ImageModel : "Veo 3.1 - Lite";
  step7Model.replaceChildren(...options.map(([label, value]) => new Option(label, value)));
  step7Model.value = model;
  step7Variants.disabled = !isImage;
  step7Variants.value = isImage ? step7ImageVariants : "1";
  const summary = mode === "video" ? "Image to Video · Start frame + Veo 3.1 Lite" :
    mode === "ingredients" ? "Ingredients to Video · Veo 3.1 Lite" :
    mode === "text" ? "Text to Video · Veo 3.1 Lite" : "Images only · " + model;
  document.getElementById("step7-mode-summary").textContent = summary;
  document.getElementById("step7-confirm-label").textContent = isImage ?
    "Confirm and queue images" : "Continue to Step 8";
}

renderStep7Media();
for (const input of step7Cards) input.addEventListener("change", renderStep7Media);
step7Model.addEventListener("change", () => {
  if (step7Cards.some(input => input.checked && input.value === "image")) step7ImageModel = step7Model.value;
  renderStep7Media();
});
step7Variants.addEventListener("change", () => { if (!step7Variants.disabled) step7ImageVariants = step7Variants.value; });

document.getElementById("btn-confirm-step7-settings")?.addEventListener("click", async () => {
  if (!currentProject.scenes.length) {
    showToast("Validate a script in Step 3 before choosing media.", "error");
    return;
  }
  const mode = step7Cards.find(input => input.checked)?.value || "image";
  step8Output.value = mode === "image" ? "images" : mode;
  configureSceneMedia(step8Output.value, step7Model.value, Number(step7Variants.value));
  updateStep8OutputUi();
  if (mode === "image") {
    const delay = Number(document.getElementById("modal-delay-select").value);
    const res = await syncAllToExtension();
    if (!res) return;
    fetch(API_BASE + "/workspace/control", {method:"POST", headers:{"Content-Type":"application/json"},
      body:JSON.stringify({ai_model:step7Model.value, delay_sec:delay, aspect_ratio:studioAspect()})}).catch(() => {});
  }
  await goToStep(8);
});

// Step 8 -> Step 9 (Triggers Media review Audit)
document.getElementById("btn-proceed-to-step9")?.addEventListener("click", () => {
  goToStep(9);
});

// Step 9: Media review Audit & Brain Self-Healing Logic
async function runAuditGate() {
  const container = document.getElementById("audit-cards-container");
  const readinessLabel = document.getElementById("audit-readiness-label");
  const readinessPct = document.getElementById("audit-readiness-pct");
  const readinessBar = document.getElementById("audit-readiness-bar");
  const gateBadge = document.getElementById("gate9-badge");
  const btnApprove = document.getElementById("btn-proceed-to-step10");

  if (!container) return;

  const scenes = currentProject.scenes || [];
  const imported = usesImportedClips();
  document.getElementById("btn-requeue-missing-cards").hidden = imported;
  const scope = visualAssetProject();
  const videoBatch = usesStep8Reference() ? step8Verified?.batch : undefined;
  btnApprove.disabled = true;
  if (scenes.length === 0) {
    container.innerHTML = '<div class="empty-state-box">No scenes found in active project. Generate script in Step 3 first.</div>';
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/brain_heal_cards`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        scenes,
        aspect_ratio: studioAspect(),
        asset_project: scope,
        step8_video_batch: videoBatch
      })
    });
    const audited = await res.json();
    if (!res.ok || !Array.isArray(audited.scenes) || audited.scenes.length !== scenes.length) {
      throw new Error(audited.error || "The asset audit did not return a result for every scene.");
    }
    if (currentProject.scenes !== scenes || visualAssetProject() !== scope) return;
    audited.scenes.forEach((asset, i) => {
      const valid = imported ? asset.visual_path === step8Imported?.clips[i] :
        step8Output.value === "images" || /\.mp4$/i.test(asset.visual_path || "");
      scenes[i].visual_path = valid ? asset.visual_path || "" : "";
      scenes[i].image_path = valid ? asset.image_path || "" : "";
    });
  } catch (e) {
    if (currentProject.scenes !== scenes || visualAssetProject() !== scope) return;
    container.replaceChildren();
    container.textContent = "Asset audit failed. Check your files and run the audit again.";
    if (gateBadge) gateBadge.textContent = "Audit Failed";
    if (readinessLabel) readinessLabel.textContent = "Card readiness unavailable";
    if (readinessPct) readinessPct.textContent = "—";
    if (readinessBar) readinessBar.style.width = "0%";
    showToast(e.message, "error");
    return;
  }

  container.innerHTML = "";
  let readyCount = 0;

  scenes.forEach((sc, idx) => {
    const visualPath = sc.visual_path || sc.image_path || "";
    const isReady = Boolean(visualPath);
    if (isReady) readyCount++;

    const card = document.createElement("div");
    card.className = `audit-scene-card ${isReady ? "ready" : "missing"}`;
    card.innerHTML = `
      <div class="audit-thumb-wrap">
        ${isReady ? "" : '<div class="audit-thumb-placeholder">Visual Pending</div>'}
      </div>
      <div class="audit-card-body">
        <div class="audit-card-header-row">
          <span class="audit-scene-badge">Scene #${String(idx + 1).padStart(2, '0')}</span>
          <span class="audit-status-pill ${isReady ? "ready" : "missing"}">${isReady ? "Ready" : "Missing"}</span>
        </div>
        <div class="audit-narration-snippet" title="${escapeHtml(sc.narration || '')}">
          "${escapeHtml(sc.narration || 'No narration')}"
        </div>
      </div>
      ${!isReady && !imported ? `
      <div class="audit-card-footer">
        <button class="audit-requeue-btn" onclick="regenerateSceneVisual(${idx})">Re-Queue Scene</button>
      </div>` : ''}
    `;
    if (isReady) {
      const video = /\.mp4(?:[?#]|$)/i.test(visualPath);
      const preview = document.createElement(video ? "video" : "img");
      preview.src = /^(?:https?:\/\/|\/(?:flow_assets|api)\/)/i.test(visualPath)
        ? visualPath : `${API_BASE}/media?path=${encodeURIComponent(visualPath)}`;
      preview.setAttribute(video ? "aria-label" : "alt", `Scene ${idx + 1}`);
      if (video) {
        preview.controls = true;
        preview.preload = "metadata";
      }
      preview.addEventListener("error", () => {
        preview.parentElement.textContent = "Preview unavailable";
      }, {once:true});
      card.querySelector(".audit-thumb-wrap").appendChild(preview);
    }
    container.appendChild(card);
  });

  const pct = Math.round((readyCount / scenes.length) * 100);
  if (readinessLabel) readinessLabel.textContent = `Card Readiness Audit: ${readyCount}/${scenes.length} Scenes Ready`;
  if (readinessPct) readinessPct.textContent = `${pct}%`;
  if (readinessBar) {
    readinessBar.style.width = `${pct}%`;
    readinessBar.style.background = pct === 100 ? "#10b981" : "#f59e0b";
  }

  if (btnApprove) btnApprove.disabled = readyCount !== scenes.length;
  if (readyCount === scenes.length) {
    if (gateBadge) {
      gateBadge.textContent = "100% Ready";
      gateBadge.style.color = "#34d399";
    }
    if (btnApprove) btnApprove.disabled = false;
  } else {
    if (gateBadge) {
      gateBadge.textContent = `${scenes.length - readyCount} Missing`;
      gateBadge.style.color = "#fb7185";
    }
  }
}

document.getElementById("btn-brain-heal-cards")?.addEventListener("click", async () => {
  playCapCutTone("click");
  await runAuditGate();
});

// 1-Click Re-Queue of all missing cards
async function requeueMissingCards() {
  if (usesImportedClips()) return showToast("Replace missing clips in Step 8.", "error");
  const scenes = currentProject.scenes || [];
  const missing = [];
  scenes.forEach((sc, idx) => {
    if (!sc.visual_path && !sc.image_path) {
      missing.push({
        scene_idx: idx,
        prompt: sc.visual_prompt || sc.narration || `Cinematic scene ${idx + 1}`,
        project_title: visualAssetProject(),
        media_type: currentProject.selectedFormat || "image"
      });
    }
  });

  if (missing.length === 0) {
    showToast("All visual cards are already ready (100%)!", "success");
    return;
  }

  try {
    for (const job of missing) {
      await fetch(`${API_BASE}/queue_job`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(job)
      });
    }
    showToast(`Re-queued ${missing.length} missing cards to Chrome Extension queue!`, "success");
    await refreshQueueTable();
  } catch (e) {
    showToast("Failed to re-queue cards: " + e.message, "error");
  }
}
document.getElementById("btn-requeue-missing-cards")?.addEventListener("click", requeueMissingCards);

// Step 9 -> Step 10
document.getElementById("btn-proceed-to-step10")?.addEventListener("click", () => {
  populateTimelineMerger();
  goToStep(10);
});

// Step 10: Populate Timeline Merger Table
function populateTimelineMerger() {
  const tbody = document.getElementById("timeline-merger-tbody");
  if (!tbody) return;

  const scenes = currentProject.scenes || [];
  if (scenes.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="empty-cell">No scenes in active project.</td></tr>';
    return;
  }

  tbody.innerHTML = "";
  let currentTime = 0;

  scenes.forEach((sc, idx) => {
    const dur = Number(sc.duration || 5.0);
    const startTime = currentTime;
    const endTime = currentTime + dur;
    currentTime = endTime;

    const row = document.createElement("tr");
    const visualName = sc.visual_path ? sc.visual_path.split(/[\\/]/).pop() : (currentProject.selectedFormat === "video" ? `clip_${String(idx+1).padStart(3, '0')}.mp4` : `scene_${String(idx+1).padStart(2, '0')}.png`);
    const audioName = sc.audio_path ? sc.audio_path.split(/[\\/]/).pop() : `Scene_${String(idx+1).padStart(3, '0')}.wav`;

    row.innerHTML = `
      <td>#${String(idx + 1).padStart(2, '0')}</td>
      <td style="font-family:'Fira Code', monospace; font-size:11px; color:#38bdf8;">${escapeHtml(visualName)}</td>
      <td style="font-family:'Fira Code', monospace; font-size:11px; color:#a7f3d0;">${escapeHtml(audioName)}</td>
      <td style="font-weight:700; color:#fbbf24;">${dur.toFixed(1)}s</td>
      <td style="font-family:'Fira Code', monospace; font-size:11px; color:#94a3b8;">${formatTime(startTime)}</td>
      <td style="font-family:'Fira Code', monospace; font-size:11px; color:#94a3b8;">${formatTime(endTime)}</td>
    `;
    tbody.appendChild(row);
  });
}

// Step 10 -> Step 11
document.getElementById("btn-proceed-to-step11")?.addEventListener("click", () => goToStep(11));

// Step 11 -> Step 12
document.getElementById("btn-proceed-to-step12")?.addEventListener("click", () => goToStep(12));

// Step 12 -> Step 13
document.getElementById("btn-proceed-to-step13")?.addEventListener("click", () => goToStep(13));

// Step 13: BGM Ducking Volume Slider (-20 dB to -24 dB)
const bgmSlider = document.getElementById("bgm-volume-slider");
const bgmDisplay = document.getElementById("bgm-db-display");
if (bgmSlider && bgmDisplay) {
  bgmSlider.addEventListener("input", () => {
    const vol = parseFloat(bgmSlider.value);
    const db = Math.round(20 * Math.log10(vol));
    bgmDisplay.textContent = `${db} dB`;
  });
}

// Step 13 -> Step 14
document.getElementById("btn-proceed-to-step14")?.addEventListener("click", () => goToStep(14));

// Step 14 -> Step 15
document.getElementById("btn-proceed-to-step15")?.addEventListener("click", () => goToStep(15));

// Step 15 Delivery Action Handlers
document.getElementById("delivery-btn-play")?.addEventListener("click", () => {
  if (lastRenderedVideoPath) {
    openVideoModal(lastRenderedTitle || "Master Video", lastRenderedVideoPath, lastRenderedFolder || "");
  } else {
    showToast("No active master video rendered in current session.", "error");
  }
});

document.getElementById("delivery-btn-folder")?.addEventListener("click", async () => {
  if (lastRenderedFolder) {
    try {
      await fetch(`${API_BASE}/open_folder`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ folder: lastRenderedFolder, path: lastRenderedFolder })
      });
      showToast("Opened project folder in Explorer", "success");
    } catch (e) {
      showToast("Could not open folder: " + e.message, "error");
    }
  } else {
    showToast("No project folder path available.", "error");
  }
});

document.getElementById("delivery-btn-return-hub")?.addEventListener("click", () => {
  switchTab("tab-hub");
  loadStudioHubProjects(false);
});

// Copy Complete SEO Upload Bundle
window.copyTwistedBundle = function() {
  const title = document.getElementById("twisted-title-input")?.value || currentProject.title || "";
  const desc = document.getElementById("twisted-desc-input")?.value || "";
  const pills = document.querySelectorAll("#twisted-tags-cloud .tag-pill");
  const tags = Array.from(pills).map(p => p.innerText.replace(/^#/, "").trim()).filter(Boolean);

  const bundle = `=== YOUTUBE VIDEO TITLE ===\n${title}\n\n=== SEO DESCRIPTION & CHAPTERS ===\n${desc}\n\n=== 30 TAGS & KEYWORDS ===\n${tags.join(", ")}`;
  navigator.clipboard.writeText(bundle).then(() => {
    showToast("Complete YouTube SEO bundle copied to clipboard!", "success");
  });
};

// Master Prompts Suite Modal Controls
const masterPromptsModal = document.getElementById("web-master-prompts-modal");
const btnOpenMasterPrompts = document.getElementById("btn-master-prompts-modal");
const btnCloseMasterPrompts = document.getElementById("btn-close-master-prompts-modal");
const btnCloseMasterPromptsFt = document.getElementById("btn-close-master-prompts-modal-ft");

function openMasterPromptsModal(stepId = "") {
  if (!masterPromptsModal) return;
  masterPromptsModal.classList.add("active");
  if (stepId) {
    const sec = document.getElementById(`mp-section-${stepId}`);
    if (sec) {
      setTimeout(() => sec.scrollIntoView({ behavior: "smooth", block: "center" }), 150);
    }
  }
}

function closeMasterPromptsModal() {
  if (masterPromptsModal) masterPromptsModal.classList.remove("active");
}

if (btnOpenMasterPrompts) {
  btnOpenMasterPrompts.addEventListener("click", () => openMasterPromptsModal());
}
if (btnCloseMasterPrompts) {
  btnCloseMasterPrompts.addEventListener("click", closeMasterPromptsModal);
}
if (btnCloseMasterPromptsFt) {
  btnCloseMasterPromptsFt.addEventListener("click", closeMasterPromptsModal);
}
if (masterPromptsModal) {
  masterPromptsModal.addEventListener("click", (e) => {
    if (e.target === masterPromptsModal) closeMasterPromptsModal();
  });
}

window.openMasterPromptsModal = openMasterPromptsModal;
window.copyMasterPromptText = function(elementId) {
  const el = document.getElementById(elementId);
  if (el) {
    navigator.clipboard.writeText(el.innerText).then(() => {
      showToast("Master Prompt copied to clipboard!", "success");
    });
  }
};

// ==========================================
// 1. CINEMATIC SFX SOUND DESIGN CONTROLS (Step 13)
// ==========================================
const sfxVolSlider = document.getElementById("sfx-volume-slider");
if (sfxVolSlider) {
  sfxVolSlider.addEventListener("input", (e) => {
    const val = Math.round(parseFloat(e.target.value) * 100);
    const disp = document.getElementById("sfx-volume-display");
    if (disp) disp.textContent = `${val}%`;
  });
}

// ==========================================
// 2. 3D TEXT BADGE STUDIO & A/B VARIATIONS (Step 2)
// ==========================================
window.setThumbBadgePreset = function(text, style) {
  const input = document.getElementById("custom-thumb-badge-input");
  if (input) input.value = text;
  const badgePreview = document.getElementById("ai-thumb-badge-preview");
  if (badgePreview) badgePreview.textContent = `3D BADGE: ${text}`;
  showToast(`Badge preset applied: "${text}" (${style})`, "info");
};

window.generateAbThumbnails = async function() {
  if (!currentProject.packaging) return showToast("Validate the script before generating thumbnails.", "error");
  const btn = document.getElementById("btn-generate-ab-thumbnails");
  const badgeText = document.getElementById("custom-thumb-badge-input")?.value.trim() || currentProject.packaging.title.split(/\s+/).slice(0, 5).join(" ");
  const projectTitle = document.getElementById("twisted-title-input")?.value.trim() || currentProject.title || currentProject.intel?.title || "Video";

  const originalText = btn ? btn.textContent : "";
  if (btn) {
    btn.disabled = true;
    btn.textContent = "Generating 3 Variants...";
  }

  showToast("Step 2: Rendering 3 A/B Thumbnail Variants with Pillow 3D Badges...", "info");

  try {
    const res = await fetch(`${API_BASE}/compose_thumbnail`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        project_title: projectTitle,
        badge_text: badgeText
      })
    });
    const data = await res.json();
    if (!res.ok || data.status !== "success") {
      throw new Error(data.error || "Failed to render A/B thumbnails");
    }

    // Populate Variant A (Gold)
    const imgA = document.getElementById("img-thumb-var-a");
    const phA = document.getElementById("ph-thumb-var-a");
    if (imgA && data.variant_a_url) {
      imgA.src = `${data.variant_a_url}&t=${Date.now()}`;
      imgA.style.display = "block";
      if (phA) phA.style.display = "none";
    }

    // Populate Variant B (Cyan)
    const imgB = document.getElementById("img-thumb-var-b");
    const phB = document.getElementById("ph-thumb-var-b");
    if (imgB && data.variant_b_url) {
      imgB.src = `${data.variant_b_url}&t=${Date.now()}`;
      imgB.style.display = "block";
      if (phB) phB.style.display = "none";
    }

    // Populate Variant C (Warning)
    const imgC = document.getElementById("img-thumb-var-c");
    const phC = document.getElementById("ph-thumb-var-c");
    if (imgC && data.variant_c_url) {
      imgC.src = `${data.variant_c_url}&t=${Date.now()}`;
      imgC.style.display = "block";
      if (phC) phC.style.display = "none";
    }

    currentProject.ab_thumbnails = data.paths;
    showToast("3 High-CTR A/B Thumbnail Variants Rendered!", "success");
  } catch (err) {
    console.error("A/B thumbnail error:", err);
    showToast("A/B Thumbnail Generation Error: " + err.message, "error");
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = originalText;
    }
  }
};

const btnGenAb = document.getElementById("btn-generate-ab-thumbnails");
if (btnGenAb) {
  btnGenAb.addEventListener("click", () => window.generateAbThumbnails());
}

window.selectPrimaryThumbnail = function(style) {
  showToast(`Variant ${style.toUpperCase()} selected as Primary Thumbnail!`, "success");
  const cards = document.querySelectorAll(".ab-thumb-card");
  cards.forEach(c => c.style.borderColor = "rgba(255,255,255,0.1)");
  const chosen = document.getElementById(`ab-card-${style}`);
  if (chosen) chosen.style.borderColor = "#10b981";
};

// ==========================================
// 3. 1-CLICK DIRECT YOUTUBE CHANNEL PUBLISHER (Step 15)
// ==========================================
let youtubeChannelInfo = null;

async function checkYouTubeStatus() {
  try {
    const res = await fetch(`${API_BASE}/youtube_status`);
    const data = await res.json();
    const chName = document.getElementById("yt-channel-name");
    const chStats = document.getElementById("yt-channel-stats");
    if (data.authenticated && data.channel) {
      youtubeChannelInfo = data.channel;
      if (chName) chName.textContent = data.channel.name || "Connected Channel";
      if (chStats) chStats.textContent = `Subscribers: ${data.channel.subscribers || "0"} • Videos: ${data.channel.video_count || "0"} • Status: Ready`;
      if (chName) chName.style.color = "#4ade80";
    } else {
      youtubeChannelInfo = null;
      if (chName) chName.textContent = "Channel Not Connected";
      if (chStats) chStats.textContent = data.has_client_secrets ? "Ready to authenticate (client_secrets.json detected)" : "Missing client_secrets.json in config folder";
      if (chName) chName.style.color = "#f87171";
    }
    return data;
  } catch (e) {
    console.warn("YouTube status check error:", e);
    return { authenticated: false };
  }
}

function openYouTubeModal() {
  const modal = document.getElementById("web-youtube-modal");
  if (!modal) return;
  modal.style.display = "flex";

  const titleInput = document.getElementById("yt-upload-title");
  const descInput = document.getElementById("yt-upload-desc");
  const tagsInput = document.getElementById("yt-upload-tags");

  const twistedTitle = document.getElementById("twisted-title-input")?.value.trim();
  const twistedDesc = document.getElementById("twisted-desc-input")?.value.trim();
  const curTitle = lastRenderedTitle || currentProject.title || currentProject.intel?.title || "My Viral Video";

  if (titleInput) titleInput.value = twistedTitle || curTitle;
  if (descInput) descInput.value = twistedDesc || `${curTitle}\n\n#shorts #viral #trending`;
  if (tagsInput) {
    if (currentProject.intel?.tags && currentProject.intel.tags.length > 0) {
      tagsInput.value = currentProject.intel.tags.slice(0, 20).join(", ");
    } else {
      tagsInput.value = "shorts, trending, viral, documentary";
    }
  }

  checkYouTubeStatus();
}

function closeYouTubeModal() {
  const modal = document.getElementById("web-youtube-modal");
  if (modal) modal.style.display = "none";
}

document.getElementById("delivery-btn-youtube")?.addEventListener("click", openYouTubeModal);
document.getElementById("btn-close-yt-modal")?.addEventListener("click", closeYouTubeModal);
document.getElementById("btn-close-yt-modal-ft")?.addEventListener("click", closeYouTubeModal);

document.getElementById("yt-upload-privacy")?.addEventListener("change", (e) => {
  const schedCont = document.getElementById("yt-schedule-container");
  if (schedCont) {
    schedCont.style.display = e.target.value === "scheduled" ? "block" : "none";
  }
});

document.getElementById("btn-reauth-youtube")?.addEventListener("click", async () => {
  showToast("Launching Google OAuth in browser...", "info");
  try {
    const res = await fetch(`${API_BASE}/youtube_auth`, { method: "POST" });
    const data = await res.json();
    if (data.success) {
      showToast("YouTube Channel Successfully Connected!", "success");
      await checkYouTubeStatus();
    } else {
      showToast("YouTube Auth Error: " + (data.error || "Failed"), "error");
    }
  } catch (err) {
    showToast("Auth Error: " + err.message, "error");
  }
});

document.getElementById("btn-confirm-yt-upload")?.addEventListener("click", async () => {
  const btn = document.getElementById("btn-confirm-yt-upload");
  const progBox = document.getElementById("yt-upload-progress-box");
  const progBar = document.getElementById("yt-upload-bar");
  const progText = document.getElementById("yt-upload-status-text");
  const linkBox = document.getElementById("yt-upload-link-box");
  const linkA = document.getElementById("yt-upload-video-link");

  const title = document.getElementById("yt-upload-title")?.value.trim();
  const description = document.getElementById("yt-upload-desc")?.value.trim();
  const tagsStr = document.getElementById("yt-upload-tags")?.value.trim() || "";
  const privacy = document.getElementById("yt-upload-privacy")?.value || "private";
  const categoryId = document.getElementById("yt-upload-category")?.value || "27";
  const publishAt = privacy === "scheduled" ? document.getElementById("yt-upload-publish-at")?.value : null;

  if (!title) {
    showToast("Please enter a video title.", "error");
    return;
  }

  const scheduled = publishAt ? new Date(publishAt) : null;
  if (privacy === "scheduled" && (!scheduled || !Number.isFinite(scheduled.getTime())
      || scheduled.getTime() <= Date.now() + 120000)) {
    showToast("Choose a publish time more than two minutes in the future.", "error");
    return;
  }

  btn.disabled = true;
  btn.textContent = "Uploading...";
  if (linkBox) linkBox.style.display = "none";
  if (progBox) progBox.style.display = "block";
  if (progBar) progBar.style.width = "20%";
  if (progText) progText.textContent = "Streaming chunks to YouTube servers via resumable protocol...";

  try {
    const res = await fetch(`${API_BASE}/youtube_upload`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        project_title: lastRenderedTitle || currentProject.title || "Video",
        video_path: lastRenderedVideoPath,
        thumbnail_path: lastRenderedThumb,
        title,
        description,
        tags: tagsStr.split(",").map(t => t.trim()).filter(Boolean),
        category_id: categoryId,
        privacy_status: privacy,
        publish_at: scheduled?.toISOString() || null
      })
    });
    const data = await res.json();
    if (!res.ok || data.status !== "success") {
      throw new Error(data.error || "Upload failed");
    }

    if (progBar) progBar.style.width = "100%";
    if (progText) {
      progText.textContent = data.publish_at
        ? "Uploaded. Scheduled for " + new Date(data.publish_at).toLocaleString()
        : "Uploaded. YouTube visibility: " + data.privacy + ".";
    }
    if (linkBox && linkA && data.video_url) {
      linkA.href = data.video_url;
      linkBox.style.display = "block";
    }
    showToast("Video successfully uploaded to YouTube channel!", "success");
  } catch (err) {
    if (progText) progText.textContent = "Upload Failed: " + err.message;
    showToast("YouTube Upload Error: " + err.message, "error");
  } finally {
    btn.disabled = false;
    btn.textContent = "Start Upload to Channel";
  }
});

// ==========================================
// 4. 1-CLICK TURBO AUTOPILOT (Sequential Engine)
// ==========================================
window.runTurboAutopilot = async function(customUrl) {
  let targetUrl = customUrl;
  if (!targetUrl) {
    const inputUrl = document.getElementById("dash-yt-url")?.value.trim();
    if (inputUrl && (inputUrl.includes("youtube.com") || inputUrl.includes("youtu.be"))) {
      targetUrl = inputUrl;
    } else {
      targetUrl = prompt("Enter competitor YouTube Video or Shorts URL to launch 1-Click Turbo Autopilot:", "https://www.youtube.com/watch?v=dQw4w9WgXcQ");
    }
  }
  if (!targetUrl || (!targetUrl.includes("youtube.com") && !targetUrl.includes("youtu.be"))) {
    showToast("Valid YouTube URL required for Turbo Autopilot.", "error");
    return;
  }

  showToast("Launching 1-Click Turbo Autopilot (Deep URL Research + 15 Steps)!", "info");
  playCapCutTone("success");

  // Step 1: Switch to Step 1 and run Deep URL Research + Scrape
  if (!await goToStep(1)) return;

  const scrapeInput = document.getElementById("scrape-url-input");
  if (scrapeInput) scrapeInput.value = targetUrl;
  await runDeepUrlResearch(targetUrl);

  // Step 3: Viral Script
  if (!await goToStep(3)) return;
  showToast("Autopilot Step 3/15: Synthesizing Viral Script with duration lock...", "info");
  await executeStepMasterPromptPipeline(3, { force: true });
  await new Promise(r => setTimeout(r, 1000));

  if (!currentProject.packaging) {
    showToast("Autopilot stopped at narration. Validate a script before continuing.", "error");
    return;
  }
  if (!await goToStep(2)) return;

  // Step 4: Storyboard cuts
  if (!await goToStep(4)) return;
  showToast("Autopilot Step 4/15: Segmenting into visual scene cuts...", "info");
  await executeStepMasterPromptPipeline(4, { force: true });
  await new Promise(r => setTimeout(r, 800));

  // Step 5: Voiceover synthesis
  if (!await goToStep(5)) return;
  showToast("Autopilot Step 5/15: Synthesizing Neural Edge-TTS (-14 LUFS) voiceover...", "info");
  const btnVoice = document.getElementById("btn-generate-audio");
  if (btnVoice) {
    btnVoice.click();
    let vWait = 0;
    while ((!currentProject.audioSegments || currentProject.audioSegments.length === 0) && vWait < 30) {
      await new Promise(r => setTimeout(r, 1000));
      vWait++;
    }
  }

  // Step 6: Consistent Prompts
  if (!await goToStep(6)) return;
  showToast("Autopilot Step 6/15: Generating cinematic character visual prompts...", "info");
  await executeStepMasterPromptPipeline(6, { force: true });
  await new Promise(r => setTimeout(r, 1000));

  // Step 7: Format Modal Gate
  if (!await goToStep(7)) return;
  await executeStepMasterPromptPipeline(7, { force: true });
  await new Promise(r => setTimeout(r, 800));

  // Step 8: Extension Autopilot — wait cleanly for Flow generation or smart Brain fallback
  if (!await goToStep(8)) return;
  await executeStepMasterPromptPipeline(8, { force: true });
  showToast("Autopilot Step 8/15: Waiting for Chrome Extension Flow renders (Brain monitoring)...", "info");
  for (let waitSec = 0; waitSec < 90; waitSec += 3) {
    try {
      const stRes = await fetch(`${API_BASE}/status`);
      const st = await stRes.json();
      if ((st.pending_count || 0) === 0) break;
      if (waitSec >= 18 && !st.extension_connected) {
        showToast("Flow companion disconnected. Review the missing visuals in Step 9.", "info");
        break;
      }
    } catch (e) { break; }
    await new Promise(r => setTimeout(r, 3000));
  }

  // Step 9: Brain Card Audit Gate (auto-heals any missing scene cards to reach 100%)
  if (!await goToStep(9)) return;
  await runAuditGate();
  await new Promise(r => setTimeout(r, 700));

  // Step 10: Timeline Merger
  if (!await goToStep(10)) return;
  await executeStepMasterPromptPipeline(10, { force: true });
  await new Promise(r => setTimeout(r, 600));

  // Step 11: CapCut Visual Effects
  if (!await goToStep(11)) return;
  await executeStepMasterPromptPipeline(11, { force: true });
  await new Promise(r => setTimeout(r, 600));

  // Step 12: Camera Motion
  if (!await goToStep(12)) return;
  await executeStepMasterPromptPipeline(12, { force: true });
  await new Promise(r => setTimeout(r, 600));

  // Step 13: Background Music Mixing & SFX
  if (!await goToStep(13)) return;
  showToast("Autopilot Step 13/15: Locking -22 dB BGM Ducking & Micro-SFX...", "info");
  await executeStepMasterPromptPipeline(13, { force: true });
  await new Promise(r => setTimeout(r, 700));

  // Step 14: Master Render (16:9 + 9:16 Shorts + Top 3 Clips)
  if (!await goToStep(14)) return;
  showToast("Autopilot Step 14/15: Executing Master 1080p + 9:16 Shorts Render...", "info");
  const btnRender = document.getElementById("btn-final-render");
  if (btnRender) {
    btnRender.click();
  }
};

document.getElementById("btn-turbo-autopilot")?.addEventListener("click", () => {
  window.runTurboAutopilot().catch(error => showToast("Autopilot stopped: " + error.message, "error"));
});

// ==========================================
// 5. MEGTUBE 8.0 PRO HANDLERS (Research, Brand Kits, Preflight, Auto-Dubbing, Batch Queue)
// ==========================================
const btnSoundToggle = document.getElementById("btn-sound-toggle");
const soundToggleIcon = document.getElementById("sound-toggle-icon");
if (soundToggleIcon && typeof mtIcon === "function") soundToggleIcon.innerHTML = mtIcon("volume", 14);
btnSoundToggle?.addEventListener("click", () => {
  uiSoundEnabled = !uiSoundEnabled;
  localStorage.setItem("maxtube_ui_sfx", uiSoundEnabled ? "true" : "false");
  if (soundToggleIcon && typeof mtIcon === "function") soundToggleIcon.innerHTML = mtIcon("volume", 14);
  if (uiSoundEnabled) playCapCutTone("success");
});

let loadedBrandKits = {};
async function loadBrandKits() {
  const sel = document.getElementById("brand-kit-select");
  if (!sel) return;
  try {
    const res = await fetch(`${API_BASE}/brand_kits`);
    const data = await res.json();
    if (data.status === "success" && data.kits) {
      loadedBrandKits = data.kits;
      sel.innerHTML = `<option value="">Brand Kit: Default</option>`;
      Object.keys(data.kits).forEach(name => {
        const opt = document.createElement("option");
        opt.value = name;
        opt.textContent = `${name}`;
        sel.appendChild(opt);
      });
    }
  } catch (e) {}
}
loadBrandKits();

document.getElementById("brand-kit-select")?.addEventListener("change", (e) => {
  const name = e.target.value;
  const kit = loadedBrandKits[name];
  if (!kit) return;
  playCapCutTone("success");
  const setVal = (id, val) => { const el = document.getElementById(id); if (el && val !== undefined) el.value = val; };
  setVal("voice-persona", kit.voice);
  setVal("voice-emotion", kit.emotion);
  setVal("render-subtitles", kit.caption_style);
  setVal("effects-lut-select", kit.visual_effect);
  setVal("bg-music", kit.bgm_mood);
  setVal("bgm-volume-slider", kit.bgm_volume);
  setVal("kinetic-badge-text", kit.badge_style);
  currentProject.brandKit = { name, ...kit };
  showToast(`Applied Brand Kit: ${name}`, "success");
});

function applyReverseEngineeringBlueprint(data) {
  const bp = data?.reverse_engineering_blueprint;
  if (!bp || typeof bp !== "object") return;
  currentProject.reverse_blueprint = bp;
  const vt = bp.video_theme_dna || {};
  const td = bp.title_dna || {};
  const dd = bp.description_dna || {};
  const tgd = bp.tags_dna || {};
  const th = bp.thumbnail_dna || {};
  const rec = bp.pipeline_recommendations || data.pipeline_recommendations || {};

  currentProject.video_theme = vt.theme_label || data.video_theme || "";
  currentProject.aspect_ratio = data?.duration > 0
    ? (data.duration <= 60 ? "9:16" : "16:9")
    : (rec.aspect_ratio || currentProject.aspect_ratio || "16:9");
  if (vt.art_style_key) currentProject.detected_style_key = vt.art_style_key;

  const setIfEmptyOrAuto = (id, val) => {
    const el = document.getElementById(id);
    if (el && val && Array.from(el.options || []).some(o => o.value === val)) el.value = val;
  };
  setIfEmptyOrAuto("voice-persona", rec.voice);
  setIfEmptyOrAuto("voice-emotion", rec.emotion_mode);
  setIfEmptyOrAuto("effects-lut-select", rec.visual_effect);
  setIfEmptyOrAuto("rewrite-tone", rec.tone);
  const kineticInp = document.getElementById("kinetic-badge-text");
  if (kineticInp) kineticInp.value = "";
  const durInp = document.getElementById("rewrite-duration");
  if (durInp && vt.target_duration_sec && !durInp.selectedOptions.length) durInp.selectedIndex = 0;
  if (vt.theme_key === "quiet_daily_life") {
    setIfEmptyOrAuto("bg-music", "lofi");
    setIfEmptyOrAuto("render-subtitles", "minimal");
  }

  const charEl = document.getElementById("character-anchor-input");
  const envEl = document.getElementById("environment-anchor-input");
  if (charEl && vt.character_anchor) charEl.value = vt.character_anchor;
  if (envEl && vt.environment_anchor) envEl.value = vt.environment_anchor;

  const card = document.getElementById("research-dossier-card") || document.getElementById("scrape-results-card");
  if (card) {
    let bpBox = document.getElementById("reverse-blueprint-summary");
    if (!bpBox) {
      bpBox = document.createElement("div");
      bpBox.id = "reverse-blueprint-summary";
      bpBox.style.cssText = "margin-top:12px;padding:12px 14px;border-radius:10px;background:rgba(15,23,42,0.85);border:1px solid rgba(245,158,11,0.35);font-size:12px;line-height:1.55;color:#cbd5e1;";
      card.appendChild(bpBox);
    }
    const paletteSwatches = (th.dominant_colors || []).map(hx => `<span style="display:inline-block;width:11px;height:11px;border-radius:3px;background:${escapeHtml(hx)};vertical-align:middle;margin-right:3px;border:1px solid rgba(255,255,255,0.25);"></span>${escapeHtml(hx)}`).join(" ");
    bpBox.innerHTML = `
      <div style="font-weight:800;color:#fbbf24;margin-bottom:6px;">Complete URL Reverse-Engineering Blueprint Active Across All 15 Steps</div>
      <div><strong>Title DNA:</strong> ${escapeHtml(td.formula_pattern || "")} • <em>${escapeHtml((td.power_triggers || []).join(", "))}</em></div>
      <div><strong>Description SEO:</strong> ${escapeHtml(dd.structure_blueprint || "")}</div>
      <div><strong>Tags DNA (${tgd.format_classification || "SEO"}):</strong> ${escapeHtml((tgd.ranked_tags || []).slice(0, 8).join(", "))}...</div>
      <div><strong>Thumbnail DNA:</strong> ${escapeHtml(th.composition_layout || "")} | ${paletteSwatches}</div>
      <div><strong>Video Theme &amp; Pacing:</strong> <span style="color:#67e8f9;">${escapeHtml(vt.theme_label || "")}</span> • Art: <span style="color:#a7f3d0;">${escapeHtml(vt.art_style_label || "")}</span> • ${vt.target_wpm || 140} WPM · ${vt.recommended_scenes_count || 8} scenes</div>
    `;
  }
}
window.applyReverseEngineeringBlueprint = applyReverseEngineeringBlueprint;

async function runDeepUrlResearch(url) {
  const cleanUrl = (url || document.getElementById("scrape-url-input")?.value || "").trim();
  if (!cleanUrl) return showToast("Please paste a YouTube URL first!", "error");
  const btn = document.getElementById("btn-deep-research");
  const orig = btn ? btn.textContent : "";
  if (btn) { btn.disabled = true; btn.textContent = "Reverse-Engineering URL..."; }
  try {
    const res = await fetch(`${API_BASE}/research_url`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        youtube_url: cleanUrl,
        language: document.getElementById("rewrite-lang")?.value || "English",
        tone: document.getElementById("rewrite-tone")?.value || "high-energy"
      })
    });
    const data = await res.json();
    if (!res.ok || (data.status && data.status !== "success" && data.status !== "ok")) throw new Error(data.error || "Deep research failed");

    currentProject.youtube_url = cleanUrl;
    currentProject.research = data;
    currentProject.intel = data.intel || data;
    currentProject.title = data.twisted_title || data.title;
    currentProject.detected_style_key = data.recommended_remake_style_key || data.detected_style_key || data.visual_style_profile?.recommended_remake_style_key || "3d_sketch";
    applyReverseEngineeringBlueprint(data);

    const card = document.getElementById("research-dossier-card");
    if (card) card.style.display = "block";
    const topicEl = document.getElementById("research-topic-heading");
    if (topicEl) topicEl.textContent = `${data.topic || data.title} (${data.twisted_title || ""})`;
    const scoreEl = document.getElementById("research-viral-score");
    const detectedLabel = data.detected_style_label || data.visual_style_profile?.detected_style_label || "";
    const durMin = ((Number(data.duration) || 60) / 60).toFixed(1);
    if (scoreEl) scoreEl.textContent = `Viral Score: ${data.viral_score || 85}/100 | ${durMin} min | ${detectedLabel || "Auto"}`;

    // Render extracted real video frames strip + style badge inside Research Dossier
    if (card) {
      let framesBox = document.getElementById("research-frames-preview");
      if (!framesBox) {
        framesBox = document.createElement("div");
        framesBox.id = "research-frames-preview";
        framesBox.style.cssText = "margin:10px 0;padding:10px;border-radius:10px;background:rgba(15,23,42,0.75);border:1px solid rgba(56,189,248,0.28);";
        card.appendChild(framesBox);
      }
      const fUrls = data.frame_urls || [];
      const fCount = data.visual_style_profile?.frame_count || fUrls.length || 0;
      const thumbsHtml = fUrls.length
        ? `<div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:4px;margin-top:6px;">${fUrls.map((u, idx) =>
            `<img src="${API_ROOT}${u}" alt="Frame ${idx+1}" style="width:108px;height:61px;object-fit:cover;border-radius:6px;border:1px solid rgba(255,255,255,0.16);flex-shrink:0;">`
          ).join("")}</div>`
        : "";
      framesBox.innerHTML = `<div style="font-size:12px;font-weight:700;color:#67e8f9;">Video Frame Inspector: ${fCount} frames sampled across 0%–100% timeline • Locked Medium: <span style="color:#a7f3d0;">${detectedLabel || "Auto"}</span></div>${thumbsHtml}`;
    }

    // Populate Step 6 character & environment anchors automatically to preserve medium (e.g. stick-figure -> stick-figure)
    const charEl = document.getElementById("character-anchor-input");
    const envEl = document.getElementById("environment-anchor-input");
    if (charEl && data.recommended_character_anchor && !charEl.value.trim()) charEl.value = data.recommended_character_anchor;
    if (envEl && data.recommended_environment_anchor && !envEl.value.trim()) envEl.value = data.recommended_environment_anchor;

    // Auto-activate matching style chip if "auto_match" is active or store detected style
    const activeChip = document.querySelector(".style-chip.active");
    if (activeChip && activeChip.dataset.style === "auto_match" && data.detected_style_key) {
      currentProject.selectedStyle = data.detected_style_key;
    }

    const hookEdit = document.getElementById("research-hook-edit");
    const factsEdit = document.getElementById("research-facts-edit");
    const qEdit = document.getElementById("research-questions-edit");
    if (hookEdit) hookEdit.value = data.hook_formula || "";
    if (factsEdit) factsEdit.value = (data.key_facts || []).join("\n");
    if (qEdit) qEdit.value = (data.audience_questions || []).join("\n");

    const resultsCard = document.getElementById("scrape-results-card");
    if (resultsCard && data.intel) {
      document.getElementById("intel-title").innerText = data.title || "Researched Video";
      document.getElementById("intel-transcript-text").innerText = data.transcript || "";
      document.getElementById("script-original-text").value = data.transcript || "";

      resultsCard.style.display = "block";
    }
    playCapCutTone("success");
    showToast(`Deep URL Research Complete (${(data.frame_urls || []).length} frames, Style: ${detectedLabel || "Auto"})`, "success");
    return data;
  } catch (err) {
    showToast("Deep Research fallback to standard scrape: " + err.message, "info");
    return await runScraper(cleanUrl);
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = orig; }
  }
}
window.runDeepUrlResearch = runDeepUrlResearch;

document.getElementById("btn-deep-research")?.addEventListener("click", () => {
  runDeepUrlResearch();
});

// Keep open editable dossier fields synced with currentProject
["research-hook-edit", "research-facts-edit", "research-questions-edit"].forEach(id => {
  document.getElementById(id)?.addEventListener("input", () => {
    currentProject.research = currentProject.research || {};
    currentProject.research.hook_formula = document.getElementById("research-hook-edit")?.value || "";
    currentProject.research.key_facts = (document.getElementById("research-facts-edit")?.value || "").split("\n").filter(Boolean);
    currentProject.research.audience_questions = (document.getElementById("research-questions-edit")?.value || "").split("\n").filter(Boolean);
  });
});

// Overnight Batch URL Queue
document.getElementById("btn-run-batch-queue")?.addEventListener("click", async () => {
  const raw = document.getElementById("batch-url-queue-input")?.value || "";
  const urls = raw.split(/\r?\n/).map(u => u.trim()).filter(u => u.includes("youtube.com") || u.includes("youtu.be"));
  if (urls.length === 0) return showToast("Paste at least 1 valid YouTube URL in the Batch Queue.", "error");
  playCapCutTone("success");
  showToast(`Starting Batch URL Queue (${urls.length} videos)...`, "info");
  for (let i = 0; i < urls.length; i++) {
    showToast(`Batch Item ${i + 1}/${urls.length}: ${urls[i]}`, "info");
    await window.runTurboAutopilot(urls[i]);
    await new Promise(r => setTimeout(r, 2000));
  }
  showToast(`Batch Queue Complete (${urls.length} projects processed)!`, "success");
});

// Pre-Render Viral Preflight Audit (Step 14)
document.getElementById("btn-run-preflight")?.addEventListener("click", async () => {
  const btn = document.getElementById("btn-run-preflight");
  if (btn) { btn.disabled = true; btn.textContent = "Auditing..."; }
  try {
    const projectTitle = document.getElementById("twisted-title-input")?.value.trim() || currentProject.title || "Video Project";
    const scriptText = document.getElementById("script-new-text")?.value || "";
    const res = await fetch(`${API_BASE}/preflight_audit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        project_title: projectTitle,
        script: scriptText,
        scenes: currentProject.scenes || []
      })
    });
    const data = await res.json();
    if (!res.ok || data.status !== "success") throw new Error(data.error || "Preflight failed");

    const box = document.getElementById("preflight-results-box");
    const badge = document.getElementById("preflight-score-badge");
    const list = document.getElementById("preflight-checks-list");
    const thumbImg = document.getElementById("preflight-thumb-img");
    if (box) box.style.display = "block";
    if (badge) badge.textContent = `Preflight Score: ${data.score}/100 (Grade ${data.grade})`;
    if (list) {
      list.innerHTML = "";
      [...(data.checks || []), ...(data.warnings || []).map(w => `${w}`)].forEach(item => {
        const li = document.createElement("li");
        if (typeof item === "string") {
          li.textContent = item;
        } else if (item && typeof item === "object") {
          li.textContent = `${item.passed ? "" : ""} ${item.name || "Check"}: ${item.detail || ""}`;
        }
        list.appendChild(li);
      });
    }
    if (thumbImg) {
      const thumbSrc = data.mobile_preview_url
        ? `${API_BASE.replace(/\/api$/, '')}${data.mobile_preview_url}?v=${Date.now()}`
        : (document.getElementById("intel-thumb-img")?.src || "");
      if (thumbSrc) thumbImg.src = thumbSrc;
    }
    playCapCutTone("success");
    showToast(`Preflight Audit Complete: ${data.score}/100 (Grade ${data.grade})`, "success");
  } catch (err) {
    showToast("Preflight error: " + err.message, "error");
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = "Run Preflight Check"; }
  }
});

// 1-Click Global Auto-Dubbing (Step 15)
document.getElementById("btn-run-auto-dub")?.addEventListener("click", async () => {
  const scenes = currentProject.scenes || [];
  if (scenes.length === 0) return showToast("Create or load project scenes first!", "error");
  const lang = document.getElementById("dub-target-lang")?.value || "Spanish";
  const msg = document.getElementById("dub-status-msg");
  const btn = document.getElementById("btn-run-auto-dub");
  const projectTitle = document.getElementById("twisted-title-input")?.value.trim() || currentProject.title || "Video Project";

  if (btn) btn.disabled = true;
  if (msg) msg.textContent = `Translating & synthesizing ${lang} voiceover + rendering...`;
  try {
    const res = await fetch(`${API_BASE}/dub_project`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        project_title: projectTitle,
        target_language: lang,
        tts_engine: document.getElementById("voice-tts-engine")?.value || "edge_tts",
        scenes,
        aspect_ratio: "16:9",
        bgm_mood: "Lo-Fi Chill"
      })
    });
    const data = await res.json();
    if (!res.ok || data.status !== "success") throw new Error(data.error || "Auto-dub failed");
    playCapCutTone("success");
    if (msg) msg.innerHTML = `${lang} Dub Ready! <a href="${API_BASE.replace(/\/api$/, '')}${data.video_url}" target="_blank" style="color:#00e5ff; font-weight:700;">Open Dubbed Video</a>`;
    showToast(`${lang} Dubbed Master Rendered!`, "success");
  } catch (err) {
    if (msg) msg.textContent = "Dub Error: " + err.message;
    showToast("Auto-Dub Error: " + err.message, "error");
  } finally {
    if (btn) btn.disabled = false;
  }
});

// ==========================================
// 6. DYNAMIC THUMBNAIL TEXT SYNC, CAPCUT FX SWATCHES & GOOGLE OAUTH
// ==========================================
let _thumbSyncTimer = null;
const customThumbBadgeInp = document.getElementById("custom-thumb-badge-input");
if (customThumbBadgeInp) {
  customThumbBadgeInp.addEventListener("input", () => {
    const newBadge = customThumbBadgeInp.value.trim().toUpperCase() || "UNTOLD TRUTH";
    activeBadgeText = newBadge;
    const badgePrev = document.getElementById("ai-thumb-badge-preview");
    if (badgePrev) badgePrev.innerText = `3D BADGE: ${newBadge}`;

    // Immediately keep active AI thumbnail prompt synced with the user's edited text
    const promptArea = document.getElementById("ai-thumb-prompt-input");
    if (promptArea) {
      if (/reading '[^']*'/i.test(promptArea.value)) {
        promptArea.value = promptArea.value.replace(/reading '[^']*'/i, `reading '${newBadge}'`);
      } else if (promptArea.value.trim()) {
        promptArea.value = `${promptArea.value.trim()}, featuring giant bold 3D text overlay reading '${newBadge}'`;
      }
      activeAiThumbPrompt = promptArea.value;
    }

    if (_thumbSyncTimer) clearTimeout(_thumbSyncTimer);
    _thumbSyncTimer = setTimeout(async () => {
      try {
        const origT = currentProject.intel?.title || currentProject.title || "Viral Story";
        const twT = document.getElementById("twisted-title-input")?.value.trim() || origT;
        const r = await fetch(`${API_BASE}/thumbnail_prompt_sync`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orig_title: origT, twisted_title: twT, badge_text: newBadge })
        });
        const d = await r.json();
        if (d.status === "success" && d.primary_prompt && promptArea) {
          promptArea.value = d.primary_prompt;
          activeAiThumbPrompt = d.primary_prompt;
        }
      } catch (e) {}
    }, 350);
  });
}

// CapCut Interactive Visual Effects Swatch Grid (Step 11)
async function loadCapCutEffectsCatalog() {
  const grid = document.getElementById("capcut-fx-cards-grid");
  const sel = document.getElementById("effects-lut-select");
  if (!grid || !sel) return;
  try {
    const res = await fetch(`${API_BASE}/effects_catalog`);
    const data = await res.json();
    if (data.status !== "success" || !Array.isArray(data.effects)) return;

    const renderCards = () => {
      const curVal = sel.value;
      grid.innerHTML = "";
      data.effects.forEach(fx => {
        const card = document.createElement("div");
        card.className = `fx-swatch-card ${curVal === fx.name ? "selected" : ""}`;
        card.title = fx.desc;
        card.innerHTML = `
          <div class="fx-swatch-preview" style="filter:${fx.preview_css || 'none'};"><span>${escapeHtml(fx.category)}</span></div>
          <div class="fx-swatch-title">${escapeHtml(fx.name.replace(/^CapCut\s+/i, ""))}</div>
          <div class="fx-swatch-cat">${escapeHtml(fx.desc.slice(0, 38))}...</div>
        `;
        card.addEventListener("click", () => {
          playCapCutTone("click");
          sel.value = fx.name;
          renderCards();
          showToast(`Applied FX: ${fx.name}`, "info");
        });
        grid.appendChild(card);
      });
    };
    sel.addEventListener("change", renderCards);
    renderCards();
  } catch (e) {}
}
loadCapCutEffectsCatalog();

// ==========================================================================
// PHASE 5: WEB STUDIO MCP HUB & WORKSPACE SYNC
// ==========================================================================
const webWorkspaceState = {
  activeSnippetKey: "json"
};

function updateWebMcpTelemetryUI(tel, mcpConnected) {
  const pill = document.getElementById("web-mcp-live-pill");
  const active = Boolean(mcpConnected || (tel && tel.connected));
  if (pill) {
    pill.classList.toggle("connected", active);
    const step = Number(tel?.current_step || 0);
    pill.textContent = active ? (step > 0 ? `MCP: ${tel?.agent_name || "Agent"} (${step}/15)` : "MCP: CONNECTED") : "MCP: IDLE";
  }
}

function renderMcpHubWorkspace(d) {
  const specBox = document.getElementById("mcp-hub-runtime-spec");
  const agentsGrid = document.getElementById("mcp-hub-agents-grid");
  const snipPre = document.getElementById("mcp-hub-snippet-pre");
  const toolsGrid = document.getElementById("mcp-hub-tools-grid");
  const tierPill = document.getElementById("mcp-hub-tier-pill");

  const spec = d.launch_spec || {};
  if (specBox) {
    specBox.textContent = `Install Root: ${spec.install_root || "portable"} | Command: ${spec.command || "python"} | Mode: ${spec.mode || "python"} | Entry: ${d.server_path || spec.server_path || "mcp_server/server.py"}`;
  }
  if (tierPill) {
    tierPill.textContent = `${Array.isArray(d.clients) ? d.clients.length : 9} AI Clients Ready`;
  }

  if (agentsGrid && Array.isArray(d.clients)) {
    agentsGrid.textContent = "";
    d.clients.forEach((c) => {
      const card = document.createElement("div");
      card.className = `mcp-agent-card ${c.configured ? "configured" : ""}`;
      const logoHtml = typeof mtAgentLogo === "function" ? mtAgentLogo(c.id, 28) : "";
      const roleTag = (c.id === "claude_code" || c.id === "codex" || c.id === "openclaude" || c.id === "muse") ? "CLI / Agent" : (c.id === "claude_desktop" ? "Desktop App" : "IDE Studio");
      card.innerHTML = `
        <div class="mcp-agent-inner">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; margin-bottom:8px;">
            <div class="mcp-agent-card-head">
              <span class="mcp-agent-brand-slot">${logoHtml}</span>
              <div>
                <strong style="color:#f8fafc; font-size:13px; display:block;">${escapeHtml(c.name)}</strong>
                <span style="font-size:10px; color:#64748b; text-transform:uppercase; letter-spacing:0.05em;">${roleTag}</span>
              </div>
            </div>
            <span class="audit-status-pill ${c.configured ? "ready" : ""}">${c.configured ? "Connected" : (c.detected ? "Detected" : "Ready")}</span>
          </div>
          <div style="font-size:11px; font-family:'JetBrains Mono', monospace; color:#94a3b8; word-break:break-all; background:rgba(0,0,0,0.28); padding:6px 8px; border-radius:6px;">${escapeHtml(c.config_path || "")}</div>
          <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:8px;">
            <button type="button" class="btn-mini mcp-agent-install-btn" data-client="${escapeHtml(c.id)}">${c.configured ? "Sync Config" : "Install MCP"}</button>
            <button type="button" class="btn-mini mcp-agent-copy-btn" data-client="${escapeHtml(c.id)}">Copy JSON</button>
            ${c.configured ? `<button type="button" class="btn-mini mcp-agent-remove-btn" data-client="${escapeHtml(c.id)}" style="color:#fda4af;">Remove</button>` : ""}
          </div>
        </div>
      `;
      agentsGrid.appendChild(card);
    });
    if (typeof hydrateMtIcons === "function") hydrateMtIcons(agentsGrid);

    agentsGrid.querySelectorAll(".mcp-agent-install-btn").forEach((b) => {
      b.addEventListener("click", () => runMcpAgentAction([b.dataset.client], "install"));
    });
    agentsGrid.querySelectorAll(".mcp-agent-remove-btn").forEach((b) => {
      b.addEventListener("click", () => runMcpAgentAction([b.dataset.client], "uninstall"));
    });
    agentsGrid.querySelectorAll(".mcp-agent-copy-btn").forEach((b) => {
      b.addEventListener("click", () => {
        const cid = b.dataset.client;
        const key = cid === "codex" ? "codex_toml" : (cid === "vscode" ? "vscode" : (cid === "muse" ? "muse_json" : "json"));
        const txt = d.manual_snippets?.[key] || d.manual_snippets?.json || "";
        if (txt && navigator.clipboard) {
          navigator.clipboard.writeText(txt);
          showToast(`Copied ${cid} MCP config!`, "success");
        }
      });
    });
  }

  if (snipPre) {
    const key = webWorkspaceState.activeSnippetKey || "json";
    snipPre.textContent = d.manual_snippets?.[key] || d.manual_snippets?.json || "";
  }
  if (toolsGrid && Array.isArray(d.tools)) {
    toolsGrid.innerHTML = d.tools.map((t) => {
      const name = typeof t === "string" ? t : (t.name || "");
      const desc = typeof t === "string" ? "" : (t.description || "");
      return `<div class="mcp-tool-item"><strong>${escapeHtml(name)}</strong>${desc ? ` — ${escapeHtml(desc)}` : ""}</div>`;
    }).join("");
  }
}

async function runMcpAgentAction(clients, action = "install") {
  try {
    const res = await fetch(`${API_BASE}/mcp_install`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ clients, include_undetected: true, action })
    });
    const d = await res.json();
    if (!res.ok || (d.status !== "success" && d.status !== "uninstalled")) throw new Error(d.error || `HTTP ${res.status}`);
    showToast(`MCP ${action} complete (${d.installed_count ?? 1} updated).`, "success");
    await loadMcpStatus();
  } catch (e) {
    showToast(`MCP action note: ${e.message}`, "error");
  }
}

document.getElementById("btn-mcp-hub-probe")?.addEventListener("click", async () => {
  try {
    const r = await fetch(`${API_BASE}/mcp_probe`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({})
    });
    const d = await r.json();
    if (!r.ok || !d.ok) throw new Error(d.error || "Handshake failed");
    showToast(`Live MCP Handshake OK (${d.tools_count} tools via ${d.mode})!`, "success");
  } catch (e) {
    showToast(`Handshake error: ${e.message}`, "error");
  }
});
document.getElementById("btn-mcp-hub-install-all")?.addEventListener("click", () => runMcpAgentAction([], "install"));

document.querySelectorAll(".mcp-snip-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".mcp-snip-tab").forEach((x) => x.classList.remove("active"));
    btn.classList.add("active");
    webWorkspaceState.activeSnippetKey = btn.dataset.snip || "json";
    if (window._lastMcpStatus) renderMcpHubWorkspace(window._lastMcpStatus);
  });
});
document.getElementById("btn-copy-active-mcp-snip")?.addEventListener("click", () => {
  const txt = document.getElementById("mcp-hub-snippet-pre")?.textContent || "";
  if (txt && navigator.clipboard) {
    navigator.clipboard.writeText(txt);
    showToast("Copied MCP snippet!", "success");
  }
});

const appSidebarEl = document.getElementById("app-sidebar");
if (appSidebarEl && localStorage.getItem("maxtube_sidebar_collapsed") === "1") {
  appSidebarEl.classList.add("collapsed");
}
document.getElementById("btn-sidebar-collapse")?.addEventListener("click", () => {
  if (!appSidebarEl) return;
  appSidebarEl.classList.toggle("collapsed");
  localStorage.setItem("maxtube_sidebar_collapsed", appSidebarEl.classList.contains("collapsed") ? "1" : "0");
});

const urlTabParam = new URLSearchParams(window.location.search).get("tab");
if (urlTabParam && document.getElementById(urlTabParam)) {
  switchTab(urlTabParam);
}

// ==========================================
// 7. GLOBAL MULTI-LANGUAGE HUB & FREE TTS ENGINE BENCHMARK UI
// ==========================================
let _languagesCatalog = {};

function getActiveTargetLanguage() {
  const topSel = document.getElementById("global-target-lang");
  const customInp = document.getElementById("custom-lang-input");
  if (topSel && topSel.value === "__custom__" && customInp && customInp.value.trim()) {
    return customInp.value.trim();
  }
  return document.getElementById("rewrite-lang")?.value || topSel?.value || "English";
}
window.getActiveTargetLanguage = getActiveTargetLanguage;

function _ensureVoiceOptionAndSelect(voiceId, labelText) {
  const voiceSel = document.getElementById("voice-persona");
  if (!voiceSel || !voiceId) return;
  const exists = Array.from(voiceSel.options).some((o) => o.value === voiceId);
  if (!exists) {
    let grp = document.getElementById("voice-auto-intl-group");
    if (!grp) {
      grp = document.createElement("optgroup");
      grp.id = "voice-auto-intl-group";
      grp.label = "Auto-Matched Native Language Voice";
      voiceSel.insertBefore(grp, voiceSel.firstChild);
    }
    const opt = document.createElement("option");
    opt.value = voiceId;
    opt.textContent = labelText || `${voiceId} (Native Neural)`;
    grp.appendChild(opt);
  }
  voiceSel.value = voiceId;
}

async function syncLanguageAcrossUi(langName, { pushControl = true, matchVoice = true } = {}) {
  const clean = String(langName || "English").trim() || "English";
  const topSel = document.getElementById("global-target-lang");
  const rewriteSel = document.getElementById("rewrite-lang");
  const customInp = document.getElementById("custom-lang-input");

  const known = _languagesCatalog && _languagesCatalog[clean];
  if (topSel) {
    if (known || Array.from(topSel.options).some((o) => o.value === clean)) {
      topSel.value = clean;
      if (customInp) customInp.style.display = "none";
    } else if (clean !== "__custom__") {
      topSel.value = "__custom__";
      if (customInp) {
        customInp.style.display = "inline-block";
        customInp.value = clean;
      }
    }
  }
  if (rewriteSel) {
    if (!Array.from(rewriteSel.options).some((o) => o.value === clean) && clean !== "__custom__") {
      const opt = document.createElement("option");
      opt.value = clean;
      opt.textContent = clean;
      rewriteSel.appendChild(opt);
    }
    if (clean !== "__custom__") rewriteSel.value = clean;
  }

  if (matchVoice && known && known.voice) {
    _ensureVoiceOptionAndSelect(known.voice, `${known.voice} (${clean} Native)`);
  }

  if (typeof currentProject === "object" && currentProject) {
    currentProject.targetLanguage = clean;
  }

  if (pushControl && clean !== "__custom__") {
    try {
      await fetch(`${API_BASE}/workspace/control`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          target_language: clean,
          tts_engine: document.getElementById("voice-tts-engine")?.value || "edge_tts",
          voice_persona: document.getElementById("voice-persona")?.value || "",
        }),
      });
    } catch (e) {}
  }
}

async function initMultiLanguageAndTtsHub() {
  const topSel = document.getElementById("global-target-lang");
  const rewriteSel = document.getElementById("rewrite-lang");
  const dubSel = document.getElementById("dub-target-lang");
  const customInp = document.getElementById("custom-lang-input");
  const engineSel = document.getElementById("voice-tts-engine");
  const tbody = document.getElementById("tts-benchmark-tbody");

  try {
    const res = await fetch(`${API_BASE}/languages`);
    if (res.ok) {
      const data = await res.json();
      if (data && data.languages && typeof data.languages === "object") {
        _languagesCatalog = data.languages;
        const entries = Object.entries(data.languages);

        if (topSel) {
          topSel.innerHTML = entries
            .map(([name, info]) => `<option value="${escapeHtml(name)}">${escapeHtml(name)} (${escapeHtml(String(info.code || "").toUpperCase())})</option>`)
            .join("") + `<option value="__custom__">Custom Language / ISO...</option>`;
        }
        if (rewriteSel) {
          rewriteSel.innerHTML = entries
            .map(([name, info]) => `<option value="${escapeHtml(name)}">${escapeHtml(name)} — ${escapeHtml(info.native || info.code || "")}</option>`)
            .join("");
        }
        if (dubSel) {
          const dubEntries = entries.filter(([name]) => name !== "English");
          dubSel.innerHTML = dubEntries
            .map(([name, info]) => `<option value="${escapeHtml(name)}">${escapeHtml(name)} (${escapeHtml(String(info.code || "").toUpperCase())})</option>`)
            .join("");
          if (dubSel.querySelector('option[value="Spanish"]')) dubSel.value = "Spanish";
        }
      }
    }
  } catch (e) {}

  try {
    const resTts = await fetch(`${API_BASE}/tts_engines`);
    if (resTts.ok) {
      const td = await resTts.json();
      const engines = Array.isArray(td.engines) ? td.engines : [];
      if (engineSel && engines.length) {
        const selectable = engines.filter((e) => e.selectable);
        if (selectable.length) {
          engineSel.innerHTML = selectable
            .map((e) => `<option value="${escapeHtml(e.id)}"${e.recommended ? " selected" : ""}>${escapeHtml(e.name)}</option>`)
            .join("");
        }
      }
      if (tbody && engines.length) {
        tbody.innerHTML = engines.map((e) => {
          const stColor = e.recommended ? "#34d399" : (e.selectable ? "#38bdf8" : "#94a3b8");
          const stLabel = e.recommended ? "Active #1 Primary" : (e.selectable ? "Built-in Backup" : "Benchmark Only");
          return `<tr>
            <td><strong>${escapeHtml(e.name)}</strong><br><span style="color:#94a3b8;font-size:10px;">${escapeHtml(e.notes || "")}</span></td>
            <td>${escapeHtml(e.languages_supported || "")}</td>
            <td><strong style="color:#e2e8f0;">${escapeHtml(e.naturalness_score || "")}</strong><br><span style="color:#94a3b8;font-size:10px;">${escapeHtml(e.accuracy_profile || "")}</span></td>
            <td>${escapeHtml(e.speed_profile || "")}<br><span style="color:#94a3b8;font-size:10px;">${escapeHtml(e.footprint || "")}</span></td>
            <td><span style="padding:2px 8px;border-radius:999px;font-size:10px;font-weight:700;border:1px solid ${stColor};color:${stColor};white-space:nowrap;">${stLabel}</span></td>
          </tr>`;
        }).join("");
      }
    }
  } catch (e) {}

  try {
    const wcRes = await fetch(`${API_BASE}/workspace/control`);
    if (wcRes.ok) {
      const wcData = await wcRes.json();
      const ctrl = wcData?.control || {};
      if (ctrl.tts_engine && engineSel && Array.from(engineSel.options).some((o) => o.value === ctrl.tts_engine)) {
        engineSel.value = ctrl.tts_engine;
      }
      if (ctrl.target_language) {
        await syncLanguageAcrossUi(ctrl.target_language, { pushControl: false, matchVoice: false });
      }
      if (ctrl.voice_persona) {
        _ensureVoiceOptionAndSelect(ctrl.voice_persona, ctrl.voice_persona);
      }
    }
  } catch (e) {}

  topSel?.addEventListener("change", () => {
    if (topSel.value === "__custom__") {
      if (customInp) {
        customInp.style.display = "inline-block";
        customInp.focus();
      }
    } else {
      syncLanguageAcrossUi(topSel.value, { pushControl: true, matchVoice: true });
    }
  });
  customInp?.addEventListener("change", () => {
    const val = customInp.value.trim();
    if (val) syncLanguageAcrossUi(val, { pushControl: true, matchVoice: true });
  });
  rewriteSel?.addEventListener("change", () => {
    syncLanguageAcrossUi(rewriteSel.value, { pushControl: true, matchVoice: true });
  });
  engineSel?.addEventListener("change", () => {
    syncLanguageAcrossUi(getActiveTargetLanguage(), { pushControl: true, matchVoice: false });
  });
  document.getElementById("btn-toggle-tts-compare")?.addEventListener("click", () => {
    const card = document.getElementById("tts-benchmark-card");
    if (card) card.style.display = card.style.display === "none" ? "block" : "none";
  });
}
initMultiLanguageAndTtsHub();

async function openMax(initial){
 const overlay=document.createElement('div');overlay.id='mxdesk';
 const close=document.createElement('button');close.className='mxback';close.textContent='← Back to Windows Studio';close.onclick=()=>overlay.remove();
 const root=document.createElement('div');overlay.append(close,root);document.body.append(overlay);
 const {mount}=await import(new URL('max.js',document.querySelector('script[src*="app.js"]').src).href);
 await mount({root,user:'local',desktop:true,initial,creator:(d)=>{if(!confirm('Pass a copy to 15-Step Creator? Local visual attachments must be relinked in Step 8.'))return;
 currentProject={...currentProject,title:d.title+' '+d.id.slice(0,6),youtube_url:d.reference,script:d.script,scenes:d.scenes.map((s,i)=>({scene_idx:i,scene_id:s.id||'scene_'+i,narration:s.text,duration:s.duration,visual_prompt:s.direction})),queue:[],audioSegments:[],intel:{title:d.title},packaging:null,assetProject:null,masterAudioUrl:null,projectDir:null,prompts:[]};
 document.getElementById('twisted-title-input').value=currentProject.title;document.getElementById('dash-yt-url').value=d.reference||'';overlay.remove();document.getElementById('script-new-text').value=d.script;document.getElementById('script-original-text').value='';document.getElementById('scrape-url-input').value=d.reference||'';currentProject.assetProject='studio-'+crypto.randomUUID();currentProject.visualAssetProject='';currentProject.renderedScope='';currentStepNumber=3;document.getElementById('stepper-nav-wrapper').style.display='block';document.querySelectorAll('.stepper-item').forEach(b=>b.classList.toggle('active',b.dataset.stepTarget==='3'));switchTab(STEP_SLUGS[3]);showToast('Copy prepared. Verify script and relink media before rendering.','info')}})
}
document.getElementById('mxopen').onclick=()=>openMax(currentProject.scenes?.length?{currentProject}:null).catch(e=>alert(e.message));


;/* bulk-tools.js */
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

;/* studio-account.js */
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

;/* reference-video.js */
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

;/* site-entry.js */
if (location.pathname === '/') location.replace('/web');
