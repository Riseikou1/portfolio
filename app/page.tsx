import Image from "next/image";
import { ProjectPreview } from "../components/project-preview";
import { DocumentViewer } from "../components/document-viewer";
import { ResumeCard, resumeDocument } from "../components/resume-card";
import { SiteFooter, SiteHeader } from "../components/site-chrome";
import { ArrowDownIcon, ArrowUpRightIcon } from "../components/ui-icons";

const researchProject = {
  title: "Research GAP",
  field: "Literature analysis",
  description: "I built a tool that retrieves papers from OpenAlex and links each passage to its source. It weighs evidence for and against a proposed research gap so researchers can check the assessment.",
  demo: "https://research-gap.site",
  prominentDemo: true,
};

const jarvisProject = {
  title: "Jarvisn’t",
  field: "Language model training",
  description: "I adapted nanochat to train a 24-layer decoder-only Transformer on four NVIDIA H100 GPUs. I built a RunPod inference worker to serve the fine-tuned model in a web chat.",
  demo: "https://jarvisnt.vercel.app",
  source: "https://github.com/Riseikou1/Jarvisn-t",
  prominentDemo: true,
};

const smallerProjects = [
  {
    title: "Hand-tracking Canvas",
    field: "Computer vision",
    description: "Draw with hand gestures and export your work as a PNG. I built the browser canvas to process camera frames locally.",
    preview: "/projects/hand-tracking.webp",
    demo: "https://hand-tracking-canvas.vercel.app/",
    source: "https://github.com/Riseikou1/Hand_Tracking_Canvas",
  },
  {
    title: "Deal Detection",
    field: "Applied machine learning",
    description: "I built a system that parses store listings, estimates fair prices with machine learning, and flags items priced below the estimate.",
  },
];

const skills = [
  { label: "Programming & tools", detail: "Python, JavaScript, Java, C++, Bash, MySQL, Git and GitHub" },
  { label: "Machine learning", detail: "PyTorch, scikit-learn, neural networks, transformers, cross-attention, computer vision and LLMs" },
  { label: "Research & data", detail: "Data processing and research synthesis" },
  { label: "Training & inference", detail: "Exploring the Muon optimizer, FlashAttention-3, multi-GPU training (DDP and FSDP), mixed precision and GPU profiling" },
];

const certificates = [
  { title: "Machine Learning A–Z", date: "Nov 2, 2024", dateTime: "2024-11-02", file: "Machine_Learning_Certificate" },
  { title: "Artificial Intelligence A–Z", date: "Nov 12, 2024", dateTime: "2024-11-12", file: "AI_Certificate" },
  { title: "Deep Learning A–Z", date: "Jan 1, 2025", dateTime: "2025-01-01", file: "Deep_Learning_Certificate" },
  { title: "LLM Engineering", date: "Jan 25, 2025", dateTime: "2025-01-25", file: "LLM_Certificate" },
  { title: "Deep Learning & Computer Vision", date: "Jan 28, 2025", dateTime: "2025-01-28", file: "Computer_Vision" },
];

const certificateDocuments = certificates.map(({ title, date, dateTime, file }) => ({
  title,
  detail: `Udemy · ${date}`,
  date,
  dateTime,
  pdf: `/certificates/${file}.pdf`,
  image: `/certificates/${file}.png`,
  width: 900,
  height: 670,
}));

const previewDocuments = [resumeDocument, ...certificateDocuments];

