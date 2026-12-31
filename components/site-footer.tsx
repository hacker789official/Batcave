import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__row">
          <Link className="site-footer__brand" href="/" aria-label="Batcave home">
            <img src="/images/batcave-emblem.webp" alt="" width="36" height="27" />
            <span>BATCAVE</span>
          </Link>
          <nav className="site-footer__links" aria-label="Footer navigation">
            <Link href="/#projects">Projects</Link>
            <Link href="/#about">About</Link>
            <a href="https://github.com/hacker789official" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.instagram.com/batcave.lab/" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://arnavrana.netlify.app" target="_blank" rel="noopener noreferrer">Founder</a>
            <a href="mailto:arnavrana.dev@gmail.com">arnavrana.dev@gmail.com</a>
          </nav>
        </div>
        <div className="site-footer__legal">
          <span>© {new Date().getFullYear()} Batcave. Independent software, built with intention.</span>
          <span>Founded by Arnav Rana</span>
        </div>
      </div>
    </footer>
  );
}
