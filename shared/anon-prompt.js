/* First-visit introduction: a full-page walk-through (language, anonymous
   notice, no ads, feedback) that plays once. Finishing it stores
   "bc-anon-closed" so it never returns; the cookie choice is saved as
   "analytics off" so the old cookie banner never takes its place. */
(function(){
  const CONSENT_KEY = "bc-cookie-consent";
  const FOREVER_KEY = "bc-anon-closed";
  const PICKED_KEY = "bc-anon-lang-picked";
  try {
    if (localStorage.getItem(FOREVER_KEY)) return;
  } catch (e) { /* storage unavailable */ }

  let pending = null;
  function goPending(){
    syncWheel();
    if (!pending) return false;
    try { localStorage.setItem("bc-lang", pending.lang); sessionStorage.setItem(PICKED_KEY, "1"); } catch (e) { /* storage unavailable */ }
    location.href = pending.href;
    return true;
  }

  const t = s => (window.BC_I18N && window.BC_I18N[s]) || s;

  const root = document.documentElement;
  const early = document.createElement("style");
  early.textContent = "html.bc-anon-open,html.bc-anon-open body{overflow:hidden;overscroll-behavior:none}html.bc-anon-open body{visibility:hidden}html.bc-anon-open .site-nav-brand,html.bc-anon-open .site-nav-brand *,html.bc-anon-open .bc-report,html.bc-anon-open .bc-report *,html.bc-anon-open .nav-lang-menu,html.bc-anon-open .nav-lang-menu *,html.bc-anon-open .nav-share-menu,html.bc-anon-open .nav-share-menu *{visibility:visible}html.bc-anon-open .site-nav{z-index:1001}.bc-anon{position:fixed;inset:0;z-index:1000}";
  document.head.appendChild(early);
  const css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = "/shared/anon-prompt.css?v=190";
  document.head.appendChild(css);
  root.classList.add("bc-anon-open");
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });

  const box = document.createElement("div");
  box.className = "bc-anon";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-labelledby", "bcAnonTitle");
  box.innerHTML =
    '<div class="bc-anon-band"></div>' +
    '<div class="bc-anon-window"></div>' +
    '<div class="bc-anon-sys">' + t("System Settings") + '</div>' +
    '<div class="bc-anon-row">' +
    '<div class="bc-anon-main">' +
      '<div class="bc-anon-stepno"></div>' +
      '<h2 class="bc-anon-title" id="bcAnonTitle"></h2>' +
      '<p class="bc-anon-text"></p>' +
    '</div>' +
    '<div class="bc-anon-actions">' +
      '<div class="bc-anon-agroup" data-g="2"></div>' +
      '<div class="bc-anon-agroup" data-g="3"></div>' +
      '<div class="bc-anon-agroup" data-g="4">' +
        '<a class="bc-anon-action bc-anon-discord" href="https://discord.gg/vZNN9vwHS7" target="_blank" rel="noopener"><svg class="bc-anon-action-icon bc-anon-action-icon-discord" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/></svg><span></span></a>' +
      '</div>' +
    '</div>' +
    '<button type="button" class="bc-anon-stay bc-hover-fill bc-hover-fill--primary bc-icon-btn"></button>' +
    '</div>';

