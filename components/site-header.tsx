import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const navItems = [
  { href: "/#projects", label: "Projects" },
  { href: "/#approach", label: "Approach" },
  { href: "/#about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link className="brand" href="/" aria-label="Batcave home">
          <img src="/images/batcave-emblem.webp" alt="" width="52" height="30" />
          <span>BATCAVE</span>
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
          <a
            className="site-nav__cta"
            href="https://github.com/hacker789official"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub <ArrowUpRight aria-hidden="true" size={15} />
          </a>
        </nav>
        <details className="mobile-nav">
          <summary>Menu</summary>
          <nav className="mobile-nav__panel" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
            <a href="https://github.com/hacker789official" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}
