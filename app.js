const NAME = "Pull to Rethink"; // change once to rename the project everywhere
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
// Reset progress created by the previous four-type quiz so it cannot conflict with the new seven-type challenge.
if (localStorage.getItem("btl_mirror_version") !== "seven-feed-v2") {
  ["btl_result", "btl_scores", "btl_hist", "btl_days", "btl_reset"].forEach(key => localStorage.removeItem(key));
  localStorage.setItem("btl_mirror_version", "seven-feed-v2");
}
// Privacy by default: interaction analytics are not collected or stored.
// The track() shim keeps the existing UI logic readable without recording data.
function track() {}
$$("[data-name]").forEach(e => e.textContent = NAME);
document.title = NAME;

/* Routing */
const pageOrder = ["home", "mirror", "challenge", "action"];
let currentPage = null;
let routeTimer = null;

function route() {
  const id = pageOrder.includes(location.hash.slice(1)) ? location.hash.slice(1) : "home";
  const incoming = $("#" + id);
  if (!incoming || id === currentPage) {
    currentPage = id;
    $$(".page").forEach(p => p.classList.toggle("show", p.id === id));
  } else {
    clearTimeout(routeTimer);
    const outgoing = $("#" + currentPage);
    const direction = pageOrder.indexOf(id) > pageOrder.indexOf(currentPage) ? "next" : "prev";

    $$(".page").forEach(p => p.classList.remove("enter-next", "enter-prev", "exit-next", "exit-prev", "slide-out"));

    incoming.classList.add("show", direction === "next" ? "enter-next" : "enter-prev");

    if (outgoing) {
      outgoing.classList.add("slide-out", direction === "next" ? "exit-next" : "exit-prev");
      routeTimer = setTimeout(() => {
        outgoing.classList.remove("show", "slide-out", "exit-next", "exit-prev");
      }, 380);
    }

    setTimeout(() => incoming.classList.remove("enter-next", "enter-prev"), 420);
  }

  currentPage = id;
  $$(".top nav a").forEach(a => a.classList.toggle("on", a.hash === "#" + id));
  window.scrollTo({ top: 0, behavior: "instant" });
  track("view", { page: id });
}
addEventListener("hashchange", route); route();

/* Home */
$$(".flip").forEach(b => b.onclick = () => b.classList.toggle("on"));
const homeInputs = $$("#homeCheck input[type='checkbox']");
function updateHomeCheck() {
  homeInputs.forEach(i => i.closest("label").classList.toggle("selected", i.checked));
  const n = homeInputs.filter(i => i.checked).length;
  const out = $("#homeCheckOut");
  out.replaceChildren();
  if (n === 0) out.textContent = "Tick the boxes that fit.";
  else {
    out.append(document.createTextNode(`${n} pattern${n === 1 ? "" : "s"} selected. This is a reflection, not a score. `));
    const link = document.createElement("a");
    link.href = "#mirror";
    link.textContent = "Explore your digital habits with the Algorithm Mirror.";
    out.append(link);
  }
  track("home_check", { ticks: n });
}
homeInputs.forEach(i => i.onchange = updateHomeCheck);
updateHomeCheck();

