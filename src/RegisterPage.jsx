import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "./LanguageProvider";
import { detectRegion, trackEvent } from "./analytics";

export default function RegisterPage() {
  const region = useMemo(() => detectRegion(), []);
  const isCn = region === "cn";
  const { t } = useLanguage();
  const [contact, setContact] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    trackEvent(region, "register_submit", {
      category: "register",
      label: isCn ? "phone_form_submit" : "email_form_submit"
    });
    setSubmitted(true);
  };

  return (
    <main className="register-page">
      <section className="register-card">
        <h2>{isCn ? t("registerTitleCn") : t("registerTitleGlobal")}</h2>
        <p>{isCn ? t("registerDescCn") : t("registerDescGlobal")}</p>
        <form onSubmit={handleSubmit}>
          <label htmlFor="contact">{isCn ? t("registerLabelCn") : t("registerLabelGlobal")}</label>
          <input
            id="contact"
            name="contact"
            type={isCn ? "tel" : "email"}
            placeholder={isCn ? t("registerPlaceholderCn") : t("registerPlaceholderGlobal")}
            required
            value={contact}
            onChange={(event) => setContact(event.target.value)}
          />
          <button type="submit">{isCn ? t("registerButtonCn") : t("registerButtonGlobal")}</button>
        </form>
        {submitted ? (
          <p className="success-msg">{isCn ? t("registerSuccessCn") : t("registerSuccessGlobal")}</p>
        ) : null}
        <Link to="/">{t("backHome")}</Link>
      </section>
    </main>
  );
}
