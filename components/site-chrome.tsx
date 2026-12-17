import { contactLinks } from "../app/portfolio";
import ThemeToggle from "./theme-toggle";
import { MobileMenu } from "./mobile-menu";
import { ArrowUpIcon, ArrowUpRightIcon } from "./ui-icons";

const sections = [
  { id: "work", label: "Work" },
  { id: "roadmap", label: "Roadmap" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "credentials", label: "Certificates" },
];

export function SiteHeader({ contactPage = false, home = false }: { contactPage?: boolean; home?: boolean }) {
  const nav = (
    <nav className="site-nav" aria-label="Main navigation">
      {sections.map(({ id, label }) => (
        <a key={id} href={`${home ? "" : "/"}#${id}`}>{label}</a>
      ))}
    </nav>
  );
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header wrap" id="top">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className="wordmark" href="/" aria-label="Temuujin Gerelt-Och home">
          <span className="mark" aria-hidden="true">TG</span><span>Temuujin Gerelt-Och</span>
        </a>
        {nav}
        <div className="header-tools">
          <ThemeToggle />
          <a className="button button-secondary" href="/contact" aria-current={contactPage ? "page" : undefined}>Contact <ArrowUpRightIcon /></a>
          <MobileMenu>{nav}</MobileMenu>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <nav aria-label="Footer">
            {/* Native navigation also works in the vinext Vercel build. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/work">All work</a>
            {sections.slice(1).map(({ id, label }) => <a key={id} href={`/#${id}`}>{label}</a>)}
            <a href="/contact">Contact</a>
          </nav>
          <a className="text-link" href="#top">Back to top <ArrowUpIcon /></a>
        </div>
        <div className="footer-bottom">
          <small>© {new Date().getFullYear()} Temuujin Gerelt-Och</small>
          <div>
            {contactLinks.map(({ label, detail, href, external }) => (
              <a key={href} href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
                {external ? label : detail}{external && <ArrowUpRightIcon />}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