/* Algorithm Mirror: 21 random questions, 3 from each of 7 feed types. */
let qi = 0, ans = [], quizSet = [];
const show = (id, on) => $(id).hidden = !on;
const scoreLabel = n => `${n}/15`;
function resetChallengeForNewMirror() {
  store.set("btl_result", null);
  store.set("btl_scores", null);
  store.set("btl_reset", false);
  st = {};
  store.set("btl_days", st);
  drawDays();
}
$("#startQuiz").onclick = () => {
  resetChallengeForNewMirror();
  qi = 0; ans = []; quizSet = makeQuizSet();
  show("#mIntro", 0); show("#result", 0); show("#quiz", 1);
  track("quiz_start"); drawQ();
};
$("#qBack").onclick = () => { if (qi > 0) { qi--; ans.pop(); drawQ(); } };
function drawQ() {
  const q = quizSet[qi];
  const pct = Math.round(qi / quizSet.length * 100);
  $("#qBar").style.width = pct + "%";
  const pctEl = $("#qPct");
  if (pctEl) pctEl.textContent = pct + "%";
  $("#qNum").textContent = `Question ${qi + 1} of ${quizSet.length} · ${R[q.type].name}`;
  $("#qBack").disabled = qi === 0;
  $("#qText").textContent = q.q;
  const quizEl = $("#quiz");
  quizEl.classList.remove("q-pop");
  void quizEl.offsetWidth;
  quizEl.classList.add("q-pop");
  $("#qOpts").innerHTML = "";
  q.options.forEach((option, idx) => {
    const b = document.createElement("button");
    b.className = "opt";
    const numMatch = option.text.match(/^(\d+)\s*[—–-]\s*(.+)$/);
    if (numMatch) {
      b.innerHTML = `<span class="opt-num" translate="no">${escapeHTML(numMatch[1])}</span><span class="opt-label">${escapeHTML(numMatch[2])}</span>`;
    } else {
      b.innerHTML = `<span class="opt-num" translate="no">${5 - idx}</span><span class="opt-label">${escapeHTML(option.text)}</span>`;
    }
    b.onclick = () => {
      ans[qi] = { type: q.type, score: option.score };
      track("quiz_answer", { q: qi + 1, type: q.type, score: option.score });
      qi < quizSet.length - 1 ? (qi++, drawQ()) : finish();
    };
    $("#qOpts").append(b);
  });
}
function finish() {
  const scores = Object.fromEntries(FEEDS.map(group => [group.type, 0]));
  ans.forEach(answer => { scores[answer.type] += answer.score; });
  const max = Math.max(...Object.values(scores));
  const tied = Object.keys(scores).filter(key => scores[key] === max);
  // A random tie-break avoids always favouring the first feed type.
  const key = tied[Math.floor(Math.random() * tied.length)];
  store.set("btl_result", key); store.set("btl_scores", scores);
  const history = store.get("btl_hist", []); history.push(key); store.set("btl_hist", history);
  track("quiz_result", { key, scores });
  show("#quiz", 0); show("#result", 1); drawResult(key, scores); drawDays(); confetti();
}
function radarChart(scores) {
  const order = ["B", "C", "E", "F", "D", "A", "G"];
  const colors = { A:"#9b59c5", B:"#ef4444", C:"#249b59", D:"#e45b25", E:"#f2a52b", F:"#54b91f", G:"#f1cf00" };
  const cx = 380, cy = 300, radius = 158, labelRadius = 245;
  const angle = i => (-Math.PI / 2) + i * (Math.PI * 2 / 7);
  const point = (r, i) => [cx + Math.cos(angle(i)) * r, cy + Math.sin(angle(i)) * r];
  const polygon = r => order.map((_, i) => point(r, i).map(n => n.toFixed(1)).join(",")).join(" ");
  const wedges = order.map((key, i) => {
    const p1 = point(radius, i), p2 = point(radius, (i + 1) % 7);
    return `<polygon points="${cx},${cy} ${p1.join(",")} ${p2.join(",")}" fill="${colors[key]}" opacity=".22"/>`;
  }).join("");
  const grid = [0.25, 0.5, 0.75, 1].map(scale =>
    `<polygon points="${polygon(radius * scale)}" fill="none" stroke="#263238" stroke-width="${scale===1?3:1.4}" opacity="${scale===1?1:.35}"/>`
  ).join("");
  const axes = order.map((_, i) => {
    const p = point(radius, i);
    return `<line x1="${cx}" y1="${cy}" x2="${p[0]}" y2="${p[1]}" stroke="#263238" stroke-width="2"/>`;
  }).join("");
  const values = order.map(key => {
    const value = Math.max(0, Math.min(15, Number(scores[key]) || 0)) / 15;
    return point(radius * value, order.indexOf(key)).map(n => n.toFixed(1)).join(",");
  }).join(" ");
  const labels = order.map((key, i) => {
    const p = point(labelRadius, i);
    const r = R[key], value = Math.round((Number(scores[key]) || 0) / 15 * 100);
    return `<text x="${p[0].toFixed(1)}" y="${(p[1]-7).toFixed(1)}" text-anchor="middle" class="radar-name">${r.name.replace(/^The /, "")}</text><text x="${p[0].toFixed(1)}" y="${(p[1]+17).toFixed(1)}" text-anchor="middle" class="radar-value">${value}%</text>`;
  }).join("");
  return `<div class="radar-wrap"><svg class="radar" viewBox="0 0 760 620" role="img" aria-label="Radar chart showing your scores across all seven feed patterns">${wedges}${grid}${axes}<polygon points="${values}" fill="#5267f5" fill-opacity=".28" stroke="#293fca" stroke-width="4" stroke-linejoin="round"/>${order.map((key,i)=>{const v=Math.max(0,Math.min(15,Number(scores[key])||0))/15;const p=point(radius*v,i);return `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="${colors[key]}" stroke="white" stroke-width="2"/>`;}).join("")}${labels}</svg><div class="radar-legend">${order.map(key=>`<span><i style="--swatch:${colors[key]}"></i>${R[key].emoji} ${R[key].name.replace(/^The /, "")}</span>`).join("")}</div></div>`;
}
function drawResult(key, scores = store.get("btl_scores", {})) {
  const r = R[key];
  const palette = { A:"#9b59c5", B:"#ef4444", C:"#10b981", D:"#f97316", E:"#f59e0b", F:"#65a30d", G:"#eab308" };
  const scoreRows = FEEDS.map(group => {
    const val = Number(scores[group.type] || 0);
    const pct = Math.round(Math.max(0, Math.min(15, val)) / 15 * 100);
    const sw = palette[group.type] || "#4f46e5";
    const topClass = group.type === key ? " is-top" : "";
    return `<div class="score-row${topClass}"><div class="score-top"><span>${R[group.type].emoji} ${R[group.type].name}</span><b translate="no">${scoreLabel(val)} · ${pct}%</b></div><div class="score-track"><i style="width:${pct}%;--sw:${sw}"></i></div></div>`;
  }).join("");
  $("#result").innerHTML = `<div class="char">
  <div class="char-hero">
    <div class="emoji">${r.emoji}</div>
    <div class="char-hero-text">
      <p class="section-kicker light">Your strongest feed pattern</p>
      <h2>${r.name}</h2>
      <p>${r.description}</p>
      <div class="next-step-box"><b>Your next step:</b> ${r.challengeIntro}</div>
    </div>
  </div>
  <h3>Your 7 Deadly Sins profile</h3><p class="note">Each section shows how strongly that feed pattern appeared in your answers.</p>
  ${radarChart(scores)}
  <h3>Your feed-pattern scores</h3><div class="score-list">${scoreRows}</div>
  <p class="note">Each type was scored from 3 randomly selected questions (maximum 15 points). This is a reflection tool, not a diagnosis or a fixed label.</p>
  <div class="reset-panel">
    <h3>3-Step Reset: choose the 3 helpful moves</h3>
    <div class="reset">${r.acts.map((action, i) => `<label><input type="checkbox" value="${i}"> ${action}</label>`).join("")}</div>
    <button class="btn" id="chk">Check my 3 moves</button><p id="chkOut" aria-live="polite"></p>
    <div id="after" hidden><a class="btn" href="#challenge">Unlock My 7-Day Challenge</a></div>
  </div>
  <div class="char-actions"><button class="btn ghost" id="share">Share My Result</button><button class="btn ghost" id="retake">Retake the Mirror</button></div>
  </div>`;
  $("#chk").onclick = () => {
    const picked = $$(".reset input:checked").map(input => +input.value);
    if (picked.length !== 3) { $("#chkOut").innerHTML = "<span class='bad'>Pick exactly 3.</span>"; return; }
    const hits = picked.filter(i => r.good.includes(i)).length;
    $("#chkOut").innerHTML = hits === 3 ? "<span class='good'>Great choices — your challenge is ready.</span>" : `<span class='bad'>${hits}/3 helpful choices.</span> Try again.`;
    if (hits === 3) { store.set("btl_reset", true); show("#after", true); confetti(28); }
  };
  $("#share").onclick = async () => {
    const message = `My strongest feed pattern is ${r.name} on ${NAME}.`;
    try { navigator.share ? await navigator.share({ text: message, url: location.href }) : await navigator.clipboard.writeText(message + " " + location.href); } catch {}
  };
  $("#retake").onclick = () => { resetChallengeForNewMirror(); show("#result", 0); show("#mIntro", 1); show("#quiz", 0); };
  const doneRetake = $("#retakeLink");
  if (doneRetake) doneRetake.onclick = () => { resetChallengeForNewMirror(); show("#result", 0); show("#mIntro", 1); show("#quiz", 0); };
}
const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
const loopKey = () => store.get("btl_result");
let st = store.get("btl_days", {});
function drawLink() {
  const key = loopKey();
  if (!key) {
    $("#cLink").innerHTML = `<span class="emoji">🪞</span><div><b>Your challenge is locked.</b> Complete the 21-question Algorithm Mirror to reveal your personal 7-day plan. <a class="btn" href="#mirror">Take the Mirror</a></div>`;
    $("#challengeProgress").hidden = true; $("#days").innerHTML = ""; $("#cDone").hidden = true;
    return;
  }
  $("#challengeProgress").hidden = false;
  $("#cLink").innerHTML = `<span class="emoji">${R[key].emoji}</span><div><b>Your plan: ${R[key].name}.</b> ${R[key].challengeIntro} <a href="#mirror">See your result</a></div>`;
}
function syncHeroStreak(done, unlocked) {
  const countEl = $("#heroStreakCount");
  const barEl = $("#heroStreakBar");
  const nodes = $$("#heroStreakNodes .sn");
  if (countEl) countEl.textContent = `${done}/7`;
  if (barEl) barEl.style.width = (done / 7 * 100) + "%";
  nodes.forEach((node, idx) => {
    const n = idx + 1;
    const isFin = !!st[n];
    const isActive = unlocked && !isFin && n === done + 1;
    node.classList.toggle("is-done", isFin);
    node.classList.toggle("is-active", isActive);
    node.textContent = isFin ? "✓" : String(n);
  });
}
function drawDays() {
  drawLink(); drawAmb();
  const key = loopKey();
  const done = Object.keys(st).filter(day => /^[1-7]$/.test(day) && Array.isArray(st[day])).length;
  syncHeroStreak(key ? done : 0, !!key);
  if (!key) return;
  const days = CHALLENGES[key];
  $("#cBar").style.width = done / 7 * 100 + "%";
  $("#cCount").textContent = `${done}/7 Days Completed`;
  const rail = $("#cSteps");
  if (rail) {
    rail.innerHTML = Array.from({ length: 7 }, (_, idx) => {
      const n = idx + 1;
      const isFin = !!st[n];
      const isCur = !isFin && n === done + 1;
      return `<span class="ms-dot${isFin ? " is-done" : ""}${isCur ? " is-active" : ""}">${isFin ? "✓" : "D" + n}</span>`;
    }).join("");
  }
  $("#cDone").hidden = done < 7;
  $("#days").innerHTML = "";
  days.forEach((day, i) => {
    const n = i + 1, finished = st[n], locked = !finished && n > done + 1;
    const el = document.createElement("div");
    el.className = "day" + (finished ? " fin" : "") + (locked ? " lock" : "") + (n === 1 || n === 4 ? " focus" : "");
    const statusPill = finished
      ? `<span class="day-status st-done">Completed ✓</span>`
      : locked
        ? `<span class="day-status st-lock">Locked</span>`
        : `<span class="day-status st-open">Ready</span>`;
    el.innerHTML = `<div class="day-head"><span class="day-badge" translate="no">DAY 0${n}</span>${statusPill}</div><h3>Day ${n}: ${day.t}${finished ? " ✓" : ""}</h3><p>${day.a}</p>` +
      (locked ? "<p class='note'>Unlocks after the previous day.</p>" : day.qs.map((q, j) => `<fieldset><legend>${q[0]}</legend>${q[1].map(option => `<label><input type="radio" name="d${n}q${j}" value="${option}" ${finished && finished[j] === option ? "checked" : ""} ${finished ? "disabled" : ""}> ${option}</label>`).join("")}</fieldset>`).join("") +
      (finished ? "" : `<button class="btn">Mark Day ${n} done</button>`));
    const button = $("button", el);
    if (button) button.onclick = () => {
      const values = day.qs.map((q, j) => ($(`[name=d${n}q${j}]:checked`, el) || {}).value || "");
      if (values.some(value => !value)) {
        const fieldset = $("fieldset", el); fieldset.classList.add("missing");
        fieldset.insertAdjacentHTML("beforeend", "<p class='bad need' role='alert'>Please choose an answer to continue.</p>"); return;
      }
      st[n] = values; store.set("btl_days", st); track("day_done", { day: n }); drawDays(); if (n === 7) confetti(70);
    };
    $("#days").append(el);
  });
}
drawDays();
const saved = store.get("btl_result");
if (saved && R[saved]) { show("#mIntro", 0); show("#result", 1); drawResult(saved); }

