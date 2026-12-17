import { notFound } from "next/navigation";
import { projects } from "../../portfolio";
import { Preview, ProjectLinks, ProjectPortfolio } from "../../../components/projects";
import { SiteFooter, SiteHeader } from "../../../components/site-chrome";
import { ArrowUpRightIcon } from "../../../components/ui-icons";

type Props = { params: Promise<{ slug: string }> };

async function getProject(params: Props["params"]) {
  const { slug } = await params;
  return projects.find(project => project.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const project = await getProject(params);
  return { title: `${project.title} — Temuujin Gerelt-Och`, description: project.description };
}

export default async function CaseStudy({ params }: Props) {
  const project = await getProject(params);
  return (
    <>
      <SiteHeader />
      <main className={`wrap study section ${project.slug}`} id="main-content" tabIndex={-1}>
        <div className="study-header">
          <p className="eyebrow">{project.field}</p>
          <h1>{project.title}</h1>
          <p>{project.description}</p>
          <ProjectLinks project={project} study={false} />
        </div>
        <div className="study-grid study-body">
          <div>
            <h2>{project.question}</h2>
            <h3>Approach</h3>
            <p>{project.approach}</p>
            <h3>Result</h3>
            <p>{project.result}</p>
          </div>
          <div className="media"><Preview project={project} /></div>
        </div>
        <ProjectPortfolio project={project} />
        {/* Native navigation also works in the vinext Vercel build. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className="text-link" href="/work">All work <ArrowUpRightIcon /></a>
      </main>
      <SiteFooter />
    </>
  );
}
