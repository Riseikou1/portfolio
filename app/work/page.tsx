import { dealDetection, projects } from "../portfolio";
import { Preview, ProjectDetails } from "../../components/projects";
import { SiteFooter, SiteHeader } from "../../components/site-chrome";

export const metadata = { title: "All work — Temuujin Gerelt-Och" };

export default function Work() {
  return (
    <>
      <SiteHeader />
      <main className="wrap collection section" id="main-content" tabIndex={-1}>
        <h1>All <em>work</em></h1>
        {projects.map((project, index) => (
          <article key={project.slug} className={project.slug}>
            <div className="media"><Preview project={project} /></div>
            <ProjectDetails heading="h2" project={project} index={index} />
          </article>
        ))}
        <article>
          <div className="project-details">
            <p className="eyebrow">04 &nbsp; / &nbsp; {dealDetection.field}</p>
            <h2>{dealDetection.title}</h2>
            <p>{dealDetection.description}</p>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
