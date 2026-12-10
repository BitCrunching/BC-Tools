const BC_HOME = /^\/(?:(?:cs|de|en-us|es|fr|id|it|ja|ko|nl|pl|pt|ro)\/)?(?:index\.html)?$/;
const BC_SPLASH_CSS = "/shared/anon-prompt.css?v=232";

const TOOL_TILES = [["Convert", "#B84CFF", "convert", "Convert images between JPG, PNG, WEBP, HEIC/HEIF and PDF"], ["Compress", "#3FBFE8", "compress", "Reduce image size while keeping quality"], ["Combine", "#FF6961", "combine", "Merge PDF files into a single document in any order you like"], ["Cleanly", "#7ED321", "cleanly", "Remove GPS location, camera model, editor data in SVGs or any other hidden metadata"], ["Context", "#F6D44A", "context", "Add signatures, shapes and text to your PDF"], ["Congify", "#22D3D0", "gif", "Create your own GIF"], ["Coudio", "#18C98A", "coudio", "Transform video into audio formats (MP3, WAV, OGG, AIFF, AU, CAF, VOC)"], ["Cqualy", "#3FBFE8", "cqualy", "Shape your sound with an equalizer"], ["Codify", "#C81C86", "codify", "Turn a code snippet into a beautiful, styled screenshot"], ["Colorfy", "#FF8A4C", "colorfy", "Find any color's code (HEX, RGB, HSB, and HSL)"], ["Comprio", "#3B6CF6", "comprio", "Shrink a video's file size (MP4, MOV, WebM and more)"], ["Convido", "#B84CFF", "convido", "Convert a video to MP4, WebM, MOV or MKV"]];