/* Ambassador application
   Set AMBASSADOR_ENDPOINT to a Formspree endpoint (or compatible HTTPS endpoint).
   No application or reflection data is sent until the applicant submits the form.
*/
const AMBASSADOR_ENDPOINT = window.PTR_CONFIG?.AMBASSADOR_ENDPOINT || ""; // Configure in config.js
function profile() {
  const g = (n, j) => (st[n] || [])[j];
  const daysDone = Object.keys(st).filter(k => /^[1-7]$/.test(k) && Array.isArray(st[k])).length;
  return {
    loop: store.get("btl_result") || null,
    days_completed: daysDone,
    badges: {
      mirror: !!store.get("btl_result") && !!store.get("btl_reset"),
      challenge: daysDone >= 7,
      spot: daysDone >= 3,
      support: daysDone >= 6
    },
    control_start: g(1, 2) || null,
    control_end: g(7, 1) || null,
    digital_promise: g(7, 2) || ""
  };
}
function drawAmb() {
  const BADGES = [["mirror", "🪞", "Mirror", "Completed the Algorithm Mirror and 3-Step Reset"], ["challenge", "📅", "Challenge", "Completed all 7 days"], ["spot", "🧠", "Consistency", "Completed at least 3 challenge days"], ["support", "🤝", "Follow-through", "Completed at least 6 challenge days"]];
  const p = profile(), b = p.badges, n = Object.values(b).filter(Boolean).length, ok = b.mirror && b.challenge && n >= 3;
  $("#ambSet").disabled = !ok;
  $("#ambGate").innerHTML = `<h3>Your Ambassador readiness: ${n}/4</h3><div class="badges">` +
    BADGES.map(([k, e, t, d]) => `<div class="badge${b[k] ? " got" : ""}"><span>${b[k] ? e : "🔒"}</span><b>${t}</b><small>${d}</small></div>`).join("") +
    `</div><p>${ok ? "You are eligible. Apply below. Your reflection answers are optional and are shared only if you choose the separate checkbox." : "Ambassadors are chosen from what they did here. Finish the Mirror and all 7 days, and earn at least 3 of 4 badges."}</p>` +
    (p.control_start && p.control_end ? `<p class="note">Feeling of control: ${escapeHTML(p.control_start)}/5 on Day 1, ${escapeHTML(p.control_end)}/5 on Day 7.</p>` : "");
}

