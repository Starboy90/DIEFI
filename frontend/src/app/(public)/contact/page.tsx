import Link from "next/link";
import { FiArrowUpRight, FiHelpCircle, FiLock, FiMessageCircle } from "react-icons/fi";

export default function ContactPage() {
  return <div className="marketing-page inner-marketing-page">
    <section className="inner-hero contact-hero">
      <span className="public-eyebrow"><i /> CONTACT & SUPPORT</span>
      <h1>We’re here to help<br /><em>you find your way.</em></h1>
      <p>Choose the right starting point for account access, product questions or help using your DIEFI workspace.</p>
    </section>
    <section className="contact-grid">
      <article className="contact-card"><span className="contact-icon"><FiLock /></span><small>ACCOUNT ACCESS</small><h2>Login or registration help</h2><p>Open your account to manage your profile, review your plans and access the features connected to your membership.</p><Link href="/login">Go to login <FiArrowUpRight /></Link></article>
      <article className="contact-card"><span className="contact-icon"><FiMessageCircle /></span><small>PRODUCT GUIDANCE</small><h2>Questions about your plan?</h2><p>Use the AI coach inside your dashboard for contextual questions about meals, ingredient alternatives and your current routine.</p><Link href="/register">Create an account <FiArrowUpRight /></Link></article>
      <article className="contact-card"><span className="contact-icon"><FiHelpCircle /></span><small>HELP CENTRE</small><h2>Need more information?</h2><p>Explore how the product works and what the current planning tools can help you do.</p><Link href="/work">Read how DIEFI works <FiArrowUpRight /></Link></article>
    </section>
    <div className="contact-notice"><b>Support contact details</b><p>A dedicated support email or contact endpoint has not been configured in this project yet. No message is collected or sent from this page.</p></div>
  </div>;
}
