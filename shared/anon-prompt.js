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
  css.href = "/shared/anon-prompt.css?v=1";
  document.head.appendChild(css);
  document.documentElement.classList.add("bc-anon-open");

  const box = document.createElement("div");
  box.className = "bc-anon";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-labelledby", "bcAnonTitle");
  box.innerHTML =
    '<h2 class="bc-anon-title" id="bcAnonTitle"></h2>' +
    '<p class="bc-anon-text"></p>' +
    '<label class="bc-anon-check"><input type="checkbox"><span></span></label>' +
    '<div class="bc-anon-actions">' +
      '<button type="button" class="bc-anon-share"></button>' +
      '<button type="button" class="bc-anon-stay"></button>' +
    '</div>';
  box.querySelector(".bc-anon-title").textContent = t("You open fully anonymous site!");
  box.querySelector(".bc-anon-text").textContent = t("But to help us improve this site, you can share your visit data by sharing GA4 analytics.");
  box.querySelector(".bc-anon-check span").textContent = t("Do not show again");
  box.querySelector(".bc-anon-share").textContent = t("Share GA4 analytics");
  box.querySelector(".bc-anon-stay").textContent = t("Stay anonymous");
  box.querySelector(".bc-anon-share").title = t("Share GA4 analytics");
  box.querySelector(".bc-anon-stay").title = t("Stay anonymous");
  box.querySelector("input").title = t("Do not show again");
  document.body.appendChild(box);

  function choose(analytics){
    const prefs = { analytics, advertising: false };
    applyConsent(analytics);
    const remember = box.querySelector("input").checked;
    try {
      if (remember) localStorage.setItem(KEY, JSON.stringify(prefs));
      else sessionStorage.setItem(SESSION_KEY, JSON.stringify(prefs));
    } catch (e) { /* storage unavailable */ }
    box.remove();
    document.documentElement.classList.remove("bc-anon-open");
  }

  box.querySelector(".bc-anon-share").addEventListener("click", () => choose(true));
  box.querySelector(".bc-anon-stay").addEventListener("click", () => choose(false));
})();
