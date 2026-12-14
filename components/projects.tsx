import { projects } from "../app/portfolio";
import { InkText } from "./ink-text";
import { ProjectPreview } from "./project-preview";
import { ArrowUpRightIcon } from "./ui-icons";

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

export function ProjectLinks({ project, study = true }: { project: Project; study?: boolean }) {
  return (
    <div className="actions">
      {study && <a className="button button-primary" href={`/work/${project.slug}`}>Case study <ArrowUpRightIcon /></a>}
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