const TOOL_TILES = [["Convert", "#B84CFF", "convert", "Convert images between JPG, PNG, WEBP, HEIC/HEIF and PDF"], ["Compress", "#3FBFE8", "compress", "Reduce image size while keeping quality"], ["Combine", "#FF6961", "combine", "Merge PDF files into a single document in any order you like"], ["Cleanly", "#7ED321", "cleanly", "Remove GPS location, camera model, editor data in SVGs or any other hidden metadata"], ["Context", "#F6D44A", "context", "Add signatures, shapes and text to your PDF"], ["Congify", "#22D3D0", "gif", "Create your own GIF"], ["Coudio", "#18C98A", "coudio", "Transform video into audio formats (MP3, WAV, OGG, AIFF, AU, CAF, VOC)"], ["Cqualy", "#3FBFE8", "cqualy", "Shape your sound with an equalizer"], ["Codify", "#C81C86", "codify", "Turn a code snippet into a beautiful, styled screenshot"], ["Colorfy", "#FF8A4C", "colorfy", "Find any color's code (HEX, RGB, HSB, and HSL)"], ["Comprio", "#3B6CF6", "comprio", "Shrink a video's file size (MP4, MOV, WebM and more)"], ["Convido", "#B84CFF", "convido", "Convert a video to MP4, WebM, MOV or MKV"]];
  const tiles = document.createElement("div");
  tiles.className = "bc-anon-tiles";
  TOOL_TILES.forEach((d, i) => {
    const tile = document.createElement("span");
    tile.className = "bc-anon-tile";
    tile.style.background = d[1];
    tile.style.setProperty("--id", (0.55 + i * 0.09) + "s");
    tile.style.setProperty("--od", (i * 0.04) + "s");
    const head = document.createElement("span");
    head.className = "bc-anon-tile-head";
    const ic = document.createElement("span");
    ic.className = "bc-anon-tile-icon";
    ic.style.webkitMaskImage = ic.style.maskImage = "var(--icon-" + d[2] + ")";
    const nm = document.createElement("span");
    nm.className = "bc-anon-tile-name";
    nm.textContent = d[0];
    head.append(ic, nm);
    const ds = document.createElement("span");
    ds.className = "bc-anon-tile-desc";
    ds.textContent = t(d[3]);
    tile.append(head, ds);
    tiles.appendChild(tile);
  });
  box.appendChild(tiles);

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
  box.appendChild(sceneA);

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
  box.appendChild(sceneB);

  const sceneC = document.createElement("div");
  sceneC.className = "bc-anon-scene bc-anon-scene-c";
  sceneC.setAttribute("aria-hidden", "true");
  sceneC.innerHTML = SVG_OPEN.replace("VB", "0 0 400 110") +
      '<g>' +
      '<rect x="96" y="4" width="208" height="102" rx="0"/><path d="M96 20 H304" stroke-width="2"/><circle cx="108" cy="12" r="1.8" fill="currentColor" stroke="none"/><circle cx="116" cy="12" r="1.8" fill="currentColor" stroke="none"/><circle cx="124" cy="12" r="1.8" fill="currentColor" stroke="none"/>' +
      '<rect x="116" y="32" width="168" height="62" stroke-width="2" stroke-dasharray="5 6" opacity=".6"/>' +
      '<g stroke-width="2.5"><path d="M187 45 H206 L213 52 V81 H187 Z"/><path d="M206 45 V52 H213"/><path d="M193 62 H207 M193 71 H207"/></g>' +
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
  box.appendChild(sceneC);

  const sceneE = document.createElement("div");
  sceneE.className = "bc-anon-scene bc-anon-scene-e";
  sceneE.setAttribute("aria-hidden", "true");
  sceneE.innerHTML = SVG_OPEN.replace("VB", "0 0 400 130") +
      '<rect x="96" y="4" width="208" height="102"/><path d="M96 20 H304" stroke-width="2"/><g fill="currentColor" stroke="none"><circle cx="108" cy="12" r="1.8"/><circle cx="116" cy="12" r="1.8"/><circle cx="124" cy="12" r="1.8"/></g>' +
      '<rect x="116" y="32" width="168" height="62" stroke-width="2" stroke-dasharray="5 6" opacity=".6"/>' +
      '<g class="bc-anon-e-file" stroke-width="2.5"><path d="M187 45 H206 L213 52 V81 H187 Z"/><path d="M206 45 V52 H213"/><path d="M193 62 H207 M193 71 H207"/></g>' +
      '<g class="bc-anon-t" opacity=".7"><text x="200" y="124" text-anchor="middle">' + t("CLEAN PAGE") + '</text></g>' +
    '</svg>';
  box.appendChild(sceneE);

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
  sceneD.querySelector(".bc-anon-scene-caption").textContent = t("Your feedback is crucial.");
  box.appendChild(sceneD);

  const markNo = document.createElement("div");
  markNo.className = "bc-anon-mark bc-anon-mark-no";
  markNo.setAttribute("aria-hidden", "true");
  markNo.innerHTML = '<svg viewBox="0 0 44 44" width="100%" height="100%" fill="none"><rect x="2" y="2" width="40" height="40" stroke="#e11d48" stroke-width="3"/><text class="bc-anon-mark-text" x="22" y="31" text-anchor="middle" font-size="26" font-weight="700" fill="#e11d48">X</text></svg>';
  const markYes = document.createElement("div");
  markYes.className = "bc-anon-mark bc-anon-mark-yes";
  markYes.setAttribute("aria-hidden", "true");
  markYes.innerHTML = '<svg viewBox="0 0 44 44" width="100%" height="100%" fill="none"><rect x="2" y="2" width="40" height="40" stroke="#4ade80" stroke-width="3"/><text class="bc-anon-mark-text" x="22" y="29" text-anchor="middle" font-size="18" font-weight="700" fill="#4ade80">OK</text></svg>';
  box.append(markNo, markYes);

  const textEl = box.querySelector(".bc-anon-text");
  const stepTexts = [
    "",
    t("Introducing The Creative Hub... All tools you will ever need in one place"),
    t("Everything is processed locally on your device using its hardware. No server is used.\nWe use local memory to save your preferences exactly like light/dark toggle on the right."),
    t("Everybody can use our tools for free while keeping your privacy information safe."),
    t("Tell us how you enjoy our site. Share your ideas and feedback.")
  ];
  function setText(step){ textEl.textContent = stepTexts[step]; }
  const discordLink = box.querySelector(".bc-anon-discord");
  discordLink.title = t("Join our Discord");
  discordLink.querySelector("span").textContent = t("Join us");

  function squareFlag(lang, flags){
    let svg = flags[lang];
    const solid = { ko: "#fff", ja: "#fff", pt: "#009C3B" };
    let box = null;
    if (solid[lang]){
      svg = svg.replace(/^(<svg[^>]*>)/, '$1<rect x="-20" y="-20" width="100" height="80" fill="' + solid[lang] + '"/>');
      box = "0 -10 60 60";
    } else if (lang === "fr" || lang === "it" || lang === "ro"){
      svg = svg.replace(/height="40"/g, 'y="-20" height="80"');
      box = "0 -10 60 60";
    } else if (lang === "cs"){
      svg = svg.replace('<rect width="60" height="20" fill="#fff"/>', '<rect y="-20" width="60" height="40" fill="#fff"/>').replace('<rect y="20" width="60" height="20" fill="#D7141A"/>', '<rect y="20" width="60" height="40" fill="#D7141A"/>');
      box = "0 -10 60 60";
    } else if (lang === "en-us"){
      box = "0 0 40 40";
    }
    if (box) svg = svg.replace(/viewBox="[^"]*"/, 'viewBox="' + box + '"');
    return svg;
  }

  let syncWheel = () => {};
  function addLanguages(){
    const FLAGS = window.BC_FLAGS, NAMES = window.BC_LANG_NAMES;
    if (!FLAGS || !NAMES) return;
    const ORDER = ["en", "en-us", "nl", "de", "es", "fr", "it", "pl", "pt", "ro", "cs", "id", "ja", "ko"];
    const current = document.documentElement.lang || "en";
    const alts = [...document.querySelectorAll('link[rel="alternate"][hreflang]')].filter(l => l.hreflang !== "x-default" && FLAGS[l.hreflang]).sort((a, b) => ORDER.indexOf(a.hreflang) - ORDER.indexOf(b.hreflang));
    if (alts.length < 2) return;
    const grid = document.createElement("div");
    grid.className = "bc-anon-langgrid";
    grid.setAttribute("role", "listbox");
    grid.setAttribute("aria-label", t("Language"));
    let sel = Math.max(0, alts.findIndex(l => l.hreflang === current));
    const items = alts.map((l, i) => {
      const it = document.createElement("button");
      it.type = "button";
      it.className = "bc-anon-lang-opt";
      it.setAttribute("role", "option");
      it.title = NAMES[l.hreflang] || l.hreflang;
      const flag = document.createElement("span");
      flag.className = "bc-anon-lang-flag";
      flag.innerHTML = squareFlag(l.hreflang, FLAGS);
      flag.querySelector("svg").setAttribute("preserveAspectRatio", "xMidYMid slice");
      const label = document.createElement("span");
      label.textContent = NAMES[l.hreflang] || l.hreflang;
      it.append(flag, label);
      it.addEventListener("click", () => { sel = i; sync(); });
      grid.appendChild(it);
      return it;
    });
    function sync(){
      const l = alts[sel];
      items.forEach((it, k) => it.setAttribute("aria-selected", String(k === sel)));
      pending = l.hreflang === current ? null : { lang: l.hreflang, href: new URL(l.href, location.href).pathname + location.search };
    }
    syncWheel = sync;
    box.querySelector(".bc-anon-main").appendChild(grid);
    sync();
    fitTitle();
  }
  document.addEventListener("DOMContentLoaded", () => {
    const src = document.querySelector(".site-nav-brand img");
    const dl = box.querySelector(".bc-anon-d-logo-img");
    if (src && dl) dl.setAttribute("href", src.src);
    addLanguages();
  });
  window.addEventListener("load", () => fitTitle());

  const go = box.querySelector(".bc-anon-stay");
    root.appendChild(box);
  const sysBar = box.querySelector(".bc-anon-sys");
  let winX = 0, winY = 0;
  sysBar.title = t("Drag to move, double-click to reset");
  function setWin(x, y){
    winX = x; winY = y;
    box.style.setProperty("--bc-wx", x + "px");
    box.style.setProperty("--bc-wy", y + "px");
  }
  sysBar.addEventListener("pointerdown", e => {
    if (window.innerWidth <= 768 || e.button) return;
    const r = sysBar.getBoundingClientRect();
    const sx = e.clientX, sy = e.clientY, x0 = winX, y0 = winY;
    sysBar.setPointerCapture(e.pointerId);
    box.classList.add("bc-anon-dragging");
    const move = ev => {
      const nx = Math.min(Math.max(x0 + ev.clientX - sx, x0 - r.left - r.width + 120), x0 + window.innerWidth - r.left - 120);
      const ny = Math.min(Math.max(y0 + ev.clientY - sy, y0 + 88 - r.top), y0 + window.innerHeight - 44 - r.top);
      setWin(nx, ny);
    };
    const up = () => {
      sysBar.removeEventListener("pointermove", move);
      sysBar.removeEventListener("pointerup", up);
      sysBar.removeEventListener("pointercancel", up);
      box.classList.remove("bc-anon-dragging");
    };
    sysBar.addEventListener("pointermove", move);
    sysBar.addEventListener("pointerup", up);
    sysBar.addEventListener("pointercancel", up);
    e.preventDefault();
  });
  sysBar.addEventListener("dblclick", () => setWin(0, 0));
  const stopScroll = e => e.preventDefault();
  box.addEventListener("wheel", stopScroll, { passive: false });
  box.addEventListener("touchmove", stopScroll, { passive: false });


  function finish(){
    window.removeEventListener("resize", fitTitle);
    const oldBanner = document.getElementById("cookieBanner");
    if (oldBanner && !oldBanner.classList.contains("docked")) oldBanner.hidden = true;
    const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    root.classList.remove("bc-anon-open");
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    if (!reduce) {
      root.classList.add("bc-enter");
      setTimeout(() => root.classList.remove("bc-enter"), 4500);
    }
    box.remove();
    early.remove();
  }

  function dismiss(){
    try {
      localStorage.setItem(FOREVER_KEY, "1");
      if (!localStorage.getItem(CONSENT_KEY)) localStorage.setItem(CONSENT_KEY, JSON.stringify({ analytics: false, advertising: false }));
    } catch (e) { /* storage unavailable */ }
    const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || window.innerWidth <= 600) return finish();
    box.classList.add("bc-anon-closed");
    introHdr("report", 0);
    introRest(0);
    setTimeout(finish, 750);
  }

  const title = box.querySelector(".bc-anon-title");
  function fitTitle(){
    const floor = window.innerWidth <= 360 ? 20 : window.innerWidth <= 600 ? 24 : 26;
    title.style.fontSize = "";
    title.style.whiteSpace = "nowrap";
    const avail = title.clientWidth;
    let size = parseFloat(getComputedStyle(title).fontSize);
    while (title.scrollWidth > avail && size > floor){
      size -= 1;
      title.style.fontSize = size + "px";
    }
    if (title.scrollWidth > avail) title.style.whiteSpace = "normal";
  }
  const titles = [t("First select preferred language:"), t("Setting a new standard for creators!"), t("Your privacy comes first!"), t("No advertisement & No cookies!"), t("Your support is appreciated.")];
  let step = 0;
  let sliding = false;
  const STEP_STORE = "bc-anon-step";
  try {
    const saved = parseInt(localStorage.getItem(STEP_STORE), 10);
    if (saved >= 0 && saved <= 4) step = saved;
    if (sessionStorage.getItem(PICKED_KEY) && step < 1) step = 1;
  } catch (e) { /* storage unavailable */ }
  const NAV_SEL = { lang: ".nav-lang-btn", theme: "#navThemeBtn", report: "#navReportBtn", share: "#navShareBtn" };
  const hdrPairs = [];
  const hdrByKey = {};
  function placeClone(nav, clone){
    const r = nav.getBoundingClientRect();
    clone.style.left = r.left + "px";
    clone.style.top = r.top + "px";
    clone.style.width = r.width + "px";
    clone.style.height = r.height + "px";
    return r;
  }
  function placeHdrFlag(){
    hdrPairs.forEach(p => placeClone(p.nav, p.clone));
  }
  function makeClone(nav){
    const clone = nav.cloneNode(true);
    clone.removeAttribute("id");
    clone.querySelectorAll("[id]").forEach(e => e.removeAttribute("id"));
    clone.classList.add("bc-anon-hdr-flag");
    clone.setAttribute("aria-hidden", "true");
    clone.tabIndex = -1;
    hdrPairs.push({ nav, clone });
    clone.addEventListener("click", e => { e.preventDefault(); e.stopPropagation(); nav.click(); });
    box.appendChild(clone);
    return clone;
  }
  const isReduced = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function introHdr(key, delay, instant){
    if (hdrByKey[key] || window.innerWidth <= 600) return;
    const nav = document.querySelector(NAV_SEL[key]);
    if (!nav || !nav.getBoundingClientRect().width) return;
    const clone = hdrByKey[key] = makeClone(nav);
    const r = placeClone(nav, clone);
    if (instant || isReduced()) return;
    slideInRight(clone, delay);
  }
  function slideInRight(el, delay){
    el.style.setProperty("--bc-slide-delay", (delay || 0) + "s");
    el.classList.add("bc-slide-in-right");
  }
  function introRest(delay){
    if (window.innerWidth <= 600) return;
    let n = 0;
    [...document.querySelectorAll(".site-nav button")].forEach(btn => {
      if (btn.classList.contains("site-nav-brand") || hdrPairs.some(p => p.nav === btn)) return;
      if (!btn.getBoundingClientRect().width) return;
      const c = makeClone(btn);
      placeClone(btn, c);
      if (!isReduced()) slideInRight(c, delay + n++ * 0.08);
    });
  }
  window.addEventListener("resize", placeHdrFlag);

  function demoItem(group, key, size, labelText, onClick){
    const nav = document.querySelector(NAV_SEL[key]);
    if (!nav) return;
    const item = document.createElement("div");
    item.className = "bc-anon-action bc-anon-demo";
    const holder = document.createElement("span");
    holder.className = "bc-anon-demo-box";
    holder.style.cssText = "width:" + size + "px;height:" + size + "px;--k:" + (size / 40);
    const c = nav.cloneNode(true);
    c.removeAttribute("id");
    c.querySelectorAll("[id]").forEach(e => e.removeAttribute("id"));
    c.title = labelText;
    c.setAttribute("aria-label", labelText);
    c.addEventListener("click", e => { e.preventDefault(); e.stopPropagation(); onClick(label); });
    holder.appendChild(c);
    const label = document.createElement("span");
    label.className = "bc-anon-demo-label";
    label.textContent = labelText;
    item.append(holder, label);
    const g = box.querySelector('.bc-anon-agroup[data-g="' + group + '"]');
    g.insertBefore(item, g.firstChild);
  }
  function buildDemos(){
    demoItem(2, "theme", 70, t("Light/dark mode"), () => document.querySelector(NAV_SEL.theme).click());
    demoItem(3, "share", 70, t("Spread the word"), label => {
      const url = location.href;
      if (navigator.share) { navigator.share({ title: document.title, url }).catch(() => {}); return; }
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => {
        label.textContent = t("Link copied");
        setTimeout(() => { label.textContent = t("Spread the word"); }, 2000);
      }).catch(() => {});
    });
    demoItem(4, "report", 70, t("Squash a Bug"), () => document.querySelector(NAV_SEL.report).click());
  }
  document.addEventListener("DOMContentLoaded", buildDemos);
  const STEP_KEY = { 1: "lang", 3: "theme", 4: "share" };
  function render(){
    box.dataset.step = step;
    box.querySelector(".bc-anon-stepno").textContent = t("Setup").toUpperCase() + " [" + (step + 1) + "/" + titles.length + "]";
    try { localStorage.setItem(STEP_STORE, step); } catch (e) { /* storage unavailable */ }
    setText(step);
    title.textContent = titles[step];
    fitTitle();
    const goLabel = step === titles.length - 1 ? t("Let's get started") : t("Next slide");
    go.textContent = step === titles.length - 1 ? t("Save") : t("Next");
    go.title = goLabel;
    go.setAttribute("aria-label", goLabel);
    if (STEP_KEY[step]) introHdr(STEP_KEY[step], 0.3);
  }
  render();
  if (step === 0) {
    const boot = document.createElement("div");
    boot.className = "bc-anon-boot";
    boot.textContent = t("Booting up");
    const bootDots = document.createElement("span");
    bootDots.className = "bc-anon-boot-dots";
    bootDots.setAttribute("aria-hidden", "true");
    bootDots.textContent = "...";
    boot.appendChild(bootDots);
    box.appendChild(boot);
    box.classList.add("bc-anon-booting");
    setTimeout(() => { boot.textContent = t("Welcome to BC Tools"); }, 1500);
    setTimeout(() => { boot.remove(); box.classList.remove("bc-anon-booting"); }, 3000);
  }
  const introStart = () => {
    Object.keys(STEP_KEY).forEach(n => {
      const k = STEP_KEY[n];
      if (+n <= step && !hdrByKey[k]) introHdr(k, 0, true);
    });
  };
  document.addEventListener("DOMContentLoaded", () => { introStart(); setTimeout(introStart, 0); });
  window.addEventListener("load", introStart);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitTitle);
  window.addEventListener("resize", fitTitle);
  const back = document.createElement("button");
  back.type = "button";
  back.className = "bc-anon-back";
  back.tabIndex = -1;
  back.title = "Back (dev)";
  back.setAttribute("aria-label", "Back (dev)");
  back.textContent = "\u2190";
  box.appendChild(back);
  back.addEventListener("click", () => {
    if (sliding || step === 0) return;
    step--;
    Object.keys(STEP_KEY).forEach(n => {
      if (+n <= step) return;
      const k = STEP_KEY[n], c = hdrByKey[k];
      if (!c) return;
      c.remove();
      const i = hdrPairs.findIndex(p => p.clone === c);
      if (i >= 0) hdrPairs.splice(i, 1);
      delete hdrByKey[k];
    });
    render();
    syncWheel();
  });
  go.addEventListener("click", () => {
    if (sliding) return;
    if (goPending()) return;
    sliding = true;
    if (step === titles.length - 1) return dismiss();
    const reduce = isReduced();
    box.classList.add("bc-anon-out");
    setTimeout(() => {
      step++;
      render();
      box.classList.remove("bc-anon-out");
      box.classList.add("bc-anon-in");
      setTimeout(() => { box.classList.remove("bc-anon-in"); sliding = false; }, reduce ? 0 : 450);
    }, reduce ? 0 : (step === 1 ? 850 : step === 2 || step === 3 ? 450 : 300));
  });
})();