const ambForm = $("#ambForm");
if (ambForm) ambForm.addEventListener("submit", async event => {
  event.preventDefault();
  const output = $("#ambOut");
  const submitButton = $("button[type=submit]", ambForm);
  const formData = new FormData(ambForm);
  const data = Object.fromEntries(formData.entries());
  const shareReflection = $("#shareReflection")?.checked === true;

  if (!AMBASSADOR_ENDPOINT) {
    output.textContent = "Thanks for your interest! The application form isn’t connected just yet, so nothing has been sent. Please contact the project team for the application link.";
    return;
  }
  if (!/^https:\/\//i.test(AMBASSADOR_ENDPOINT)) {
    output.textContent = "We can’t send this securely yet, so your details haven’t been sent. Please let the project team know.";
    return;
  }

  const payload = {
    name: String(data.name || "").trim(),
    school: String(data.school || "").trim(),
    email: String(data.email || "").trim(),
    grade: String(data.grade || "").trim(),
    why: String(data.why || "").trim(),
    contact_consent: "yes",
    guardian_confirmation: "yes",
    reflection_shared: shareReflection,
    ...(shareReflection ? { reflection: profile() } : {})
  };

  if (submitButton) submitButton.disabled = true;
  output.textContent = "Sending your application… one moment!";
  try {
    const response = await fetch(AMBASSADOR_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!response.ok) throw new Error(`Request failed (${response.status})`);
    output.textContent = "You’re in — your application has been sent! Thanks for wanting to make a difference at your school. The team will be in touch using the email you shared.";
    ambForm.reset();
  } catch (error) {
    output.textContent = "Hmm, we couldn’t confirm that your application went through. Please check with the project team before trying again, just in case it was received.";
  } finally {
    if (submitButton) submitButton.disabled = false;
  }
});