function bcScenes(t){
  const SVG_OPEN = '<svg viewBox="VB" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">';
  const sceneA = document.createElement("div");
  sceneA.className = "bc-anon-scene bc-anon-scene-a";
  sceneA.setAttribute("aria-hidden", "true");
  sceneA.innerHTML = SVG_OPEN.replace("VB", "0 0 400 110") +
      '<g><rect x="20" y="28" width="84" height="50" rx="0"/><rect x="27" y="35" width="70" height="36" rx="0" stroke="none" fill="currentColor" opacity=".12"/><path d="M62 78 V90 M42 94 H82"/></g>' +
      '<g><rect x="296" y="22" width="56" height="16" rx="0"/><rect x="296" y="42" width="56" height="16" rx="0"/><rect x="296" y="62" width="56" height="16" rx="0"/><circle cx="306" cy="30" r="1.6" fill="currentColor" stroke="none"/><circle cx="306" cy="50" r="1.6" fill="currentColor" stroke="none"/><circle cx="306" cy="70" r="1.6" fill="currentColor" stroke="none"/></g>' +
      '<g class="bc-anon-t" opacity=".7"><text x="62" y="108" text-anchor="middle">PC</text><text x="324" y="92" text-anchor="middle">' + t("SERVER") + '</text></g>' +
      '<g opacity=".55" stroke-dasharray="4 5"><path d="M118 28 H278"/><path d="M122 92 H282"/></g>' +
      '<g opacity=".55"><path d="M272 22 L280 28 L272 34"/><path d="M128 86 L120 92 L128 98"/></g>' +
      '<g class="bc-anon-a-file bc-anon-a-jpg"><rect x="112" y="40" width="24" height="30" rx="0" fill="#3FBFE8" stroke="none"/><text x="124" y="59" text-anchor="middle" font-size="9" font-weight="700" fill="#1a1a1a" stroke="none">JPG</text></g>' +
      '<g class="bc-anon-a-file bc-anon-a-png"><rect x="112" y="40" width="24" height="30" rx="0" fill="#B84CFF" stroke="none"/><text x="124" y="59" text-anchor="middle" font-size="9" font-weight="700" fill="#fff" stroke="none">PNG</text></g>' +
    '</svg>';

  const sceneB = document.createElement("div");
  sceneB.className = "bc-anon-scene bc-anon-scene-b";
  sceneB.setAttribute("aria-hidden", "true");
  sceneB.innerHTML = SVG_OPEN.replace("VB", "0 0 400 130") +
      '<g class="bc-anon-t" opacity=".7"><text x="200" y="128" text-anchor="middle">' + t("LOCAL PC") + '</text></g>' +
      '<g><rect x="140" y="8" width="120" height="80" rx="0"/><rect class="bc-anon-b-screen" x="148" y="16" width="104" height="64" rx="0" stroke="none" fill="currentColor"/><path d="M200 88 V102 M170 108 H230"/></g>' +
      '<g class="bc-anon-b-barwrap"><rect x="162" y="68" width="76" height="4" rx="0" stroke="none" fill="currentColor" opacity=".25"/><rect class="bc-anon-b-bar" x="162" y="68" width="76" height="4" rx="0" stroke="none" fill="#16a34a"/></g>' +
      '<g class="bc-anon-b-jpg"><rect x="188" y="26" width="24" height="30" rx="0" fill="#3FBFE8" stroke="none"/><text x="200" y="45" text-anchor="middle" font-size="9" font-weight="700" fill="#1a1a1a" stroke="none">JPG</text></g>' +
      '<g class="bc-anon-b-png"><rect x="188" y="26" width="24" height="30" rx="0" fill="#B84CFF" stroke="none"/><text x="200" y="45" text-anchor="middle" font-size="9" font-weight="700" fill="#fff" stroke="none">PNG</text></g>' +
    '</svg>';

  const sceneC = document.createElement("div");
  sceneC.className = "bc-anon-scene bc-anon-scene-c";
  sceneC.setAttribute("aria-hidden", "true");
  sceneC.innerHTML = SVG_OPEN.replace("VB", "0 0 400 130") +
      '<g>' +
      '<rect x="96" y="4" width="208" height="102" rx="0"/><path d="M96 20 H304" stroke-width="2"/><circle cx="108" cy="12" r="1.8" fill="currentColor" stroke="none"/><circle cx="116" cy="12" r="1.8" fill="currentColor" stroke="none"/><circle cx="124" cy="12" r="1.8" fill="currentColor" stroke="none"/>' +
      '<rect x="116" y="32" width="168" height="62" stroke-width="2" stroke-dasharray="5 6" opacity=".6"/>' +
      '<g class="bc-anon-e-file" stroke-width="2.5"><path d="M187 45 H206 L213 52 V81 H187 Z"/><path d="M206 45 V52 H213"/><path d="M193 62 H207 M193 71 H207"/></g>' +
      '<g class="bc-anon-c-ad"><rect x="110" y="26" width="180" height="24" rx="0" fill="#F6D44A" stroke="none"/><text x="122" y="42" font-size="10" font-weight="700" fill="#1a1a1a" stroke="none">' + t("SALE -50%") + '</text><rect x="254" y="31" width="26" height="14" rx="0" fill="#1a1a1a" stroke="none"/><text x="267" y="41" text-anchor="middle" font-size="8" font-weight="700" fill="#F6D44A" stroke="none">AD</text></g>' +
      '<g class="bc-anon-c-cookie"><rect x="110" y="72" width="180" height="28" rx="0" style="fill:#45282f" stroke-width="2"/><circle cx="128" cy="86" r="9" fill="#c98b4b" stroke="none"/><circle cx="125" cy="83" r="1.6" fill="#5b3a1a" stroke="none"/><circle cx="131" cy="85" r="1.6" fill="#5b3a1a" stroke="none"/><circle cx="127" cy="90" r="1.6" fill="#5b3a1a" stroke="none"/><text x="146" y="90" font-size="11" font-weight="700" fill="currentColor" stroke="none">' + t("Cookies") + '</text><rect x="240" y="79" width="40" height="14" rx="0" fill="#16a34a" stroke="none"/></g>' +
      '</g>' +
      '<g class="bc-anon-c-stream" fill="#f97316" stroke="none">' +
        '<circle class="bc-anon-c-dot" cx="98" cy="38" r="3.2" style="--dx:-36px;--dy:15px;--d:0s"/>' +
        '<rect class="bc-anon-c-dot" x="95" y="80" width="6" height="6" rx="1.5" style="--dx:-36px;--dy:-23px;--d:0.2s"/>' +
        '<circle class="bc-anon-c-dot" cx="302" cy="38" r="3.2" style="--dx:36px;--dy:-16px;--d:0.4s"/>' +
        '<rect class="bc-anon-c-dot" x="299" y="79" width="6" height="6" rx="1.5" style="--dx:36px;--dy:8px;--d:0.6s"/>' +
        '<circle class="bc-anon-c-dot" cx="98" cy="60" r="3.2" style="--dx:-36px;--dy:-5px;--d:0.8s"/>' +
        '<circle class="bc-anon-c-dot" cx="302" cy="42" r="3.2" style="--dx:36px;--dy:-20px;--d:1s"/>' +
        '<rect class="bc-anon-c-dot" x="299" y="78" width="6" height="6" rx="1.5" style="--dx:36px;--dy:10px;--d:1.2s"/>' +
        '<circle class="bc-anon-c-dot" cx="98" cy="46" r="3.2" style="--dx:-36px;--dy:9px;--d:1.4s"/>' +
      '</g>' +
      '<g transform="translate(46 55)"><g class="bc-anon-c-villain" style="--d:0s" stroke-linecap="round" stroke-linejoin="round"><rect x="-17" y="-16" width="34" height="25" rx="0" fill="#e11d48" stroke="#e11d48" stroke-width="2.6"/><g fill="#fff" stroke="#fff" stroke-width="1.4"><circle cx="0" cy="-3.5" r="3.6" stroke="none"/><path d="M3.1 -1.7 L5.5 -0.7"/><circle cx="5.5" cy="-0.7" r="1.2" stroke="none"/><path d="M1.3 0.1 L2.3 2.5"/><circle cx="2.3" cy="2.5" r="1.2" stroke="none"/><path d="M-1.3 0.1 L-2.3 2.5"/><circle cx="-2.3" cy="2.5" r="1.2" stroke="none"/><path d="M-3.1 -1.7 L-5.5 -0.7"/><circle cx="-5.5" cy="-0.7" r="1.2" stroke="none"/><path d="M-3.1 -4.3 L-5.5 -5.3"/><circle cx="-5.5" cy="-5.3" r="1.2" stroke="none"/><path d="M-1.3 -6.1 L-2.3 -8.5"/><circle cx="-2.3" cy="-8.5" r="1.2" stroke="none"/><path d="M1.3 -6.1 L2.3 -8.5"/><circle cx="2.3" cy="-8.5" r="1.2" stroke="none"/><path d="M3.1 -4.3 L5.5 -5.3"/><circle cx="5.5" cy="-5.3" r="1.2" stroke="none"/></g><path d="M0 11 V16 M-8 17 H8" fill="none" stroke="#e11d48" stroke-width="2.6"/></g></g>' +
      '<g transform="translate(354 22)"><g class="bc-anon-c-villain" style="--d:0.3s" stroke-linecap="round" stroke-linejoin="round"><rect x="-17" y="-16" width="34" height="25" rx="0" fill="#e11d48" stroke="#e11d48" stroke-width="2.6"/><g fill="#fff" stroke="#fff" stroke-width="1.4"><circle cx="0" cy="-3.5" r="3.6" stroke="none"/><path d="M3.1 -1.7 L5.5 -0.7"/><circle cx="5.5" cy="-0.7" r="1.2" stroke="none"/><path d="M1.3 0.1 L2.3 2.5"/><circle cx="2.3" cy="2.5" r="1.2" stroke="none"/><path d="M-1.3 0.1 L-2.3 2.5"/><circle cx="-2.3" cy="2.5" r="1.2" stroke="none"/><path d="M-3.1 -1.7 L-5.5 -0.7"/><circle cx="-5.5" cy="-0.7" r="1.2" stroke="none"/><path d="M-3.1 -4.3 L-5.5 -5.3"/><circle cx="-5.5" cy="-5.3" r="1.2" stroke="none"/><path d="M-1.3 -6.1 L-2.3 -8.5"/><circle cx="-2.3" cy="-8.5" r="1.2" stroke="none"/><path d="M1.3 -6.1 L2.3 -8.5"/><circle cx="2.3" cy="-8.5" r="1.2" stroke="none"/><path d="M3.1 -4.3 L5.5 -5.3"/><circle cx="5.5" cy="-5.3" r="1.2" stroke="none"/></g><path d="M0 11 V16 M-8 17 H8" fill="none" stroke="#e11d48" stroke-width="2.6"/></g></g>' +
      '<g transform="translate(354 90)"><g class="bc-anon-c-villain" style="--d:0.6s" stroke-linecap="round" stroke-linejoin="round"><rect x="-17" y="-16" width="34" height="25" rx="0" fill="#e11d48" stroke="#e11d48" stroke-width="2.6"/><g fill="#fff" stroke="#fff" stroke-width="1.4"><circle cx="0" cy="-3.5" r="3.6" stroke="none"/><path d="M3.1 -1.7 L5.5 -0.7"/><circle cx="5.5" cy="-0.7" r="1.2" stroke="none"/><path d="M1.3 0.1 L2.3 2.5"/><circle cx="2.3" cy="2.5" r="1.2" stroke="none"/><path d="M-1.3 0.1 L-2.3 2.5"/><circle cx="-2.3" cy="2.5" r="1.2" stroke="none"/><path d="M-3.1 -1.7 L-5.5 -0.7"/><circle cx="-5.5" cy="-0.7" r="1.2" stroke="none"/><path d="M-3.1 -4.3 L-5.5 -5.3"/><circle cx="-5.5" cy="-5.3" r="1.2" stroke="none"/><path d="M-1.3 -6.1 L-2.3 -8.5"/><circle cx="-2.3" cy="-8.5" r="1.2" stroke="none"/><path d="M1.3 -6.1 L2.3 -8.5"/><circle cx="2.3" cy="-8.5" r="1.2" stroke="none"/><path d="M3.1 -4.3 L5.5 -5.3"/><circle cx="5.5" cy="-5.3" r="1.2" stroke="none"/></g><path d="M0 11 V16 M-8 17 H8" fill="none" stroke="#e11d48" stroke-width="2.6"/></g></g>' +
    '</svg>';

  const sceneE = document.createElement("div");
  sceneE.className = "bc-anon-scene bc-anon-scene-e";
  sceneE.setAttribute("aria-hidden", "true");
  sceneE.innerHTML = SVG_OPEN.replace("VB", "0 0 400 130") +
      '<rect x="96" y="4" width="208" height="102"/><path d="M96 20 H304" stroke-width="2"/><g fill="currentColor" stroke="none"><circle cx="108" cy="12" r="1.8"/><circle cx="116" cy="12" r="1.8"/><circle cx="124" cy="12" r="1.8"/></g>' +
      '<rect x="116" y="32" width="168" height="62" stroke-width="2" stroke-dasharray="5 6" opacity=".6"/>' +
      '<g class="bc-anon-e-file" stroke-width="2.5"><path d="M187 45 H206 L213 52 V81 H187 Z"/><path d="M206 45 V52 H213"/><path d="M193 62 H207 M193 71 H207"/></g>' +
      '<g class="bc-anon-t" opacity=".7"><text x="200" y="124" text-anchor="middle">' + t("CLEAN PAGE") + '</text></g>' +
    '</svg>';

  const sceneD = document.createElement("div");
  sceneD.className = "bc-anon-scene bc-anon-scene-d";
  sceneD.setAttribute("aria-hidden", "true");
  sceneD.innerHTML = SVG_OPEN.replace("VB", "0 0 400 90") +
      '<g transform="translate(200 45)"><g class="bc-anon-d-env" style="--ex:-37px;--ey:-4px;--sx:-170px;--sy:-22px;--d:0s" stroke="none"><rect x="-10" y="-7" width="20" height="14" fill="#F6D44A"/><path d="M-10 -7 L0 1 L10 -7" fill="none" stroke="#1a1a1a" stroke-width="1.6" stroke-linejoin="round"/></g></g>' +
      '<g transform="translate(200 45)"><g class="bc-anon-d-env" style="--ex:39px;--ey:6px;--sx:170px;--sy:26px;--d:0.8s" stroke="none"><rect x="-10" y="-7" width="20" height="14" fill="#F6D44A"/><path d="M-10 -7 L0 1 L10 -7" fill="none" stroke="#1a1a1a" stroke-width="1.6" stroke-linejoin="round"/></g></g>' +
      '<g transform="translate(200 45)"><g class="bc-anon-d-env" style="--ex:-41px;--ey:6px;--sx:-150px;--sy:28px;--d:1.6s" stroke="none"><rect x="-10" y="-7" width="20" height="14" fill="#F6D44A"/><path d="M-10 -7 L0 1 L10 -7" fill="none" stroke="#1a1a1a" stroke-width="1.6" stroke-linejoin="round"/></g></g>' +
      '<g transform="translate(200 45)"><g class="bc-anon-d-env" style="--ex:43px;--ey:-7px;--sx:150px;--sy:-26px;--d:2.4s" stroke="none"><rect x="-10" y="-7" width="20" height="14" fill="#F6D44A"/><path d="M-10 -7 L0 1 L10 -7" fill="none" stroke="#1a1a1a" stroke-width="1.6" stroke-linejoin="round"/></g></g>' +
      '<g transform="translate(200 45)"><g class="bc-anon-d-env" style="--ex:-45px;--ey:-11px;--sx:-120px;--sy:-30px;--d:3.2s" stroke="none"><rect x="-10" y="-7" width="20" height="14" fill="#F6D44A"/><path d="M-10 -7 L0 1 L10 -7" fill="none" stroke="#1a1a1a" stroke-width="1.6" stroke-linejoin="round"/></g></g>' +
      '<g transform="translate(200 45)"><g class="bc-anon-d-logo"><image class="bc-anon-d-logo-img" x="-20" y="-20" width="40" height="40"/></g></g>' +
    '</svg><p class="bc-anon-scene-caption"></p>';
  sceneD.querySelector(".bc-anon-scene-caption").textContent = t("Your feedback is crucial to us.");

  const markNo = document.createElement("div");
  markNo.className = "bc-anon-mark bc-anon-mark-no";
  markNo.setAttribute("aria-hidden", "true");
  markNo.innerHTML = '<svg viewBox="0 0 44 44" width="100%" height="100%" fill="none"><rect x="2" y="2" width="40" height="40" stroke="#e11d48" stroke-width="3"/><text class="bc-anon-mark-text" x="22" y="31" text-anchor="middle" font-size="26" font-weight="700" fill="#e11d48">X</text></svg>';
  const markYes = document.createElement("div");
  markYes.className = "bc-anon-mark bc-anon-mark-yes";
  markYes.setAttribute("aria-hidden", "true");
  markYes.innerHTML = '<svg viewBox="0 0 44 44" width="100%" height="100%" fill="none"><rect x="2" y="2" width="40" height="40" stroke="#4ade80" stroke-width="3"/><text class="bc-anon-mark-text" x="22" y="29" text-anchor="middle" font-size="18" font-weight="700" fill="#4ade80">OK</text></svg>';
  return { sceneA, sceneB, sceneC, sceneE, sceneD, markNo, markYes };
}

