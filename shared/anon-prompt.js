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
    if (!pending) return false;
    try { localStorage.setItem("bc-lang", pending.lang); sessionStorage.setItem(PICKED_KEY, "1"); } catch (e) { /* storage unavailable */ }
    location.href = pending.href;
    return true;
  }

  const t = s => (window.BC_I18N && window.BC_I18N[s]) || s;

  const root = document.documentElement;
  const early = document.createElement("style");
  early.textContent = "html.bc-anon-open,html.bc-anon-open body{overflow:hidden;overscroll-behavior:none}html.bc-anon-open body{visibility:hidden}html.bc-anon-open .bc-report,html.bc-anon-open .bc-report *,html.bc-anon-open .nav-lang-menu,html.bc-anon-open .nav-lang-menu *,html.bc-anon-open .nav-share-menu,html.bc-anon-open .nav-share-menu *{visibility:visible}html.bc-anon-open .site-nav{z-index:1001}.bc-anon{position:fixed;inset:0;z-index:1000;background:#202124}html[data-theme=light] .bc-anon{background:#fff}";
  document.head.appendChild(early);
  const css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = "/shared/anon-prompt.css?v=85";
  document.head.appendChild(css);
  root.classList.add("bc-anon-open");
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });

  const box = document.createElement("div");
  box.className = "bc-anon";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-labelledby", "bcAnonTitle");
  box.innerHTML =
    '<div class="bc-anon-welcome"><div class="bc-anon-welcome-inner"><span class="bc-anon-welcome-text"></span><img class="bc-anon-logo" alt="" hidden><span class="bc-anon-welcome-brand">BC Tools</span></div></div>' +
    '<div class="bc-anon-row">' +
    '<div class="bc-anon-main">' +
      '<h2 class="bc-anon-title" id="bcAnonTitle"></h2>' +
      '<p class="bc-anon-text"></p>' +
    '</div>' +
    '<div class="bc-anon-actions">' +
      '<div class="bc-anon-agroup" data-g="1"></div>' +
      '<div class="bc-anon-agroup" data-g="2"></div>' +
      '<div class="bc-anon-agroup" data-g="3">' +
        '<a class="bc-anon-action bc-anon-discord" href="https://discord.gg/vZNN9vwHS7" target="_blank" rel="noopener"><svg class="bc-anon-action-icon bc-anon-action-icon-discord" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/></svg><span></span></a>' +
      '</div>' +
    '</div>' +
    '<button type="button" class="bc-anon-stay bc-hover-fill bc-hover-fill--primary bc-icon-btn"></button>' +
    '</div>';

  const textEl = box.querySelector(".bc-anon-text");
  const stepTexts = [
    "",
    t("Your data are processed solely on your device. No server used and maximum safety guaranteed."),
    t("Everybody can use our tools for FREE while keeping your privacy information safe."),
    t("Help us improve by reporting bugs, ideas or feedback.")
  ];
  function setText(step){ textEl.textContent = stepTexts[step]; }
  const discordLink = box.querySelector(".bc-anon-discord");
  discordLink.title = t("Join our Discord");
  discordLink.querySelector("span").textContent = t("Join our Discord");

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

  function addLanguages(){
    const FLAGS = window.BC_FLAGS, NAMES = window.BC_LANG_NAMES;
    if (!FLAGS || !NAMES) return;
    const ORDER = ["en", "en-us", "nl", "de", "es", "fr", "it", "pl", "pt", "ro", "cs", "id", "ja", "ko"];
    const current = document.documentElement.lang || "en";
    const alts = [...document.querySelectorAll('link[rel="alternate"][hreflang]')].filter(l => l.hreflang !== "x-default" && FLAGS[l.hreflang]).sort((a, b) => ORDER.indexOf(a.hreflang) - ORDER.indexOf(b.hreflang));
    if (alts.length < 2) return;
    const row = document.createElement("div");
    row.className = "bc-anon-langs";
    const label = l => FLAGS[l] + "<span>" + (NAMES[l] || l) + "</span>";
    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "bc-anon-lang-trigger";
    trigger.setAttribute("aria-haspopup", "listbox");
    trigger.setAttribute("aria-expanded", "false");
    trigger.title = NAMES[current] || current;
    trigger.setAttribute("aria-label", trigger.title);
    trigger.innerHTML = squareFlag(current, FLAGS);
    trigger.querySelector("svg").setAttribute("preserveAspectRatio", "xMidYMid slice");
    const menu = document.createElement("div");
    menu.className = "bc-anon-lang-menu";
    menu.setAttribute("role", "listbox");
    menu.hidden = true;
    alts.forEach(l => {
      const a = document.createElement("a");
      a.href = new URL(l.href, location.href).pathname + location.search;
      a.hreflang = l.hreflang;
      a.setAttribute("role", "option");
      a.innerHTML = label(l.hreflang);
      if (l.hreflang === current) a.setAttribute("aria-current", "true");
      a.addEventListener("click", e => {
        e.preventDefault();
        pending = l.hreflang === current ? null : { lang: l.hreflang, href: a.href };
        menu.querySelectorAll("a").forEach(x => x.removeAttribute("aria-current"));
        a.setAttribute("aria-current", "true");
        trigger.innerHTML = squareFlag(l.hreflang, FLAGS);
        trigger.querySelector("svg").setAttribute("preserveAspectRatio", "xMidYMid slice");
        trigger.title = NAMES[l.hreflang] || l.hreflang;
        trigger.setAttribute("aria-label", trigger.title);
        setOpen(false);
      });
      menu.appendChild(a);
    });
    const setOpen = open => { menu.hidden = !open; trigger.setAttribute("aria-expanded", String(open)); };
    trigger.addEventListener("click", e => { e.stopPropagation(); setOpen(menu.hidden); });
    box.addEventListener("click", e => { if (!row.contains(e.target)) setOpen(false); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") setOpen(false); });
    row.append(trigger, menu);
    const stay = box.querySelector(".bc-anon-stay");
    stay.parentNode.insertBefore(row, stay);
    fitTitle();
  }
  document.addEventListener("DOMContentLoaded", () => {
    const src = document.querySelector(".site-nav-brand img");
    const logo = box.querySelector(".bc-anon-logo");
    if (src && logo) { logo.src = src.src; logo.hidden = false; }
    addLanguages();
  });
  window.addEventListener("load", () => fitTitle());

  const go = box.querySelector(".bc-anon-stay");
  go.innerHTML = '<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  root.appendChild(box);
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
    box.classList.add("bc-anon-leaving");
    setTimeout(() => { box.remove(); early.remove(); }, reduce ? 0 : 800);
  }

  function dismiss(){
    try {
      localStorage.setItem(FOREVER_KEY, "1");
      if (!localStorage.getItem(CONSENT_KEY)) localStorage.setItem(CONSENT_KEY, JSON.stringify({ analytics: false, advertising: false }));
    } catch (e) { /* storage unavailable */ }
    const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || window.innerWidth <= 600) return finish();
    introHdr("report", fromRectFor(3));
    introRest(0.2);
    setTimeout(finish, 1200);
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
  box.querySelector(".bc-anon-welcome-text").textContent = t("Welcome to");
  const titles = ["First select your language:", t("You are now on 100% anonymous site!"), t("No advertisement & No cookies!"), t("Your feedback is valued")];
  let step = 0;
  let sliding = false;
  try { if (sessionStorage.getItem(PICKED_KEY)) step = 1; } catch (e) { /* storage unavailable */ }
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
  function introHdr(key, fromRect, delay, instant){
    if (hdrByKey[key] || window.innerWidth <= 600) return;
    const nav = document.querySelector(NAV_SEL[key]);
    if (!nav || !nav.getBoundingClientRect().width) return;
    const clone = hdrByKey[key] = makeClone(nav);
    const r = placeClone(nav, clone);
    if (instant || isReduced()) return;
    if (fromRect && fromRect.width) {
      clone.style.transition = "none";
      clone.style.transform = "translate(" + (fromRect.left - r.left) + "px," + (fromRect.top - r.top) + "px) scale(" + (fromRect.width / r.width) + ")";
      requestAnimationFrame(() => requestAnimationFrame(() => {
        clone.style.transition = "";
        clone.style.transform = "";
      }));
    } else {
      clone.classList.add("bc-anon-hdr-flag-pop");
      if (delay) clone.style.animationDelay = delay + "s";
    }
  }
  function introRest(delay){
    if (window.innerWidth <= 600) return;
    [...document.querySelectorAll(".site-nav button")].forEach(btn => {
      if (btn.classList.contains("site-nav-brand") || hdrPairs.some(p => p.nav === btn)) return;
      if (!btn.getBoundingClientRect().width) return;
      const c = makeClone(btn);
      placeClone(btn, c);
      if (!isReduced()) {
        c.classList.add("bc-anon-hdr-flag-pop");
        c.style.animationDelay = delay + "s";
      }
    });
  }
  window.addEventListener("resize", placeHdrFlag);

  const demoBoxes = {};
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
    demoBoxes[group] = holder;
  }
  function buildDemos(){
    demoItem(1, "theme", 70, t("Light/dark mode"), () => document.querySelector(NAV_SEL.theme).click());
    demoItem(2, "share", 70, t("Spread the word"), label => {
      const url = location.href;
      if (navigator.share) { navigator.share({ title: document.title, url }).catch(() => {}); return; }
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => {
        label.textContent = t("Link copied");
        setTimeout(() => { label.textContent = t("Spread the word"); }, 2000);
      }).catch(() => {});
    });
    demoItem(3, "report", 70, t("Squash a Bug"), () => document.querySelector(NAV_SEL.report).click());
  }
  document.addEventListener("DOMContentLoaded", buildDemos);
  function fromRectFor(n){
    if (n === 0) {
      const trig = box.querySelector(".bc-anon-lang-trigger");
      return trig ? trig.getBoundingClientRect() : null;
    }
    return demoBoxes[n] ? demoBoxes[n].getBoundingClientRect() : null;
  }

  const STEP_KEY = { 1: "lang", 2: "theme", 3: "share" };
  function render(fromRect){
    box.dataset.step = step;
    setText(step);
    title.textContent = titles[step];
    fitTitle();
    const goLabel = step === titles.length - 1 ? t("Let's get started") : t("Next slide");
    go.title = goLabel;
    go.setAttribute("aria-label", goLabel);
    if (STEP_KEY[step]) introHdr(STEP_KEY[step], fromRect, 0.3);
  }
  render();
  const introStart = () => { if (STEP_KEY[step] && !hdrByKey[STEP_KEY[step]]) introHdr(STEP_KEY[step], null, 0, true); };
  document.addEventListener("DOMContentLoaded", () => { introStart(); setTimeout(introStart, 0); });
  window.addEventListener("load", introStart);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitTitle);
  window.addEventListener("resize", fitTitle);
  go.addEventListener("click", () => {
    if (sliding) return;
    if (goPending()) return;
    sliding = true;
    if (step === titles.length - 1) return dismiss();
    const fromRect = fromRectFor(step);
    const reduce = isReduced();
    box.classList.add("bc-anon-out");
    setTimeout(() => {
      step++;
      render(fromRect);
      box.classList.remove("bc-anon-out");
      box.classList.add("bc-anon-in");
      setTimeout(() => { box.classList.remove("bc-anon-in"); sliding = false; }, reduce ? 0 : 450);
    }, reduce ? 0 : 300);
  });
})();
