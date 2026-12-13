import Image from "next/image";
import type { PreviewDocument } from "./document-viewer";
import { ArrowUpRightIcon } from "./ui-icons";

export const resumeDocument: PreviewDocument = {
  title: "Résumé",
  detail: "Temuujin Gerelt-Och",
  pdf: "/resume.pdf",
  image: "/resume-preview.webp",
  width: 1231,
  height: 1740,
};

export function ResumeCard({ heading: Heading = "h3" }: { heading?: "h2" | "h3" }) {
  return (
    <aside className="resume-card" aria-labelledby="resume-title" data-reveal="">
      <div>
        <Heading id="resume-title">Résumé</Heading>
        <p>Education, technical skills, and selected projects.</p>
      </div>
      <a className="resume-thumbnail" href={resumeDocument.pdf} target="_blank" rel="noreferrer" data-document-preview="" aria-label="Preview résumé">
        <Image src={resumeDocument.image} alt="" width={resumeDocument.width} height={resumeDocument.height} unoptimized />
      </a>
      <div className="resume-actions">
        <a className="button button-primary" href={resumeDocument.pdf} target="_blank" rel="noreferrer" data-document-preview="">
          Preview résumé <ArrowUpRightIcon />
        </a>
        <a className="text-link accent-link" href={resumeDocument.pdf} target="_blank" rel="noreferrer">
          Open PDF <ArrowUpRightIcon />
        </a>
      </div>
    </aside>
  );
}