function ProjectDetails({ title, field, description, demo, source, prominentDemo = false }: {
  title: string;
  field: string;
  description: string;
  demo?: string;
  source?: string;
  prominentDemo?: boolean;
}) {
  return (
    <div className="project-details">
      <p className="project-field">{field}</p>
      <h3>{title}</h3>
      <p>{description}</p>
      {demo && (
        <div className="project-links">
          <a className={prominentDemo ? "button button-primary" : "text-link accent-link"} href={demo} target="_blank" rel="noreferrer" aria-label={`Live demo for ${title}`}>
            Live demo <ArrowUpRightIcon />
          </a>
          {source && (
            <a className="text-link" href={source} target="_blank" rel="noreferrer" aria-label={`GitHub repository for ${title}`}>
              GitHub <ArrowUpRightIcon />
            </a>
          )}
        </div>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <section className="hero" aria-labelledby="intro-title">
          <div className="hero-inner wrap">
            <div className="hero-copy">
              <h1 id="intro-title">Temuujin <span>Gerelt-Och<span className="period">.</span></span></h1>
              <p className="statement">I build research tools and train language models.</p>
              <p className="affiliation">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.8" />
                </svg>
                Kookmin University <span>·</span> Seoul, South Korea
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#work">View work <ArrowDownIcon /></a>
                <a className="button button-secondary" href={resumeDocument.pdf} target="_blank" rel="noreferrer" data-document-preview="">
                  Preview résumé <ArrowUpRightIcon />
                </a>
              </div>
            </div>
            <div className="hero-portrait">
              <Image src="/portrait-new.png" alt="Temuujin working on a laptop" width={1086} height={1448} loading="eager" unoptimized />
            </div>
          </div>
        </section>

        <section className="section work-section" id="work" aria-labelledby="work-title" tabIndex={-1}>
          <div className="wrap">
            <h2 id="work-title">Selected <em>Work</em></h2>
            <article className="featured-project research">
              <ProjectDetails {...researchProject} />
              <ProjectPreview
                title={researchProject.title}
                src="/projects/research-gap-evidence.webp"
                alt="The Research GAP sample shows limited evidence on low-resource languages and clinical validation for retrieval-augmented medical question answering."
                width={1050}
                height={617}
                reveal
              >
                <a className="text-link accent-link" href="https://arxiv.org/abs/2404.05590" target="_blank" rel="noreferrer">
                  Related benchmark · MedExpQA <ArrowUpRightIcon />
                </a>
              </ProjectPreview>
            </article>
            <article className="featured-project jarvis">
              <ProjectDetails {...jarvisProject} />
              <ProjectPreview
                title={jarvisProject.title}
                src="/projects/jarvisnt.webp"
                alt="Jarvisn’t chat interface with a message composer and a notice about the experimental model."
                width={960}
                height={620}
              />
            </article>
            <div className="smaller-projects">
              {smallerProjects.map(({ preview, ...project }) => (
                <article className={preview ? "smaller-project smaller-project-with-preview" : "smaller-project"} key={project.title}>
                  {preview && (
                    <div className="small-project-preview">
                      <Image src={preview} alt="AirDraw drawing canvas with a sample brush stroke" width={530} height={665} unoptimized />
                    </div>
                  )}
                  <ProjectDetails {...project} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <div className="wrap">
          <section className="section" id="about" aria-labelledby="about-title" tabIndex={-1}>
            <h2 id="about-title">About</h2>
            <div className="about-grid">
              <div>
                <div className="about-copy">
                  <p>I study AI and data science at Kookmin University. I like working across the whole process, from preparing training data to building an interface where people can try the model.</p>
                  <p>My research interests are multimodal generative models and world models.</p>
                </div>
                <div className="skills">
                  <h3>Skills</h3>
                  <dl>
                    {skills.map(({ label, detail }) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{detail}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
              <ResumeCard />
            </div>
          </section>

          <section className="section" id="credentials" aria-labelledby="certificates-title" tabIndex={-1}>
            <h2 id="certificates-title">Certificates</h2>
            <ul className="certificate-gallery">
              {certificateDocuments.map(({ title, date, dateTime, pdf, image, width, height }) => (
                <li key={pdf}>
                  <a className="certificate-card" href={pdf} target="_blank" rel="noreferrer" data-document-preview="" aria-label={`Preview ${title} certificate`}>
                    <div className="certificate-image">
                      <Image src={image} alt="" width={width} height={height} unoptimized />
                    </div>
                    <div className="certificate-info">
                      <div>
                        <h3>{title}</h3>
                        <p>Udemy · <time dateTime={dateTime}>{date}</time></p>
                      </div>
                      <ArrowUpRightIcon />
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section className="section contact-cta" aria-labelledby="get-in-touch">
            <div>
              <h2 id="get-in-touch">Get in touch</h2>
              <p>I’d like to hear about research projects and opportunities to collaborate.</p>
            </div>
            <a className="button button-primary" href="/contact">Contact <ArrowUpRightIcon /></a>
          </section>
        </div>
      </main>
      <SiteFooter />
      <DocumentViewer documents={previewDocuments} />
    </>
  );
}
