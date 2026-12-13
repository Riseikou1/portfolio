import type { Metadata } from "next";
import { DocumentViewer } from "../../components/document-viewer";
import { ResumeCard, resumeDocument } from "../../components/resume-card";
import { SiteFooter, SiteHeader } from "../../components/site-chrome";
import { ArrowUpRightIcon } from "../../components/ui-icons";

export const metadata: Metadata = {
  title: "Contact — Temuujin Gerelt-Och",
  description: "Get in touch with Temuujin Gerelt-Och about research, AI projects, and collaboration.",
};

const contactLinks = [
  { label: "Email", detail: "temka4705@gmail.com", href: "mailto:temka4705@gmail.com" },
  { label: "Phone", detail: "+82 10-8089-3208", href: "tel:+821080893208" },
  { label: "LinkedIn", detail: "Temuujin Gerelt-Och", href: "https://www.linkedin.com/in/temuujin-gerelt-och/", external: true },
  { label: "GitHub", detail: "Riseikou1", href: "https://github.com/Riseikou1", external: true },
];

export default function Contact() {
  return (
    <>
      <SiteHeader contactPage />
      <main className="contact-main" id="main-content" tabIndex={-1}>
        <div className="contact-layout wrap">
          <section className="contact-intro" aria-labelledby="contact-title">
            <h1 id="contact-title">Contact<span className="period">.</span></h1>
            <p>Get in touch about research, AI projects, or an idea you’d like to explore together.</p>
            <ul className="contact-list" aria-label="Ways to get in touch">
              {contactLinks.map(({ label, detail, href, external }) => (
                <li key={label}>
                  <a href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
                    <span className="contact-label">{label}</span>
                    <span className="contact-detail">{detail}</span>
                    <ArrowUpRightIcon />
                  </a>
                </li>
              ))}
            </ul>
          </section>
          <ResumeCard heading="h2" />
        </div>
      </main>
      <SiteFooter />
      <DocumentViewer documents={[resumeDocument]} />
    </>
  );
}
