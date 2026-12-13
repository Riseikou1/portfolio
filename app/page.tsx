import Image from "next/image";
import { DocumentViewer } from "../components/document-viewer";
import { ResumeCard, resumeDocument } from "../components/resume-card";
import { SiteFooter, SiteHeader } from "../components/site-chrome";
import { ArrowDownIcon, ArrowUpRightIcon } from "../components/ui-icons";

const researchProject = {
  title: "Research GAP",
  field: "Literature analysis",
  description: "I built a workflow that searches OpenAlex, extracts supporting passages, and ties potential research gaps back to the papers. Researchers can inspect the evidence and counterexamples before deciding what to investigate next.",
  demo: "https://research-gap.site",
  prominentDemo: true,
};

const jarvisProject = {
  title: "Jarvisn’t",
  field: "Language model training",
  description: "I adapted nanochat to train a 24-layer decoder-only Transformer on four NVIDIA H100 GPUs. I built the RunPod worker that serves the fine-tuned checkpoint and connected it to the web chat.",
  demo: "https://jarvisnt.vercel.app",
  source: "https://github.com/Riseikou1/Jarvisn-t",
};

const smallerProjects = [
  {
    title: "Hand-tracking canvas",
    field: "Computer vision",
    description: "Draw with hand gestures and export your work as a PNG. I built the browser canvas to process camera frames locally.",
    preview: "/projects/hand-tracking.webp",
    demo: "https://hand-tracking-canvas.vercel.app/",
    source: "https://github.com/Riseikou1/Hand_Tracking_Canvas",
  },
  {
    title: "Deal detection system",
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
    <div className="project-details" data-reveal="">
      <p className="project-field">{field}</p>
      <h3>{title}</h3>
      <p>{description}</p>
      {demo && (
        <div className="project-links">
          <a className={prominentDemo ? "button button-primary" : "text-link accent-link"} href={demo} target="_blank" rel="noreferrer" aria-label={`Live demo for ${title}`}>
            Live demo <ArrowUpRightIcon />
          </a>
          {source && (
            <a className="text-link" href={source} target="_blank" rel="noreferrer" aria-label={`Source code for ${title}`}>
              Source code <ArrowUpRightIcon />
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
              <h1 id="intro-title">Temuujin <span>Gerelt-Och</span></h1>
              <p>I’m an AI and data science student at Kookmin University in Seoul. I build tools for research and train language models to understand how they work.</p>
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

        <div className="wrap">
          <section className="section work-section" id="work" aria-labelledby="work-title" data-reveal-scope="" tabIndex={-1}>
            <h2 id="work-title" data-reveal="">Selected Work</h2>
            <div className="featured-projects">
              <article className="featured-project research-feature">
                <figure className="project-preview research-preview" data-reveal="" data-reveal-entrance="">
                  <div className="preview-window">
                    <Image src="/projects/research-gap-evidence.webp" alt="Research GAP’s sample asks whether retrieval reduces hallucinations in multilingual medical QA. The evidence summary highlights limited coverage of low-resource languages and clinical validation." width={1050} height={617} unoptimized />
                  </div>
                  <figcaption>
                    <p>Research GAP’s public sample analysis</p>
                    <p>
                      <a href="https://arxiv.org/abs/2404.05590" target="_blank" rel="noreferrer">MedExpQA</a>, a related benchmark, reported lower medical QA accuracy outside English.
                    </p>
                  </figcaption>
                </figure>
                <ProjectDetails {...researchProject} />
              </article>
              <article className="featured-project jarvis-feature">
                <ProjectDetails {...jarvisProject} />
                <figure className="training-preview" data-reveal="">
                  <figcaption>
                    <span>Documented training and evaluation</span>
                    <a className="text-link accent-link" href={`${jarvisProject.source}#current-status`} target="_blank" rel="noreferrer">
                      Repository notes <ArrowUpRightIcon />
                    </a>
                  </figcaption>
                  <dl>
                    <div><dt>Pretraining</dt><dd>Base checkpoint at step 5,568</dd></div>
                    <div><dt>Fine-tuning</dt><dd>Chat checkpoint at step 467</dd></div>
                    <div><dt>Evaluation tools</dt><dd>CORE tasks and bits per byte</dd></div>
                  </dl>
                </figure>
              </article>
            </div>
            <div className="smaller-projects">
              {smallerProjects.map(({ preview, ...project }) => (
                <article className={preview ? "smaller-project smaller-project-with-preview" : "smaller-project"} key={project.title}>
                  {preview && (
                    <div className="small-project-preview" data-reveal="">
                      <Image src={preview} alt="AirDraw drawing canvas with a sample brush stroke" width={530} height={665} unoptimized />
                    </div>
                  )}
                  <ProjectDetails {...project} />
                </article>
              ))}
            </div>
          </section>

          <section className="section" id="about" aria-labelledby="about-title" data-reveal-scope="" tabIndex={-1}>
            <h2 id="about-title" data-reveal="">About</h2>
            <div className="about-grid">
              <div>
                <div className="about-copy" data-reveal="">
                  <p>I study at Kookmin University in Seoul. I like tracing how an idea becomes a working system, from preparing data and training a model to building something people can use.</p>
                  <p>My research interests are multimodal generative models and world models.</p>
                </div>
                <div className="skills" data-reveal="">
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

          <section className="section" id="credentials" aria-labelledby="certificates-title" data-reveal-scope="" tabIndex={-1}>
            <h2 id="certificates-title" data-reveal="">Certificates</h2>
            <ul className="certificate-gallery">
              {certificateDocuments.map(({ title, date, dateTime, pdf, image, width, height }) => (
                <li key={pdf} data-reveal="">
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

          <section className="section contact-cta" aria-labelledby="get-in-touch" data-reveal-scope="">
            <div>
              <h2 id="get-in-touch" data-reveal="">Get in touch</h2>
              <p data-reveal="">I’d like to hear about research projects and opportunities to collaborate.</p>
            </div>
            <a className="button button-primary" href="/contact" data-reveal="">Contact <ArrowUpRightIcon /></a>
          </section>
        </div>
      </main>
      <SiteFooter />
      <DocumentViewer documents={previewDocuments} />
    </>
  );
}
