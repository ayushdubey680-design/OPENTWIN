/* =========================================================
   1. DATA. Add or edit tools here, the cards build themselves.
   ========================================================= */
const tools = [
  { name: "ChatGPT", cat: "Chat", link: "https://chatgpt.com",
    desc: "All-round assistant for writing, questions and analysis.",
    best: "Essays, emails, brainstorming, explaining topics",
    free: { name: "Llama", link: "https://www.llama.com", note: "Meta's open model" } },
  { name: "Claude", cat: "Chat", link: "https://claude.ai",
    desc: "Careful assistant that handles long documents well.",
    best: "Long reports, clean writing, reading big files",
    free: { name: "Mistral", link: "https://mistral.ai", note: "Open models from France" } },
  { name: "Gemini", cat: "Chat", link: "https://gemini.google.com",
    desc: "Google's assistant, linked to Search and Workspace.",
    best: "Google Docs and Gmail users, quick answers",
    free: { name: "Gemma", link: "https://ai.google.dev/gemma", note: "Google's open model family" } },
  { name: "Grok", cat: "Chat", link: "https://grok.com",
    desc: "Chatbot from xAI with live access to posts on X.",
    best: "Trending topics and current events",
    free: { name: "DeepSeek", link: "https://www.deepseek.com", note: "Strong open reasoning models" } },
  { name: "Perplexity", cat: "Research", link: "https://www.perplexity.ai",
    desc: "Answers questions and shows the sources it used.",
    best: "Research where you need links as proof",
    free: { name: "Perplexica", link: "https://github.com/ItzCrazyKns/Perplexica", note: "Open AI search engine" } },
  { name: "NotebookLM", cat: "Research", link: "https://notebooklm.google",
    desc: "Upload your own documents and ask questions about them.",
    best: "Summarising PDFs, notes and study material",
    free: { name: "PrivateGPT", link: "https://github.com/zylon-ai/private-gpt", note: "Chat with files, fully offline" } },
  { name: "GitHub Copilot", cat: "Code", link: "https://github.com/features/copilot",
    desc: "Suggests code while you type inside your editor.",
    best: "Writing code faster, fixing small bugs",
    free: { name: "Continue", link: "https://www.continue.dev", note: "Open assistant for VS Code" } },
  { name: "Cursor", cat: "Code", link: "https://cursor.com",
    desc: "A code editor built around an AI pair programmer.",
    best: "Building a whole app or website with prompts",
    free: { name: "Cline", link: "https://cline.bot", note: "Open coding agent for VS Code" } },
  { name: "Midjourney", cat: "Image", link: "https://www.midjourney.com",
    desc: "Creates striking images from a text description.",
    best: "Posters, concept art, logos, mood boards",
    free: { name: "Stable Diffusion", link: "https://stability.ai/stable-image", note: "Open image generation" } },
  { name: "Adobe Firefly", cat: "Image", link: "https://firefly.adobe.com",
    desc: "Image generation and editing inside Adobe's tools.",
    best: "Editing photos, extending backgrounds",
    free: { name: "FLUX", link: "https://bfl.ai", note: "High quality open image models" } },
  { name: "Sora", cat: "Video", link: "https://sora.com",
    desc: "Turns a written prompt into a short video clip.",
    best: "Short video ideas and visual stories",
    free: { name: "Wan 2.1", link: "https://github.com/Wan-Video/Wan2.1", note: "Open video generation" } },
  { name: "Runway", cat: "Video", link: "https://runwayml.com",
    desc: "Video generation and editing for creators.",
    best: "Editing clips, special effects, animation",
    free: { name: "CogVideoX", link: "https://github.com/THUDM/CogVideo", note: "Open text to video" } },
  { name: "ElevenLabs", cat: "Voice", link: "https://elevenlabs.io",
    desc: "Realistic text to speech and voice cloning.",
    best: "Voiceovers, audiobooks, narration",
    free: { name: "Bark", link: "https://github.com/suno-ai/bark", note: "Open text to speech" } },
  { name: "Otter.ai", cat: "Voice", link: "https://otter.ai",
    desc: "Records meetings and writes the transcript for you.",
    best: "Meeting notes, lectures, interviews",
    free: { name: "Whisper", link: "https://github.com/openai/whisper", note: "Open speech to text" } }
];

/* "What do you want to get done?" picker */
const jobs = [
  { label: "Write or study", tool: "ChatGPT", why: "A chat assistant is the easiest start. Ask it to explain a topic, fix your writing or plan your day." },
  { label: "Summarise my PDFs", tool: "NotebookLM", why: "Upload your notes or reports and ask questions. It answers from your own files, not from the internet." },
  { label: "Research with sources", tool: "Perplexity", why: "It searches the web and shows where every answer came from, so you can check it." },
  { label: "Build a website or app", tool: "Cursor", why: "Describe what you want and it writes and edits the code with you inside the editor." },
  { label: "Fix or write code", tool: "GitHub Copilot", why: "It suggests the next lines while you type, which is great when you are learning." },
  { label: "Make images or logos", tool: "Midjourney", why: "Type a description and get polished images in seconds. Good for posters and ideas." },
  { label: "Make a short video", tool: "Sora", why: "Turn a sentence into a short clip. Useful for reels, intros and concept videos." },
  { label: "Create a voiceover", tool: "ElevenLabs", why: "Paste a script and get a natural voice reading it, in many languages." },
  { label: "Turn meetings into notes", tool: "Otter.ai", why: "It listens to a recording and gives you a written transcript with the key points." }
];

/* L&T / engineering section */
const useCases = [
  { title: "Read site documents faster",
    text: "Upload tender files, contracts and safety manuals, then ask questions in plain English without sending data to the cloud.",
    tool: "PrivateGPT", link: "https://github.com/zylon-ai/private-gpt" },
  { title: "Write automation scripts",
    text: "Generate Python or Excel macros for quantity take-offs, schedules and daily progress reports.",
    tool: "Continue", link: "https://www.continue.dev" },
  { title: "Turn site calls into minutes",
    text: "Convert recorded site meetings and toolbox talks into written notes and action points.",
    tool: "Whisper", link: "https://github.com/openai/whisper" },
  { title: "Draft concept visuals",
    text: "Create quick looks of a structure or interior before the detailed design begins.",
    tool: "Stable Diffusion", link: "https://stability.ai/stable-image" }
];

