import Image from "next/image";
import { projects } from "../app/portfolio";
import { DocumentViewer } from "./document-viewer";
import { InkText } from "./ink-text";
import { ProjectPreview } from "./project-preview";
import { ArrowDownIcon, ArrowUpRightIcon } from "./ui-icons";

type Project = typeof projects[number];

export function Preview({ project }: { project: Project }) {
  return (
    <ProjectPreview title={project.title} {...project.media}>
      {project.slug === "research-gap" && (
        <a className="text-link" href="https://arxiv.org/abs/2404.05590" target="_blank" rel="noreferrer">
          Related benchmark · MedExpQA <ArrowUpRightIcon />
        </a>
      )}
    </ProjectPreview>
  );
}

function PortfolioDownload({ project }: { project: Project }) {
  if (!project.portfolio) return null;
  return (
    <a className="text-link" href={project.portfolio.pdf} download aria-label={`Download PDF for ${project.title}`}>
      Download PDF <ArrowDownIcon />
    </a>
  );
}

export function ProjectPortfolio({ project }: { project: Project }) {
  if (!project.portfolio) return null;
  const { summary, ...document } = project.portfolio;
  const { pdf, images, width, height } = document;
  const detail = `PDF · ${images.length} pages`;
  return (
    <section className="study-grid study-portfolio" aria-labelledby="portfolio-title">
      <div>
        <p className="eyebrow">{detail}</p>
        <h2 id="portfolio-title">Project portfolio</h2>
        <p>{summary}</p>
        <div className="actions">
          <a className="button button-secondary" href={pdf} target="_blank" rel="noreferrer">
            Open PDF <ArrowUpRightIcon />
          </a>
          <PortfolioDownload project={project} />
        </div>
      </div>
      <div className="portfolio-pages">
        {images.map((src, index) => (
          <a key={src} href={`${pdf}#page=${index + 1}`} target="_blank" rel="noreferrer" data-document-preview=""
            aria-label={`Preview ${project.title} portfolio, page ${index + 1}`}>
            <Image src={src} alt="" width={width} height={height} unoptimized />
          </a>
        ))}
      </div>
      <DocumentViewer documents={[{ ...document, title: project.title, detail }]} />
    </section>
  );
}

export function ProjectLinks({ project, study = true }: { project: Project; study?: boolean }) {
  return (
    <div className="actions">
      {study && <a className="button button-primary" href={`/work/${project.slug}`}>Case study <ArrowUpRightIcon /></a>}
      {study && <PortfolioDownload project={project} />}
      <a className={study ? "text-link" : "button button-primary"} href={project.demo} target="_blank" rel="noreferrer" aria-label={`Live demo for ${project.title}`}>Live demo <ArrowUpRightIcon /></a>
      {project.source && <a className="text-link" href={project.source} target="_blank" rel="noreferrer" aria-label={`GitHub repository for ${project.title}`}>GitHub <ArrowUpRightIcon /></a>}
    </div>
  );
}

export function ProjectDetails({ project, index, featured, heading: Heading = "h3" }: { project: Project; index: number; featured?: boolean; heading?: "h2" | "h3" }) {
  return (
    <div className="project-details">
      <p className="eyebrow"><span>0{index + 1}</span> <span><InkText>{project.field}</InkText></span></p>
      <Heading><a href={`/work/${project.slug}`}><InkText>{project.title}</InkText></a></Heading>
      <p><InkText>{project.description}</InkText></p>
      <ul className="tech">{project.tech.map(tag => <li key={tag}>{tag}</li>)}</ul>
      <ProjectLinks project={project} study={!featured} />
      {featured && <a className="story" href={`/work/${project.slug}`}>Case study <ArrowUpRightIcon /></a>}
    </div>
  );
}
