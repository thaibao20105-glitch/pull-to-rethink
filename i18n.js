/* Pull to Rethink — resilient multilingual layer.
   Translates public page copy only. Form values and application data are never sent. */
(() => {
  "use strict";

  const LANGS = [
    { code: "en", native: "English", flag: "🇬🇧" },
    { code: "vi", native: "Tiếng Việt", flag: "🇻🇳" },
    { code: "zh-CN", native: "简体中文", flag: "🇨🇳" },
    { code: "zh-TW", native: "繁體中文", flag: "🇹🇼" }
  ];
  const STORAGE_KEY = "ptr_language";
  const textOriginals = new WeakMap();
  const attrOriginals = new WeakMap();
  let activeLanguage = safeGet(STORAGE_KEY);
  let observer = null;
  let translating = false;
  let queued = false;
  let lastFailed = 0;

  function safeGet(key) {
    try { return localStorage.getItem(key) || ""; } catch { return ""; }
  }
  function safeSet(key, value) {
    try { localStorage.setItem(key, value); } catch {}
  }
  function cacheKey(lang, source) {
    let hash = 2166136261;
    for (let i = 0; i < source.length; i++) hash = Math.imul(hash ^ source.charCodeAt(i), 16777619);
    return `ptr_tr_${lang}_${(hash >>> 0).toString(36)}`;
  }
  function cached(lang, source) {
    try { return localStorage.getItem(cacheKey(lang, source)); } catch { return null; }
  }
  function saveCache(lang, source, value) {
    try { localStorage.setItem(cacheKey(lang, source), value); } catch {}
  }

  const style = document.createElement("style");
  style.textContent = `
    .ptr-language-button{position:fixed;right:24px;bottom:24px;z-index:1000;width:60px;height:60px;border:0;border-radius:50%;background:#14213d;color:#fff;box-shadow:0 8px 24px rgba(20,33,61,.25);font-size:26px;cursor:pointer;display:grid;place-items:center}
    .ptr-language-button:hover{transform:translateY(-2px)}
    .ptr-language-button:focus-visible,.ptr-language-choice:focus-visible{outline:3px solid #ff806d;outline-offset:3px}
    .ptr-language-overlay[hidden]{display:none!important}
    .ptr-language-overlay{position:fixed;inset:0;z-index:1100;background:rgba(12,20,39,.66);backdrop-filter:blur(8px);display:grid;place-items:center;padding:20px}
    .ptr-language-dialog{width:min(520px,100%);padding:clamp(24px,5vw,38px);border-radius:28px;background:#fff;color:#14213d;box-shadow:0 28px 90px rgba(0,0,0,.28);text-align:center;font-family:system-ui,sans-serif}
    .ptr-language-dialog h2{margin:0 0 10px;font-size:clamp(1.65rem,4vw,2.2rem);line-height:1.2}
    .ptr-language-dialog p{color:#69758b;margin:0 0 22px}
    .ptr-language-options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
    .ptr-language-choice{min-height:68px;border:1px solid #e5e9f2;border-radius:16px;background:#f7f8fc;color:#14213d;font:700 1rem system-ui,sans-serif;cursor:pointer;padding:12px}
    .ptr-language-choice:hover{border-color:#5267f5;background:#eef0ff}
    .ptr-language-choice span{display:block;font-size:1.35rem;margin-bottom:2px}
    .ptr-language-status{min-height:24px;margin-top:16px!important;font-size:.9rem}
    .ptr-language-toast{position:fixed;z-index:1090;left:50%;bottom:96px;transform:translateX(-50%);max-width:min(560px,calc(100vw - 32px));padding:10px 16px;border-radius:12px;background:#14213d;color:#fff;font:600 .9rem/1.45 system-ui,sans-serif;box-shadow:0 8px 28px #14213d33;text-align:center}
    .ptr-language-toast[hidden]{display:none}
    @media(max-width:560px){.ptr-language-button{right:14px;bottom:14px;width:54px;height:54px}.ptr-language-options{grid-template-columns:1fr}}
  `;
  document.head.append(style);

  const overlay = document.createElement("div");
  overlay.className = "ptr-language-overlay ptr-language-ui";
  overlay.hidden = true;
  overlay.innerHTML = `
    <section class="ptr-language-dialog" role="dialog" aria-modal="true" aria-labelledby="ptrLangTitle">
      <h2 id="ptrLangTitle">Choose your language</h2>
      <p>Chọn ngôn ngữ · 选择语言 · 選擇語言</p>
      <div class="ptr-language-options">
        ${LANGS.map(x => `<button class="ptr-language-choice" type="button" data-lang="${x.code}"><span>${x.flag}</span>${x.native}</button>`).join("")}
      </div>
      <p class="ptr-language-status" id="ptrLangStatus" aria-live="polite">Choose a language to continue.</p>
    </section>`;
  document.body.append(overlay);

  const button = document.createElement("button");
  button.className = "ptr-language-button ptr-language-ui";
  button.type = "button";
  button.title = "Change language";
  button.setAttribute("aria-label", "Change language");
  button.textContent = "🌐";
  document.body.append(button);

  const toast = document.createElement("div");
  toast.className = "ptr-language-toast ptr-language-ui";
  toast.hidden = true;
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  document.body.append(toast);

  const status = overlay.querySelector("#ptrLangStatus");
  let toastTimer = null;
  function showToast(message) {
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 6500);
  }
  function openPicker() {
    status.textContent = "Choose a language. The page will remain usable while text loads.";
    overlay.hidden = false;
    const selected = overlay.querySelector(`[data-lang="${activeLanguage || "en"}"]`);
    if (selected) selected.focus();
  }
  function closePicker() { overlay.hidden = true; }
  button.addEventListener("click", openPicker);
  overlay.addEventListener("click", event => {
    const choice = event.target.closest("[data-lang]");
    if (choice) chooseLanguage(choice.dataset.lang);
    else if (event.target === overlay) closePicker();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !overlay.hidden) closePicker();
  });

  function getTextNodes(root = document.body) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const el = node.parentElement;
        if (!el || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if (el.closest("script,style,noscript,.ptr-language-ui,[data-name],[translate='no'],input,textarea,select,option")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const result = [];
    while (walker.nextNode()) result.push(walker.currentNode);
    return result;
  }

  function getAttributes() {
    const records = [];
    document.querySelectorAll("input,textarea,button,a,img,[title],[aria-label]").forEach(el => {
      if (el.closest(".ptr-language-ui,[data-name]")) return;
      ["placeholder", "title", "aria-label", "alt"].forEach(attr => {
        if (!el.hasAttribute(attr) || !el.getAttribute(attr).trim()) return;
        let originals = attrOriginals.get(el);
        if (!originals) { originals = {}; attrOriginals.set(el, originals); }
        if (!(attr in originals)) originals[attr] = el.getAttribute(attr);
        records.push({ el, attr, original: originals[attr] });
      });
    });
    return records;
  }

  async function translateOne(source, lang) {
    const hit = cached(lang, source);
    if (hit !== null && hit !== "") return hit;

    const url = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=" +
      encodeURIComponent(lang) + "&dt=t&q=" + encodeURIComponent(source);
    let lastError;
    for (let attempt = 0; attempt < 2; attempt++) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 12000);
      try {
        const response = await fetch(url, { signal: controller.signal, mode: "cors" });
        if (!response.ok) throw new Error(`Translation service returned ${response.status}`);
        const json = await response.json();
        const result = (json[0] || []).map(part => part && part[0] || "").join("").trim();
        if (!result) throw new Error("Empty translation");
        saveCache(lang, source, result);
        return result;
      } catch (error) {
        lastError = error;
        if (attempt === 0) await new Promise(resolve => setTimeout(resolve, 450));
      } finally {
        clearTimeout(timeout);
      }
    }
    throw lastError || new Error("Translation failed");
  }

  async function mapLimit(items, limit, worker) {
    let cursor = 0;
    const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
      while (cursor < items.length) {
        const index = cursor++;
        await worker(items[index], index);
      }
    });
    await Promise.all(workers);
  }

  function withSpacing(original, translated) {
    const leading = (original.match(/^\s*/) || [""])[0];
    const trailing = (original.match(/\s*$/) || [""])[0];
    return leading + translated.trim() + trailing;
  }

  async function translateRecords(nodes, attrs, lang) {
    let failures = 0;
    const jobs = [];
    nodes.forEach(node => {
      if (!textOriginals.has(node)) textOriginals.set(node, node.nodeValue);
      jobs.push({ kind: "text", node, original: textOriginals.get(node) });
    });
    attrs.forEach(item => jobs.push({ kind: "attr", ...item }));

    await mapLimit(jobs, 3, async job => {
      try {
        const translated = await translateOne(job.original.trim(), lang);
        if (job.kind === "text" && job.node.isConnected) {
          job.node.nodeValue = withSpacing(job.original, translated);
        } else if (job.kind === "attr" && job.el.isConnected) {
          job.el.setAttribute(job.attr, translated);
        }
      } catch (error) {
        failures++;
        console.warn("Translation skipped for one text segment:", error);
      }
    });
    return { total: jobs.length, failures };
  }

  async function applyLanguage(lang) {
    if (!LANGS.some(x => x.code === lang)) return;
    activeLanguage = lang;
    safeSet(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
    closePicker(); // Never trap a visitor in the chooser if the service is slow or unavailable.

    if (observer) observer.disconnect();
    translating = true;
    button.disabled = true;
    button.textContent = "…";
    const nodes = getTextNodes();
    const attrs = getAttributes();

    try {
      if (lang === "en") {
        nodes.forEach(node => {
          if (textOriginals.has(node)) node.nodeValue = textOriginals.get(node);
        });
        attrs.forEach(item => item.el.setAttribute(item.attr, item.original));
        showToast("Language set to English.");
      } else {
        const result = await translateRecords(nodes, attrs, lang);
        const label = LANGS.find(x => x.code === lang).native;
        if (result.failures) {
          lastFailed = result.failures;
          showToast(`${label}: translated ${result.total - result.failures} of ${result.total} text items. Some items may remain in English; reopen 🌐 to retry.`);
        } else {
          lastFailed = 0;
          showToast(`${label} selected. Website text translated.`);
        }
      }
    } finally {
      translating = false;
      button.disabled = false;
      button.textContent = "🌐";
      if (observer) observer.observe(document.body, { childList: true, subtree: true });
    }
  }

  async function chooseLanguage(lang) {
    // Selection is saved and the modal closes before any network request starts.
    activeLanguage = lang;
    safeSet(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
    closePicker();
    await applyLanguage(lang);
  }

  async function translateNewContent() {
    if (queued || translating || !activeLanguage || activeLanguage === "en") return;
    queued = true;
    queueMicrotask(async () => {
      queued = false;
      if (translating || !activeLanguage || activeLanguage === "en") return;
      const nodes = getTextNodes().filter(node => !textOriginals.has(node));
      const attrs = getAttributes().filter(item => {
        const old = attrOriginals.get(item.el);
        return old && old[item.attr] === item.original && item.el.getAttribute(item.attr) === item.original;
      });
      if (!nodes.length && !attrs.length) return;
      translating = true;
      if (observer) observer.disconnect();
      try {
        const result = await translateRecords(nodes, attrs, activeLanguage);
        if (result.failures) showToast(`Some new text could not be translated (${result.failures} items). Reopen 🌐 to retry.`);
      } finally {
        translating = false;
        if (observer) observer.observe(document.body, { childList: true, subtree: true });
      }
    });
  }

  observer = new MutationObserver(translateNewContent);
  const saved = LANGS.some(x => x.code === activeLanguage) ? activeLanguage : "";
  if (saved) {
    applyLanguage(saved);
  } else {
    openPicker();
  }
  observer.observe(document.body, { childList: true, subtree: true });
})();