const localTools = [
  { name: "Ollama", desc: "Download a model and chat with it using one command. Works on Windows, Mac and Linux.", link: "https://ollama.com", btn: "Get Ollama" },
  { name: "LM Studio", desc: "A friendly desktop app. Pick a model, click download, start chatting. No coding needed.", link: "https://lmstudio.ai", btn: "Get LM Studio" },
  { name: "Hugging Face", desc: "The home of open models. Browse thousands and try many of them right in the browser.", link: "https://huggingface.co/models", btn: "Browse models" }
];

/* =========================================================
   2. Helpers
   ========================================================= */
const $ = (id) => document.getElementById(id);
const safe = (u) => (/^https:\/\//.test(u) ? u : "#");   /* only https links are ever rendered */
const byName = (n) => tools.find((t) => t.name === n);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let activeCat = "All";
let query = "";

/* reveal-on-scroll (used by sections and cards) */
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* =========================================================
   3. Pendulum hero: a logo swings on a rope, the rope wipes in the next theme
   ========================================================= */
const themes = [
  { cat: "Chat",     bg: "#ffc93c", fg: "#1f3bff", dot: "#5b7cff", head: "Need a chatbot?",     logo: "C" },
  { cat: "Research", bg: "#ece6d8", fg: "#101012", dot: "#ffc93c", head: "Need real sources?",  logo: "R" },
  { cat: "Code",     bg: "#101012", fg: "#f1f1f1", dot: "#3ddc84", head: "Stuck on a bug?",     logo: "<>" },
  { cat: "Image",    bg: "#ff2e93", fg: "#1a0610", dot: "#ffd1e6", head: "Need a poster?",      logo: "I" },
  { cat: "Video",    bg: "#ff5a1f", fg: "#1c0900", dot: "#ffd0b8", head: "Want a short video?", logo: "V" },
  { cat: "Voice",    bg: "#7a3cff", fg: "#ffe45c", dot: "#c9b0ff", head: "Need a voiceover?",   logo: "♪" }
];
const hero = $("hero"), layerA = $("layerA"), layerB = $("layerB"), pend = $("pend"), bob = $("bob"), pillnav = $("pillnav");
const T = 3400;                                  /* time of one swing in ms */
let W, H, P, A, baseIdx = 0, nextIdx = 1, dir = 1, t0 = 0, raf = 0, uPaused = 0, bobLogo = "", lastU = 0, queuedIdx = null, heroVisible = true;
const EMPTY = "polygon(0px 0px, 0px 0px, 0px 0px)";

function renderLayer(el, th) {
  const pair = tools.filter((t) => t.cat === th.cat).slice(0, 2).map((t) => `${t.name} &#8644; ${t.free.name}`).join(", ");
  el.style.setProperty("--bg", th.bg);
  el.style.setProperty("--fg", th.fg);
  el.innerHTML = `<p class="hl">${th.head}</p>
    <div class="hero-foot"><span class="tagpill">${pair} and more</span>
    <button class="linkpill" data-cat="${th.cat}">See all ${th.cat} tools</button></div>`;
}
function setActive() {
  const shown = queuedIdx !== null ? queuedIdx : baseIdx;          /* a clicked pill lights up at once */
  pillnav.querySelectorAll(".pn-btn").forEach((b, i) => b.classList.toggle("active", i === shown));
}
pillnav.innerHTML = '<span class="pn-label">Try it for</span>' +
  themes.map((t, i) => `<button class="pn-btn" data-i="${i}">${t.cat}</button>`).join("");
pillnav.querySelectorAll(".pn-btn").forEach((b, i) => b.style.setProperty("--dot", themes[i].dot));

/* the rope hangs from a point above the screen; the swing is wide enough that the rope line
   leaves the screen on both sides, so each wipe starts and ends cleanly */
function sizeHero() {
  W = hero.clientWidth; H = hero.clientHeight;
  P = Math.max(500, W * 0.6);
  A = Math.atan((W / 2 + 30) / P);
  pend.style.top = -P + "px";
  pend.style.height = P + H * 0.5 + "px";
}
function land() {                                /* a swing finished: the new theme is now the base */
  baseIdx = nextIdx;
  nextIdx = queuedIdx !== null ? queuedIdx : (baseIdx + 1) % themes.length;
  queuedIdx = null;
  renderLayer(layerA, themes[baseIdx]);
  renderLayer(layerB, themes[nextIdx]);
  dir = -dir;
  setActive();
}
function frame(now) {
  raf = requestAnimationFrame(frame);
  let u = (now - t0) / T;
  if (u >= 1) { u = 0; t0 = now; land(); }
  lastU = u;
  const e = (1 - Math.cos(Math.PI * u)) / 2;
  const th = -dir * A * Math.cos(Math.PI * u);   /* swing angle */
  pend.style.transform = `rotate(${th}rad)`;
  const tn = Math.tan(th), x0 = W / 2 + P * tn, x1 = W / 2 + (H + P) * tn;   /* rope line at top and bottom */
  layerB.style.clipPath = dir === 1
    ? `polygon(0px 0px, ${x0}px 0px, ${x1}px ${H}px, 0px ${H}px)`
    : `polygon(${x0}px 0px, ${W}px 0px, ${W}px ${H}px, ${x1}px ${H}px)`;
  const logo = (e < 0.5 ? themes[baseIdx] : themes[nextIdx]).logo;
  if (logo !== bobLogo) { bob.textContent = logo; bobLogo = logo; }
}
function startSwing() { if (!raf && !reduceMotion && heroVisible && !document.hidden) { t0 = performance.now() - uPaused * T; raf = requestAnimationFrame(frame); } }
function stopSwing() { if (raf) { uPaused = (performance.now() - t0) / T; cancelAnimationFrame(raf); raf = 0; } }

/* choose a category from the top pill */
pillnav.addEventListener("click", (e) => {
  const b = e.target.closest(".pn-btn");
  if (!b) return;
  const i = Number(b.dataset.i);
  if (reduceMotion) {
    baseIdx = i; renderLayer(layerA, themes[i]); setActive();
  } else if (lastU < 0.12) {                       /* swing has barely started: switch the incoming theme now */
    nextIdx = i; queuedIdx = null; renderLayer(layerB, themes[i]); setActive();
  } else {                                         /* swing is under way: change at the next swing, no sudden pop */
    queuedIdx = i; setActive();
  }
  hero.scrollIntoView({ behavior: "smooth" });
});
/* "See all ... tools" button inside the hero */
hero.addEventListener("click", (e) => {
  const b = e.target.closest(".linkpill");
  if (!b) return;
  activeCat = b.dataset.cat; renderFilters(); renderCards();
  $("tools").scrollIntoView({ behavior: "smooth" });
});

sizeHero();
renderLayer(layerA, themes[0]);
renderLayer(layerB, themes[1]);
layerB.style.clipPath = EMPTY;
setActive();
window.addEventListener("resize", sizeHero);
new IntersectionObserver((en) => { heroVisible = en[0].isIntersecting; heroVisible ? startSwing() : stopSwing(); }).observe(hero);
document.addEventListener("visibilitychange", () => { document.hidden ? stopSwing() : startSwing(); });

/* scrolling names */
const names = tools.map((t) => `<span>${t.name}<em>&#8594;</em>${t.free.name}</span>`).join("");
$("track").innerHTML = names + names;

/* =========================================================
   4. Job picker
   ========================================================= */
function showJob(i) {
  const job = jobs[i];
  const t = byName(job.tool);
  document.querySelectorAll("#jobs .job").forEach((b, n) => b.classList.toggle("active", n === i));
  const r = $("result");
  r.dataset.cat = t.cat;
  r.classList.remove("swap"); void r.offsetWidth; r.classList.add("swap");
  r.innerHTML = `
    <p class="why">${job.why}</p>
    <div class="pick">
      <small>Best tool for this</small>
      <h3>${t.name}</h3>
      <p>${t.best}</p>
      <a class="btn" href="${safe(t.link)}" target="_blank" rel="noopener noreferrer">Open ${t.name} <span>&#8599;</span></a>
    </div>
    <div class="pick free">
      <small>Free alternative</small>
      <h3>${t.free.name}</h3>
      <p>${t.free.note}</p>
      <a class="btn green" href="${safe(t.free.link)}" target="_blank" rel="noopener noreferrer">Use ${t.free.name} free <span>&#8599;</span></a>
    </div>`;
}
$("jobs").innerHTML = jobs.map((j, i) => `<button class="job" data-i="${i}">${j.label}</button>`).join("");
$("jobs").addEventListener("click", (e) => {
  const b = e.target.closest(".job");
  if (b) showJob(Number(b.dataset.i));
});
showJob(0);

/* =========================================================
   5. Tool cards, filters, search
   ========================================================= */
function renderCards() {
  const q = query.trim().toLowerCase();
  const list = tools.filter((t) => {
    const catOk = activeCat === "All" || t.cat === activeCat;
    return catOk && (t.name + " " + t.cat + " " + t.free.name + " " + t.desc + " " + t.best).toLowerCase().includes(q);
  });

  $("grid").innerHTML = list.map((t, i) => `
    <article class="card" data-cat="${t.cat}" data-i="${i % 6}">
      <span class="tag">${t.cat}</span>
      <h3>${t.name}</h3>
      <p class="desc">${t.desc}</p>
      <p class="best"><b>Best for:</b> ${t.best}</p>
      <a class="btn" href="${safe(t.link)}" target="_blank" rel="noopener noreferrer">Official site <span>&#8599;</span></a>
      <div class="twin">
        <small>Free twin</small>
        <h4>${t.free.name}</h4>
        <p>${t.free.note}</p>
        <a class="btn green" href="${safe(t.free.link)}" target="_blank" rel="noopener noreferrer">Use it free <span>&#8599;</span></a>
      </div>
    </article>`).join("");

  $("grid").querySelectorAll(".card").forEach((c) => { c.style.setProperty("--i", c.dataset.i); io.observe(c); });
  $("empty").hidden = list.length > 0;
}

function renderFilters() {
  const cats = ["All", ...new Set(tools.map((t) => t.cat))];
  $("filters").innerHTML = cats
    .map((c) => `<button class="chip ${c === activeCat ? "active" : ""}" data-cat="${c}">${c}</button>`).join("");
}
$("filters").addEventListener("click", (e) => {
  const b = e.target.closest(".chip");
  if (!b) return;
  activeCat = b.dataset.cat;
  renderFilters();
  renderCards();
});
$("search").addEventListener("input", (e) => { query = e.target.value; renderCards(); });

/* gentle 3D tilt on cards (mouse devices only) */
if (window.matchMedia("(hover: hover)").matches && !reduceMotion) {
  $("grid").addEventListener("mousemove", (e) => {
    const c = e.target.closest(".card");
    if (!c) return;
    const r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    c.style.transform = `perspective(900px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg) translateY(-4px)`;
  });
  $("grid").addEventListener("mouseout", (e) => {
    const c = e.target.closest(".card");
    if (c && !c.contains(e.relatedTarget)) c.style.transform = "";
  });
}

/* =========================================================
   6. Engineering and local sections
   ========================================================= */
$("useCases").innerHTML = useCases.map((u) => `
  <article class="tile reveal">
    <h3>${u.title}</h3>
    <p>${u.text}</p>
    <a href="${safe(u.link)}" target="_blank" rel="noopener noreferrer">Try with ${u.tool} <span>&#8599;</span></a>
  </article>`).join("");

$("localGrid").innerHTML = localTools.map((l) => `
  <article class="block reveal">
    <h3>${l.name}</h3>
    <p>${l.desc}</p>
    <a class="btn" href="${safe(l.link)}" target="_blank" rel="noopener noreferrer">${l.btn} <span>&#8599;</span></a>
  </article>`).join("");
document.querySelectorAll(".tile.reveal, .block.reveal").forEach((el) => io.observe(el));

/* =========================================================
   6b. Toolkit: five checkers. Everything runs in the browser, nothing is uploaded.
   ========================================================= */
const el = (tag, cls, txt) => { const n = document.createElement(tag); if (cls) n.className = cls; if (txt !== undefined) n.textContent = txt; return n; };
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); }
  catch (e) { const b = el("textarea"); b.value = text; document.body.appendChild(b); b.select(); document.execCommand("copy"); b.remove(); }
  toast("Copied");
}
/* draws a result: title, coloured bar, note, chips, and an optional copyable block (user text is always set with textContent) */
function show(out, o) {
  out.replaceChildren(el("h3", "", o.title));
  const lvl = o.good ? 100 - o.score : o.score;
  const bar = el("div", "bar " + (lvl >= 55 ? "hi" : lvl >= 25 ? "mid" : "lo")), fill = el("i");
  bar.append(fill); out.append(bar);
  requestAnimationFrame(() => requestAnimationFrame(() => { fill.style.width = Math.max(o.score, 4) + "%"; }));
  if (o.note) out.append(el("p", "note", o.note));
  if (o.flags && o.flags.length) { const f = el("div", "flags"); o.flags.forEach(([t, c]) => f.append(el("span", "flag " + c, t))); out.append(f); }
  if (o.block) {
    const b = el("button", "btn light", "Copy"); b.type = "button";
    b.addEventListener("click", () => copyText(o.block.text));
    out.append(el("small", "", o.block.label), el("pre", "", o.block.text), b);
  }
}
const shell = (id, ph, go, ex) => `<div class="kit-grid"><div>
  <label for="${id}">Paste your text</label>
  <textarea id="${id}" rows="10" maxlength="8000" placeholder="${ph}"></textarea>
  <div class="row"><button class="btn" id="${id}go" type="button">${go}</button><button class="btn light" id="${id}ex" type="button">Try an example</button></div>
  </div><div class="out" id="${id}out"><p class="hint">Your result shows here. Nothing leaves your browser.</p></div></div>`;
