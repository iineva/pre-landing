const BAIDU_SITE_ID = import.meta.env.VITE_BAIDU_HM_ID;
const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID;

function appendScript(id, src) {
  if (document.getElementById(id)) {
    return;
  }

  const script = document.createElement("script");
  script.id = id;
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

export function detectRegion() {
  const lang = navigator.language?.toLowerCase() ?? "";
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
  const cnTimezone = timezone.startsWith("Asia/Shanghai");
  const cnLocale = lang === "zh-cn" || lang === "zh-hans-cn";

  return cnTimezone || cnLocale ? "cn" : "global";
}

export function initAnalytics(region) {
  if (region === "cn") {
    if (!BAIDU_SITE_ID) {
      console.warn("VITE_BAIDU_HM_ID is missing.");
      return;
    }
    window._hmt = window._hmt || [];
    appendScript(
      "baidu-hm-script",
      `https://hm.baidu.com/hm.js?${BAIDU_SITE_ID}`
    );
    return;
  }

  if (!GA_MEASUREMENT_ID) {
    console.warn("VITE_GA_MEASUREMENT_ID is missing.");
    return;
  }
  appendScript(
    "ga-gtag-js",
    `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`
  );
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID);
}

export function trackPageView(region, path) {
  if (region === "cn") {
    if (window._hmt) {
      window._hmt.push(["_trackPageview", path]);
    }
    return;
  }

  if (window.gtag) {
    window.gtag("event", "page_view", { page_path: path });
  }
}

export function trackEvent(region, action, params = {}) {
  if (region === "cn") {
    if (window._hmt) {
      window._hmt.push([
        "_trackEvent",
        params.category ?? "landing",
        action,
        params.label ?? "",
        params.value ?? 1
      ]);
    }
    return;
  }

  if (window.gtag) {
    window.gtag("event", action, params);
  }
}
