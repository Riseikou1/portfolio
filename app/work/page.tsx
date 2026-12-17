import { dealDetection, projects } from "../portfolio";
import { ProjectPreview } from "../../components/project-preview";
import { Preview, ProjectDetails, ProjectLinks } from "../../components/projects";
import { SiteFooter, SiteHeader } from "../../components/site-chrome";

export const metadata = { title: "All work — Temuujin Gerelt-Och" };

export default function Work() {
  return (
    <>
      <SiteHeader />
      <main className="wrap collection section" id="main-content" tabIndex={-1}>
        <h1>All work</h1>
        {projects.map(project => (
          <article key={project.slug} className={project.slug}>
            <div className="media"><Preview project={project} /></div>
            <ProjectDetails heading="h2" project={project} />
          </article>
        ))}
        <article>
          <div className="media"><ProjectPreview title={dealDetection.title} {...dealDetection.media} /></div>
          <div className="project-details">
            <p className="eyebrow">{dealDetection.field}</p>
            <h2>{dealDetection.title}</h2>
            <p>{dealDetection.description}</p>
            <ProjectLinks project={dealDetection} study={false} />
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