/* Homepage slideshow above the tool cards. */
(function(){
  if (!BC_HOME.test(location.pathname)) return;
  if (!document.querySelector('link[href^="/shared/anon-prompt.css"]')) {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = BC_SPLASH_CSS;
    document.head.appendChild(css);
  }

  function build(){
    const heading = document.querySelector("#page-mainpage .cards-heading");
    if (!heading) return;
    const t = s => (window.BC_I18N && window.BC_I18N[s]) || s;
    const el = (tag, cls, text) => {
      const node = document.createElement(tag);
      if (cls) node.className = cls;
      if (text) node.textContent = text;
      return node;
    };
    const scenes = bcScenes(t);

    const tools = el("div", "bc-slide-tools");
    tools.setAttribute("aria-hidden", "true");
    TOOL_TILES.forEach(d => {
      const tile = el("span", "bc-slide-tool");
      tile.style.background = d[1];
      const icon = el("span");
      icon.style.webkitMaskImage = icon.style.maskImage = "var(--icon-" + d[2] + ")";
      tile.appendChild(icon);
      tools.appendChild(tile);
    });
    const brand = el("span", "bc-slide-brand");
    const mark = document.querySelector(".site-nav-brand img");
    if (mark) {
      const img = el("img");
      img.src = mark.src;
      img.alt = "";
      img.className = "bc-slide-brand-light";
      brand.appendChild(img);
      /* Dark theme: the same logo with its two colours swapped. */
      const swapped = img.cloneNode();
      swapped.className = "bc-slide-brand-dark";
      try {
        const [head, data] = mark.src.split(",");
        const navy = "rgb(29,36,55)", pale = "rgb(212,219,238)";
        swapped.src = head + "," + btoa(atob(data).replace(/rgb\(29,36,55\)|rgb\(212,219,238\)/g, c => c === navy ? pale : navy));
      } catch (e) { /* logo isn't a base64 data URI: keep it as is */ }
      brand.appendChild(swapped);
    }
    tools.appendChild(brand);
    /* WebKit keeps the values a keyframe had when it started, so the
       animation only starts (or restarts) once the targets are measured. */
    const aim = () => {
      if (!tools.clientWidth) return;
      tools.classList.remove("bc-ready");
      tools.querySelectorAll(".bc-slide-tool").forEach(tile => {
        const dx = tools.clientWidth / 2 - tile.offsetLeft - tile.offsetWidth / 2;
        const dy = tools.clientHeight / 2 - tile.offsetTop - tile.offsetHeight / 2;
        tile.style.setProperty("--spin", dx > 0 ? "-180deg" : "180deg");
        tile.style.setProperty("--dx", dx + "px");
        tile.style.setProperty("--dy", dy + "px");
      });
      void tools.offsetWidth;
      tools.classList.add("bc-ready");
    };
    if (window.ResizeObserver) new ResizeObserver(aim).observe(tools);

    const versus = (bad, good) => {
      const wrap = el("div", "bc-slide-versus");
      const no = el("div"), yes = el("div");
      no.append(bad, scenes.markNo.cloneNode(true));
      yes.append(good, scenes.markYes.cloneNode(true));
      wrap.append(no, yes);
      return wrap;
    };

    const support = el("div", "bc-slide-support");
    const logo = document.querySelector(".site-nav-brand img");
    const logoSlot = scenes.sceneD.querySelector(".bc-anon-d-logo-img");
    if (logo && logoSlot) logoSlot.setAttribute("href", logo.src);
    const join = el("a", "bc-hover-fill help-banner-term-btn bc-slide-join", t("Join us"));
    join.href = "https://discord.gg/vZNN9vwHS7";
    join.target = "_blank";
    join.rel = "noopener";
    join.title = t("Join our Discord");
    support.append(scenes.sceneD);

    const data = [
      [t("Setting a new standard for creators!"), t("Introducing The Creative Hub... All tools you will ever need in one place"), tools, "WELCOME"],
      [t("Your privacy comes first!"), t("Everything is processed locally on your device using its hardware. No server is used."), versus(scenes.sceneA, scenes.sceneB), "PRIVACY"],
      [t("No advertisement & No cookies!"), t("Everybody can use our tools for free while keeping your privacy information safe."), versus(scenes.sceneC, scenes.sceneE), "NO_ADS"],
      [t("Your support is appreciated."), t("Tell us how you enjoy our site. Share your ideas and feedback."), support, "SUPPORT"]
    ];

    const root = el("div", "bc-slides engine-status-card");
    root.setAttribute("role", "region");
    root.setAttribute("aria-roledescription", "carousel");
    root.setAttribute("aria-label", "BC Tools");
    const bar = el("div", "engine-status-header bc-slides-bar");
    const dot = color => {
      const d = el("span", "engine-status-dot engine-status-dot-" + color);
      d.setAttribute("aria-hidden", "true");
      return d;
    };
    const toggle = el("button", "engine-status-dot engine-status-dot-yellow engine-status-dot-toggle");
    toggle.type = "button";
    const path = el("span", "engine-status-title"), count = el("span", "engine-status-title bc-slides-count");
    path.setAttribute("aria-hidden", "true");
    count.setAttribute("aria-hidden", "true");
    bar.append(dot("red"), toggle, dot("green"), path, count);
    let minimized = false;
    const setMinimized = on => {
      minimized = on;
      root.classList.toggle("bc-slides-minimized", on);
      toggle.title = on ? t("Show") : t("Minimize");
      toggle.setAttribute("aria-label", toggle.title);
      toggle.setAttribute("aria-expanded", String(!on));
      schedule();
    };
    const MINIMIZED_KEY = "bc-slides-minimized";
    toggle.addEventListener("click", () => {
      root.classList.add("bc-slides-animate");
      setMinimized(!minimized);
      try { localStorage.setItem(MINIMIZED_KEY, minimized ? "1" : "0"); } catch (e) { /* storage unavailable */ }
    });

    const stage = el("div", "bc-slides-stage");
    const slides = data.map(d => {
      const slide = el("div", "bc-slide");
      const title = el("h2", "bc-slide-title");
      title.setAttribute("aria-label", d[0]);
      title.append(el("span", "bc-slide-typed", d[0]), el("span", "bc-slide-rest"));
      slide.append(title, el("p", "bc-slide-text", d[1]), d[2]);
      stage.appendChild(slide);
      return slide;
    });

    const arrow = (label, text, step) => {
      const b = el("button", "bc-hover-fill help-banner-term-btn bc-slides-arrow", text);
      b.type = "button";
      b.title = label;
      b.setAttribute("aria-label", label);
      b.addEventListener("click", () => show(current + step));
      return b;
    };
    const controls = el("div", "bc-slides-controls");
    controls.append(arrow(t("Previous slide"), "< " + t("prev"), -1), arrow(t("Next slide"), t("next") + " >", 1));
    controls.firstChild.after(join);
    const body = el("div", "bc-slides-body");
    const inner = el("div", "bc-slides-inner");
    inner.append(stage, controls);
    body.appendChild(inner);
    root.append(bar, body);

    let typing = 0;
    function type(i){
      clearInterval(typing);
      slides.forEach((slide, k) => {
        slide.classList.remove("typing");
        slide.querySelector(".bc-slide-typed").textContent = data[k][0];
        slide.querySelector(".bc-slide-rest").textContent = "";
      });
      if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce), (max-width: 768px)").matches) return;
      const slide = slides[i], chars = Array.from(data[i][0]), start = performance.now();
      const step = () => {
        const n = Math.min(chars.length, Math.floor((performance.now() - start) / 35));
        slide.querySelector(".bc-slide-typed").textContent = chars.slice(0, n).join("");
        slide.querySelector(".bc-slide-rest").textContent = chars.slice(n).join("");
        if (n < chars.length) return;
        clearInterval(typing);
        slide.classList.remove("typing");
      };
      slide.classList.add("typing");
      typing = setInterval(step, 35);
      step();
    }

    let current = 0, timer = 0, held = false;
    const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    function schedule(){
      clearTimeout(timer);
      if (!held && !still && !minimized) timer = setTimeout(() => show(current + 1), 6000);
    }
    function show(i){
      current = (i + data.length) % data.length;
      slides.forEach((slide, k) => {
        slide.classList.toggle("active", k === current);
        slide.inert = k !== current;
      });
      path.textContent = "BC-TOOLS_" + data[current][3];
      count.textContent = "[" + (current + 1) + "/" + data.length + "]";
      join.style.visibility = data[current][3] === "SUPPORT" ? "visible" : "hidden";
      type(current);
      schedule();
    }
    const hold = on => { held = on; schedule(); };
    root.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") hold(true); });
    root.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") hold(false); });
    root.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft") show(current - 1);
      else if (e.key === "ArrowRight") show(current + 1);
    });

    heading.before(root);
    show(0);
    let wasMinimized = false;
    try { wasMinimized = localStorage.getItem(MINIMIZED_KEY) === "1"; } catch (e) { /* storage unavailable */ }
    setMinimized(wasMinimized);
    document.addEventListener("bc:intro-open", () => show(0));
  }

  const ready = () => document.querySelector("#page-mainpage .cards-heading");
  if (ready() || document.readyState !== "loading") build();
  else {
    const watch = new MutationObserver(() => {
      if (!ready()) return;
      watch.disconnect();
      build();
    });
    watch.observe(document.documentElement, { childList: true, subtree: true });
    document.addEventListener("DOMContentLoaded", () => watch.disconnect());
  }
})();