// Let visitors remove only this site's locally stored progress.
$$("[data-reset]").forEach(btn => btn.addEventListener("click", () => {
  const confirmed = window.confirm("This will clear your Algorithm Mirror result and 7-Day Challenge progress from this browser. Continue?");
  if (!confirmed) return;
  ["btl_result", "btl_hist", "btl_days", "btl_reset"].forEach(key => localStorage.removeItem(key));
  const out = $("#resetLocalOut"); if (out) out.textContent = "Your saved progress has been cleared from this browser.";
  window.setTimeout(() => window.location.reload(), 500);
}));

/* Confetti for small wins: quiz result, passing the Reset, finishing Day 7 */
function confetti(n = 40) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cols = ["#4f46e5", "#0ea5e9", "#c8ff57", "#fb7185", "#8b5cf6"];
  for (let i = 0; i < n; i++) {
    const c = document.createElement("i");
    c.className = "confetti";
    c.style.cssText = `left:${Math.random() * 100}vw;background:${cols[i % 5]};animation-duration:${1.8 + Math.random() * 1.6}s;animation-delay:${Math.random() * .4}s;transform:rotate(${Math.random() * 360}deg)`;
    document.body.append(c);
    setTimeout(() => c.remove(), 4300);
  }
}

/* ===== Interactive 3D Tilt, Specular Glare & 3D Flip Cards ===== */
(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const touch = window.matchMedia("(hover: none)");

  // Upgrade .flip buttons to genuine 3D two-sided cards while keeping text nodes intact for i18n
  $$(".flip").forEach(card => {
    if (card.querySelector(".flip-inner")) return;
    const title = card.querySelector("b");
    const front = card.querySelector(".front");
    const back = card.querySelector(".back");
    if (!title || !front || !back) return;

    const inner = document.createElement("span");
    inner.className = "flip-inner";

    const frontFace = document.createElement("span");
    frontFace.className = "flip-face flip-front";
    frontFace.append(title, front);

    const backFace = document.createElement("span");
    backFace.className = "flip-face flip-back";
    const backTitle = document.createElement("b");
    backTitle.className = "flip-back-title";
    backTitle.textContent = title.textContent;
    backFace.append(backTitle, back);

    new MutationObserver(() => {
      backTitle.textContent = title.textContent;
    }).observe(title, { childList: true, characterData: true, subtree: true });

    inner.append(frontFace, backFace);
    card.append(inner);
  });

  if (reduced.matches || touch.matches) return;

  function attach3DTilt(el, maxDeg = 5, scale = 1.01) {
    if (!el || el.dataset.tiltReady) return;
    el.dataset.tiltReady = "1";
    let raf = null;
    el.addEventListener("pointermove", e => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = ((0.5 - py) * maxDeg * 2).toFixed(2);
      const ry = ((px - 0.5) * maxDeg * 2).toFixed(2);
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--rx", rx + "deg");
        el.style.setProperty("--ry", ry + "deg");
        el.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
        el.style.setProperty("--my", (py * 100).toFixed(1) + "%");
        el.style.setProperty("--tz", scale);
      });
    });
    el.addEventListener("pointerleave", () => {
      if (raf) cancelAnimationFrame(raf);
      el.style.removeProperty("--rx");
      el.style.removeProperty("--ry");
      el.style.removeProperty("--tz");
    });
  }

  // 3D stage pointer interaction for Home Hero & all Tab Heroes (Mirror, Challenge, Action)
  $$(".hero, .tab-hero").forEach(banner => {
    const stage = $(".phone-stage, .visual-stage", banner);
    if (!stage) return;
    let heroRaf = null;
    banner.addEventListener("pointermove", e => {
      const rect = banner.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      if (heroRaf) cancelAnimationFrame(heroRaf);
      heroRaf = requestAnimationFrame(() => {
        stage.style.setProperty("--hrx", (-py * 15).toFixed(2) + "deg");
        stage.style.setProperty("--hry", (px * 20).toFixed(2) + "deg");
        banner.style.setProperty("--mx", ((px + 0.5) * 100).toFixed(1) + "%");
        banner.style.setProperty("--my", ((py + 0.5) * 100).toFixed(1) + "%");
      });
    });
    banner.addEventListener("pointerleave", () => {
      if (heroRaf) cancelAnimationFrame(heroRaf);
      stage.style.removeProperty("--hrx");
      stage.style.removeProperty("--hry");
    });
  });

  $$(".stat, .radar-wrap, .mv-card, .hotline-card").forEach(el => attach3DTilt(el, 4.5, 1.01));
  const resultBox = $("#result");
  if (resultBox) {
    new MutationObserver(() => {
      $$(".radar-wrap", resultBox).forEach(el => attach3DTilt(el, 4, 1.008));
    }).observe(resultBox, { childList: true, subtree: true });
  }
})();


