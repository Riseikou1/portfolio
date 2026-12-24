import Image from "next/image";
import { DocumentViewer } from "../components/document-viewer";
import { ResumeCard, resumeDocument } from "../components/resume-card";
import { SiteFooter, SiteHeader } from "../components/site-chrome";
import { ArrowDownIcon, ArrowUpRightIcon } from "../components/ui-icons";
import { Preview, ProjectDetails } from "../components/projects";
import { Skills } from "../components/skills";
import { featuredProjects, certificateDocuments } from "./portfolio";

const milestones = [
  {
    title: "Foundations",
    detail: "Software engineering at Kookmin University",
    href: "#about",
  },
  {
    title: "Applied AI",
    detail: "Research-GAP and Jarvisn’t LLM",
    href: "#work",
  },
  {
    title: "Research direction",
    detail: "Multimodal AI and world models",
    href: "#research-interests",
  },
];

function Opening() {
  return (
    <div className="wrap hero">
      <section className="hero-copy" aria-labelledby="intro-title">
        <p className="eyebrow hero-role">AI &amp; software engineering student</p>
        <h1 id="intro-title">Temuujin <em>Gerelt-Och</em></h1>
        <p className="statement">I train language models and build tools for research.</p>
        <p className="intro">Kookmin University · Seoul, South Korea</p>
        <div className="actions">
          <a className="button button-primary" href="#work">Explore my work <ArrowDownIcon /></a>
          <a className="text-link" href={resumeDocument.pdf} target="_blank" rel="noreferrer" data-document-preview="">
            Résumé <ArrowUpRightIcon />
          </a>
        </div>
      </section>
      <Roadmap />
    </div>
  );
}

function Work() {
  return (
    <section className="wrap section selected" id="work" aria-labelledby="work-title" tabIndex={-1}>
      <div className="section-heading">
        <h2 id="work-title">Selected work</h2>
        {/* Native navigation also works in the vinext Vercel build. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className="button button-secondary" href="/work">All projects <ArrowUpRightIcon /></a>
      </div>
      <div className="featured-list">
        {featuredProjects.map(project => (
          <article className={`featured-card ${project.slug}`} key={project.slug}>
            <ProjectDetails project={project} featured />
            <div className="featured-media"><Preview project={project} /></div>
          </article>
        ))}
      </div>
      <div className="featured-footer">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className="button button-primary" href="/work">All projects <ArrowUpRightIcon /></a>
      </div>
    </section>
  );
}

function Roadmap() {
  return (
    <section className="roadmap" id="roadmap" aria-labelledby="roadmap-title" tabIndex={-1}>
      <h2 id="roadmap-title" className="eyebrow">Roadmap</h2>
      {/* Safari can drop list semantics for lists that hide their native markers. */}
      {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
      <ol className="roadmap-stops" role="list">
        {milestones.map(({ title, detail, href }, index) => (
          <li key={title}>
            <a href={href}>
              <span className="roadmap-number" aria-hidden="true">0{index + 1}</span>
              <span><strong>{title}</strong><small>{detail}</small></span>
              <ArrowUpRightIcon />
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Profile() {
  return (
    <section className="section profile" id="about" aria-labelledby="about-title" tabIndex={-1}>
      <div className="wrap">
        <div className="portrait">
          <Image src="/portrait-new.png" alt="Temuujin working on a laptop" width={1086} height={1448} unoptimized />
        </div>
        <div>
          <h2 id="about-title">About me</h2>
          <p>I’m a software engineering student at Kookmin University. I like working across the whole process, from preparing training data to building an interface where people can try the model.</p>
          <p>In Research-GAP, I focus on tracing claims back to source passages. In Jarvisn’t, I worked on tokenization, model training, and serving the model through a web chat.</p>
          <div className="profile-research" id="research-interests" tabIndex={-1}>
            <h3>Research interests</h3>
            <p>I’m interested in multimodal and world models, particularly how they connect what they see with language and predict what happens next.</p>
          </div>
          <a className="button button-secondary" href={resumeDocument.pdf} target="_blank" rel="noreferrer" data-document-preview="">View résumé <ArrowUpRightIcon /></a>
        </div>
      </div>
    </section>
  );
}

function Credentials() {
  return (
    <section className="section wrap credentials" id="credentials" aria-labelledby="certificates-title" tabIndex={-1}>
      <h2 id="certificates-title">Résumé &amp; certificates</h2>
      <div className="documents">
        <ResumeCard />
        <ul className="certificate-gallery">
          {certificateDocuments.map(({ title, date, dateTime, pdf, previewImage, width, height }) => (
            <li key={pdf}>
              <a href={pdf} target="_blank" rel="noreferrer" data-document-preview="" aria-label={`Preview ${title} certificate`}>
                <div className="certificate-image">
                  <Image src={previewImage} alt="" width={width} height={height} unoptimized />
                </div>
                <h3>{title}</h3>
                <p>Udemy · <time dateTime={dateTime}>{date}</time></p>
                <span className="text-link">View <ArrowUpRightIcon /></span>
              </a>
              <a className="text-link" href={pdf} download aria-label={`Download ${title}`}>Download <ArrowDownIcon /></a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader home />
      <main id="main-content" tabIndex={-1}>
        <Opening />
        <Work />
        <Skills />
        <Profile />
        <Credentials />
        <section className="contact-cta" aria-labelledby="get-in-touch">
          <div className="wrap">
            <div>
              <h2 id="get-in-touch">Get in touch</h2>
              <p>I’m interested in research projects and opportunities to collaborate.</p>
            </div>
            <a className="button button-primary" href="/contact">Contact <ArrowUpRightIcon /></a>
          </div>
        </section>
      </main>
      <SiteFooter />
      <DocumentViewer documents={[resumeDocument, ...certificateDocuments]} />
    </>
  );
}