/* Smooth open/close for the terminal banners. `set` applies the final state;
   it runs first when opening and last when closing. Instant on phones. */
window.bcFold = function (el, open, set) {
  const still = !el.animate || window.matchMedia("(max-width:768px), (prefers-reduced-motion:reduce)").matches;
  const props = ["height", "minHeight", "paddingTop", "paddingBottom", "marginTop", "borderTopWidth", "borderBottomWidth", "opacity"];
  const snapshot = () => {
    const css = getComputedStyle(el), frame = {};
    props.forEach((p) => { frame[p] = css[p]; });
    frame.height = el.getBoundingClientRect().height + "px";
    frame.boxSizing = "border-box";
    frame.overflow = "hidden";
    return frame;
  };
  const midway = el.bcAnim ? snapshot() : null;
  if (el.bcAnim) { el.bcAnim.cancel(); el.bcAnim = null; }
  if (still) return set();
  const shut = { boxSizing: "border-box", overflow: "hidden" };
  props.forEach((p) => { shut[p] = p === "opacity" ? 0 : "0px"; });
  if (open) set();
  const frames = open ? [midway || shut, snapshot()] : [midway || snapshot(), shut];
  const anim = el.animate(frames, { duration: 400, easing: "cubic-bezier(.45,0,.2,1)", fill: open ? "none" : "forwards" });
  el.bcAnim = anim;
  const done = () => {
    if (el.bcAnim !== anim) return;
    el.bcAnim = null;
    if (!open) { set(); anim.cancel(); }
  };
  anim.onfinish = done;
  setTimeout(done, 1200); // background tabs can delay the finish event
};

