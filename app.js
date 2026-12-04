// Loud Nine page logic. You shouldn't need to edit this file: content lives in reviews.js.
(function () {
  const TYPES = {
    album: { name: "Album", color: "--album" },
    track: { name: "Track", color: "--track" },
    live: { name: "Live performance", color: "--live" }
  };
  const COLORS = ["--album", "--track", "--live"];
  const esc = (x) => String(x == null ? "" : x).replace(/[&<>"']/g, (m) => "&#" + m.charCodeAt(0) + ";");

  const reviews = REVIEWS.filter((r) => TYPES[r.type])
    .map((r, i) => ({ ...r, id: i }))
    .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
  const featured = reviews.find((r) => r.featured) || reviews[0];

  if (SAMPLE) {
    const n = document.createElement("div");
    n.className = "note";
    n.textContent = "Preview: these are sample reviews. The real reviews are coming soon.";
    document.body.prepend(n);
  }

  // Generated artwork used when a review has no image
  function sleeve(r) {
    const c = "var(" + TYPES[r.type].color + ")", ink = "#17171a", paper = "#f4f1ea";
    let s = (r.id + 7) * 48271;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    let g = '<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="100" height="100" fill="' + c + '"/>';
    if (r.type === "album") {
      for (let j = 0; j < 5; j++) g += '<circle cx="50" cy="50" r="' + (42 - j * 8) + '" fill="' + (j % 2 ? c : paper) + '" opacity="' + (j % 2 ? 1 : 0.9) + '"/>';
      g += '<circle cx="50" cy="50" r="4" fill="' + ink + '"/>';
    } else if (r.type === "track") {
      for (let j = 0; j < 24; j++) {
        const h = 8 + rnd() * (30 + 30 * Math.sin(j / 3.5));
        g += '<rect x="' + (4 + j * 3.9) + '" y="' + (50 - h / 2) + '" width="2.4" height="' + h + '" rx="1.2" fill="' + paper + '"/>';
      }
    } else {
      g += '<g transform="rotate(-8 50 50)"><rect x="14" y="30" width="72" height="40" rx="3" fill="' + paper + '"/><line x1="64" y1="32" x2="64" y2="68" stroke="' + c + '" stroke-width="1.2" stroke-dasharray="2 2"/><rect x="20" y="38" width="36" height="4" fill="' + ink + '"/><rect x="20" y="46" width="26" height="3" fill="' + ink + '" opacity=".5"/><rect x="20" y="58" width="18" height="6" fill="' + c + '"/><text x="75" y="52" font-size="6" font-family="Fraunces,serif" text-anchor="middle" fill="' + ink + '">No.' + (12 + r.id) + "</text></g>";
    }
    return g + "</svg>";
  }

  function art(r) {
    const pic = r.image
      ? '<img src="' + esc(r.image) + '" alt="' + esc(r.title + " by " + r.artist) + '" loading="lazy">'
      : sleeve(r);
    return '<div class="sleeve">' + pic + "</div>" + (r.image && r.credit ? '<p class="credit">' + esc(r.credit) + "</p>" : "");
  }

  function heading(r) {
    return r.type === "live" ? esc(r.title) : esc(r.artist) + ", <i>" + esc(r.title) + "</i>";
  }

  function extras(r) {
    let h = "";
    if (r.album) h += '<p class="from">From the album <i>' + esc(r.album) + "</i></p>";
    if (r.focus && r.focus.length) h += '<div class="focus">' + r.focus.map((x) => "<span>" + esc(x) + "</span>").join("") + "</div>";
    return h;
  }

  function byline(r) {
    return "By " + esc(r.writer) + (r.genre ? " · " + esc(r.genre) : "");
  }

  function embedFor(url) {
    if (!url) return "";
    let m = String(url).match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?(track|album|playlist|episode)\/([A-Za-z0-9]+)/);
    if (m) {
      const h = m[1] === "track" || m[1] === "episode" ? 152 : 352;
      return '<div class="embed"><iframe src="https://open.spotify.com/embed/' + m[1] + "/" + m[2] + '" height="' + h + '" loading="lazy" allow="encrypted-media" title="Spotify player"></iframe></div>';
    }
    m = String(url).match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{6,})/);
    if (m) {
      return '<div class="embed" style="aspect-ratio:16/9"><iframe src="https://www.youtube-nocookie.com/embed/' + m[1] + '" style="height:100%" loading="lazy" allowfullscreen title="YouTube video"></iframe></div>';
    }
    return '<p><a href="' + esc(url) + '" target="_blank" rel="noopener">Listen</a></p>';
  }

  // Writers
  let writer = null, type = "all";
  const crew = document.getElementById("crew");
  crew.innerHTML = WRITERS.map((n, i) =>
    '<button type="button" class="mem" data-w="' + esc(n) + '" aria-pressed="false"><span class="av" style="background:var(' + COLORS[i % 3] + ')">' + esc(n.charAt(0)) + "</span><span><b>" + esc(n) + "</b><small>" +
    (function (c) { return c === 1 ? "1 review" : c + " reviews"; })(reviews.filter((r) => r.writer === n).length) + "</small></span></button>"
  ).join("");
  crew.addEventListener("click", (e) => {
    const b = e.target.closest(".mem");
    if (!b) return;
    writer = writer === b.dataset.w ? null : b.dataset.w;
    draw();
    document.getElementById("posts").scrollIntoView();
  });

  // Featured
  if (featured) {
    document.getElementById("feat").innerHTML =
      "<div>" + art(featured) + '</div><div><div class="kick"><span class="chip t-' + featured.type + '">' + TYPES[featured.type].name + "</span>Review of the week</div><h3>" + heading(featured) + "</h3>" + extras(featured) +
      '<p class="dek">' + esc(featured.summary) + '</p><div class="by" style="margin-bottom:16px">' + byline(featured) + '</div><button class="more" type="button" data-id="' + featured.id + '">See more</button></div>';
  }

  // List and filters
  const fl = document.getElementById("filters"), list = document.getElementById("list"), status = document.getElementById("status");
  function draw() {
    fl.innerHTML = [["all", "All", ""]].concat(Object.entries(TYPES).map(([k, o]) => [k, o.name, o.color]))
      .map(([k, n, c]) => '<button type="button" data-k="' + k + '" aria-pressed="' + (k === type) + '">' + (c ? '<i style="background:var(' + c + ')"></i>' : "") + n + "</button>").join("");
    crew.querySelectorAll(".mem").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.w === writer)));
    const rows = reviews.filter((r) => (writer || type !== "all" || r !== featured) && (type === "all" || r.type === type) && (!writer || r.writer === writer));
    status.innerHTML = writer ? "Showing reviews by " + esc(writer) + '<button type="button" id="clear">Show everyone</button>' : "";
    list.innerHTML = rows.length
      ? rows.map((r) => '<article class="post" style="--c:var(' + TYPES[r.type].color + ')">' + art(r) + '<span class="chip t-' + r.type + '">' + TYPES[r.type].name + "</span><h4>" + heading(r) + "</h4>" + extras(r) +
          '<p class="by">' + byline(r) + '</p><p class="sum">' + esc(r.summary) + '</p><button class="more" type="button" data-id="' + r.id + '">See more</button></article>').join("")
      : '<p class="empty">No reviews here yet.</p>';
  }
  fl.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) { type = b.dataset.k; draw(); }
  });
  status.addEventListener("click", (e) => {
    if (e.target.id === "clear") { writer = null; draw(); }
  });

  // See more / See less
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".more");
    if (!b) return;
    let box = b.nextElementSibling;
    if (!box || !box.classList.contains("full")) {
      const r = reviews.find((x) => String(x.id) === b.dataset.id);
      box = document.createElement("div");
      box.className = "full";
      box.innerHTML = String(r.review || "").split(/\n\s*\n/).map((p) => "<p>" + esc(p.trim()) + "</p>").join("") + embedFor(r.listen);
      b.after(box);
      b.textContent = "See less";
      return;
    }
    box.hidden = !box.hidden;
    b.textContent = box.hidden ? "See more" : "See less";
  });

  draw();
})();
