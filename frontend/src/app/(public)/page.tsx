import Link from "next/link";
import { FiActivity, FiArrowUpRight, FiCheck, FiMessageCircle, FiTarget, FiTrendingUp } from "react-icons/fi";

export default function HomePage() {
  return (
    <div className="marketing-page">
      <section className="marketing-hero">
        <div className="marketing-hero-copy">
          <span className="public-eyebrow"><i /> YOUR FITNESS, YOUR RHYTHM</span>
          <h1>Build strength.<br /><em>Find your balance.</em></h1>
          <p>DIEFI brings your fitness goals, everyday nutrition and personal guidance into one focused space. Start with where you are and build from there.</p>
          <div className="marketing-hero-actions">
            <Link href="/register" className="public-cta large">Start your journey <FiArrowUpRight /></Link>
            <Link href="/work" className="public-secondary">See how it works</Link>
          </div>
          <div className="hero-proof"><span><FiCheck /> Plans shaped around your goals</span><span><FiCheck /> Guidance that keeps your context</span></div>
        </div>
        <div className="marketing-hero-art" aria-label="DIEFI fitness dashboard preview">
          <div className="hero-art-glow" />
          <div className="preview-window">
            <div className="preview-top"><span className="preview-brand"><i> D </i> DIEFI</span><span>PERSONAL WORKSPACE</span><b>•••</b></div>
            <div className="preview-title"><div><small>YOUR OVERVIEW</small><strong>Discover</strong></div><span className="preview-avatar">D</span></div>
            <div className="preview-feature-row">
              <div className="preview-photo preview-photo-one"><small>YOUR PLAN</small><b>Build a<br />stronger you</b><span>Explore plans ↗</span></div>
              <div className="preview-glass-card"><small>DAILY FOCUS</small><b>Progress,<br />not perfection.</b><div className="preview-line"><i /></div><span>Stay consistent</span></div>
            </div>
            <div className="preview-lower">
              <div className="preview-progress"><small>DAILY NUTRITION</small><div className="preview-ring"><b>82%</b></div><span>Balanced choices</span></div>
              <div className="preview-schedule"><small>YOUR PLAN</small><b>Today’s rhythm</b><i /><i /><i /></div>
            </div>
          </div>
          <div className="floating-note note-top"><FiTrendingUp /><span><b>Personal progress</b><small>Built one day at a time</small></span></div>
          <div className="floating-note note-bottom"><FiActivity /><span><b>Your goals, connected</b><small>Plan · Learn · Adjust</small></span></div>
        </div>
      </section>

      <section className="public-stats">
        <div><b>01</b><span>Start with your goals</span></div>
        <div><b>02</b><span>Build a practical plan</span></div>
        <div><b>03</b><span>Keep learning as you go</span></div>
        <div><b>04</b><span>Track what matters to you</span></div>
      </section>

      <section className="public-section">
        <div className="public-section-heading">
          <span className="public-eyebrow">ONE CONNECTED WORKSPACE</span>
          <h2>Everything you need to<br /><em>keep moving forward.</em></h2>
          <p>Move between your plan, your questions and your everyday choices without losing the thread.</p>
        </div>
        <div className="public-feature-grid">
          <article className="public-feature-card feature-card-teal"><span className="feature-icon"><FiTarget /></span><small>01 / YOUR DIRECTION</small><h3>Plans with a purpose.</h3><p>Choose your goal, food preferences and daily routine to shape a plan that feels relevant to you.</p><Link href="/work">Explore the process <FiArrowUpRight /></Link></article>
          <article className="public-feature-card feature-card-blue"><span className="feature-icon"><FiMessageCircle /></span><small>02 / YOUR GUIDE</small><h3>Keep the conversation going.</h3><p>Ask about meals, swaps and routines with your profile and active plan available as context.</p><Link href="/work">Meet your AI coach <FiArrowUpRight /></Link></article>
          <article className="public-feature-card feature-card-violet"><span className="feature-icon"><FiActivity /></span><small>03 / YOUR ROUTINE</small><h3>Make consistency visible.</h3><p>Review your meals, manage a shopping list and track the progress you choose to record.</p><Link href="/work">See the workspace <FiArrowUpRight /></Link></article>
        </div>
      </section>
      <section className="public-bottom-cta"><div><span className="public-eyebrow">READY WHEN YOU ARE</span><h2>Your next step can start today.</h2><p>Set up your account and make DIEFI your personal fitness and nutrition workspace.</p></div><Link href="/register" className="public-cta large">Create your account <FiArrowUpRight /></Link></section>
    </div>
  );
}
