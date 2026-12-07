/* Pull to Rethink — language layer.
   Uses Google's website translation widget (hidden) so the WHOLE page is translated,
   including quiz questions, results and challenge days that appear after page load.
   Form values typed by the visitor are not translated or sent. */
(() => {
  "use strict";

  const LANGS = [
    { code: "en", native: "English", flag: "🇬🇧" },
    { code: "vi", native: "Tiếng Việt", flag: "🇻🇳" },
    { code: "zh-CN", native: "简体中文", flag: "🇨🇳" },
    { code: "zh-TW", native: "繁體中文", flag: "🇹🇼" }
  ];
  const STORAGE_KEY = "ptr_language";
  let activeLanguage = safeGet(STORAGE_KEY);
  if (!LANGS.some(x => x.code === activeLanguage)) activeLanguage = "";

  function safeGet(key) { try { return localStorage.getItem(key) || ""; } catch { return ""; } }
  function safeSet(key, value) { try { localStorage.setItem(key, value); } catch {} }

  /* ---------- Google translate cookie helpers ---------- */
  function setTransCookie(lang) {
    document.cookie = "googtrans=/en/" + lang + "; path=/";
  }
  function clearTransCookie() {
    const past = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
    document.cookie = past;
    const host = location.hostname;
    if (host) {
      document.cookie = past + "; domain=" + host;
      document.cookie = past + "; domain=." + host;
    }
  }
  function hasTransCookie() { return /(?:^|;\s*)googtrans=\/en\/[^;]+/.test(document.cookie); }

  /* Keep the cookie in step with the saved choice BEFORE the widget loads,
     so a returning visitor gets the page translated automatically. */
  if (activeLanguage && activeLanguage !== "en") setTransCookie(activeLanguage);
  else clearTransCookie();

  /* ---------- Keep brand name and our own UI out of translation ---------- */
  document.querySelectorAll("[data-name]").forEach(el => {
    el.setAttribute("translate", "no");
    el.classList.add("notranslate");
  });

  /* ---------- Styles ---------- */
  const style = document.createElement("style");
  style.textContent = `
    /* hide Google's own banner/toolbar */
    body > .skiptranslate, iframe.goog-te-banner-frame, .goog-te-banner-frame.skiptranslate{display:none!important}
    body{top:0!important;position:static!important}
    #goog-gt-tt,.goog-tooltip,.goog-tooltip:hover{display:none!important}
    .goog-text-highlight{background:none!important;box-shadow:none!important}
    #ptr_google_translate{position:absolute;left:-9999px;top:0;width:1px;height:1px;overflow:hidden}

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

  /* ---------- Picker UI ---------- */
  const overlay = document.createElement("div");
  overlay.className = "ptr-language-overlay ptr-language-ui notranslate";
  overlay.setAttribute("translate", "no");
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
  button.className = "ptr-language-button ptr-language-ui notranslate";
  button.setAttribute("translate", "no");
  button.type = "button";
  button.title = "Change language";
  button.setAttribute("aria-label", "Change language");
  button.textContent = "🌐";
  document.body.append(button);

  const toast = document.createElement("div");
  toast.className = "ptr-language-toast ptr-language-ui notranslate";
  toast.setAttribute("translate", "no");
  toast.hidden = true;
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  document.body.append(toast);

  const holder = document.createElement("div");
  holder.id = "ptr_google_translate";
  holder.className = "notranslate";
  holder.setAttribute("translate", "no");
  document.body.append(holder);

  const status = overlay.querySelector("#ptrLangStatus");
  let toastTimer = null;
  function showToast(message, ms = 5000) {
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, ms);
  }
  function openPicker() {
    status.textContent = "Choose a language.";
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

  /* ---------- Load the translation widget ---------- */
  let widgetFailed = false;
  window.ptrTranslateInit = function () {
    try {
      new google.translate.TranslateElement({
        pageLanguage: "en",
        includedLanguages: "vi,zh-CN,zh-TW",
        autoDisplay: false
      }, "ptr_google_translate");
    } catch (error) {
      widgetFailed = true;
      console.warn("Translation widget failed to start:", error);
    }
  };
  const script = document.createElement("script");
  script.src = "https://translate.google.com/translate_a/element.js?cb=ptrTranslateInit";
  script.async = true;
  script.onerror = () => { widgetFailed = true; };
  document.head.append(script);

  function waitForCombo(timeoutMs = 15000) {
    return new Promise(resolve => {
      const start = Date.now();
      (function check() {
        const combo = document.querySelector("select.goog-te-combo");
        if (combo && combo.options.length > 1) return resolve(combo);
        if (widgetFailed || Date.now() - start > timeoutMs) return resolve(null);
        setTimeout(check, 250);
      })();
    });
  }

  async function chooseLanguage(lang) {
    if (!LANGS.some(x => x.code === lang)) return;
    const wasTranslated = hasTransCookie();
    activeLanguage = lang;
    safeSet(STORAGE_KEY, lang);
    closePicker();

    if (lang === "en") {
      clearTransCookie();
      if (wasTranslated) location.reload();   // reload restores the original English text
      else showToast("Language set to English.");
      return;
    }

    setTransCookie(lang);
    showToast("Translating the page…", 8000);
    const combo = await waitForCombo();
    if (!combo) {
      showToast("Translation service could not be reached. Check your internet connection and try again.", 7000);
      return;
    }
    combo.value = lang;
    combo.dispatchEvent(new Event("change"));
    showToast("Done. The whole page is now translated.");
  }

  if (!activeLanguage) openPicker();
})();
