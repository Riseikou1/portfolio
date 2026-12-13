import ThemeToggle from "./theme-toggle";
import { ArrowUpIcon } from "./ui-icons";

const sections = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "credentials", label: "Certificates" },
];

export function SiteHeader({ contactPage = false }: { contactPage?: boolean }) {
  const home = contactPage ? "/" : "";

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="site-top">
        <header className="site-header wrap" id="top">
          {/* Use native navigation so these links also work in the vinext Vercel build. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a className="wordmark" href="/" aria-label="Temuujin Gerelt-Och home">
            <svg width="32" height="32" viewBox="0 0 32 32" stroke="currentColor" strokeWidth="4" aria-hidden="true">
              <path d="M16 0v32M0 16h32M8 2.14l16 27.72M2.14 8l27.72 16M2.14 24 29.86 8M8 29.86 24 2.14" />
            </svg>
            <span>Temuujin G.</span>
          </a>
          <nav className="site-nav" aria-label="Main navigation">
            {sections.map(({ id, label }) => (
              <a key={id} href={`${home}#${id}`}>{label}</a>
            ))}
            <a href="/contact" aria-current={contactPage ? "page" : undefined}>Contact</a>
          </nav>
          <ThemeToggle />
        </header>
      </div>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer wrap">
      <small>© {new Date().getFullYear()} Temuujin Gerelt-Och</small>
      <a className="text-link" href="#top">Back to top <ArrowUpIcon /></a>
    </footer>
  );
}