/* ===== Scroll-Triggered Percentage Count-Up Animation ===== */
(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const statNumbers = $$(".band .stat strong");
  if (!statNumbers.length) return;

  // Parse each stat strong text into static text and numeric percentage tokens
  const items = statNumbers.map(el => {
    el.setAttribute("translate", "no");
    const raw = el.textContent.trim();
    const parts = [];
    const regex = /(\d+(?:\.\d+)?)(%)/g;
    let lastIndex = 0;
    let match;
    while ((match = regex.exec(raw)) !== null) {
      if (match.index > lastIndex) {
        parts.push({ type: "text", value: raw.slice(lastIndex, match.index) });
      }
      const numStr = match[1];
      const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
      parts.push({
        type: "num",
        target: parseFloat(numStr),
        decimals,
        suffix: match[2]
      });
      lastIndex = regex.lastIndex;
    }
    if (lastIndex < raw.length) {
      parts.push({ type: "text", value: raw.slice(lastIndex) });
    }
    return { el, raw, parts, hasNums: parts.some(p => p.type === "num"), animated: false };
  }).filter(item => item.hasNums);

  function renderProgress(item, progress) {
    item.el.textContent = item.parts.map(p => {
      if (p.type === "text") return p.value;
      const val = p.target * progress;
      return (p.decimals > 0 ? val.toFixed(p.decimals) : Math.round(val)) + p.suffix;
    }).join("");
  }

  function animateItem(item, delay = 0) {
    if (item.animated) return;
    item.animated = true;
    const duration = 1400;
    const start = performance.now() + delay;

    function tick(now) {
      if (now < start) {
        requestAnimationFrame(tick);
        return;
      }
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Smooth easeOutQuart deceleration
      const eased = 1 - Math.pow(1 - t, 4);
      renderProgress(item, eased);
      if (t < 1) {
        requestAnimationFrame(tick);
      } else {
        item.el.textContent = item.raw;
      }
    }
    requestAnimationFrame(tick);
  }

  if (reduced.matches || !("IntersectionObserver" in window)) {
    return;
  }

  // Initialize to 0% before scrolling into view
  items.forEach(item => renderProgress(item, 0));

  const observer = new IntersectionObserver(entries => {
    let stagger = 0;
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const item = items.find(i => i.el.closest(".stat") === entry.target);
      if (item && !item.animated) {
        animateItem(item, stagger * 90);
        stagger++;
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.25,
    rootMargin: "0px 0px -40px 0px"
  });

  items.forEach(item => {
    const card = item.el.closest(".stat");
    if (card) observer.observe(card);
  });
})();
