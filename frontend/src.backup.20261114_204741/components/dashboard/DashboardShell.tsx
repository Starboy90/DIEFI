"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FiActivity, FiGrid, FiMessageCircle, FiShoppingBag, FiUser, FiMenu, FiX, FiLogOut, FiChevronDown, FiBell } from "react-icons/fi";
import { authService } from "@/services/auth.service";
const links = [
  { href: "/dashboard", label: "Overview", icon: FiGrid },
  { href: "/diet-planner", label: "Diet planner", icon: FiActivity },
  { href: "/ai-coach", label: "AI coach", icon: FiMessageCircle },
  { href: "/shopping-list", label: "Shopping list", icon: FiShoppingBag },
  { href: "/profile", label: "My profile", icon: FiUser }
];
export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname(); const router = useRouter(); const [open, setOpen] = useState(false); const [userName, setUserName] = useState("DIEFI Member");
  useEffect(() => { if (!authService.hasSession()) { router.replace("/login"); return; } const user = authService.currentUser(); if (user?.name) setUserName(user.name); }, [router]);
  const logout = async () => { await authService.logout(); router.replace("/login"); };
  const title = links.find(x => x.href === pathname)?.label || "Workspace";
  return <div className="dashboard-layout"><aside className={`sidebar ${open ? "sidebar-open" : ""}`}><Link className="sidebar-brand" href="/dashboard"><span className="brand-symbol"><FiActivity/></span><span>DIEFI<span className="brand-dot">.</span></span></Link><div className="sidebar-section-label">WORKSPACE</div><nav className="side-nav">{links.map(item => { const Icon = item.icon; const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href)); return <Link href={item.href} key={item.href} className={`side-link ${active ? "active" : ""}`} onClick={()=>setOpen(false)}><Icon/><span>{item.label}</span>{item.label === "AI coach" && <i className="nav-accent"/>}</Link>; })}</nav><div className="sidebar-spacer"/><div className="sidebar-tip"><span className="tip-icon">✳</span><b>Progress, not perfection.</b><p>Build a routine that works for your life, one choice at a time.</p><Link href="/ai-coach">Talk to your coach <span>↗</span></Link></div><div className="sidebar-account"><span className="account-avatar">{userName.slice(0,1).toUpperCase()}</span><span className="account-copy"><b>{userName}</b><small>Personal account</small></span><button onClick={logout} title="Sign out"><FiLogOut/></button></div><button className="sidebar-close" onClick={()=>setOpen(false)}><FiX/></button></aside><div className="dashboard-main"><header className="topbar"><button className="mobile-menu" onClick={()=>setOpen(true)} aria-label="Open navigation"><FiMenu/></button><div className="topbar-crumb"><span>Workspace</span><i>/</i><b>{title}</b></div><div className="topbar-actions"><span className="demo-status"><i/> {process.env.NEXT_PUBLIC_DEMO_MODE !== "false" ? "Demo workspace" : "Connected"}</span><button className="topbar-icon" aria-label="Notifications"><FiBell/></button><div className="topbar-user"><span className="account-avatar small-avatar">{userName.slice(0,1).toUpperCase()}</span><FiChevronDown/></div></div></header><main className="dashboard-content">{children}</main></div>{open&&<button className="sidebar-scrim" onClick={()=>setOpen(false)} aria-label="Close menu"/>}</div>;
}
