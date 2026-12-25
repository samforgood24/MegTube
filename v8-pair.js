(() => {
  const byId = id => document.getElementById(id);
  const dialog = byId("v8-pair-dialog");
  const open = byId("v8-pair-open");
  const status = byId("v8-pair-status");
  const create = byId("v8-pair-new");
  const disconnect = byId("v8-pair-disconnect");
  const signIn = byId("v8-pair-sign-in");
  const panel = byId("v8-pair-code-panel");
  const code = byId("v8-pair-code");
  const expiry = byId("v8-pair-expiry");
  let expires = 0, connected = false, busy = false, timer;
  const setCode = (value, lifetime = 0) => {
    code.textContent = value;
    panel.hidden = !value;
    expires = Date.now() + lifetime * 1000;
  };
  function show(available, paired) {
    connected = paired;
    open.textContent = paired ? "Flow connected" : "Connect Flow";
    create.hidden = !available || paired;
    disconnect.hidden = !available || !paired;
    signIn.hidden = available;
    if (!available || paired) setCode("");
  }
  async function request(action, quiet = false) {
    if (busy) return;
    busy = true;
    create.disabled = disconnect.disabled = true;
    try {
      const sessionResponse = await fetch("/api/studio-account", {cache:"no-store",signal:AbortSignal.timeout(5000)});
      const session = await sessionResponse.json();
      if (!sessionResponse.ok) throw Error(session.error || "Studio account unavailable.");
      if (!session.csrf) {
        show(false, false);
        status.textContent = "Sign in to Studio to generate a pairing code.";
        return;
      }
      const response = await fetch("/api/studio-account/companion/" + action,
        {method:"POST",headers:{"X-MaxTube-CSRF":session.csrf},signal:AbortSignal.timeout(5000)});
      const reply = await response.json();
      if (!response.ok) throw Error(reply.error || "The pairing request failed.");
      show(true, !!reply.connected);
      if (reply.code) setCode(reply.code, reply.expiresIn);
      if (connected) status.textContent = "One Flow Companion is connected.";
      else if (reply.code) status.textContent = "Enter this code in the V8 Chrome companion.";
      else if (!quiet || panel.hidden) status.textContent = "No companion connected.";
    } catch (error) {
      if (!quiet || !dialog.open) status.textContent = error.message;
    } finally {
      busy = false;
      create.disabled = disconnect.disabled = false;
    }
  }
  function tick() {
    if (panel.hidden) return;
    const seconds = Math.max(0, Math.ceil((expires - Date.now()) / 1000));
    expiry.textContent = "Code expires in " + seconds + " seconds.";
    if (!seconds) {
      setCode("");
      status.textContent = "Code expired. Generate a new code.";
    }
  }
  function openPairing() {
    if (!dialog.open) dialog.showModal();
    clearInterval(timer);
    timer = setInterval(tick, 1000);
    void request("status");
  }
  open.addEventListener("click", openPairing);
  byId("v8-pair-step8").addEventListener("click", openPairing);
  dialog.addEventListener("close", () => clearInterval(timer));
  create.addEventListener("click", () => request("new"));
  disconnect.addEventListener("click", () => request("disconnect"));
  signIn.addEventListener("click", () => {
    dialog.close();
    switchTab("tab-settings");
    byId("studio-account").scrollIntoView();
  });
  byId("v8-pair-copy").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      status.textContent = "Pairing code copied.";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = "Code selected. Press Ctrl+C to copy.";
    }
  });
  if (new URLSearchParams(location.search).get("connect") === "flow") openPairing();
  else void request("status", true);
  setInterval(() => { if (dialog.open) void request("status", true); }, 5000);
})();
