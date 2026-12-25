 "use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { FiArrowUpRight, FiActivity, FiTarget, FiCoffee, FiCheckCircle, FiCalendar, FiMessageCircle, FiPlus, FiClock, FiZap } from "react-icons/fi";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { store } from "@/lib/storage";
import type { DietPlan, DietProfile, PlanDay } from "@/types";

const goalText: Record<string, string> = {
  WEIGHT_LOSS: "Lose weight", WEIGHT_GAIN: "Gain weight", MUSCLE_GAIN: "Build muscle",
  MAINTENANCE: "Maintain weight", GENERAL_FITNESS: "General fitness", SPORTS_PERFORMANCE: "Sports performance"
};

export default function DashboardPage() {
  const [profile, setProfile] = useState<DietProfile | null>(null);
  const [plan, setPlan] = useState<DietPlan | null>(null);
  const [selectedDay, setSelectedDay] = useState(0);

  useEffect(() => {
    setProfile(store.profile());
    setPlan(store.plan());
  }, []);

  const day: PlanDay | undefined = plan?.days[Math.min(selectedDay, Math.max(0, (plan?.days.length || 1) - 1))];
  const meals = day?.meals || [];
  const totals = useMemo(() => meals.reduce((total, meal) => ({
    calories: total.calories + meal.calories,
    protein: total.protein + meal.protein,
    carbs: total.carbs + meal.carbs,
    fat: total.fat + meal.fat
  }), { calories: 0, protein: 0, carbs: 0, fat: 0 }), [meals]);

  const macroEnergy = totals.protein * 4 + totals.carbs * 4 + totals.fat * 9;
  const proteinPct = macroEnergy ? Math.round((totals.protein * 4 / macroEnergy) * 100) : 34;
  const carbsPct = macroEnergy ? Math.round((totals.carbs * 4 / macroEnergy) * 100) : 44;
  const fatPct = Math.max(0, 100 - proteinPct - carbsPct);
  const ringStyle = { background: `conic-gradient(#20d6c4 0 ${proteinPct}%, #ff8b78 ${proteinPct}% ${proteinPct + carbsPct}%, #9874e8 ${proteinPct + carbsPct}% 100%)` };

  const plannedDays = plan?.days.slice(0, 7) || [];
  const chooseDay = (index: number) => setSelectedDay(Math.min(index, Math.max(0, (plan?.days.length || 1) - 1)));

  return <>
    <PageHeader
      eyebrow="YOUR PERSONAL WORKSPACE"
      title="Discover"
      description="Explore your plan, review your daily nutrition and keep your next step in view."
      action={<Link className="button-primary" href="/diet-planner"><FiPlus /> {plan ? "Open my plans" : "Create my plan"}</Link>}
    />

    <section className="discover-strip" aria-label="Explore DIEFI tools">
      <article className="discover-card discover-photo-one">
        <span className="discover-card-kicker">PLAN YOUR DAY</span>
        <div><h2>Nutrition<br />that fits.</h2><p>Make your everyday meals work for your goals.</p><Link href="/diet-planner">Explore plans <FiArrowUpRight /></Link></div>
      </article>
      <article className="discover-card discover-photo-two">
        <span className="discover-card-kicker">YOUR ROUTINE</span>
        <div><h2>Progress<br />with purpose.</h2><p>Small steps. A rhythm you can return to.</p><Link href="/profile">View profile <FiArrowUpRight /></Link></div>
      </article>
      <article className="discover-focus-card">
        <div className="focus-orbit focus-orbit-one" /><div className="focus-orbit focus-orbit-two" />
        <span className="focus-kicker"><FiZap /> DIEFI PERSONAL SPACE</span>
        <h2>{profile ? goalText[profile.goal] : "Find your balance"}<br /><em>starts here.</em></h2>
        <p>{profile ? "Your saved profile is ready. Review your plan or ask the coach for a practical adjustment." : "Set your goal and preferences to create a nutrition plan shaped around you."}</p>
        <div className="focus-footer"><span>01 <small>/ 03</small></span><Link href={profile ? "/diet-planner" : "/register"}>{profile ? "View plan" : "Get started"} <FiArrowUpRight /></Link></div>
      </article>
      <article className="discover-card discover-photo-three">
        <span className="discover-card-kicker">AI COACH</span>
        <div><h2>Questions<br />welcome.</h2><p>Keep your profile and plan in context.</p><Link href="/ai-coach">Talk to coach <FiArrowUpRight /></Link></div>
      </article>
    </section>

    <section className="discover-panel-grid">
      <article className="dark-panel progress-panel">
        <div className="dark-panel-heading"><div><span className="dashboard-kicker">DAILY PROGRESS</span><h2>Nutrition snapshot</h2></div><span className="period-pill">Selected day</span></div>
        {plan && meals.length ? <>
          <div className="progress-content">
            <div className="nutrition-ring" style={ringStyle}><div><b>{totals.calories.toLocaleString("en-IN")}</b><span>kcal planned</span></div></div>
            <div className="macro-list">
              <div className="macro-row"><i className="macro-dot protein-dot" /><span><b>Protein</b><small>Planned for this day</small></span><strong>{totals.protein}g</strong></div>
              <div className="macro-row"><i className="macro-dot carbs-dot" /><span><b>Carbs</b><small>Planned for this day</small></span><strong>{totals.carbs}g</strong></div>
              <div className="macro-row"><i className="macro-dot fat-dot" /><span><b>Fat</b><small>Planned for this day</small></span><strong>{totals.fat}g</strong></div>
            </div>
          </div>
          <div className="progress-footer"><FiCheckCircle /><span>{meals.filter(meal => meal.eaten).length} of {meals.length} meals marked as eaten</span><Link href="/diet-planner">View plan <FiArrowUpRight /></Link></div>
        </> : <div className="dashboard-empty"><div className="empty-symbol"><FiActivity /></div><b>Your nutrition snapshot will appear here.</b><p>Create a plan to see estimated calories and macronutrients.</p><Link className="button-primary" href="/diet-planner">Create a plan <FiArrowUpRight /></Link></div>}
      </article>

      <article className="dark-panel calendar-panel">
        <div className="dark-panel-heading"><div><span className="dashboard-kicker">YOUR SCHEDULE</span><h2>{day ? new Date(`${day.date}T00:00:00`).toLocaleDateString("en-IN", { month: "long", year: "numeric" }) : "Plan calendar"}</h2></div><Link href="/diet-planner" className="calendar-open">Open plans <FiArrowUpRight /></Link></div>
        {plannedDays.length ? <>
          <div className="calendar-week">
            {plannedDays.map((item, index) => <button key={`${item.date}-${index}`} className={index === selectedDay ? "selected" : ""} onClick={() => chooseDay(index)}>
              <small>{item.day.slice(0, 3)}</small><b>{new Date(`${item.date}T00:00:00`).getDate()}</b>
            </button>)}
          </div>
          <div className="calendar-meals">
            {meals.slice(0, 3).map(meal => <div className="calendar-meal" key={meal.id}>
              <span className="calendar-meal-icon">{meal.type.toLowerCase().includes("break") ? "☀" : meal.type.toLowerCase().includes("dinner") ? "☾" : "✳"}</span>
              <div><b>{meal.title}</b><small><FiClock /> {meal.type} · {meal.time}</small></div>
              <span className="calendar-meal-kcal">{meal.calories} kcal</span>
            </div>)}
          </div>
        </> : <div className="dashboard-empty compact"><div className="empty-symbol"><FiCalendar /></div><b>Your plan calendar is waiting.</b><p>Generate a meal plan to see each day here.</p><Link href="/diet-planner" className="button-outline">Build my plan <FiArrowUpRight /></Link></div>}
      </article>
    </section>

    <div className="section-heading dashboard-section-heading">
      <div><span className="eyebrow">YOUR SNAPSHOT</span><h2>Workspace overview</h2></div>
      <span className="date-chip"><FiCalendar /> {new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</span>
    </div>
    <section className="metric-grid">
      <Metric icon={<FiTarget />} label="Primary goal" value={profile ? goalText[profile.goal] : "Not set"} sub={profile ? "Your chosen focus" : "Add your profile"} />
      <Metric icon={<FiActivity />} label="Plan duration" value={plan ? plan.duration.toLowerCase() : "—"} sub={plan ? `${plan.days.length} planned days` : "No active plan"} />
      <Metric icon={<FiCoffee />} label="Meals planned" value={String(plan?.days.flatMap(item => item.meals).length || "—")} sub="In your current plan" />
      <Metric icon={<FiCheckCircle />} label="Meals checked" value={String(plan?.days.flatMap(item => item.meals).filter(meal => meal.eaten).length || 0)} sub="Tracked by you" />
    </section>

    <section className="home-grid discover-lower-grid">
      <div className="surface-card">
        <div className="card-heading"><div><span className="eyebrow">UP NEXT</span><h3>{plan ? "Your next meal" : "Start with your first plan"}</h3></div><Link href="/diet-planner" className="inline-link">Open planner <FiArrowUpRight /></Link></div>
        {plan?.days[0]?.meals.slice(0, 2).map(meal => <div className="upcoming-meal" key={meal.id}><span className="meal-mark">✳</span><span className="meal-detail"><b>{meal.title}</b><small>{meal.type} · {meal.time}</small></span><span className="meal-cals">{meal.calories} kcal</span></div>)}
        {!plan && <div className="empty-inline"><p>Your personalized meal plan will show up here after setup.</p><Link href="/diet-planner" className="button-primary">Create a plan <FiArrowUpRight /></Link></div>}
      </div>
      <div className="surface-card coach-card"><div className="coach-icon"><FiMessageCircle /></div><span className="eyebrow">DIEFI AI COACH</span><h3>Questions are part of progress.</h3><p>Ask about food swaps, ingredients, timing or the routine you are building. Your saved profile can stay in context.</p><Link href="/ai-coach" className="button-outline">Start a conversation <FiArrowUpRight /></Link></div>
    </section>
  </>;
}

function Metric({ icon, label, value, sub }: { icon: React.ReactNode; label: string; value: string; sub: string }) {
  return <div className="metric-card"><span className="metric-icon">{icon}</span><small>{label}</small><b>{value}</b><span className="metric-sub">{sub}</span></div>;
}
