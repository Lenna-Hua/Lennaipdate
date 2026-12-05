import { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import presentationSeed from "@/data/presentation-projects.json";
import appearanceSeed from "@/data/appearance.json";
import { useContent } from "@/lib/use-content";
import { floatInProps, useMotionProfile, SOFT_EASE } from "@/lib/motion";
import { useTheme } from "@/context/ThemeContext";
import {
  PinterestCard,
  cardSpanClass,
  type PinterestCardProject,
} from "@/components/PinterestCard";
import type { Appearance, Project as ProjectType } from "@/components/admin/types";
import { BRAND_TEXT } from "@/lib/brand";
import { PRESENTATION_BASE } from "@/lib/presentation-portfolio";

type ColumnCount = 1 | 2 | 3 | 4;

const COLUMN_LAYOUTS: Record<ColumnCount, { grid: string; aspect: string }> = {
  4: {
    grid: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
    aspect: "aspect-[4/5]",
  },
  3: {
    grid: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    aspect: "aspect-[4/5]",
  },
  2: {
    grid: "grid-cols-1 sm:grid-cols-2",
    aspect: "aspect-[4/5] lg:aspect-square 2xl:aspect-[5/4]",
  },
  1: {
    grid: "grid-cols-1",
    aspect: "aspect-[4/5] sm:aspect-auto sm:h-[min(80vh,56vw)]",
  },
};

function resolveColumns(value: unknown): ColumnCount {
  return value === 1 || value === 2 || value === 3 || value === 4 ? value : 3;
}

type Project = (typeof presentationSeed)[number] & { archived?: boolean };

function toCard(p: Project): PinterestCardProject {
  return {
    id: p.id,
    slug: p.slug,
    title: p.title,
    coverImage: p.coverImage,
    coverMime: (p as { coverMime?: string }).coverMime,
    coverPoster: (p as { coverPoster?: string }).coverPoster,
    coverPlayback: (p as { coverPlayback?: ProjectType["coverPlayback"] }).coverPlayback,
    year: p.year,
    tags: p.tags ?? [],
    type: p.type,
    subtitle: p.subtitle,
    cardDescription: (p as { cardDescription?: string }).cardDescription,
    description: (p as { description?: string }).description,
    users: (p as { users?: string }).users,
    methods: (p as { methods?: string }).methods,
    href: `${PRESENTATION_BASE}/${p.slug}`,
    hoverVideo: (p as { hoverVideo?: string }).hoverVideo,
    liveUrl: (p as { liveUrl?: string }).liveUrl,
    cardLayout: (p as { cardLayout?: ProjectType["cardLayout"] }).cardLayout,
    protected: (p as { protected?: boolean }).protected,
    showCardDetails: (p as { showCardDetails?: boolean }).showCardDetails,
  };
}

export default function PresentationIndex() {
  const projectsData = useContent(
    "presentationProjects",
    presentationSeed,
  ) as Project[];
  const appearanceData = useContent("appearance", appearanceSeed as Appearance);
  const titleLine1Color = appearanceData?.workTitleLine1Color?.trim() || BRAND_TEXT.coral;
  const titleLine2Color = appearanceData?.workTitleLine2Color?.trim() || BRAND_TEXT.blue;
  const columns = resolveColumns(appearanceData?.workCardColumns);
  const showCardDetails = appearanceData?.workCardDetailsMode !== "hide";
  const layout = COLUMN_LAYOUTS[columns];
  const motionProfile = useMotionProfile();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const visible = useMemo(
    () => projectsData.filter((p) => !p.archived).map(toCard),
    [projectsData],
  );

  const projectIndexMap = useMemo(
    () => new Map(visible.map((p, i) => [p.id, i])),
    [visible],
  );

  return (
    <div className="relative w-full" style={{ minHeight: "calc(100vh - 80px)" }}>
      <motion.div
        className="relative w-full flex flex-col gap-10 pb-28"
        style={{ zIndex: 1 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease: SOFT_EASE }}
      >
        <motion.div
          className="flex items-baseline justify-between gap-6 flex-wrap pb-3"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: SOFT_EASE }}
        >
          <span className="text-xs uppercase tracking-[0.42em] font-sans text-muted-foreground">
            Lenna Hua · Presentation Design
          </span>
          <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-muted-foreground/70">
            {visible.length} case stud{visible.length === 1 ? "y" : "ies"}
          </span>
        </motion.div>

        <section
          className="flex flex-col gap-5 pb-8"
          style={{ borderBottom: `2px solid ${titleLine1Color}44` }}
        >
          <motion.h1
            className="font-display font-black uppercase leading-[0.88] tracking-tight"
            style={{ fontSize: "clamp(3.5rem,11vw,11rem)" }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: SOFT_EASE }}
          >
            <span style={{ color: titleLine1Color }}>Presentation</span>
            <br />
            <span style={{ color: titleLine2Color }}>Portfolio</span>
          </motion.h1>
          <motion.p
            className="max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.18, duration: 0.6, ease: SOFT_EASE }}
          >
            A focused set of presentation design case studies. Home always returns here.
          </motion.p>
        </section>

        <div
          className={`grid ${layout.grid} gap-[var(--card-grid-gap)] grid-flow-row-dense items-stretch [--card-grid-gap:1.5rem] lg:[--card-grid-gap:2rem]`}
        >
          <AnimatePresence mode="popLayout">
            {visible.map((project, gi) => {
              const i = projectIndexMap.get(project.id) ?? 0;
              const card = columns === 1 ? { ...project, cardLayout: undefined } : project;
              const enter = floatInProps(motionProfile, { delay: (gi % columns) * 0.08 });
              return (
                <motion.div
                  key={project.id}
                  layout={motionProfile.lite ? false : "position"}
                  {...enter}
                  transition={{
                    ...("transition" in enter ? enter.transition : {}),
                    layout: { duration: 0.55, ease: SOFT_EASE },
                  }}
                  exit={{ opacity: 0, transition: { duration: 0.25, ease: SOFT_EASE } }}
                  className={`h-full ${cardSpanClass(card)}`}
                >
                  <PinterestCard
                    project={card}
                    i={i}
                    isDark={isDark}
                    aspectClass={layout.aspect}
                    showDetails={showCardDetails}
                    showSubtitle={appearanceData?.workCardShowSubtitle ?? true}
                    showDescription={appearanceData?.workCardShowDescription ?? true}
                    showMetadataStrip={appearanceData?.workCardShowMetadataStrip ?? true}
                    detailsPlacement={appearanceData?.workCardDetailsPlacement ?? "below"}
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {visible.length === 0 && (
          <div className="py-24 text-center">
            <p className="text-muted-foreground text-sm font-sans">
              No presentation case studies yet. Add them in Admin → Presentation.
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
