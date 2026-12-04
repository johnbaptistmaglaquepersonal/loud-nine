// Loud Nine page logic. You shouldn't need to edit this file: content lives in reviews.js.
(function () {
  const TYPES = {
    album: { name: "Album", plural: "Albums", color: "--album", on: "--on-album" },
    track: { name: "Track", plural: "Tracks", color: "--track", on: "--on-track" },
    live: { name: "Live performance", plural: "Live shows", color: "--live", on: "--on-live" }
  };
  const ORDER = ["album", "track", "live"];
  const esc = (x) => String(x == null ? "" : x).replace(/[&<>"']/g, (m) => "&#" + m.charCodeAt(0) + ";");
  const plural = (n, one, many) => n + " " + (n === 1 ? one : many);

  const isSpotify = (u) => /^https:\/\/open\.spotify\.com\//.test(String(u || ""));
  const isYouTube = (u) => /^https:\/\/(www\.|m\.|music\.)?(youtube\.com|youtu\.be)\//.test(String(u || ""));
  const reviews = REVIEWS.filter((r) => TYPES[r.type])
    .map((r, i) => ({ ...r, id: i,
      spotify: isSpotify(r.spotify) ? r.spotify : isSpotify(r.listen) ? r.listen : "",
      youtube: isYouTube(r.youtube) ? r.youtube : isYouTube(r.listen) ? r.listen : "" }))
    .sort((a, b) => (!!a.sample - !!b.sample) || String(b.date || "").localeCompare(String(a.date || "")));

  if (typeof SAMPLE !== "undefined" && SAMPLE) {
    const n = document.createElement("div");
    n.className = "note";
    n.textContent = "Reviews marked Sample are placeholders. The rest of the group’s reviews are coming soon.";
    document.body.prepend(n);
  }

  // Permanent wording overrides from TEXT in reviews.js, then tell the design editor
  const OVERRIDES = typeof TEXT !== "undefined" && TEXT ? TEXT : {};
  function textChanged() {
    document.querySelectorAll("[data-edit]").forEach((el) => {
      const t = OVERRIDES[el.dataset.edit];
      if (typeof t === "string" && !el.dataset.fixed) { el.textContent = t; el.dataset.fixed = "1"; }
    });
    document.dispatchEvent(new Event("loudnine:render"));
  }

  // Seeded random so the art stays the same on every visit
  const rng = (seed) => { let s = seed * 48271 + 11; return () => (s = (s * 16807) % 2147483647) / 2147483647; };

  // Hero art: wobbly neon rings around a soundwave
  (function hero() {
    const el = document.getElementById("swirl");
    if (!el) return;
    const cols = ["var(--album)", "var(--track)", "var(--live)"];
    const rnd = rng(3);
    let g = '<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice"><rect width="400" height="400" fill="var(--card)"/><g class="spin">';
    for (let k = 13; k >= 1; k--) {
      const r = k * 16, pts = [];
      for (let a = 0; a <= 72; a++) {
        const t = (a / 72) * Math.PI * 2, w = r + Math.sin(t * 6 + k) * (4 + k * 0.9);
        pts.push((200 + Math.cos(t) * w).toFixed(1) + "," + (200 + Math.sin(t) * w).toFixed(1));
      }
      g += '<polygon points="' + pts.join(" ") + '" fill="' + (k % 4 === 0 ? "var(--card)" : cols[k % 3]) + '"/>';
    }
    g += "</g>";
    for (let j = 0; j < 17; j++) {
      const h = 10 + rnd() * 60 * Math.sin(((j + 1) / 18) * Math.PI);
      g += '<rect x="' + (128 + j * 8.6) + '" y="' + (200 - h / 2) + '" width="5" height="' + h + '" rx="2.5" fill="var(--bg)"/>';
    }
    el.innerHTML = g + "</svg>";
  })();

  // Generated cover art used when a review has no image
  function sleeve(r) {
    const c = "var(" + TYPES[r.type].color + ")", dark = "#0e0d12", light = "#f6f4ef";
    const rnd = rng(r.id + 7);
    let g = '<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="100" height="100" fill="' + c + '"/>';
    if (r.type === "album") {
      for (let k = 6; k >= 1; k--) {
        const rr = k * 8, pts = [];
        for (let a = 0; a <= 48; a++) { const t = (a / 48) * Math.PI * 2, w = rr + Math.sin(t * 5 + r.id + k) * 2.2; pts.push((50 + Math.cos(t) * w).toFixed(1) + "," + (50 + Math.sin(t) * w).toFixed(1)); }
        g += '<polygon points="' + pts.join(" ") + '" fill="' + (k % 2 ? dark : c) + '"/>';
      }
      g += '<circle cx="50" cy="50" r="4" fill="' + light + '"/>';
    } else if (r.type === "track") {
      for (let j = 0; j < 22; j++) {
        const h = 6 + rnd() * (26 + 30 * Math.sin((j / 21) * Math.PI));
        g += '<rect x="' + (6 + j * 4.1) + '" y="' + (50 - h / 2) + '" width="2.6" height="' + h + '" rx="1.3" fill="' + dark + '"/>';
      }
    } else {
      g += '<g transform="rotate(-8 50 50)"><rect x="14" y="30" width="72" height="40" rx="4" fill="' + dark + '"/><line x1="64" y1="33" x2="64" y2="67" stroke="' + c + '" stroke-width="1.2" stroke-dasharray="2 2"/><rect x="20" y="38" width="36" height="4" rx="2" fill="' + c + '"/><rect x="20" y="46" width="26" height="3" rx="1.5" fill="' + light + '" opacity=".6"/><rect x="20" y="58" width="18" height="6" rx="3" fill="' + c + '"/><text x="75" y="52" font-size="6" font-weight="800" font-family="Archivo,sans-serif" text-anchor="middle" fill="' + light + '">No.' + (12 + r.id) + "</text></g>";
    }
    return g + "</svg>";
  }

  function art(r, noCredit) {
    const pic = r.image
      ? '<img src="' + esc(r.image) + '" alt="' + esc(r.title + " by " + r.artist) + '" loading="lazy">'
      : sleeve(r);
    return '<div class="sleeve">' + pic + "</div>" + (r.image && r.credit && !noCredit ? '<p class="credit">' + esc(r.credit) + "</p>" : "");
  }
  const tags = (r) => '<div class="tags"><span class="chip t-' + r.type + '">' + TYPES[r.type].name + "</span>" + (r.sample ? '<span class="chip t-sample">Sample</span>' : "") + "</div>";
  const headline = (r) => (r.headline ? '<p class="hl">' + esc(r.headline) + "</p>" : "");
  const heading = (r) => (r.type === "live" ? esc(r.title) : esc(r.artist) + " <i>· " + esc(r.title) + "</i>");
  function extras(r) {
    let h = "";
    if (r.album) h += '<p class="from">From the album <i>' + esc(r.album) + "</i></p>";
    if (r.focus && r.focus.length) h += '<div class="focus">' + r.focus.map((x) => "<span>" + esc(x) + "</span>").join("") + "</div>";
    return h;
  }
  const byline = (r) => "By " + esc(r.writer) + (r.genre ? " · " + esc(r.genre) : "");

  // References: turn any web address into a link
  function refs(r) {
    const notes = Array.isArray(r.footnotes) ? r.footnotes.filter((x) => String(x).trim()) : [];
    const foot = notes.length ? '<div class="refs foot"><h5>Footnotes</h5><ol>' + notes.map((s, i) => '<li id="fn' + (i + 1) + '">' + esc(s).replace(/(https?:\/\/[^\s<]+[^\s<.,;)])/g, '<a href="$1" target="_blank" rel="noopener">$1</a>') + "</li>").join("") + "</ol></div>" : "";
    const list = Array.isArray(r.sources) ? r.sources.filter((x) => String(x).trim()) : [];
    if (!list.length && foot) return foot;
    const items = list.map((s) => "<li>" + esc(s).replace(/(https?:\/\/[^\s<]+[^\s<.,;)])/g, '<a href="$1" target="_blank" rel="noopener">$1</a>') + "</li>").join("");
    return foot + '<div class="refs"><h5>References</h5>' + (items ? "<ol>" + items + "</ol>" : '<p class="none">No sources listed yet.</p>') + "</div>";
  }

  function embedFor(url) {
    if (!url) return "";
    let m = String(url).match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?(track|album|playlist|episode)\/([A-Za-z0-9]+)/);
    if (m) {
      const h = m[1] === "track" || m[1] === "episode" ? 152 : 352;
      return '<div class="embed"><iframe src="https://open.spotify.com/embed/' + m[1] + "/" + m[2] + '" height="' + h + '" loading="lazy" allow="encrypted-media" title="Spotify player"></iframe></div>';
    }
    m = String(url).match(/youtube\.com\/playlist\?(?:.*&)?list=([A-Za-z0-9_-]+)/);
    if (m) return '<div class="embed" style="aspect-ratio:16/9"><iframe src="https://www.youtube-nocookie.com/embed/videoseries?list=' + m[1] + '" style="height:100%" loading="lazy" allowfullscreen title="YouTube playlist"></iframe></div>';
    m = String(url).match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{6,})/);
    if (m) return '<div class="embed" style="aspect-ratio:16/9"><iframe src="https://www.youtube-nocookie.com/embed/' + m[1] + '" style="height:100%" loading="lazy" allowfullscreen title="YouTube video"></iframe></div>';
    return '<p><a href="' + esc(url) + '" target="_blank" rel="noopener">Listen</a></p>';
  }

  const SPOTIFY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor" opacity=".18"/><path d="M6.5 9.2c3.6-1.1 7.7-.8 11 1M7.2 12.4c3-.9 6.3-.6 9.1.9M7.9 15.4c2.4-.6 4.8-.4 7 .7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  const YOUTUBE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor" opacity=".18"/><path d="M10 9l5 3-5 3z" fill="currentColor"/></svg>';
  function listenButtons(r, first) {
    if (!r.spotify && !r.youtube && !first) return "";
    return '<div class="listen">' + (first || "") +
      (r.spotify ? '<a class="lbtn spotify" href="' + esc(r.spotify) + '" target="_blank" rel="noopener" aria-label="Listen on Spotify: ' + esc(r.title) + '">' + SPOTIFY_ICON + "Spotify</a>" : "") +
      (r.youtube ? '<a class="lbtn youtube" href="' + esc(r.youtube) + '" target="_blank" rel="noopener" aria-label="Watch on YouTube: ' + esc(r.title) + '">' + YOUTUBE_ICON + "YouTube</a>" : "") +
      "</div>";
  }

  // Group 2 Wrapped: stats worked out from the reviews
  (function recap() {
    const el = document.getElementById("recap");
    if (!el) return;
    const count = (k) => reviews.filter((r) => r.type === k).length;
    const artists = new Set(reviews.filter((r) => r.artist && r.artist !== "Various").map((r) => r.artist.toLowerCase())).size;
    const g = {};
    reviews.forEach((r) => { if (r.genre) g[r.genre] = (g[r.genre] || 0) + 1; });
    const genres = Object.keys(g).length;
    const top = Object.entries(g).sort((a, b) => b[1] - a[1])[0];
    const words = reviews.reduce((n, r) => n + String(r.review || "").split(/\s+/).filter(Boolean).length, 0);
    const max = Math.max(1, ...ORDER.map(count));
    const ring = '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" stroke-width="8"/><circle cx="50" cy="50" r="26" fill="none" stroke="currentColor" stroke-width="8"/><circle cx="50" cy="50" r="8" fill="currentColor"/></svg>';
    el.innerHTML =
      '<div class="stat s-album">' + ring + '<span class="k" data-edit="stat:reviews">Reviews written</span><span class="v">' + reviews.length + '</span><span class="sub">by ' + plural(WRITERS.length, "writer", "writers") + "</span></div>" +
      '<div class="stat s-ink wide"><span class="k" data-edit="stat:types">What we reviewed</span><div class="bars">' +
      ORDER.map((k) => '<div><span data-edit="bar:' + k + '">' + TYPES[k].plural + '</span><i style="width:' + Math.max(4, (count(k) / max) * 100) + "%;background:var(" + TYPES[k].color + ')"></i><b>' + count(k) + "</b></div>").join("") +
      "</div><span></span></div>" +
      '<div class="stat s-track">' + ring + '<span class="k" data-edit="stat:artists">Artists covered</span><span class="v">' + artists + '</span><span class="sub" data-edit="stat:artistsSub">different artists and bands</span></div>' +
      '<div class="stat s-live wide">' + ring + (top && top[1] > 1 ? '<span class="k" data-edit="stat:topGenre">Our most-reviewed genre</span><span class="v small">' + esc(top[0]) + '</span><span class="sub">' + plural(top[1], "review", "reviews") + "</span>" : '<span class="k" data-edit="stat:genres">Genres we covered</span><span class="v">' + genres + '</span><span class="sub" data-edit="stat:genresSub">no two reviews in the same genre</span>') + "</div>" +
      '<div class="stat s-ink wide"><span class="k" data-edit="stat:words">Words we wrote about music</span><span class="v">' + words.toLocaleString() + '</span><span class="sub">about ' + plural(Math.max(1, Math.round(words / 200)), "minute", "minutes") + " of reading</span></div>";
  })();

  // About us (text comes from ABOUT in reviews.js)
  const about = typeof ABOUT !== "undefined" && ABOUT ? ABOUT : {};
  const setText = (sel, t) => { const el = document.querySelector(sel); if (el && t != null) el.textContent = t; };
  setText('[data-edit="tagline"]', about.tagline || "");
  setText('[data-edit="introTitle"]', about.title || "About us");
  setText('[data-edit="writersTitle"]', about.writersTitle || "The writers");
  const introBox = document.getElementById("introText");
  if (introBox) {
    introBox.innerHTML = (Array.isArray(about.text) ? about.text : []).map((_, i) => '<p data-edit="introText' + i + '"></p>').join("");
    introBox.querySelectorAll("p").forEach((p, i) => { p.textContent = about.text[i]; });
  }
  const bios = about.bios || {};

  // Writers
  let writer = null, type = "all";
  const crew = document.getElementById("crew");
  const avColors = ["album", "track", "live"];
  crew.innerHTML = WRITERS.map((n, i) => {
    const k = avColors[i % 3], c = reviews.filter((r) => r.writer === n).length;
    return '<div class="mem" role="button" tabindex="0" data-w="' + esc(n) + '" aria-pressed="false"><span class="av t-' + k + '">' + esc(n.charAt(0)) + "</span><span><b data-edit=\"name:" + esc(n) + "\">" + esc(n) +
      '</b><span class="bio" data-edit="bio:' + esc(n) + '"></span><small>' + plural(c, "review", "reviews") + "</small></span></div>";
  }).join("");
  crew.querySelectorAll(".bio").forEach((el) => { el.textContent = bios[el.dataset.edit.slice(4)] || ""; });
  function pickWriter(b) {
    writer = writer === b.dataset.w ? null : b.dataset.w;
    draw();
    document.getElementById("posts").scrollIntoView();
  }
  crew.addEventListener("click", (e) => {
    if (document.body.classList.contains("de-editing")) return; // typing a bio, not filtering
    const b = e.target.closest(".mem");
    if (b) pickWriter(b);
  });
  crew.addEventListener("keydown", (e) => {
    if (document.body.classList.contains("de-editing") || (e.key !== "Enter" && e.key !== " ")) return;
    const b = e.target.closest(".mem");
    if (b && e.target === b) { e.preventDefault(); pickWriter(b); }
  });

  // List and filters
  const fl = document.getElementById("filters"), list = document.getElementById("list"), status = document.getElementById("status");
  function draw() {
    fl.innerHTML = [["all", "All", ""]].concat(ORDER.map((k) => [k, TYPES[k].name, TYPES[k].color]))
      .map(([k, n, c]) => '<button type="button" data-k="' + k + '" aria-pressed="' + (k === type) + '">' + (c ? '<i style="background:var(' + c + ')"></i>' : "") + '<span data-edit="filter:' + k + '">' + n + "</span></button>").join("");
    crew.querySelectorAll(".mem").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.w === writer)));
    const rows = reviews.filter((r) => (type === "all" || r.type === type) && (!writer || r.writer === writer));
    status.innerHTML = writer ? "Showing reviews by " + esc(writer) + '<button type="button" id="clear">Show everyone</button>' : "";
    list.innerHTML = rows.length
      ? rows.map((r) => '<article class="post" style="--c:var(' + TYPES[r.type].color + ");--on-c:var(" + TYPES[r.type].on + ')">' + art(r) + tags(r) + "<h4>" + heading(r) + "</h4>" + headline(r) + extras(r) +
          '<p class="by">' + byline(r) + '</p><p class="sum">' + esc(r.summary) + "</p>" + listenButtons(r, '<button class="more" type="button" data-id="' + r.id + '" aria-haspopup="dialog">See more</button>') + "</article>").join("")
      : '<p class="empty">No reviews here yet.</p>';
    textChanged();
  }
  fl.addEventListener("click", (e) => {
    if (document.body.classList.contains("de-editing")) { e.preventDefault(); return; }
    const b = e.target.closest("button");
    if (b) { type = b.dataset.k; draw(); }
  });
  status.addEventListener("click", (e) => {
    if (e.target.id === "clear") { writer = null; draw(); }
  });

  // Welcome pop-up with how to get around (WELCOME in reviews.js)
  if (typeof WELCOME !== "undefined" && WELCOME && !location.hash.startsWith("#design=")) {
    const wd = document.createElement("dialog");
    wd.className = "modal welcome";
    wd.setAttribute("aria-labelledby", "w-title");
    wd.innerHTML = '<div class="m-inner"><button type="button" class="m-close" aria-label="Close">×</button>' +
      '<p class="w-kicker">' + esc(document.title.split("·")[0].trim()) + '</p><h2 id="w-title">' + esc(WELCOME.title) + "</h2>" +
      '<p class="w-intro">' + esc(WELCOME.intro) + "</p>" +
      '<ol class="w-steps">' + (WELCOME.steps || []).map((s, i) => '<li style="--c:var(--' + ["album", "track", "live", "album"][i % 4] + ");--on-c:var(--on-" + ["album", "track", "live", "album"][i % 4] + ')"><span class="w-n">' + (i + 1) + "</span><div><h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + "</p></div></li>").join("") + "</ol>" +
      '<div class="w-actions"><button type="button" class="more w-go" data-to="">' + esc(WELCOME.closeButton || "Start exploring") + '</button><button type="button" class="lbtn w-go" data-to="about-link">' + esc(WELCOME.aboutButton || "Go to About us") + "</button></div></div>";
    document.body.appendChild(wd);
    const shut = (to) => { wd.close(); if (to === "about-link") document.getElementById("about").scrollIntoView({ behavior: "smooth" }); };
    wd.addEventListener("click", (e) => {
      if (e.target === wd || e.target.closest(".m-close")) return shut();
      const b = e.target.closest(".w-go"); if (b) shut(b.dataset.to);
    });
    // When closed, the guide tucks into a small tab on the left edge that reopens it
    const tab = document.createElement("button");
    tab.type = "button";
    tab.className = "w-tab";
    tab.setAttribute("aria-label", "Open the guide");
    tab.innerHTML = '<span aria-hidden="true">?</span>' + esc(WELCOME.tabLabel || "Guide");
    document.body.appendChild(tab);
    const openGuide = () => {
      if (typeof wd.showModal !== "function") return;
      wd.showModal(); document.body.classList.add("m-open"); tab.classList.remove("show");
      wd.querySelector(".w-go").focus({ preventScroll: true });
      wd.querySelector(".m-inner").scrollTop = 0;
    };
    tab.addEventListener("click", openGuide);
    wd.addEventListener("close", () => { document.body.classList.remove("m-open"); tab.classList.add("show"); });
    openGuide();
  }

  // See more: a pop-up with the full review, players, listen buttons and References
  const modal = document.createElement("dialog");
  modal.className = "modal";
  modal.setAttribute("aria-label", "Full review");
  document.body.appendChild(modal);
  let opener = null;
  // A paragraph like [image: images/photo.jpg | Caption] becomes a figure inside the review
  function para(p) {
    const m = p.trim().match(/^\[image:\s*([^|\]]+?)\s*(?:\|\s*([^\]]*?)\s*)?\]$/);
    if (m) return '<figure class="m-fig"><img src="' + esc(m[1]) + '" alt="' + esc(m[2] || "") + '" loading="lazy">' + (m[2] ? "<figcaption>" + esc(m[2]) + "</figcaption>" : "") + "</figure>";
    const sup = (h) => h.replace(/\[\^(\d+)\]/g, '<sup class="fn"><a href="#fn$1">$1</a></sup>');
    if (/^###\s/.test(p.trim())) return '<h4 class="m-sub">' + sup(esc(p.trim().slice(4))) + "</h4>";
    return "<p>" + sup(esc(p.trim())) + "</p>";
  }
  function openReview(r, from) {
    opener = from || null;
    modal.style.setProperty("--c", "var(" + TYPES[r.type].color + ")");
    modal.innerHTML =
      '<div class="m-inner"><button type="button" class="m-close" aria-label="Close">×</button>' +
      '<div class="m-head"><div class="m-art">' + art(r, true) + '</div><div>' + tags(r) +
      "<h3>" + heading(r) + "</h3>" + headline(r) + extras(r) + '<p class="by">' + byline(r) + "</p>" + listenButtons(r) + "</div></div>" +
      '<div class="m-body">' + String(r.review || "").split(/\n\s*\n/).map(para).join("") +
      embedFor(r.spotify) + embedFor(r.youtube) + refs(r) + "</div></div>";
    if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
    document.body.classList.add("m-open");
    modal.querySelector(".m-close").focus();
  }
  function closeReview() {
    if (modal.open) { if (typeof modal.close === "function") modal.close(); else modal.removeAttribute("open"); }
  }
  modal.addEventListener("close", () => { document.body.classList.remove("m-open"); modal.innerHTML = ""; if (opener) opener.focus(); });
  modal.addEventListener("click", (e) => { if (e.target === modal || e.target.closest(".m-close")) closeReview(); });
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".more");
    if (!b || document.body.classList.contains("de-editing")) return;
    const r = reviews.find((x) => String(x.id) === b.dataset.id);
    if (r) openReview(r, b);
  });

  draw();
})();
