// Loud Nine design editor: lets any visitor restyle the page in their own browser.
// Changes are saved only in that visitor's browser. "Copy share link" puts the design in a link
// that anyone can open to see (and keep) the same look. Nothing changes the live site for everyone.
(function () {
  if (typeof DESIGN_EDITOR !== "undefined" && !DESIGN_EDITOR) return;

  const KEY = "loudnine-design-v2";
  const root = document.documentElement;
  const DISPLAY = ["Archivo", "Fraunces", "Playfair Display", "DM Serif Display", "Space Grotesk", "Archivo Black", "Caveat"];
  const BODY_FONTS = ["Inter", "Newsreader", "Source Serif 4", "Work Sans", "IBM Plex Mono"];
  const COLORS = [["bg", "Background"], ["ink", "Text"], ["album", "Album"], ["track", "Track"], ["live", "Live"], ["dot", "Logo dot"]];
  const DEFAULT = {
    colors: { bg: "#1a0f1f", ink: "#fff3e6", album: "#ff8a3d", track: "#ff3d6e", live: "#ffd23f", dot: "#ffd23f" },
    display: "Archivo Black", text: "Work Sans", scale: 1, radius: 24, cols: 3, sleeve: "round",
    order: [], hidden: [], copy: {}
  };
  const PRESETS = [
    ["Sunset (default)", {}],
    ["Wrapped", { colors: { bg: "#0e0d12", ink: "#f6f4ef", album: "#5b5bff", track: "#ff3ea5", live: "#c8ff2e", dot: "#c8ff2e" }, display: "Archivo", text: "Inter", radius: 18, sleeve: "square" }],
    ["Original zine", { colors: { bg: "#fbfaf7", ink: "#17171a", album: "#2f5bea", track: "#f2542d", live: "#13a07d", dot: "#f2542d" }, display: "Fraunces", text: "Newsreader", radius: 10 }],
    ["Riso print", { colors: { bg: "#fff6ee", ink: "#1b1a2e", album: "#3a5bd9", track: "#ff4f7b", live: "#00a88f", dot: "#ff4f7b" }, display: "Archivo Black", text: "Work Sans", radius: 2 }],
    ["Newsprint", { colors: { bg: "#ffffff", ink: "#111111", album: "#111111", track: "#5a5a5a", live: "#8a1c1c", dot: "#8a1c1c" }, display: "Playfair Display", text: "Source Serif 4", radius: 0 }],
    ["Mixtape", { colors: { bg: "#f3ead8", ink: "#2b2118", album: "#1f3d7a", track: "#d9472b", live: "#4f7a3a", dot: "#d9472b" }, display: "Caveat", text: "IBM Plex Mono", radius: 4, sleeve: "round" }]
  ];

  const sections = Array.from(document.querySelectorAll("#sections > [data-section]"));
  sections.forEach((s, i) => { s.dataset.sid = "s" + i; });
  // Every element with data-edit is editable text (the reviews themselves are not)
  const eds = () => Array.from(document.querySelectorAll("[data-edit]"));
  const original = {};
  const remember = () => eds().forEach((el) => { if (!(el.dataset.edit in original)) original[el.dataset.edit] = el.textContent; });
  remember();
  const BAD = ["__proto__", "constructor", "prototype"];

  const clone = (o) => JSON.parse(JSON.stringify(o));
  const hex = (v) => typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v);
  const num = (v, lo, hi, d) => (typeof v === "number" && isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d);

  // Only accept known, safe values (shared links can come from anyone)
  function clean(raw) {
    const d = clone(DEFAULT);
    if (!raw || typeof raw !== "object") return d;
    if (raw.colors) for (const [k] of COLORS) if (hex(raw.colors[k])) d.colors[k] = raw.colors[k];
    if (DISPLAY.includes(raw.display)) d.display = raw.display;
    if (BODY_FONTS.includes(raw.text)) d.text = raw.text;
    d.scale = num(raw.scale, 0.85, 1.25, 1);
    d.radius = num(raw.radius, 0, 28, 10);
    d.cols = [2, 3, 4].includes(raw.cols) ? raw.cols : 3;
    if (["square", "round", "circle"].includes(raw.sleeve)) d.sleeve = raw.sleeve;
    const ids = sections.map((s) => s.dataset.sid);
    if (Array.isArray(raw.order) && raw.order.length === ids.length && ids.every((x) => raw.order.includes(x))) d.order = raw.order.slice();
    if (Array.isArray(raw.hidden)) d.hidden = raw.hidden.filter((x) => ids.includes(x));
    if (raw.copy && typeof raw.copy === "object") for (const k of Object.keys(raw.copy).slice(0, 300)) if (!BAD.includes(k) && k.length <= 100 && typeof raw.copy[k] === "string") d.copy[k] = raw.copy[k].slice(0, 600);
    return d;
  }

  const loaded = new Set(["Archivo", "Archivo Black", "Inter", "Work Sans"]);
  function loadFont(f) {
    if (loaded.has(f)) return;
    loaded.add(f);
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=" + encodeURIComponent(f).replace(/%20/g, "+") + ":wght@400;500;700&display=swap";
    document.head.appendChild(l);
  }

  function lum(h) { const n = parseInt(h.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; }
  function onColor(h) { return lum(h) > 0.36 ? "#0e0d12" : "#ffffff"; }

  function apply(d) {
    for (const [k] of COLORS) root.style.setProperty("--" + k, d.colors[k]);
    root.style.setProperty("--line", "color-mix(in srgb, " + d.colors.ink + " 14%, " + d.colors.bg + ")");
    root.style.setProperty("--mute", "color-mix(in srgb, " + d.colors.ink + " 65%, " + d.colors.bg + ")");
    root.style.setProperty("--card", "color-mix(in srgb, " + d.colors.ink + " 7%, " + d.colors.bg + ")");
    ["album", "track", "live"].forEach((k) => root.style.setProperty("--on-" + k, onColor(d.colors[k])));
    root.style.setProperty("color-scheme", lum(d.colors.bg) < 0.4 ? "dark" : "light");
    loadFont(d.display); loadFont(d.text);
    root.style.setProperty("--display", "'" + d.display + "', system-ui, sans-serif");
    root.style.setProperty("--text", "'" + d.text + "', system-ui, sans-serif");
    root.style.setProperty("--scale", d.scale);
    root.style.setProperty("--radius", d.radius + "px");
    root.style.setProperty("--radius-sm", Math.round(d.radius * 0.5) + "px");
    root.style.setProperty("--cols", d.cols);
    document.body.dataset.sleeve = d.sleeve;
    const main = document.getElementById("sections");
    const order = d.order.length ? d.order : sections.map((s) => s.dataset.sid);
    order.forEach((id) => main.appendChild(sections.find((s) => s.dataset.sid === id)));
    sections.forEach((s) => s.toggleAttribute("data-hidden-section", d.hidden.includes(s.dataset.sid)));
    applyCopy(d);
  }
  function applyCopy(d) {
    const editing = document.body.classList.contains("de-editing");
    eds().forEach((el) => {
      if (editing) el.setAttribute("contenteditable", "plaintext-only");
      const t = Object.prototype.hasOwnProperty.call(d.copy, el.dataset.edit) ? d.copy[el.dataset.edit] : original[el.dataset.edit];
      if (el.textContent !== t && document.activeElement !== el) el.textContent = t;
    });
  }

  function store(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
  function read() { try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { return null; } }

  // Shared link: #design=...
  const saved = read();
  let state = clean(saved);
  let fromLink = false;
  const m = location.hash.match(/^#design=(.+)$/);
  if (m) {
    try {
      state = clean(JSON.parse(decodeURIComponent(escape(atob(m[1].replace(/-/g, "+").replace(/_/g, "/"))))));
      fromLink = true;
      store(state);
    } catch (e) {}
    history.replaceState(null, "", location.pathname + location.search);
  }
  if (saved || fromLink) apply(state); // otherwise keep the page's own styles (including dark mode)

  const history_ = [];
  function change(fn) {
    history_.push(clone(state));
    if (history_.length > 50) history_.shift();
    fn(state);
    state = clean(state);
    apply(state); store(state); render();
  }

  // UI
  const btn = document.createElement("button");
  btn.className = "de-btn";
  btn.type = "button";
  btn.innerHTML = "<span aria-hidden='true'>✎</span> Edit design";
  const panel = document.createElement("aside");
  panel.className = "de-panel";
  panel.hidden = true;
  panel.setAttribute("aria-label", "Design editor");
  document.body.append(btn, panel);

  const opt = (list, v) => list.map((f) => "<option" + (f === v ? " selected" : "") + ">" + f + "</option>").join("");
  const seg = (name, vals, cur) => "<div class='de-seg' data-seg='" + name + "'>" + vals.map(([v, l]) => "<button type='button' data-v='" + v + "' aria-pressed='" + (String(v) === String(cur)) + "'>" + l + "</button>").join("") + "</div>";

  function render() {
    const order = state.order.length ? state.order : sections.map((s) => s.dataset.sid);
    panel.innerHTML =
      "<div class='de-head'><b>Edit design</b><button type='button' class='de-x' data-act='close' aria-label='Close'>×</button></div>" +
      "<div class='de-body'>" +
      (fromLink ? "<p class='de-hint' style='color:#13a07d'>You opened a shared design. It's now saved in your browser.</p>" : "") +
      "<div class='de-sec'><h4>Start from a look</h4><div class='de-presets'>" +
      PRESETS.map(([n, p], i) => { const c = Object.assign({}, DEFAULT.colors, p.colors || {}); return "<button type='button' data-preset='" + i + "'><div class='de-sw'>" + ["bg", "album", "track", "live"].map((k) => "<i style='background:" + c[k] + "'></i>").join("") + "</div>" + n + "</button>"; }).join("") +
      "</div></div>" +
      "<div class='de-sec'><h4>Colors</h4><div class='de-colors'>" +
      COLORS.map(([k, l]) => "<label><input type='color' data-color='" + k + "' value='" + state.colors[k] + "'>" + l + "</label>").join("") +
      "</div></div>" +
      "<div class='de-sec'><h4>Fonts</h4>" +
      "<div class='de-row'><span>Headings</span><select data-font='display'>" + opt(DISPLAY, state.display) + "</select></div>" +
      "<div class='de-row'><span>Body text</span><select data-font='text'>" + opt(BODY_FONTS, state.text) + "</select></div>" +
      "<div class='de-row'><span>Text size</span><input type='range' min='0.85' max='1.25' step='0.05' data-range='scale' value='" + state.scale + "'></div></div>" +
      "<div class='de-sec'><h4>Layout</h4>" +
      "<div class='de-row'><span>Reviews per row</span>" + seg("cols", [[2, "2"], [3, "3"], [4, "4"]], state.cols) + "</div>" +
      "<div class='de-row'><span>Cover shape</span>" + seg("sleeve", [["square", "Square"], ["round", "Rounded"], ["circle", "Circle"]], state.sleeve) + "</div>" +
      "<div class='de-row'><span>Card corners</span><input type='range' min='0' max='28' step='1' data-range='radius' value='" + state.radius + "'></div></div>" +
      "<div class='de-sec'><h4>Sections</h4><ul class='de-list'>" +
      order.map((id, i) => { const s = sections.find((x) => x.dataset.sid === id); return "<li><input type='checkbox' data-show='" + id + "'" + (state.hidden.includes(id) ? "" : " checked") + " aria-label='Show " + s.dataset.section + "'><span>" + s.dataset.section + "</span><button type='button' data-move='" + i + ",-1'" + (i === 0 ? " disabled" : "") + " aria-label='Move up'>↑</button><button type='button' data-move='" + i + ",1'" + (i === order.length - 1 ? " disabled" : "") + " aria-label='Move down'>↓</button></li>"; }).join("") +
      "</ul></div>" +
      "<div class='de-sec'><h4>Text</h4><label class='de-toggle'><input type='checkbox' data-act='edittext'" + (document.body.classList.contains("de-editing") ? " checked" : "") + ">Edit words on the page</label><p class='de-hint'>Turn this on, then click any outlined text to retype it, including menus, headings, Wrapped labels, filter buttons, names, bios and the footer.</p><button type='button' class='de-copy' data-act='copyabout'>Copy text for reviews.js</button><p class='de-hint'>Edits only show in your browser. To make them permanent for everyone, copy this and paste it over the TEXT and ABOUT sections in reviews.js (or send it to whoever updates the site). The reviews themselves are edited in reviews.js.</p><div id='de-about'></div></div>" +
      "</div>" +
      "<div class='de-foot'><button type='button' data-act='undo'" + (history_.length ? "" : " disabled") + ">Undo</button><button type='button' data-act='reset'>Reset to original</button>" +
      "<button type='button' class='de-share' data-act='share'>Copy share link</button><p class='de-msg' id='de-msg' aria-live='polite'></p></div>";
  }

  btn.addEventListener("click", () => { render(); panel.hidden = false; btn.hidden = true; document.body.classList.add("de-open"); });

  panel.addEventListener("click", (e) => {
    const t = e.target.closest("button,[data-act]");
    if (!t) return;
    if (t.dataset.preset != null) {
      const p = PRESETS[+t.dataset.preset][1];
      change((s) => { const keep = { order: s.order, hidden: s.hidden, copy: s.copy }; Object.assign(s, clone(DEFAULT), clone(p), keep); s.colors = Object.assign({}, DEFAULT.colors, p.colors || {}); });
    }
    const sg = t.closest("[data-seg]");
    if (sg && t.dataset.v) change((s) => { s[sg.dataset.seg] = sg.dataset.seg === "cols" ? +t.dataset.v : t.dataset.v; });
    if (t.dataset.move) {
      const [i, dir] = t.dataset.move.split(",").map(Number);
      change((s) => { const o = s.order.length ? s.order : sections.map((x) => x.dataset.sid); const j = i + dir; [o[i], o[j]] = [o[j], o[i]]; s.order = o; });
    }
    const act = t.dataset.act;
    if (act === "close") { panel.hidden = true; btn.hidden = false; document.body.classList.remove("de-open"); document.body.classList.remove("de-editing"); eds().forEach((el) => el.removeAttribute("contenteditable")); }
    if (act === "undo" && history_.length) { state = history_.pop(); apply(state); store(state); render(); }
    if (act === "reset") change((s) => { Object.assign(s, clone(DEFAULT)); });
    if (act === "share") share();
    if (act === "copyabout") copyAbout();
  });

  panel.addEventListener("input", (e) => {
    const t = e.target;
    if (t.dataset.color) { state.colors[t.dataset.color] = t.value; apply(state); }
    if (t.dataset.range) { state[t.dataset.range] = +t.value; apply(state); }
  });
  panel.addEventListener("change", (e) => {
    const t = e.target;
    if (t.dataset.color) change((s) => { s.colors[t.dataset.color] = t.value; });
    if (t.dataset.range) change((s) => { s[t.dataset.range] = +t.value; });
    if (t.dataset.font) change((s) => { s[t.dataset.font] = t.value; });
    if (t.dataset.show) change((s) => { s.hidden = t.checked ? s.hidden.filter((x) => x !== t.dataset.show) : s.hidden.concat(t.dataset.show); });
    if (t.dataset.act === "edittext") {
      document.body.classList.toggle("de-editing", t.checked);
      eds().forEach((el) => (t.checked ? el.setAttribute("contenteditable", "plaintext-only") : el.removeAttribute("contenteditable")));
    }
  });

  // Save text edits as plain text
  const editTarget = (e) => (document.body.classList.contains("de-editing") ? e.target.closest && e.target.closest("[data-edit]") : null);
  let before = null;
  document.addEventListener("focusin", (e) => { if (editTarget(e)) before = clone(state); });
  document.addEventListener("input", (e) => { const el = editTarget(e); if (el) { state.copy[el.dataset.edit] = el.textContent; store(state); } });
  document.addEventListener("focusout", (e) => { if (editTarget(e) && before && JSON.stringify(before.copy) !== JSON.stringify(state.copy)) { history_.push(before); before = null; if (!panel.hidden) render(); } });
  document.addEventListener("keydown", (e) => { const el = editTarget(e); if (el && e.key === "Enter") { e.preventDefault(); el.blur(); } }, true);
  // While editing, clicking a link or button only places the cursor
  document.addEventListener("click", (e) => { if (editTarget(e) && e.target.closest("a,button")) e.preventDefault(); }, true);
  // The page redraws parts of itself (filters); re-apply edits each time
  document.addEventListener("loudnine:render", () => { remember(); applyCopy(state); });

  function aboutCode() {
    const txt = (sel) => { const el = document.querySelector(sel); return el ? el.textContent.trim() : ""; };
    const q = (v) => JSON.stringify(v);
    const paras = Array.from(document.querySelectorAll("#introText [data-edit]")).map((p) => p.textContent.trim());
    const bios = Array.from(document.querySelectorAll("#crew .bio")).map((b) => "    " + q(b.dataset.edit.slice(4)) + ": " + q(b.textContent.trim()));
    return "const ABOUT = {\n" +
      "  tagline: " + q(txt('[data-edit="tagline"]')) + ",\n" +
      "  title: " + q(txt('[data-edit="introTitle"]')) + ",\n" +
      "  text: [\n" + paras.map((p) => "    " + q(p)).join(",\n") + "\n  ],\n" +
      "  writersTitle: " + q(txt('[data-edit="writersTitle"]')) + ",\n" +
      "  bios: {\n" + bios.join(",\n") + "\n  }\n};\n";
  }
  const ABOUT_KEY = /^(tagline|introTitle|writersTitle|introText\d+|bio:.*)$/;
  function textCode() {
    const base = typeof window.TEXT === "object" && window.TEXT ? window.TEXT : (typeof TEXT === "object" && !Array.isArray(TEXT) ? TEXT : {});
    const out = {};
    Object.keys(base).forEach((k) => { if (!ABOUT_KEY.test(k)) out[k] = base[k]; });
    Object.keys(state.copy).forEach((k) => { if (!ABOUT_KEY.test(k) && state.copy[k] !== original[k]) out[k] = state.copy[k].trim(); });
    const keys = Object.keys(out);
    return "const TEXT = {" + (keys.length ? "\n" + keys.map((k) => "  " + JSON.stringify(k) + ": " + JSON.stringify(out[k])).join(",\n") + "\n" : "") + "};\n";
  }
  function copyAbout() {
    const out = document.getElementById("de-about");
    const code = textCode() + "\n" + aboutCode();
    out.innerHTML = "<textarea class='de-out' readonly aria-label='Text for reviews.js'></textarea><p class='de-hint' id='de-about-msg'></p>";
    const ta = out.querySelector("textarea");
    ta.value = code;
    ta.select();
    const msg = document.getElementById("de-about-msg");
    if (navigator.clipboard && location.protocol.startsWith("http")) {
      navigator.clipboard.writeText(code).then(() => { msg.textContent = "Copied. In reviews.js, replace the old TEXT and ABOUT sections with this."; }, () => { msg.textContent = "Select all of the text above and copy it."; });
    } else msg.textContent = "Select all of the text above and copy it.";
  }

  function share() {
    const code = btoa(unescape(encodeURIComponent(JSON.stringify(state)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    const url = location.origin + location.pathname + "#design=" + code;
    const msg = document.getElementById("de-msg");
    const show = () => { msg.innerHTML = "Copy this link:<input readonly>"; const i = msg.querySelector("input"); i.value = url; i.select(); };
    if (navigator.clipboard && location.protocol.startsWith("http")) {
      navigator.clipboard.writeText(url).then(() => { msg.textContent = "Link copied. Anyone who opens it sees this design."; }, show);
    } else show();
  }
})();