const need = (out) => show(out, { title: "Paste some text first", score: 0 });

/* ---- 1. Privacy check ---- */
const PRIV = [
  { k: "Aadhaar number", t: "AADHAAR", re: /\b\d{4}\s\d{4}\s\d{4}\b|\b\d{12}\b/g, w: 30 },
  { k: "PAN", t: "PAN", re: /\b[A-Z]{5}\d{4}[A-Z]\b/g, w: 25 },
  { k: "GSTIN", t: "GSTIN", re: /\b\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]\b/g, w: 15 },
  { k: "IFSC", t: "IFSC", re: /\b[A-Z]{4}0[A-Z0-9]{6}\b/g, w: 15 },
  { k: "Bank account", t: "ACCOUNT", re: /((?:a\/c|acc(?:ount)?)[^\d\n]{0,15})(\d{9,18})/gi, w: 30, grp: true },
  { k: "Email", t: "EMAIL", re: /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g, w: 10 },
  { k: "Phone number", t: "PHONE", re: /(?:\+91[\s-]?|0)?[6-9]\d{4}[\s-]?\d{5}\b/g, w: 15 },
  { k: "Link", t: "LINK", re: /https?:\/\/\S+/g, w: 5 },
  { k: "Money amount", t: "AMOUNT", re: /(?:₹|\b(?:rs\.?|inr))\s?\d[\d,]*(?:\.\d+)?(?:\s?(?:crore|cr|lakh|lakhs|lac|k|m))?|\b\d[\d,]*(?:\.\d+)?\s?(?:crores?|cr|lakhs?|lac)\b/gi, w: 12 },
  { k: "Company name", t: "COMPANY", re: /\b(?:[A-Z][\w&.-]*\s+){1,4}(?:Ltd|Limited|Pvt|Private|LLP|Inc|Corp)\b\.?/g, w: 10 }
];
const WORDS = ["confidential", "nda", "tender", "proprietary", "internal use", "do not share", "password", "drawing no", "contract no", "client"];
const EX_PRIV = "Please summarise this tender. Client: Sample Infra Pvt Ltd, quoted rate Rs. 4.2 crore. Contact Ramesh on 9876543210 or ramesh@sampleinfra.com. PAN ABCDE1234F. This document is confidential.";

