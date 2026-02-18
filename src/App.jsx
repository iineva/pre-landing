import { useEffect, useMemo, useState } from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import RegisterPage from "./RegisterPage";
import {
  detectRegion,
  initAnalytics,
  trackEvent,
  trackPageView
} from "./analytics";
import "./App.css";

const IMPRESSION_KEY = "landing_impressions";
const CLICK_KEY = "landing_download_clicks";

function LandingPage() {
  const navigate = useNavigate();
  const region = useMemo(() => detectRegion(), []);
  const [impressions, setImpressions] = useState(0);
  const [downloadClicks, setDownloadClicks] = useState(0);

  useEffect(() => {
    initAnalytics(region);

    const nextImpressions = Number(localStorage.getItem(IMPRESSION_KEY) || 0) + 1;
    const totalClicks = Number(localStorage.getItem(CLICK_KEY) || 0);

    localStorage.setItem(IMPRESSION_KEY, String(nextImpressions));
    setImpressions(nextImpressions);
    setDownloadClicks(totalClicks);

    trackPageView(region, "/");
    trackEvent(region, "landing_impression", {
      category: "landing",
      label: "open",
      value: nextImpressions
    });
  }, [region]);

  const handleDownloadClick = () => {
    const nextClicks = downloadClicks + 1;
    localStorage.setItem(CLICK_KEY, String(nextClicks));
    setDownloadClicks(nextClicks);

    trackEvent(region, "download_click", {
      category: "landing",
      label: "floating_button",
      value: nextClicks
    });

    navigate("/register");
  };

  return (
    <main className="landing-page">
      <section className="hero-card">
        <p className="tag">PRE-LAUNCH</p>
        <h1>你的 App 预下载登记页</h1>
        <p className="subtitle">
          先收集真实下载意向，再决定正式投放预算。点击下载会进入手机号登记页，方便后续灰度通知。
        </p>
        <div className="metrics">
          <div>
            <span>页面打开次数</span>
            <strong>{impressions}</strong>
          </div>
          <div>
            <span>下载按钮点击</span>
            <strong>{downloadClicks}</strong>
          </div>
          <div>
            <span>当前埋点</span>
            <strong>{region === "cn" ? "百度统计" : "Google Analytics"}</strong>
          </div>
        </div>
      </section>

      <button className="floating-download" onClick={handleDownloadClick}>
        立即下载（登记手机号）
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
      <RouteTracker />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Routes>
    </>
  );
}
