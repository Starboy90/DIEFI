import Link from "next/link";
import { FiArrowDownRight, FiCheckCircle, FiClipboard, FiMessageCircle, FiShoppingBag, FiTarget } from "react-icons/fi";

const steps = [
  { number: "01", icon: FiTarget, title: "Tell us what matters to you", text: "Set your fitness goal, body details, activity level, diet pattern, preferences and food restrictions. You stay in control of what you share." },
  { number: "02", icon: FiClipboard, title: "Build a plan that fits", text: "Generate a daily, weekly or monthly meal plan. Review ingredients, portions and estimated nutrition, then adjust the plan as your routine changes." },
  { number: "03", icon: FiMessageCircle, title: "Ask questions with context", text: "Your AI coach can use your saved profile and active plan context to help with food swaps, meal timing and practical questions." },
  { number: "04", icon: FiShoppingBag, title: "Make the plan actionable", text: "Turn planned ingredients into a shopping list, tick off items and choose which meals you want to track." }
];

export default function WorkPage() {
  return <div className="marketing-page inner-marketing-page">
    <section className="inner-hero">
      <span className="public-eyebrow"><i /> HOW DIEFI WORKS</span>
      <h1>A clear path from<br /><em>intention to action.</em></h1>
      <p>Four simple steps connect your profile, nutrition plan, AI conversation and everyday follow-through.</p>
      <Link href="/register" className="public-cta large">Get started <FiArrowDownRight /></Link>
    </section>
    <section className="process-list">
      {steps.map(({number,icon:Icon,title,text}) => <article className="process-step" key={number}>
        <div className="process-number">{number}</div><div className="process-icon"><Icon /></div><div className="process-copy"><small>STEP {number}</small><h2>{title}</h2><p>{text}</p></div><FiCheckCircle className="process-check" />
      </article>)}
    </section>
    <section className="work-callout"><div><span className="public-eyebrow">BUILT AROUND YOUR ROUTINE</span><h2>Your plan should work in real life.</h2><p>DIEFI is a planning and guidance tool, not medical care. Nutrition values are estimates, and specialist needs should be discussed with a qualified professional.</p></div><Link href="/about" className="public-secondary">About DIEFI <FiArrowDownRight /></Link></section>
  </div>;
}