/* The header message sits in the middle; when the logo or buttons are in the
   way, it drops just below the header instead. */
window.bcPlaceNavTerminal = function (el) {
  const nav = el.closest(".site-nav") || el.parentElement;
  const brand = nav.querySelector(".site-nav-brand");
  const buttons = nav.querySelector(".nav-right");
  if (!brand || !buttons) return;
  Object.assign(el.style, { top: "", padding: "", background: "", border: "", borderRadius: "" });
  const box = el.getBoundingClientRect();
  if (box.left >= brand.getBoundingClientRect().right + 16 && box.right <= buttons.getBoundingClientRect().left - 16) return;
  Object.assign(el.style, {
    top: "calc(100% + 20px)", padding: "5px 12px", borderRadius: "8px",
    border: "1px solid var(--border-panel, #636363)", background: getComputedStyle(nav).backgroundColor
  });
};

/* Arriving from a tool page by browser Back or the logo link: slide the
   "?" and Back buttons out of the header, as the Back button does. */
(function(){
  if (!BC_HOME.test(location.pathname)) return;
  function play(){
    try {
      if (!sessionStorage.getItem("bc-nav-exit")) return;
      sessionStorage.removeItem("bc-nav-exit");
    } catch (e) { return; }
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce), (max-width: 768px)").matches) return;
    const navRight = document.querySelector(".site-nav .nav-right");
    if (!navRight || !navRight.animate) return;
    const ghost = document.createElement("div");
    ghost.setAttribute("aria-hidden", "true");
    ghost.style.cssText = "display:flex;align-items:center;gap:16px;margin-left:24px;pointer-events:none";
    ghost.innerHTML = '<span class="nav-theme-btn" style="display:flex;align-items:center;justify-content:center;box-sizing:border-box;font-size:16px;font-weight:800">?</span>' +
      '<span class="nav-theme-btn" style="display:flex;align-items:center;justify-content:center;box-sizing:border-box"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"></path><path d="M11 18l-6-6 6-6"></path></svg></span>';
    navRight.appendChild(ghost);
    const nav = navRight.closest(".site-nav");
    const shift = ghost.getBoundingClientRect().width + 24 + parseFloat(getComputedStyle(navRight).columnGap || 0);
    nav.style.overflowX = "clip";
    const animations = [...navRight.children].map(el => el.animate(
      [{ transform: "none", opacity: 1 }, { transform: "translateX(" + shift + "px)", opacity: el === ghost ? 0 : 1 }],
      { duration: 420, delay: 120, easing: "cubic-bezier(.45,0,.2,1)", fill: "forwards" }
    ));
    setTimeout(() => {
      ghost.remove();
      animations.forEach(a => a.cancel());
      nav.style.overflowX = "";
    }, 560);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", play);
  else play();
  window.addEventListener("pageshow", e => { if (e.persisted) play(); });
})();

