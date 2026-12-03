/* Privacy prompt: tells the visitor the site is anonymous. The green arrow
   first shows a second page, then hides it for the current visit (it returns the next time the site is
   opened); the red cross hides it for good. Either way the cookie choice is
   saved as "analytics off" so the old cookie banner never takes its place. */
(function(){
  const CONSENT_KEY = "bc-cookie-consent";
  const FOREVER_KEY = "bc-anon-closed";
  const VISIT_KEY = "bc-anon-visit";
  try {
    if (localStorage.getItem(FOREVER_KEY) || sessionStorage.getItem(VISIT_KEY)) return;
  } catch (e) { /* storage unavailable */ }

  const t = s => (window.BC_I18N && window.BC_I18N[s]) || s;

  const css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = "/shared/anon-prompt.css?v=28";
  document.head.appendChild(css);
  document.documentElement.classList.add("bc-anon-open");

  const box = document.createElement("div");
  box.className = "bc-anon";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-labelledby", "bcAnonTitle");
  box.innerHTML =
    '<div class="bc-anon-main">' +
      '<h2 class="bc-anon-title" id="bcAnonTitle"></h2>' +
      '<p class="bc-anon-text"></p>' +
    '</div>' +
    '<button type="button" class="bc-anon-stay bc-hover-fill bc-hover-fill--primary bc-icon-btn"></button>' +
    '<button type="button" class="bc-anon-close"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button>';
  box.querySelector(".bc-anon-title").textContent = t("You are now on 100% anonymous site!");

  const bug = document.createElement("button");
  bug.type = "button";
  bug.className = "bc-anon-link bc-anon-bug";
  bug.innerHTML = '<svg viewBox="0 0 24 24" width="1.15em" height="1.15em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 7.5a3 3 0 0 1 6 0"/><path d="M8 11a4 4 0 0 1 8 0v4a4 4 0 0 1-8 0z"/><path d="M12 11v8"/><path d="M8 13H4M16 13h4M8.5 8.5 5.5 6.5M15.5 8.5l3-2M8.5 17.5l-3 2M15.5 17.5l3 2"/></svg>';
  bug.title = t("Squash a Bug");
  bug.addEventListener("click", () => {
    const report = document.getElementById("navReportBtn");
    if (report) report.click();
  });
  const discord = document.createElement("a");
  discord.className = "bc-anon-link";
  discord.href = "https://discord.gg/vZNN9vwHS7";
  discord.target = "_blank";
  discord.rel = "noopener";
  discord.textContent = t("Discord server");
  const textEl = box.querySelector(".bc-anon-text");
  const nodes = { bug, discord };
  t("Help us improve by reporting bugs, ideas or feedback with our {bug} and join our {discord}.").split(/(\{bug\}|\{discord\})/).forEach(part => {
    const m = /^\{(bug|discord)\}$/.exec(part);
    textEl.appendChild(m ? nodes[m[1]] : document.createTextNode(part));
  });

  const go = box.querySelector(".bc-anon-stay");
  go.innerHTML = '<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  go.title = t("Let's get started");
  go.setAttribute("aria-label", t("Let's get started"));
  document.body.appendChild(box);

  const close = box.querySelector(".bc-anon-close");
  close.title = t("Close for good");
  close.setAttribute("aria-label", t("Close for good"));

  function dismiss(forever){
    try {
      if (forever) localStorage.setItem(FOREVER_KEY, "1");
      else sessionStorage.setItem(VISIT_KEY, "1");
      if (!localStorage.getItem(CONSENT_KEY)) localStorage.setItem(CONSENT_KEY, JSON.stringify({ analytics: false, advertising: false }));
    } catch (e) { /* storage unavailable */ }
    box.remove();
    document.documentElement.classList.remove("bc-anon-open");
    const oldBanner = document.getElementById("cookieBanner");
    if (oldBanner && !oldBanner.classList.contains("docked")) oldBanner.hidden = true;
  }

  const title = box.querySelector(".bc-anon-title");
  go.addEventListener("click", () => {
    if (box.classList.contains("bc-anon-page2")) return dismiss(false);
    box.classList.add("bc-anon-page2");
    title.textContent = t("No advertisement & No cookies!");
  });
  close.addEventListener("click", () => dismiss(true));
})();
