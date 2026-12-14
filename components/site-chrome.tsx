import { contactLinks } from "../app/portfolio";
import ThemeToggle from "./theme-toggle";
import { MobileMenu } from "./mobile-menu";
import { ArrowUpIcon, ArrowUpRightIcon } from "./ui-icons";

const sections = [
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "credentials", label: "Certificates" },
];

function Mark() {
  return (
    <svg width="40" height="42" viewBox="0 0 40 42" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M1 1 38 0 40 40 2 42ZM4 4 5 38 36 37 35 4Z" />
      <path d="M7 7 33 6 32 11 22 11 21 24 17 25 17 11 7 12ZM14 14Q7 16 7 25Q7 37 33 34L33 20 24 20 24 24 29 24 28 30Q10 32 12 23L15 18Z" />
    </svg>
  );
}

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
          <Mark /><span>Temuujin Gerelt-Och</span>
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
