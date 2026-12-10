(function () {
  "use strict";

  var KEY = "minc_cookie_consent";

  function initializeAdUnits() {
    document.querySelectorAll(".adsbygoogle:not([data-minc-initialized])").forEach(function (slot) {
      var placement = slot.closest("[data-ad-placement]");
      if (placement) placement.hidden = false;
      slot.dataset.mincInitialized = "true";
      window.adsbygoogle.push({});
    });
  }

  function loadAdSense() {
    if (document.querySelector('script[data-minc-ads="adsense"]')) return;

    window.adsbygoogle = window.adsbygoogle || [];
    window.adsbygoogle.requestNonPersonalizedAds = 1;
    var script = document.createElement("script");
    script.async = true;
    script.crossOrigin = "anonymous";
    script.dataset.mincAds = "adsense";
    script.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4680780116594133";
    script.addEventListener("load", initializeAdUnits, { once: true });
    document.head.appendChild(script);
  }

  function openBanner() {
    var banner = document.getElementById("cookie-consent-banner");
    if (banner) banner.dataset.open = "true";
  }

  function closeBanner() {
    var banner = document.getElementById("cookie-consent-banner");
    if (banner) banner.dataset.open = "false";
  }

  function save(choice) {
    try {
      localStorage.setItem(KEY, choice);
    } catch (_) {}
  }

  function accept() {
    save("accepted");
    closeBanner();
    loadAdSense();
  }

  function reject() {
    var adsWereLoaded = !!document.querySelector('script[data-minc-ads="adsense"]');
    save("rejected");
    closeBanner();
    if (adsWereLoaded) window.location.reload();
  }

  document.addEventListener("DOMContentLoaded", function () {
    var choice;
    try {
      choice = localStorage.getItem(KEY);
    } catch (_) {
      choice = null;
    }

    var banner = document.createElement("div");
    banner.id = "cookie-consent-banner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-label", "Preferenze cookie");
    banner.innerHTML =
      '<button id="cookie-consent-close" type="button" aria-label="Rifiuta cookie non tecnici">×</button>' +
      '<p class="cookie-consent-body">Usiamo solo tecnologie tecniche necessarie fino alla tua scelta. Se accetti, Google AdSense può caricare annunci non personalizzati e usare tecnologie per erogazione e misurazione. <a href="' +
      (document.body.dataset.rootPrefix || "") +
      'pages/cookie-policy.html">Cookie Policy</a></p>' +
      '<div class="cookie-consent-actions">' +
      '<button type="button" data-action="reject">Rifiuta</button>' +
      '<button type="button" data-action="accept">Accetta</button>' +
      "</div>";
    document.body.appendChild(banner);

    banner.querySelector('[data-action="accept"]').addEventListener("click", accept);
    banner.querySelector('[data-action="reject"]').addEventListener("click", reject);
    banner.querySelector("#cookie-consent-close").addEventListener("click", reject);

    document.querySelectorAll("[data-cookie-manage]").forEach(function (link) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        openBanner();
      });
    });

    if (choice === "accepted") loadAdSense();
    else if (!choice) openBanner();
  });

  window.mincConsent = { open: openBanner, accept: accept, reject: reject };
})();
