import Image from "next/image";
import { projects } from "../app/portfolio";
import { DocumentViewer } from "./document-viewer";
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
  const { summary, pageCount, ...document } = project.portfolio;
  const { pdf, previewImage, width, height } = document;
  const detail = `PDF · ${pageCount} ${pageCount === 1 ? "page" : "pages"}`;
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
      <a className="portfolio-cover" href={pdf} target="_blank" rel="noreferrer" data-document-preview=""
        aria-label={`Preview ${project.title} portfolio cover`}>
        <Image src={previewImage} alt="" width={width} height={height} unoptimized />
      </a>
      <DocumentViewer documents={[{ ...document, title: `${project.title} portfolio`, detail }]} />
    </section>
  );
}

type ExternalProject = Pick<Project, "title" | "demo" | "demoLabel" | "source">;

type ProjectLinksProps =
  | { project: Project; study?: boolean }
  | { project: ExternalProject; study: false };

function ProjectExternalLinks({ project, primary = false }: { project: ExternalProject; primary?: boolean }) {
  const demoLabel = project.demoLabel ?? "Live demo";
  return (
    <>
      <a className={primary ? "button button-primary" : "text-link"} href={project.demo} target="_blank" rel="noreferrer" aria-label={`${demoLabel} for ${project.title}`}>{demoLabel} <ArrowUpRightIcon /></a>
      {project.source && <a className="text-link" href={project.source} target="_blank" rel="noreferrer" aria-label={`GitHub repository for ${project.title}`}>GitHub <ArrowUpRightIcon /></a>}
    </>
  );
}

export function ProjectLinks(props: ProjectLinksProps) {
  const { project } = props;
  const showStudy = props.study !== false;

  return (
    <div className="actions">
      {showStudy && <a className="button button-primary" href={`/work/${props.project.slug}`}>Case study <ArrowUpRightIcon /></a>}
      {showStudy && <PortfolioDownload project={props.project} />}
      <ProjectExternalLinks project={project} primary={!showStudy} />
    </div>
  );
}

export function ProjectDetails({ project, featured, heading: Heading = "h3" }: { project: Project; featured?: boolean; heading?: "h2" | "h3" }) {
  return (
    <div className="project-details">
      <p className="eyebrow">{project.field}</p>
      <Heading><a href={`/work/${project.slug}`}>{project.title}</a></Heading>
      <p>{project.description}</p>
      <ul className="tech" aria-label="Technologies">{project.tech.map(tag => <li key={tag}>{tag}</li>)}</ul>
      {featured ? (
        <div className="featured-links">
          <a className="text-link" href={`/work/${project.slug}`} aria-label={`Case study for ${project.title}`}>Case study <ArrowUpRightIcon /></a>
          <ProjectExternalLinks project={project} />
        </div>
      ) : <ProjectLinks project={project} />}
    </div>
  );
}
