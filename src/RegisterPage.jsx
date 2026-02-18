import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { detectRegion, trackEvent } from "./analytics";

export default function RegisterPage() {
  const region = useMemo(() => detectRegion(), []);
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    trackEvent(region, "phone_submit", {
      category: "register",
      label: "phone_form_submit"
    });
    setSubmitted(true);
  };

  return (
    <main className="register-page">
      <section className="register-card">
        <h2>登记手机号</h2>
        <p>填写后可以在 App 上线或开放测试时第一时间通知你。</p>
        <form onSubmit={handleSubmit}>
          <label htmlFor="phone">手机号</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="请输入手机号"
            required
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
          />
          <button type="submit">提交登记</button>
        </form>
        {submitted ? <p className="success-msg">已提交，感谢登记。</p> : null}
        <Link to="/">返回落地页</Link>
      </section>
    </main>
  );
}
