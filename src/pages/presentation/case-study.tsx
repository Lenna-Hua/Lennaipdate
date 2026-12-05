import CaseStudy from "@/pages/work/case-study";
import {
  PRESENTATION_BASE,
  PRESENTATION_SECTION,
} from "@/lib/presentation-portfolio";

export default function PresentationCaseStudy({ full = false }: { full?: boolean }) {
  return (
    <CaseStudy
      full={full}
      basePath={PRESENTATION_BASE}
      section={PRESENTATION_SECTION}
      indexLabel="Presentation portfolio"
      keepReadingCopy="Explore more presentation design case studies"
    />
  );
}
