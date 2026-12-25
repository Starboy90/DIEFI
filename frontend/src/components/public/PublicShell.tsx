import Link from "next/link";
import { FiActivity, FiArrowUpRight } from "react-icons/fi";

const links = [
  { href: "/", label: "Home" },
  { href: "/work", label: "How it works" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
];

export function PublicShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="public-site">
      <header className="public-header">
        <Link href="/" className="public-brand" aria-label="DIEFI home">
          <span className="brand-symbol"><FiActivity /></span>
          <span>DIEFI<span className="brand-dot">.</span></span>
        </Link>
        <nav className="public-nav" aria-label="Main navigation">
          {links.map((link) => <Link href={link.href} key={link.href}>{link.label}</Link>)}
        </nav>
        <div className="public-actions">
          <Link href="/login" className="public-login">Log in</Link>
          <Link href="/register" className="public-cta">Get started <FiArrowUpRight /></Link>
        </div>
      </header>
      <main className="public-main">{children}</main>
      <footer className="public-footer">
        <div className="public-footer-brand">
          <Link href="/" className="public-brand"><span className="brand-symbol"><FiActivity /></span><span>DIEFI<span className="brand-dot">.</span></span></Link>
          <p>Fitness and nutrition guidance designed around real life.</p>
        </div>
        <div className="public-footer-links">
          {links.map((link) => <Link href={link.href} key={link.href}>{link.label}</Link>)}
          <Link href="/login">Member login</Link>
        </div>
        <small>© {new Date().getFullYear()} DIEFI. Move with intention.</small>
      </footer>
    </div>
  );
}
