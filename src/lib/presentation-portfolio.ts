/** Public URL prefix for the presentation-design portfolio section. */
export const PRESENTATION_BASE = "/presentation-design-portfolio";

/** Content-store / admin section key (array of Project). */
export const PRESENTATION_SECTION = "presentationProjects" as const;

export type ProjectContentSection = "projects" | typeof PRESENTATION_SECTION;

export function isPresentationPath(path: string): boolean {
  return path === PRESENTATION_BASE || path.startsWith(`${PRESENTATION_BASE}/`);
}
