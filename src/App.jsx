import { useEffect, useMemo } from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import RegisterPage from "./RegisterPage";
import { useLanguage } from "./LanguageProvider";
import {
  detectRegion,
  initAnalytics,
  trackEvent,
  trackPageView
} from "./analytics";
import { LANG_OPTIONS } from "./i18n";
import "./App.css";

function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="language-switcher">
      <div className="language-select-wrap">
        <select
          id="language-select"
          className="language-select"
          value={language}
          onChange={(event) => setLanguage(event.target.value)}
          aria-label="Language switcher"
        >
          {LANG_OPTIONS.map((option) => (
            <option key={option.code} value={option.code}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

function LandingPage() {
  const navigate = useNavigate();
  const region = useMemo(() => detectRegion(), []);
  const { t } = useLanguage();

  useEffect(() => {
    initAnalytics(region);

    trackEvent(region, "landing_impression", {
      category: "landing",
      label: "open",
      value: 1
    });
  }, [region]);

  const handleDownloadClick = () => {
    trackEvent(region, "download_click", {
      category: "landing",
      label: "floating_button",
      value: 1
    });

    navigate("/register");
  };

  return (
    <main className="landing-page">
      <div className="ambient ambient-left" />
      <div className="ambient ambient-right" />

      <section className="hero-shell">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{t("eyebrow")}</p>
            <h1>{t("heroTitle")}</h1>
            <p className="subtitle">{t("heroSubtitle")}</p>

            <div className="hero-actions">
              <button className="hero-cta" onClick={handleDownloadClick}>
                {t("heroCta")}
              </button>
            </div>
          </div>

          <div className="hero-visual">
            <img src="/images/ai-hero-main.svg" alt={t("heroMainAlt")} loading="eager" />
          </div>
        </div>

        <div className="image-strip">
          <figure>
            <img src="/images/ai-mobile-ui.svg" alt={t("heroMobileAlt")} loading="lazy" />
          </figure>
          <figure>
            <img src="/images/ai-workflow.svg" alt={t("heroWorkflowAlt")} loading="lazy" />
          </figure>
        </div>
      </section>

      <section className="feature-grid">
        <article>
          <h3>{t("feature1Title")}</h3>
          <p>{t("feature1Desc")}</p>
        </article>
        <article>
          <h3>{t("feature2Title")}</h3>
          <p>{t("feature2Desc")}</p>
        </article>
        <article>
          <h3>{t("feature3Title")}</h3>
          <p>{t("feature3Desc")}</p>
        </article>
      </section>

      <button className="floating-download" onClick={handleDownloadClick}>
        {t("floatingCta")}
      </button>
    </main>
  );
}

function RouteTracker() {
  const location = useLocation();
  const region = useMemo(() => detectRegion(), []);

  useEffect(() => {
    trackPageView(region, location.pathname);
  }, [location.pathname, region]);

  return null;
}

export default function App() {
  return (
    <>
      <LanguageSwitcher />
      <RouteTracker />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Routes>
    </>
  );
}
