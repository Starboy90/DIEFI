import Link from "next/link";
import { FiCompass, FiHeart, FiLayers, FiShield } from "react-icons/fi";

const values = [
  { icon: FiCompass, title: "Direction over pressure", text: "Clear goals and practical steps should feel motivating, not overwhelming." },
  { icon: FiHeart, title: "Respect real life", text: "Food preferences, schedules and personal choices belong in the planning process." },
  { icon: FiLayers, title: "One connected experience", text: "Your plan and conversations work together, so you do not have to repeat your context every time." },
  { icon: FiShield, title: "Honest guidance", text: "We communicate estimates clearly and do not present the app as a substitute for qualified medical advice." }
];

export default function AboutPage() {
  return <div className="marketing-page inner-marketing-page">
    <section className="inner-hero about-hero">
      <span className="public-eyebrow"><i /> ABOUT DIEFI</span>
      <h1>Fitness should fit<br /><em>the life you live.</em></h1>
      <p>DIEFI is a personal fitness and nutrition workspace designed to make planning, learning and staying consistent feel simpler.</p>
    </section>
    <section className="about-story">
      <div className="about-story-label"><span className="public-eyebrow">OUR POINT OF VIEW</span><div className="about-mark"><FiHeart /></div></div>
      <div><h2>Small, considered choices add up.</h2><p>Not every day looks the same. Your schedule changes, preferences evolve and goals can shift. DIEFI brings the pieces of your routine into one place so you can review your plan, ask questions and make thoughtful adjustments.</p><p>We believe useful guidance should be understandable, personal and transparent about its limits.</p></div>
    </section>
    <section className="public-section values-section">
      <div className="public-section-heading"><span className="public-eyebrow">WHAT GUIDES THE PRODUCT</span><h2>Four principles.<br /><em>One practical approach.</em></h2></div>
      <div className="public-feature-grid values-grid">{values.map(({icon:Icon,title,text},i)=><article className="public-feature-card value-card" key={title}><span className="feature-icon"><Icon /></span><small>0{i+1} / PRINCIPLE</small><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>
    <section className="public-bottom-cta"><div><span className="public-eyebrow">MAKE IT YOURS</span><h2>Start with the goal that matters to you.</h2><p>Create your profile and build your personal workspace.</p></div><Link href="/register" className="public-cta large">Join DIEFI <FiHeart /></Link></section>
  </div>;
}