/* First visit to a homepage: a spinning logo while the page builds
   up piece by piece. Stored as "bc-anon-closed" so
   it plays once. */
(function(){
  if (!BC_HOME.test(location.pathname)) return;
  const SEEN_KEY = "bc-anon-closed";
  try {
    if (localStorage.getItem(SEEN_KEY)) return;
    localStorage.setItem(SEEN_KEY, "1");
  } catch (e) { /* storage unavailable */ }
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce), (max-width: 768px)").matches) return;

  const t = s => (window.BC_I18N && window.BC_I18N[s]) || s;
  const root = document.documentElement;
  const early = document.createElement("style");
  early.textContent =
    "html.bc-load,html.bc-load body{overflow:hidden;overscroll-behavior:none}" +
    "html.bc-load .site-nav{opacity:0;transform:translateY(-100%);transition:opacity .4s ease,transform .45s cubic-bezier(.22,1,.36,1)}" +
    "html.bc-load.bc-load-1 .site-nav{opacity:1;transform:none}" +
    "html.bc-load .nav-right>*{opacity:0;translate:48px 0;transition:opacity .35s ease,translate .4s cubic-bezier(.22,1,.36,1)}" +
    "html.bc-load.bc-load-2 .nav-right>*{opacity:1;translate:0 0}" +
    "html.bc-load .nav-right>:nth-child(2){transition-delay:.07s}html.bc-load .nav-right>:nth-child(3){transition-delay:.14s}html.bc-load .nav-right>:nth-child(4){transition-delay:.21s}html.bc-load .nav-right>:nth-child(n+5){transition-delay:.28s}" +
    "html.bc-load #app-shell>footer,html.bc-load #app-shell>.footer-dashboard,html.bc-load #page-mainpage main>*:not(.cards){opacity:0;transition:opacity .45s ease,translate .45s cubic-bezier(.22,1,.36,1)}" +
    "html.bc-load #page-mainpage main>:is(.cards-heading,.category-filter){translate:0 20px}" +
    "html.bc-load #page-mainpage .cards>.card{opacity:0;translate:0 28px;transition:opacity .4s ease,translate .45s cubic-bezier(.22,1,.36,1)}" +
    "html.bc-load #page-mainpage main>.bc-slides .bc-slides-body{grid-template-rows:0fr;transition:grid-template-rows .7s cubic-bezier(.45,0,.2,1)}" +
    "html.bc-load #page-mainpage main>.bc-slides.bc-open .bc-slides-body{grid-template-rows:1fr}" +
    "html.bc-load #page-mainpage main>.bc-in,html.bc-load #page-mainpage .cards>.card.bc-in{opacity:1;translate:0 0}" +
    "html.bc-load.bc-load-3 #app-shell>footer,html.bc-load.bc-load-3 #app-shell>.footer-dashboard,html.bc-load.bc-load-3 #page-mainpage main>*:not(.cards){opacity:1;translate:0 0}" +
    "html.bc-load.bc-load-3 #page-mainpage main>.bc-slides .bc-slides-body{grid-template-rows:1fr}" +
    ".bc-loader{position:fixed;left:50%;top:50%;translate:-50% -50%;z-index:999;display:flex;align-items:center;justify-content:center;width:64px;height:64px}" +
    ".bc-loader img{width:40px;height:40px;object-fit:contain;animation:bc-loader-spin 1s linear infinite}" +
    ".bc-loader img:not([src]){visibility:hidden}" +
    "@keyframes bc-loader-spin{to{transform:rotate(360deg)}}";
  document.head.appendChild(early);

  root.classList.add("bc-load");
  const loader = document.createElement("div");
  loader.className = "bc-loader";
  loader.setAttribute("role", "status");
  loader.setAttribute("aria-label", t("Loading"));
  const spinner = document.createElement("img");
  spinner.alt = "";
  loader.appendChild(spinner);
  root.appendChild(loader);
  const reveal = selector => {
    const el = document.querySelector("#page-mainpage " + selector);
    if (el) el.classList.add("bc-in");
    return el;
  };
  let rowsDone = 0;
  const revealRows = () => {
    const rows = new Map();
    document.querySelectorAll("#page-mainpage .cards > .card").forEach(card => {
      if (!rows.has(card.offsetTop)) rows.set(card.offsetTop, []);
      rows.get(card.offsetTop).push(card);
    });
    [...rows.values()].forEach((row, i) => setTimeout(() => row.forEach(card => card.classList.add("bc-in")), i * 220));
    rowsDone = rows.size * 220;
  };
  /* [percent, what appears] in order: header, its buttons, the closed
     slideshow, it opens, heading, filter, then the cards row by row. */
  const steps = [
    [8, () => root.classList.add("bc-load-1")],
    [18, () => root.classList.add("bc-load-2")],
    [30, () => reveal(".bc-slides")],
    [42, () => {
      const slides = reveal(".bc-slides");
      if (slides) slides.classList.add("bc-open");
      document.dispatchEvent(new Event("bc:intro-open"));
    }],
    [64, () => reveal(".cards-heading")],
    [74, () => reveal(".category-filter")],
    [84, revealRows]
  ];
  const start = performance.now();
  const tick = () => {
    const elapsed = performance.now() - start;
    const ready = document.readyState !== "loading" || elapsed > 5000;
    const pct = Math.min(ready ? 100 : 25, Math.round(elapsed / 28));
    const logo = !spinner.src && document.querySelector(".site-nav-brand img");
    if (logo) spinner.src = logo.src;
    while (steps.length && pct >= steps[0][0]) steps.shift()[1]();
    if (pct < 100) return;
    clearInterval(timer);
    loader.remove();
    setTimeout(() => {
      root.classList.add("bc-load-3");
      setTimeout(() => {
        root.classList.remove("bc-load", "bc-load-1", "bc-load-2", "bc-load-3");
        document.querySelectorAll(".bc-in, .bc-open").forEach(el => el.classList.remove("bc-in", "bc-open"));
        early.remove();
      }, 600);
    }, Math.max(0, rowsDone - 300));
  };
  const timer = setInterval(tick, 30);
  tick();
})();
