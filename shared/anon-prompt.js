/* First-visit privacy prompt: tells the visitor the site is anonymous and
   offers GA4 as an opt-in. "Do not show again" saves the choice to
   localStorage (same key the cookie banner reads); without it the choice
   lasts for the tab session only. */
(function(){
  const KEY = "bc-cookie-consent";
  const SESSION_KEY = "bc-anon-session";
  let saved = null;
  let session = null;
  try { saved = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { /* storage unavailable */ }
  try { session = JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null"); } catch (e) { /* storage unavailable */ }

  const t = s => (window.BC_I18N && window.BC_I18N[s]) || s;

  function applyConsent(analytics){
    window.dataLayer = window.dataLayer || [];
    function gtag(){ window.dataLayer.push(arguments); }
    gtag("consent", "update", { analytics_storage: analytics ? "granted" : "denied" });
  }

  if (saved) return;
  if (session){
    applyConsent(!!session.analytics);
    return;
  }

  const css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = "/shared/anon-prompt.css?v=12";
  document.head.appendChild(css);
  document.documentElement.classList.add("bc-anon-open");

  const box = document.createElement("div");
  box.className = "bc-anon";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-labelledby", "bcAnonTitle");
  box.innerHTML =
    '<h2 class="bc-anon-title" id="bcAnonTitle"></h2>' +
    '<p class="bc-anon-text"></p>' +
    '<div class="bc-anon-foot">' +
      '<button type="button" class="bc-anon-check bc-hover-fill" aria-pressed="false"></button>' +
      '<div class="bc-anon-actions">' +
        '<button type="button" class="bc-anon-stay bc-hover-fill bc-hover-fill--primary bc-icon-btn"></button>' +
      '</div>' +
    '</div>';
  box.querySelector(".bc-anon-title").textContent = t("You are now on 100% anonymous site!");
  const bug = document.createElement("button");
  bug.type = "button";
  bug.className = "bc-anon-link";
  bug.textContent = t("Squash a Bug");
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
  t("If you'd like to help improve this site, you can report bugs, ideas or feedback with our {bug} button. Or join our {discord} and share your love.").split(/(\{bug\}|\{discord\})/).forEach(part => {
    const m = /^\{(bug|discord)\}$/.exec(part);
    textEl.appendChild(m ? nodes[m[1]] : document.createTextNode(part));
  });
  const check = box.querySelector(".bc-anon-check");
  check.textContent = t("Do not show again");
  check.title = t("Do not show again");
  check.addEventListener("click", () => {
    check.setAttribute("aria-pressed", String(check.getAttribute("aria-pressed") !== "true"));
  });
  const go = box.querySelector(".bc-anon-stay");
  go.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  go.title = t("Let's get started");
  go.setAttribute("aria-label", t("Let's get started"));
  document.body.appendChild(box);

  function choose(analytics){
    const prefs = { analytics, advertising: false };
    applyConsent(analytics);
    const remember = check.getAttribute("aria-pressed") === "true";
    try {
      if (remember) localStorage.setItem(KEY, JSON.stringify(prefs));
      else sessionStorage.setItem(SESSION_KEY, JSON.stringify(prefs));
    } catch (e) { /* storage unavailable */ }
    box.remove();
    document.documentElement.classList.remove("bc-anon-open");
  }

  box.querySelector(".bc-anon-stay").addEventListener("click", () => choose(false));
})();