/* ---- 2. Prompt maker ---- */
const ROLES = { "Student": "a patient teacher who explains simply", "Civil engineer": "a senior civil engineer", "Site supervisor": "an experienced construction site supervisor", "Manager": "a sharp project manager", "Job seeker": "an experienced career coach" };
const FORMATS = { "Bullet points": "Short bullet points.", "Table": "A table with clear columns.", "Step-by-step": "Numbered steps, one action per step.", "Email": "A ready to send email with a subject line.", "Report": "A report with headings and a short summary at the top." };
const LENGTHS = { "Short": "under 150 words", "Medium": "about 300 words", "Detailed": "about 600 words" };
const LANGS = { "English": "Reply in simple English.", "Hinglish": "Reply in simple Hinglish (Hindi written in English letters).", "Hindi": "Reply in simple Hindi." };
const opts = (o) => Object.keys(o).map((k) => `<option>${k}</option>`).join("");

/* ---- 3. Scam check ---- */
const SCAM = [
  [/(registration|security|training|kit|processing|joining|refundable)\s*(fee|fees|deposit|charges?)|pay\s*(?:₹|rs\.?|inr)|send\s+(?:money|₹|rs)/i, 35, "Asks you to pay money"],
  [/\b(otp|cvv|pin|password|passcode)\b/i, 35, "Asks for OTP, PIN or password"],
  [/kyc|account.{0,15}(blocked|suspended|closed)|verify your account|update your (?:pan|aadhaar|bank)/i, 25, "KYC or 'account blocked' pressure"],
  [/urgent|immediately|within \d+\s?(hours?|hrs|minutes?|mins)|last chance|today only|act now|hurry/i, 15, "Urgency and pressure"],
  [/(bit\.ly|tinyurl|cutt\.ly|rb\.gy|goo\.gl|t\.me|wa\.me)\//i, 20, "Shortened or chat-app link"],
  [/@(gmail|yahoo|outlook|hotmail|rediffmail)\.[a-z.]+/i, 15, "Free email id, real companies use their own domain"],
  [/(without|no)\s+(an\s+)?interview|direct selection|guaranteed (job|placement|selection)/i, 25, "Job without interview, or guaranteed selection"],
  [/(earn|income|salary).{0,30}(₹|rs\.?)\s?\d[\d,]{3,}.{0,15}(per day|daily|per week|weekly)|work from home.{0,60}(₹|rs\.?)\s?\d/i, 20, "Unrealistic pay for easy work"],
  [/lottery|lucky draw|you (have )?won|prize|gift card|cashback/i, 25, "Prize or lottery claim"],
  [/aadhaar|pan card|bank details|account number|card number/i, 15, "Asks for ID or bank details"],
  [/(whatsapp|telegram).{0,40}(only|apply|contact|join|number)/i, 10, "Pushes you to WhatsApp or Telegram"],
  [/!{2,}|[A-Z]{12,}/, 5, "Shouty style or many exclamation marks"]
];
const EX_SCAM = "Congratulations!! You are selected for internship at a top company without interview. Pay registration fee Rs. 1500 within 24 hours. Contact hr.jobs.team@gmail.com on WhatsApp only. Send OTP to confirm your seat.";

/* ---- 4. Resume match ---- */
const STOP = new Set("the and for with that this from are was were been being have has had not but you your our they their will can may must should would could all any each more most other some such who what when where why how also etc per via within without including include required requirement ability strong good excellent skill experience experienced work working year knowledge candidate role job responsibilitie team looking seeking plus preferred about into over than then them these those able well".split(" "));
const tokens = (s) => (s.toLowerCase().match(/[a-z][a-z+#.]+/g) || []).map((w) => w.replace(/\.+$/, "").replace(/s$/, "")).filter((w) => w.length > 2);

/* ---- 5. Answer check: a rule-based checker bot. It is not AI and nothing is uploaded. ---- */
const EX_ANS = "To find the concrete volume of a slab: Volume = 5 x 3 x 0.15 = 2.5 m3. Add 5% wastage: 2.5 x 1.05 = 2.63 m3. Cement needed is 8 bags per m3, so 2.63 x 8 = 21 bags. This always gives the exact amount and is 100% guaranteed.";
const EQ = /(\d+(?:\.\d+)?(?:\s*[x×*\/÷+\-]\s*\d+(?:\.\d+)?)+)\s*=\s*(\d+(?:\.\d+)?)/gi;
const OVER = /\b(always|never|guaranteed?|100%|definitely|certainly|proven|no doubt|impossible|without fail)\b/gi;
function evalMath(expr) {                              /* tiny calculator: no eval, multiply and divide first */
  const t = expr.replace(/\s+/g, "").match(/\d+(?:\.\d+)?|[x×*\/÷+\-]/gi), nums = [Number(t[0])], ops = [];
  for (let i = 1; i < t.length; i += 2) { ops.push(t[i].toLowerCase()); nums.push(Number(t[i + 1])); }
  for (let i = 0; i < ops.length;) {
    if ("x×*/÷".includes(ops[i])) { nums.splice(i, 2, "/÷".includes(ops[i]) ? nums[i] / nums[i + 1] : nums[i] * nums[i + 1]); ops.splice(i, 1); } else i++;
  }
  return nums.reduce((a, n, i) => (i === 0 ? n : ops[i - 1] === "+" ? a + n : a - n), 0);
}
const pass = (note) => ({ state: "pass", note }), flag = (note) => ({ state: "flag", note }), manual = (note) => ({ state: "manual", note });
const fmt = (n) => String(Math.round(n * 1000) / 1000);
const AUTO = {
  arith: (c) => {
    const bad = c.eqs.filter((e) => isFinite(e.real) && Math.abs(e.real - e.said) > Math.max(0.01, Math.abs(e.real) * 0.01));
    if (!c.eqs.length) return manual("No simple sum found to re-check. Do it by hand.");
    return bad.length ? flag(bad.map((e) => `${e.left.trim()} = ${fmt(e.real)}, but the answer says ${e.said}`).join("; ")) : pass(`${c.eqs.length} sum(s) re-done, all correct (1% rounding allowed)`);
  },
  units: (c) => {
    const mixed = [[/\d\s?mm\b/i, /\d\s?m\b/i, "mm and m"], [/\d\s?kN\b/, /\d\s?N\b/, "kN and N"], [/\d\s?kg\b/i, /\d\s?(tonnes?|t)\b/i, "kg and tonnes"]].filter(([x, y]) => x.test(c.raw) && y.test(c.raw));
    const hasUnit = /\d\s?(mm|cm|km|m|kN|N|MPa|kPa|Pa|kg|g|t|tonnes?|m2|m3|m²|m³|litres?|l|bags?|%|hours?|hrs?|days?|nos?|₹)\b/i.test(c.raw);
    if (mixed.length) return flag("Mixes " + mixed.map((m) => m[2]).join(", ") + ". Check the conversions.");
    if (c.nums >= 3 && !hasUnit) return flag("Numbers have no units.");
    return pass("Units are present and not obviously mixed");
  },
  assume: (c) => /\b(assum|taking|considering|given that|let us take|let's take)/i.test(c.raw) ? pass("Assumptions are mentioned") : flag("No assumptions stated"),
  formula: (c) => /\bIS[\s:-]?\d{3,5}\b/.test(c.raw) || /\b(ACI|ASCE|BS\s?\d|eurocode|IRC|NBC|code of practice|formula|equation|as per)\b/i.test(c.raw) ? pass("A formula or standard is named") : flag("No formula or standard is named"),
  over: (c) => { const w = [...new Set((c.raw.match(OVER) || []).map((x) => x.toLowerCase()))]; return w.length ? flag("Too sure of itself: " + w.join(", ")) : pass("No overconfident words"); },
  code: (c) => /```|\b(def |function |import |class |const |#include|console\.log|print\()/.test(c.raw) ? pass("Code is included") : flag("No code found in the answer"),
  secret: (c) => /(api[_-]?key|secret|password|token)\s*[:=]\s*['"]?\w{4,}/i.test(c.raw) ? flag("A key or password is written in the code") : pass("No keys or passwords in the code"),
  risky: (c) => { const m = c.raw.match(/\beval\(|\bexec\(|os\.system|rm -rf|drop table|chmod 777|subprocess/i); return m ? flag("Risky command: " + m[0]) : pass("No risky commands found"); },
  errh: (c) => /\b(try|catch|except|finally)\b/.test(c.raw) ? pass("Has error handling") : flag("No error handling (try/catch)"),
  libs: (c) => { const m = [...c.raw.matchAll(/(?:import|from|require\()\s*['"]?([\w.\-]+)/g)].map((x) => x[1]); return m.length ? manual("Check these really exist: " + [...new Set(m)].slice(0, 6).join(", ")) : pass("No outside libraries used"); },
  src: (c) => c.urls.length ? pass(`${c.urls.length} link(s) given. Open each one.`) : flag("No source or link given"),
  unsrc: (c) => /\b(studies show|research shows|experts (say|agree)|according to (studies|research|experts)|it is well known|statistics show|scientists)\b/i.test(c.raw) && !c.urls.length ? flag("Claims 'studies show' with no source") : pass("No unsourced 'studies show' claims"),
  figs: (c) => { const f = [...new Set(c.raw.match(/\b\d[\d.]*\s?%|\b(19|20)\d\d\b/g) || [])]; return f.length ? manual("Verify these elsewhere: " + f.slice(0, 6).join(", ")) : pass("No percentages or years to verify"); },
  detail: (c) => c.words >= 25 ? pass("Answer has enough detail") : flag("Answer is very short and vague"),
  std: (c) => /\bIS[\s:-]?\d{3,5}\b/.test(c.raw) || /\b(OSHA|BOCW|ISO\s?45001|factories act|safety manual|regulation)\b/i.test(c.raw) ? pass("A standard or rule is named") : flag("No standard or regulation is named"),
  ppe: (c) => /\b(ppe|helmet|harness|gloves|goggles|safety shoes|boots|hard hat)\b/i.test(c.raw) ? pass("Protective equipment is mentioned") : flag("No protective equipment is mentioned"),
  permit: (c) => /\b(permit|inspect|supervisor|safety officer|toolbox|checklist)\b/i.test(c.raw) ? pass("Inspection, permit or supervision is mentioned") : flag("No inspection, permit or supervision is mentioned")
};
const ANS = {
  "Calculation": [["Arithmetic re-checked by the bot", "arith"], ["Units present and consistent", "units"], ["Assumptions are stated", "assume"], ["A formula or standard is named", "formula"], ["No overconfident wording", "over"], ["Compare with the relevant IS code or textbook"], ["Ask a second AI the same question and compare"], ["A senior engineer approves it before site use"]],
  "Code": [["Code is actually included", "code"], ["No keys or passwords in the code", "secret"], ["No risky commands", "risky"], ["Has error handling", "errh"], ["Libraries used really exist", "libs"], ["Run it on a small test input"], ["Test edge cases: empty, zero, wrong type"]],
  "Facts and reports": [["Sources or links are given", "src"], ["No unsourced claims", "unsrc"], ["No overconfident wording", "over"], ["Numbers and dates verified elsewhere", "figs"], ["Answer has enough detail", "detail"], ["Compare with your own notes and data"]],
  "Site safety": [["A standard or rule is named", "std"], ["Protective equipment is mentioned", "ppe"], ["Inspection, permit or supervision is mentioned", "permit"], ["No overconfident wording", "over"], ["Compare with your company safety manual"], ["The safety officer reviews it"], ["Never use AI alone for a safety decision"]]
};
function guessType(raw) {
  if (/```|\b(def |function |import |#include|console\.log|print\()/.test(raw)) return "Code";
  if (/\d\s*[x×*\/÷+\-=]\s*\d|\d\s?(mm|kN|MPa|kg|m3|m²|m³)\b/i.test(raw)) return "Calculation";
  if (/\b(safety|ppe|helmet|harness|scaffold|excavation|crane|permit to work|hazard|confined space|lockout)\b/i.test(raw)) return "Site safety";
  return "Facts and reports";
}
function checkAnswer(text, forced) {
  const raw = text.replace(/(\d),(\d{3})/g, "$1$2"), type = forced || guessType(raw);
  const ctx = { raw, words: raw.split(/\s+/).length, urls: raw.match(/https?:\/\/\S+/g) || [], nums: (raw.match(/\b\d+(?:\.\d+)?\b/g) || []).length,
    eqs: [...raw.matchAll(EQ)].map((m) => ({ left: m[1], said: Number(m[2]), real: evalMath(m[1]) })) };
  const items = ANS[type].map(([label, key]) => Object.assign({ label }, key ? AUTO[key](ctx) : manual("")));
  return { type, items, words: ctx.words };
}

const kits = [
  { key: "Privacy check", intro: "Before you paste work into ChatGPT or any cloud AI, scan it here. It finds private details and gives you a cleaned copy. It only catches patterns like emails and numbers, not names or hidden meaning, so read the cleaned copy yourself.",
    html: shell("k1", "Paste the text you were about to send to an AI", "Scan text"),
    init() {
      $("k1ex").onclick = () => { $("k1").value = EX_PRIV; $("k1go").click(); };
      $("k1go").onclick = () => {
        const t = $("k1").value.trim(); if (!t) return need($("k1out"));
        let out = t; const counts = {};
        PRIV.forEach((r) => { out = out.replace(r.re, (...a) => { counts[r.k] = (counts[r.k] || 0) + 1; const tag = `[${r.t}_${counts[r.k]}]`; return r.grp ? a[1] + tag : tag; }); });
        const low = t.toLowerCase(), words = WORDS.filter((w) => low.includes(w)), found = Object.keys(counts);
        let score = Math.min(words.length * 6, 24); PRIV.forEach((r) => { if (counts[r.k]) score += r.w + (counts[r.k] - 1) * 3; });
        score = Math.min(score, 100);
        const title = !found.length && !words.length ? "No private details found" : score >= 55 ? "High risk: do not paste this" : score >= 25 ? "Medium risk: clean it first" : "Low risk: check once more";
        show($("k1out"), { title, score, note: score >= 55 ? "Use the cleaned copy, or a local model such as Ollama so nothing leaves your laptop." : "Re-read the cleaned copy before you send it.",
          flags: found.map((k) => [`${k} x${counts[k]}`, "bad"]).concat(words.map((w) => ["word: " + w, "bad"])),
          block: { label: "Cleaned copy, safer to paste", text: out } });
      };
    } },
  { key: "Prompt maker", intro: "Bad answers usually come from short questions. Write what you want in a few words (Hindi or Hinglish is fine) and get a complete prompt to paste into any AI.",
    html: `<div class="kit-grid"><div><label for="k2">What do you want the AI to do?</label>
      <textarea id="k2" rows="5" maxlength="1500" placeholder="Example: site progress report likh do"></textarea>
      <div class="sel"><div><label for="k2w">You are a</label><select id="k2w">${opts(ROLES)}</select></div>
      <div><label for="k2f">Answer format</label><select id="k2f">${opts(FORMATS)}</select></div>
      <div><label for="k2l">Length</label><select id="k2l">${opts(LENGTHS)}</select></div>
      <div><label for="k2g">Language</label><select id="k2g">${opts(LANGS)}</select></div></div>
      <div class="row"><button class="btn" id="k2go" type="button">Make my prompt</button><button class="btn light" id="k2ex" type="button">Try an example</button></div></div>
      <div class="out" id="k2out"><p class="hint">Your improved prompt shows here.</p></div></div>`,
    init() {
      $("k2ex").onclick = () => { $("k2").value = "site progress report likh do"; $("k2w").value = "Site supervisor"; $("k2f").value = "Report"; $("k2l").value = "Medium"; $("k2g").value = "Hinglish"; $("k2go").click(); };
      $("k2go").onclick = () => {
        const task = $("k2").value.trim(); if (!task) return need($("k2out"));
        const who = $("k2w").value, fmt = $("k2f").value, len = $("k2l").value, lang = $("k2g").value;
        const checks = [task.split(/\s+/).length >= 12, /\b(for|because|my|our|so that|about)\b/i.test(task), /\b(audience|manager|client|student|team|sir|boss|exam|interview)\b/i.test(task), /\b(table|bullet|steps?|email|summary|list|report|points?)\b/i.test(task), /\b\d+\s?(words?|lines?|points?|pages?|minutes?)\b/i.test(task)];
        const have = checks.filter(Boolean).length, tips = ["a longer request", "your situation or reason", "who it is for", "the format you want", "a length limit"].filter((_, i) => !checks[i]);
        const prompt = `Act as ${ROLES[who]}.\n\nMy request: ${task}\n\nAbout me: I am a ${who.toLowerCase()}.\nFormat: ${FORMATS[fmt]}\nLength: ${LENGTHS[len]}.\nLanguage: ${LANGS[lang]}\n\nRules:\n- If you need more information, ask me up to 3 short questions first.\n- Do not invent facts, numbers or sources. If you are not sure, say so.\n- State your assumptions clearly.`;
        show($("k2out"), { title: `Your original request: ${have * 20}% clear`, score: have * 20, good: true,
          note: tips.length ? "It was missing: " + tips.join(", ") + ". The prompt below adds these." : "Your request was already clear. The prompt below adds safety rules.",
          block: { label: "Improved prompt, copy it into any AI", text: prompt } });
      };
    } },
  { key: "Scam check", intro: "Got a job offer, KYC message or link that feels odd? Paste it. This looks for common scam signs. It cannot give a final verdict, so always confirm on the official website.",
    html: shell("k3", "Paste the message or offer letter", "Check for scam signs"),
    init() {
      $("k3ex").onclick = () => { $("k3").value = EX_SCAM; $("k3go").click(); };
      $("k3go").onclick = () => {
        const t = $("k3").value.trim(); if (!t) return need($("k3out"));
        const hits = SCAM.filter((r) => r[0].test(t)), score = Math.min(hits.reduce((s, r) => s + r[1], 0), 100);
        show($("k3out"), { title: score >= 60 ? "Very likely a scam" : score >= 30 ? "Suspicious: verify before you act" : hits.length ? "A few warning signs" : "No common scam signs found", score,
          note: "Real companies do not ask for fees or OTPs. Check the company on its official website and call the number listed there, not the one in the message.",
          flags: hits.map((r) => [r[2], "bad"]) });
      };
    } },
  { key: "Resume match", intro: "Many resumes are filtered by keywords before a human reads them. Paste a job description and your resume to see which important words you are missing. Add a word only if it is true for you.",
    html: `<div class="kit-grid"><div><label for="k4j">Job description</label><textarea id="k4j" rows="6" maxlength="8000" placeholder="Paste the job description"></textarea>
      <label for="k4r">Your resume</label><textarea id="k4r" rows="6" maxlength="8000" placeholder="Paste your resume text"></textarea>
      <div class="row"><button class="btn" id="k4go" type="button">Compare</button><button class="btn light" id="k4ex" type="button">Try an example</button></div></div>
      <div class="out" id="k4out"><p class="hint">Matched and missing keywords show here.</p></div></div>`,
    init() {
      $("k4ex").onclick = () => {
        $("k4j").value = "We are hiring a Site Engineer intern. Skills needed: AutoCAD, Primavera, quantity surveying, site supervision, concrete, safety compliance and MS Excel.";
        $("k4r").value = "Civil engineering student. Used AutoCAD for drawings, learned concrete mix design, completed site supervision training and prepared reports in MS Excel.";
        $("k4go").click();
      };
      $("k4go").onclick = () => {
        const jd = tokens($("k4j").value).filter((w) => !STOP.has(w)), res = new Set(tokens($("k4r").value));
        if (jd.length < 5 || !res.size) return show($("k4out"), { title: "Paste both texts first", score: 0 });
        const freq = {}; jd.forEach((w) => { freq[w] = (freq[w] || 0) + 1; });
        const keys = Object.keys(freq).sort((a, b) => freq[b] - freq[a] || b.length - a.length).slice(0, 25);
        const hit = keys.filter((w) => res.has(w)), miss = keys.filter((w) => !res.has(w)), score = Math.round(hit.length / keys.length * 100);
        show($("k4out"), { title: `${score}% keyword match`, score, good: true,
          note: miss.length ? "Missing words are shown in red. Work them in only where they are honestly true for you." : "Great coverage. Now make sure each point is backed by real examples.",
          flags: hit.map((w) => [w, "good"]).concat(miss.slice(0, 15).map((w) => [w, "bad"])) });
      };
    } },
  { key: "Answer check", intro: "AI can sound sure and still be wrong. Paste an answer you got from an AI. The checker bot (it is not AI, and runs in your browser) re-does the sums, checks units, sources and risky words, fills the checklist and tells you what is missing.",
    html: `<div class="kit-grid"><div>
      <label>Checker bot</label><div class="chat" id="k5chat"></div>
      <label for="k5">Paste the AI's answer</label>
      <textarea id="k5" rows="5" maxlength="8000" placeholder="Paste the answer you got from an AI"></textarea>
      <div class="row"><button class="btn" id="k5go" type="button">Check this answer</button><button class="btn light" id="k5ex" type="button">Try an example</button></div>
      <label class="mt">Treat it as</label><div class="chips" id="k5t"></div>
      </div><div class="out" id="k5out"><p class="hint">Your checklist shows here. The bot fills in what it can check, and you tick the rest.</p></div></div>`,
    init() {
      const chat = $("k5chat"), out = $("k5out"), types = Object.keys(ANS);
      let runId = 0, lastText = "", forced = "";
      const toBottom = () => chat.scrollTo({ top: chat.scrollHeight, behavior: "smooth" });
      const bubble = (who, t) => { chat.append(el("div", "msg " + who, t)); toBottom(); };
      const botSay = (t, wait) => new Promise((res) => {
        const dots = el("div", "msg bot typing"); dots.append(el("i"), el("i"), el("i")); chat.append(dots); toBottom();
        setTimeout(() => { if (!dots.isConnected) return res(false); dots.remove(); bubble("bot", t); res(true); }, wait);
      });
      const drawTypes = (cur) => $("k5t").replaceChildren(...types.map((k) => {
        const b = el("button", "chip" + (k === cur ? " active" : ""), k); b.type = "button";
        b.onclick = () => { forced = k; drawTypes(k); if (lastText) analyse(lastText, false); }; return b;
      }));
      function drawList(res) {                          /* right side: checklist with bar */
        const h3 = el("h3"), bar = el("div", "bar"), fill = el("i"), note = el("p", "note"), flags = el("div", "flags"), list = el("div", "checks");
        bar.append(fill); out.replaceChildren(h3, bar, note, flags, list);
        res.items.forEach((it) => {
          if (it.state === "manual") {
            const l = el("label"), i = el("input"), box = el("span"); i.type = "checkbox"; i.addEventListener("change", update);
            box.append(it.label); if (it.note) box.append(el("small", "", it.note)); l.append(i, box); list.append(l);
          } else {
            const d = el("div", "chk " + it.state), box = el("div"); box.append(it.label, el("small", "", it.note));
            d.append(el("span", "ic", it.state === "pass" ? "✓" : "!"), box); list.append(d);
          }
        });
        const bad = res.items.filter((x) => x.state === "flag");
        flags.append(...bad.map((x) => el("span", "flag bad", x.note)));
        function update() {
          const done = res.items.filter((x) => x.state === "pass").length + list.querySelectorAll("input:checked").length, all = res.items.length, pct = Math.round(done / all * 100);
          h3.textContent = `${done} of ${all} checks done`;
          bar.className = "bar " + (100 - pct >= 55 ? "hi" : 100 - pct >= 25 ? "mid" : "lo"); fill.style.width = Math.max(pct, 4) + "%";
          note.textContent = bad.length ? `The bot found ${bad.length} problem(s), shown in red. Fix them before you use this answer.` : done === all ? "Good. A human expert should still sign off on anything important." : "No problems found by the bot. Now tick the boxes you checked yourself.";
        }
        update();
      }
      async function analyse(text, echo) {
        const id = ++runId, res = checkAnswer(text, forced);
        lastText = text; drawTypes(res.type);
        if (echo) { const w = text.split(/\s+/); bubble("me", w.length > 40 ? w.slice(0, 40).join(" ") + " ..." : text); }
        if (!(await botSay(`Got it, ${res.words} words. This looks like a ${res.type.toLowerCase()} answer. Checking now...`, 120)) || id !== runId) return;
        drawList(res);
        const bad = res.items.filter((x) => x.state === "flag"), good = res.items.filter((x) => x.state === "pass").length, todo = res.items.filter((x) => x.state === "manual" || !x.note).length;
        const say = async (t, w) => (await botSay(t, w)) && id === runId;
        if (!(await say(bad.length ? `I found ${bad.length} problem(s) and ${good} check(s) passed. The checklist on the right shows everything.` : `No problems found. ${good} check(s) passed.`, 120))) return;
        if (bad.length && !(await say("What is wrong or missing:\n" + bad.map((x) => "• " + x.note).join("\n"), 120))) return;
        await say(`${todo} check(s) are for you, the unticked boxes. I cannot do those. Tick each one when you have done it.`, 120);
      }
      $("k5go").onclick = () => { const t = $("k5").value.trim(); if (!t) { bubble("bot", "Paste an answer first, then press Check."); return; } if (lastText) forced = "";                    /* a new paste is detected afresh; a picked type only applies to the same text */
        analyse(t, true); };
      $("k5ex").onclick = () => { $("k5").value = EX_ANS; forced = ""; $("k5go").click(); };
      bubble("bot", "Hi! Paste an answer you got from an AI and I will check it. I run in your browser, so nothing is uploaded.");
      drawTypes("");
    } }
];

const kitBox = $("kit");
function openKit(i) {
  document.querySelectorAll("#kitTabs .job").forEach((b, n) => b.classList.toggle("active", n === i));
  kitBox.innerHTML = `<p class="kit-intro">${kits[i].intro}</p>` + kits[i].html;
  kits[i].init();
}
$("kitTabs").innerHTML = kits.map((k, i) => `<button class="job" data-i="${i}">${k.key}</button>`).join("");
$("kitTabs").addEventListener("click", (e) => { const b = e.target.closest(".job"); if (b) openKit(Number(b.dataset.i)); });
openKit(0);

/* =========================================================
   7. Contact: copy email and send form
   ========================================================= */
const EMAIL = "ayushdubey680@gmail.com";
let toastTimer;
function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}

$("copyBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);
  } catch (e) {                               /* fallback for older browsers / local files */
    const box = document.createElement("textarea");
    box.value = EMAIL; document.body.appendChild(box); box.select();
    document.execCommand("copy"); box.remove();
  }
  toast("Email copied");
});

const ENDPOINT = "https://formsubmit.co/ajax/" + EMAIL;
const status = $("formStatus");
const sendBtn = $("sendBtn");
let lastSent = 0;
function setStatus(msg, kind) { status.textContent = msg; status.className = "form-note " + (kind || ""); }

$("form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.target;
  const f = new FormData(form);
  if (f.get("_honey")) return;                         /* hidden field: only bots fill it */

  const name = String(f.get("name")).trim().slice(0, 80);
  const email = String(f.get("email")).trim().slice(0, 120);
  const message = String(f.get("message")).trim().slice(0, 2000);

  if (!name || message.length < 5 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setStatus("Please fill every field and use a valid email.", "err");
    return;
  }
  if (Date.now() - lastSent < 30000) {                 /* simple spam brake */
    setStatus("Please wait a little before sending another message.", "err");
    return;
  }

  sendBtn.disabled = true;
  setStatus("Sending...", "");
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15000);
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ name, email, message, _subject: "OpenTwin message from " + name, _captcha: "false", _template: "table" }),
      signal: ctrl.signal
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && (data.success === true || data.success === "true")) {
      form.reset();
      lastSent = Date.now();
      setStatus("Message sent. Thank you, I will reply soon.", "ok");
      toast("Message sent");
    } else {
      throw new Error("send failed");
    }
  } catch (err) {
    setStatus("Could not send right now. Please email me directly at " + EMAIL, "err");
  } finally {
    clearTimeout(timer);
    sendBtn.disabled = false;
  }
});

/* =========================================================
   8. Scroll progress
   ========================================================= */
window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  $("progress").style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
}, { passive: true });

renderFilters();
renderCards();
