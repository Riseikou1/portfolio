import Image from "next/image";
import { DocumentViewer } from "../components/document-viewer";
import { ResumeCard, resumeDocument } from "../components/resume-card";
import { SiteFooter, SiteHeader } from "../components/site-chrome";
import { ArrowDownIcon, ArrowUpRightIcon } from "../components/ui-icons";
import { Branch, Lake, Petals } from "../components/ink-art";
import { InkText } from "../components/ink-text";
import { Preview, ProjectDetails } from "../components/projects";
import { Motion } from "../components/motion";
import { projects, skills, certificateDocuments } from "./portfolio";

function Hero() {
  return (
    <div className="opening" data-scene="">
      <Lake priority />
      <Petals />
      <SiteHeader home />
      <section className="hero wrap" aria-labelledby="intro-title" id="main-content" tabIndex={-1}>
        <h1 id="intro-title" aria-label="Temuujin Gerelt-Och"><InkText>Temuujin</InkText><span className="period">.</span></h1>
        <div className="hero-copy">
          <p className="eyebrow"><InkText>AI Researcher</InkText></p>
          <p className="statement"><InkText>I build research tools and train language models.</InkText></p>
          <p className="intro"><InkText>I study AI and data science at Kookmin University in Seoul, South Korea.</InkText></p>
          <div className="actions">
            <a className="button button-primary" href="#work">View work <ArrowDownIcon /></a>
            <a className="text-link" href={resumeDocument.pdf} target="_blank" rel="noreferrer" data-document-preview="">
              Résumé <ArrowUpRightIcon />
            </a>
          </div>
        </div>
        <ul className="interests" aria-label="Research interests">
          <li>Language models</li>
          <li>Multimodal AI</li>
          <li>World models</li>
        </ul>
      </section>
    </div>
  );
}

function Work() {
  return (
    <section id="work" aria-labelledby="work-title" tabIndex={-1}>
      <div className="work-intro" data-scene="">
        <Lake />
        <Petals />
        <div className="wrap" data-group="">
          <h2 id="work-title"><InkText>Selected work</InkText></h2>
          <p><InkText>Three projects exploring how machines read papers, learn language, and follow human movement.</InkText></p>
        </div>
      </div>
      {projects.map((project, index) => (
        <article className={`featured ${project.slug}`} key={project.slug} data-scene="">
          <Branch index={index} />
          <Petals />
          <div className="project-grid" data-group="">
            <div className="media"><Preview project={project} /></div>
            <ProjectDetails project={project} index={index} featured />
          </div>
          {index === projects.length - 1 && (
            <div className="all-work" data-group="">
              {/* Native navigation also works in the vinext Vercel build. */}
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <a className="button button-secondary" href="/work">All work <ArrowUpRightIcon /></a>
            </div>
          )}
        </article>
      ))}
    </section>
  );
}

function Skills() {
  return (
    <section className="wrap section skills" id="skills" aria-labelledby="skills-title" tabIndex={-1}>
      <div data-group="">
        <h2 id="skills-title"><InkText>Skills &amp; process</InkText></h2>
        <p><InkText>I start with a question, run a small experiment, and look for evidence that might change my answer.</InkText></p>
        <ol className="process">
          {["Question", "Experiment", "Evaluate"].map(step => <li key={step}>{step}</li>)}
        </ol>
      </div>
      <dl data-group="">
        {skills.map(({ label, detail }) => <div key={label}><dt><InkText>{label}</InkText></dt><dd><InkText>{detail}</InkText></dd></div>)}
      </dl>
    </section>
  );
}

function Profile() {
  return (
    <section className="section profile" id="about" aria-labelledby="about-title" tabIndex={-1} data-scene="">
      <Petals />
      <div className="wrap">
        <div className="portrait" data-group="">
          <Image src="/portrait-new.png" alt="Temuujin working on a laptop" width={1086} height={1448} unoptimized />
        </div>
        <div data-group="">
          <h2 id="about-title"><InkText>About me</InkText></h2>
          <p><InkText>I’m Temuujin, a software engineering student at Kookmin University in Seoul. I like working across the whole process, from preparing training data to building an interface where people can try the model.</InkText></p>
          <p><InkText>My research interests are multimodal generative models and world models. I’m curious about how a model can connect what it sees with language and predict what happens next.</InkText></p>
          <a className="button button-primary" href={resumeDocument.pdf} target="_blank" rel="noreferrer" data-document-preview="">View résumé <ArrowUpRightIcon /></a>
        </div>
      </div>
    </section>
  );
}

function Credentials() {
  return (
    <section className="section wrap" id="credentials" aria-labelledby="certificates-title" tabIndex={-1}>
      <div data-group=""><h2 id="certificates-title"><InkText>Résumé &amp; certificates</InkText></h2></div>
      <div className="documents">
        <div data-group=""><ResumeCard /></div>
        <ul className="certificate-gallery">
          {certificateDocuments.map(({ title, date, dateTime, pdf, image, width, height }) => (
            <li key={pdf} data-group="">
              <a href={pdf} target="_blank" rel="noreferrer" data-document-preview="" aria-label={`Preview ${title} certificate`}>
                <div className="certificate-image">
                  <Image src={image} alt="" width={width} height={height} unoptimized />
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
      <main>
        <Hero />
        <Work />
        <Skills />
        <Profile />
        <Credentials />
        <section className="contact-cta" aria-labelledby="get-in-touch" data-scene="">
          <Lake moon />
          <Petals />
          <div className="wrap" data-group="">
            <h2 id="get-in-touch"><InkText>Get in touch</InkText></h2>
            <p><InkText>I’d like to hear about research projects and opportunities to collaborate.</InkText></p>
            <a className="button button-primary" href="/contact">Contact <ArrowUpRightIcon /></a>
          </div>
        </section>
      </main>
      <SiteFooter />
      <DocumentViewer documents={[resumeDocument, ...certificateDocuments]} />
      <Motion />
    </>
  );
}
