import Image from "next/image";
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
            <Image src="/logo.png" alt="" width={30} height={30} unoptimized />
            <span>Temuujin Gerelt-Och</span>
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
