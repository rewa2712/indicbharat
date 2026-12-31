/* Indic Bharat — Analytics, WhatsApp Sharing & PWA Install Helper
 *
 * HOW TO ACTIVATE LIVE VISITOR TRACKING (takes 2 minutes, 100% free):
 * 1. Google Analytics 4 (recommended):
 *    - Create a free web stream at https://analytics.google.com for https://www.indicbharat.com
 *    - Paste your Measurement ID (e.g. "G-ABC123XYZ9") into GA4_MEASUREMENT_ID below.
 * 2. GoatCounter (privacy-first, no cookie banner):
 *    - Create a free account at https://www.goatcounter.com
 *    - Paste your site code (e.g. "indicbharat") into GOATCOUNTER_SITE below.
 * 3. Cloudflare Web Analytics (free, zero-cookie):
 *    - Paste your beacon token into CLOUDFLARE_BEACON_TOKEN below.
 */
(function () {
  var CONFIG = {
    GA4_MEASUREMENT_ID: "G-B9LPPHJ050",
    GOATCOUNTER_SITE: "indicbharat",
    CLOUDFLARE_BEACON_TOKEN: ""
  };

  /* ── 1. Load configured analytics trackers ────────────────────────────── */
  if (CONFIG.GA4_MEASUREMENT_ID) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", CONFIG.GA4_MEASUREMENT_ID, { anonymize_ip: true });
    var ga = document.createElement("script");
    ga.async = true;
    ga.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(CONFIG.GA4_MEASUREMENT_ID);
    document.head.appendChild(ga);
  }

  if (CONFIG.GOATCOUNTER_SITE) {
    var gc = document.createElement("script");
    gc.async = true;
    gc.setAttribute("data-goatcounter", "https://" + CONFIG.GOATCOUNTER_SITE + ".goatcounter.com/count");
    gc.src = "https://gc.zgo.at/count.js";
    document.head.appendChild(gc);
  }

  if (CONFIG.CLOUDFLARE_BEACON_TOKEN) {
    var cf = document.createElement("script");
    cf.defer = true;
    cf.src = "https://static.cloudflareinsights.com/beacon.min.js";
    cf.setAttribute("data-cf-beacon", JSON.stringify({ token: CONFIG.CLOUDFLARE_BEACON_TOKEN }));
    document.head.appendChild(cf);
  }

  function track(eventName, params) {
    try {
      if (typeof window.gtag === "function" && CONFIG.GA4_MEASUREMENT_ID) {
        window.gtag("event", eventName, params || {});
      }
      if (window.goatcounter && typeof window.goatcounter.count === "function") {
        window.goatcounter.count({
          path: "event/" + eventName + (params && params.label ? "/" + params.label : ""),
          title: eventName,
          event: true
        });
      }
    } catch (_) {}
  }

  /* ── 2. WhatsApp & Native Share helpers ───────────────────────────────── */
  function shareOnWhatsApp(text, url) {
    var targetUrl = url || window.location.href;
    var msg = (text ? text + "\n\n" : "") + targetUrl;
    track("whatsapp_share", { label: document.title, url: targetUrl });
    window.open("https://wa.me/?text=" + encodeURIComponent(msg), "_blank", "noopener,noreferrer");
  }

  function shareNativeOrWhatsApp(title, text, url) {
    var targetUrl = url || window.location.href;
    if (navigator.share) {
      navigator.share({ title: title || document.title, text: text || "", url: targetUrl })
        .then(function () { track("native_share", { label: title || document.title }); })
        .catch(function () {});
    } else {
      shareOnWhatsApp(text || title, targetUrl);
    }
  }

  /* ── 3. Floating WhatsApp Share + Smart PWA Install Pill ──────────────── */
  var deferredPrompt = null;

  function buildFloatingBar() {
    if (document.getElementById("ib-growth-bar")) return;
    var style = document.createElement("style");
    style.textContent = [
      "#ib-growth-bar{position:fixed;right:14px;bottom:14px;z-index:60;display:flex;align-items:center;gap:8px;font-family:system-ui,-apple-system,sans-serif;}",
      "@media(max-width:640px){#ib-growth-bar{right:10px;bottom:10px;}}",
      ".ib-gbtn{display:inline-flex;align-items:center;gap:6px;padding:8px 13px;border-radius:999px;font-size:12px;font-weight:600;letter-spacing:.01em;cursor:pointer;border:1px solid rgba(255,245,232,.2);box-shadow:0 8px 24px rgba(0,0,0,.45);backdrop-filter:blur(10px);transition:transform .15s ease,opacity .15s ease;color:#fffaf2;text-decoration:none;}",
      ".ib-gbtn:hover{transform:translateY(-1px);}",
      ".ib-gbtn-wa{background:linear-gradient(135deg,#1f8a4c,#156b39);border-color:rgba(134,239,172,.35);}",
      ".ib-gbtn-pwa{background:linear-gradient(135deg,#d94e1f,#b53b12);border-color:rgba(245,185,66,.45);}",
      ".ib-gbtn-close{background:rgba(20,12,8,.78);padding:6px 8px;font-size:11px;opacity:.75;}",
      ".ib-gbtn-close:hover{opacity:1;}"
    ].join("");
    document.head.appendChild(style);

    var bar = document.createElement("div");
    bar.id = "ib-growth-bar";

    // Optional custom message provider per page
    var waBtn = document.createElement("button");
    waBtn.type = "button";
    waBtn.className = "ib-gbtn ib-gbtn-wa";
    waBtn.title = "Share this page on WhatsApp";
    waBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.95L0 24l6.32-1.66a11.86 11.86 0 0 0 5.74 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42zm-8.46 18.3h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.75.98 1-3.65-.24-.38a9.85 9.85 0 0 1-1.51-5.24c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.87-9.9 9.87zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z"/></svg><span>Share</span>';
    waBtn.addEventListener("click", function () {
      if (typeof window.INDIC_SHARE_CONTEXT === "function") {
        var ctx = window.INDIC_SHARE_CONTEXT();
        if (ctx && ctx.text) {
          shareOnWhatsApp(ctx.text, ctx.url || window.location.href);
          return;
        }
      }
      var desc = document.querySelector('meta[name="description"]');
      var text = "🙏 " + document.title + (desc ? "\n" + desc.content : "");
      shareOnWhatsApp(text, window.location.href);
    });
    bar.appendChild(waBtn);

    var pwaBtn = document.createElement("button");
    pwaBtn.id = "ib-pwa-install-btn";
    pwaBtn.type = "button";
    pwaBtn.className = "ib-gbtn ib-gbtn-pwa";
    pwaBtn.style.display = "none";
    pwaBtn.innerHTML = "<span>📲 Install App</span>";
    pwaBtn.addEventListener("click", function () {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function (choice) {
        track("pwa_install", { label: choice.outcome });
        deferredPrompt = null;
        pwaBtn.style.display = "none";
      });
    });
    bar.appendChild(pwaBtn);

    document.body.appendChild(bar);
  }

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferredPrompt = e;
    var btn = document.getElementById("ib-pwa-install-btn");
    if (btn) btn.style.display = "inline-flex";
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", buildFloatingBar);
  } else {
    buildFloatingBar();
  }

  window.IndicGrowth = {
    config: CONFIG,
    track: track,
    shareOnWhatsApp: shareOnWhatsApp,
    shareNativeOrWhatsApp: shareNativeOrWhatsApp
  };
})();
