import Link from "next/link";
import {
  FiActivity,
  FiArrowUpRight,
  FiShield,
  FiTarget,
  FiZap
} from "react-icons/fi";

export function AuthFrame({
  children,
  mode
}: {
  children: React.ReactNode;
  mode: "login" | "register";
}) {
  return (
    <main className="auth-page">
      <section className="auth-visual">

        <Link href="/" className="auth-brand">
          <span className="brand-symbol">
            <FiActivity />
          </span>
          <span>DIEFI<span className="brand-dot">.</span></span>
        </Link>

        <div className="auth-art-content">

          <span className="eyebrow light">
            <i className="auth-eyebrow-dot" />
            YOUR PERSONAL FITNESS SPACE
          </span>

          <h1>
            Build a better<br />
            <em>every day.</em>
          </h1>

          <p>
            Bring your fitness goals, daily nutrition and personal
            guidance into one connected space. Start with where
            you are and keep moving forward.
          </p>

          <div className="auth-feature-list">

            <div>
              <span className="auth-feature-icon"><FiTarget /></span>
              <span>
                <b>Goal-led plans</b>
                <small>Make progress around the priorities that matter.</small>
              </span>
            </div>

            <div>
              <span className="auth-feature-icon"><FiZap /></span>
              <span>
                <b>Simple by design</b>
                <small>Practical routines for everyday life.</small>
              </span>
            </div>

            <div>
              <span className="auth-feature-icon"><FiShield /></span>
              <span>
                <b>Your connected space</b>
                <small>Keep your profile, plan and coach together.</small>
              </span>
            </div>

          </div>
        </div>

        <div className="auth-visual-bottom">
          <div className="auth-mini-stat">
            <b>01</b>
            <span>Set your direction</span>
          </div>
          <div className="auth-mini-stat">
            <b>02</b>
            <span>Build your routine</span>
          </div>
          <div className="auth-mini-stat">
            <b>03</b>
            <span>Keep progressing</span>
          </div>
        </div>

        <div className="auth-visual-foot">
          <span>© 2026 DIEFI</span>
          <span>Move with intention <FiArrowUpRight /></span>
        </div>

        <div className="auth-glow glow-a" />
        <div className="auth-glow glow-b" />
        <div className="auth-glow glow-c" />

      </section>

      <section className="auth-form-side">

        <div className="auth-side-top">
          <span>
            {mode === "login"
              ? "MEMBER SIGN IN"
              : "NEW MEMBER REGISTRATION"}
          </span>

          <Link href="/">
            Back to website <FiArrowUpRight />
          </Link>
        </div>

        <div className="auth-mobile-brand">
          <span className="brand-symbol"><FiActivity /></span>
          <span>DIEFI<span className="brand-dot">.</span></span>
        </div>

        <div className="auth-form-wrap">
          {children}
        </div>

        <p className="auth-legal">
          By continuing, you agree to DIEFI's Terms of Service
          and Privacy Policy.
        </p>

      </section>
    </main>
  );
}