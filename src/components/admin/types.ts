/** Shared types for the admin panel components. */

import type { GalleryImageColumns, GalleryImageEntry } from "@/lib/gallery-image";
import type { MockupDevice, MockupLayout, ScreenMeta } from "@/lib/device-mockup";
import type { MediaUsage } from "@/lib/media-guidelines";
import type { CoverPlayback } from "@/components/CoverMedia";
import type {
  ComparisonColumn,
  ComparisonRow,
  QuoteItem,
  StatItem,
} from "@/components/CaseStudyResearchBlocks";

export type {
  GalleryImage,
  GalleryImageColumns,
  GalleryImageEntry,
} from "@/lib/gallery-image";

export type {
  ComparisonCell,
  ComparisonColumn,
  ComparisonLevel,
  ComparisonRow,
  QuoteItem,
  StatItem,
} from "@/components/CaseStudyResearchBlocks";

export type SectionType =
  | "text"
  | "image"
  | "video"
  | "problem-solution"
  | "embed"
  | "mockup"
  | "cta"
  | "process"
  | "stats"
  | "quotes"
  | "comparison";

/** One card/box in a Process or User Flow section. */
export type ProcessStep = { title: string; body?: string; color?: string };

export type ProcessLayout = "stack" | "flow";

/** Skim vs expanded: "always" shows by default; "detail" only after See more. */
export type SectionVisibility = "always" | "detail";

export type Section = {
  id: string;
  type: SectionType;
  /** Default "always". Detail blocks are hidden until See more. */
  visibility?: SectionVisibility;
  title?: string;
  summary?: string;
  body?: string;
  bullets?: string[];
  body2?: string;
  bullets2?: string[];
  /** Fuller copy shown when See more is on (same block, text swaps). */
  titleDetail?: string;
  summaryDetail?: string;
  bodyDetail?: string;
  bulletsDetail?: string[];
  src?: string;
  caption?: string;
  problem?: string;
  solution?: string;
  problemDetail?: string;
  solutionDetail?: string;
  /** Optional CTA link under image/video (e.g. try the live product). */
  href?: string;
  /** CTA button/link label. Defaults to "Click here to try the product →". */
  linkLabel?: string;
  /** Embed iframe height in px (default 500). PubHTML5 only. */
  height?: number;
  /** Image/video: drop the card background so alpha (PNG, WebP, GIF, WebM) shows the page behind. */
  transparent?: boolean;
  /** Video: autoplay muted on repeat like a GIF instead of a player with controls. */
  loop?: boolean;
  /**
   * Image/video desktop width: 1 = full row (default), 2 = half, 3 = third.
   * Stats grid columns: 2 | 3 | 4.
   * Consecutive half/third media sections share a row.
   */
  columns?: 1 | 2 | 3 | 4;
  /**
   * Image section height behaviour.
   * auto (default) = full width, but very tall portraits are cropped to 4:5.
   * natural = full width, whole image shown, never cropped.
   * fit-height = whole image shown, capped to the screen height and centred.
   * crop = cropped to `cropAspect` (default 16 / 9).
   */
  imageFit?: "auto" | "natural" | "fit-height" | "crop";
  /** Image section: CSS aspect ratio used when imageFit = crop, e.g. "16 / 9". */
  cropAspect?: string;
  /** Image section: turn into an interactive slideshow (click to see next image). */
  slideshow?: boolean;
  /** Image slideshow: ordered list of slide image URLs. */
  images?: string[];
  /** Image slideshow: optional per-slide captions aligned with images. */
  imageCaptions?: string[];
  /** Mockup: full-bleed screenshots placed inside device frames. */
  screens?: string[];
  device?: MockupDevice;
  layout?: MockupLayout;
  /** Mockup: stage color (hex). Empty = transparent; floating defaults to navy. */
  background?: string;
  /** Mockup: per-screen zoom / focus / set device + size, index-aligned with screens. */
  screenMeta?: ScreenMeta[];
  /** Mockup: prototype-style click-through, hover scroll and tilt. */
  interactive?: boolean;
  /** Mockup: width as % of the content column (40–100, default 100). */
  mockupWidth?: number;
  /** Process: ordered steps shown as a sliding, stacking card deck or user flow. */
  steps?: ProcessStep[];
  /** Process display style: "stack" (overlapping cards) or "flow" (Box → Arrow → Box user flow). */
  processLayout?: ProcessLayout;
  /** Stats: highlight number cards. */
  stats?: StatItem[];
  /** Quotes: research / insight quotes with optional source. */
  quotes?: QuoteItem[];
  /** Comparison table: category columns. */
  tableColumns?: ComparisonColumn[];
  /** Comparison table: platform/row entries. */
  tableRows?: ComparisonRow[];
  /** Comparison table: first-column header label (default "platform"). */
  tableRowHeader?: string;
};

/**
 * Work/Home grid card shape. "horizontal" spans two columns
 * (two cards + the gap between them) at the same height as a vertical card.
 */
export type CardLayout = "vertical" | "horizontal";

export type Project = {
  id: string;
  slug: string;
  title: string;
  /** Short punchy title for cards (e.g. Habiganize). Falls back to title if empty. */
  shortTitle?: string;
  /** Shown under the title on the case study hero. */
  subtitle: string;
  /** Short hover text on Work page cards (falls back to subtitle). */
  cardDescription?: string;
  /** Shown as "Role" in the case study metadata strip. */
  type: string;
  /** Shown as "Users" in the case study metadata strip. */
  users?: string;
  /** Shown as "Methods" in the case study metadata strip. */
  methods?: string;
  tags: string[];
  /** Overview paragraph on the case study page. */
  description: string;
  bullets?: string[];
  /** "Problem" card on the case study page. */
  challenge: string;
  /** "Solution" card on the case study page. */
  solution: string;
  /** "Impact" block on the case study page. */
  impact: string;
  /**
   * Per-block visibility for Case study body (D10).
   * With custom sections: only `true` shows the block above those sections.
   * With no custom sections: `undefined` / `true` show when the field has content; `false` hides.
   */
  showOverview?: boolean;
  showProblem?: boolean;
  showSolution?: boolean;
  showImpact?: boolean;
  /** Image or video (mp4/webm). Used on Work/Home grid cards. */
  coverImage: string;
  /** MIME from library upload/pick — lets /api/assets URLs without an extension render as video. */
  coverMime?: string;
  /** Video covers only: still frame for the lock screen and before the video loads. */
  coverPoster?: string;
  /**
   * Optional separate hero image shown at the top of the case study page.
   * When set, the case study hero uses this instead of coverImage.
   * Cards on Work/Home still use coverImage.
   */
  heroImage?: string;
  /** MIME type for heroImage u{2014} lets /api/assets URLs without extension render as video. */
  heroImageMime?: string;
  /**
   * Video covers only, on Work/Home cards. "loop" (default) plays while on screen;
   * "hover" waits on the first frame until the card is hovered.
   */
  coverPlayback?: CoverPlayback;
  /**
   * Short muted loop shown on Work/Home cards after a long hover.
   * Leave empty to keep the static cover image.
   */
  hoverVideo?: string;
  /** Live product / site URL — powers the rotating VIEW LIVE badge. */
  liveUrl?: string;
  /** Square mark for the studio logo marquee. */
  logo?: string;
  /** Card shape on Work/Home grids. Defaults to "vertical". */
  cardLayout?: CardLayout;
  /**
   * Per-card override for subtitle / description / metadata under Work & Home cards.
   * `undefined` = follow Homepage / Appearance global setting. Does not affect the case study page.
   */
  showCardDetails?: boolean;
  year: string;
  period?: string;
  featured: boolean;
  archived?: boolean;
  /** Visitors must enter a password before the case study body loads. */
  protected?: boolean;
  /**
   * Custom password for this case study. Plain text until saved, then a
   * server-side hash. Empty = use the shared CASE_STUDY_PASSWORD.
   */
  password?: string;
  /** Card-only stub that hasn't been replaced with the full project from the server yet. */
  locked?: boolean;
  deferred?: boolean;
  sections: Section[];
  /**
   * @deprecated Prefer sections[].visibility. Kept so older DB rows still load.
   * Admin / case study merge this into the visible expand path when present.
   */
  detailSections?: Section[];
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export type About = {
  bio: string[];
  skills: SkillGroup[];
  /** Portrait / headshot shown on the About page */
  photo?: string;
  /** Display value for years of experience, e.g. "3+" or "4+" */
  yearsExperience?: string;
  /** Intro paragraph for the Community & Volunteer section. */
  community?: string;
  communityItems?: CommunityItem[];
  /** Optional custom 4-step process cards shown on Home & About. */
  processSteps?: ProcessStep[];
  /** Display style for the Home & About process section ("stack" or "flow"). */
  processLayout?: ProcessLayout;
};

export type CommunityItem = {
  id: string;
  title: string;
  /** Short punchy title for cards (e.g. Habiganize). Falls back to title if empty. */
  shortTitle?: string;
  organization?: string;
  period?: string;
  description?: string;
  /** Photos shown on the card; the first is the cover. */
  images?: string[];
  linkUrl?: string;
  linkLabel?: string;
};

export type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  location?: string;
  period: string;
  bullets: string[];
};

export type EducationItem = {
  id: string;
  degree: string;
  institution: string;
  year: string;
  summary?: string;
  /** Free text so any scale works, e.g. "3.8 / 4.0" or "Distinction". */
  gpa?: string;
  honors?: string[];
};

export type GalleryItem = {
  id: string;
  kind?: "big" | "small";
  slug: string;
  title: string;
  /** Short punchy title for cards (e.g. Habiganize). Falls back to title if empty. */
  shortTitle?: string;
  role: string;
  year?: string;
  description?: string;
  tags?: string[];
  coverImage: string;
  images?: GalleryImageEntry[];
  /**
   * Default width for additional images that do not set their own columns.
   * 1 = full row, 2 = half, 3 = one third. Defaults to 2.
   */
  imageColumns?: GalleryImageColumns;
  order?: number;
  linkUrl?: string;
  linkLabel?: string;
  /** Custom label for the studio popup CTA linking to `/studio/<slug>` (defaults to studio.artworksCtaLabel or "All images"). */
  ctaLabel?: string;
  /** Slideshow card shape. When omitted, the slideshow detects it from the cover image. */
  orientation?: "portrait" | "landscape";
  /** @deprecated Artworks always render as slideshow cards. */
  cardStyle?: "slideshow" | "tag" | "folder";
  /** Optional stamp image (legacy folder field). */
  stampImage?: string;
  /** Tag accent color behind the clipped image. Hex, e.g. #E07B39. */
  folderColor?: string;
  /** Square mark used in the studio logo marquee. */
  logo?: string;
  /** Big projects only: card shape on Work/Home grids. Defaults to "vertical". */
  cardLayout?: CardLayout;
  /** When true, appears in homepage Selected Work (same as Work case studies). */
  featured?: boolean;
  /** When true, hidden from public studio + homepage (kept in admin). */
  archived?: boolean;
};

export type Identity = {
  name: string;
  role: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type Contact = {
  email: string;
  phone: string;
  location: string;
  socials: SocialLink[];
};

export type ResumeMeta = {
  url: string;
  filename: string;
  updatedAt: string;
};

export type Files = {
  resume: ResumeMeta;
};

export type EntryCard = {
  number: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
};

export type Homepage = {
  entry: {
    wordmarkPrefix: string;
    wordmarkSuffix: string;
    topbarTagline: string;
    designCard: EntryCard;
    artCard: EntryCard;
    bottomPrompt: string;
  };
  home: {
    heroEyebrow: string;
    heroIntro: string;
    /** Optional hero image or video (library URL). Empty = no hero media on the live site. */
    heroMedia?: string;
    /** Accessibility label when heroMedia is set. */
    heroMediaAlt?: string;
    /** MIME from library upload/pick — helps render /api/assets URLs without extensions. */
    heroMediaMime?: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
    selectedWorkHeading: string;
    selectedWorkLinkLabel: string;
    /** Card size for homepage Selected Work. "md" = 3 cols, "lg" = 2 cols, "xl" = 1-2 cols. */
    selectedWorkCardSize?: "md" | "lg" | "xl";
    /** Aspect ratio for cards on homepage. Defaults to "16/9". */
    selectedWorkCardAspect?: "16/9" | "4/5" | "4/3" | "16/10" | "1/1" | "auto";
    /** Role tag visibility on card. "hover" = visible on hover, "hidden" = completely off, "always" = static. */
    selectedWorkCardRoleTag?: "hover" | "hidden" | "always";
    /** Title visibility: "always" = always visible below, "hover" = reveals smoothly on hover (pure visual gallery at rest). */
    selectedWorkTitleDisplay?: "always" | "hover";
    /** Typeface for card title: "display" | "sans" | "serif" or custom Google Font name. */
    selectedWorkTitleFont?: string;
    /** Font size for card title: "sm" | "md" | "lg" | "xl". */
    selectedWorkTitleSize?: "sm" | "md" | "lg" | "xl";
    /** Font weight for card title: "normal" | "medium" | "bold" | "black". */
    selectedWorkTitleWeight?: "normal" | "medium" | "bold" | "black";
    /** Text transform for card title: "uppercase" | "normal". */
    selectedWorkTitleCase?: "uppercase" | "normal";
    /** Selected work card details display on the homepage: "show" | "hide" (defaults to "show"). */
    selectedWorkCardDetailsMode?: "show" | "hide";
    /** Whether to show subtitle on homepage project cards (defaults to true). */
    selectedWorkShowSubtitle?: boolean;
    /** Whether to show description on homepage project cards (defaults to true). */
    selectedWorkShowDescription?: boolean;
    /** Whether to show metadata strip on homepage project cards (defaults to true). */
    selectedWorkShowMetadataStrip?: boolean;
    /** Rotating flower sticker in the hero; links to primaryCtaHref. */
    badgeLabel?: string;
    showStudioBand?: boolean;
    studioHeading?: string;
    studioLinkLabel?: string;
    /** Dedicated showreel band between Selected Work and Approach. */
    showShowreel?: boolean;
    showreelEyebrow?: string;
    showreelHeading?: string;
    showreelDescription?: string;
    /** MP4/WebM library URL, or YouTube / Vimeo link. */
    showreelSrc?: string;
    showreelMime?: string;
    /** Optional still frame before the uploaded video loads. */
    showreelPoster?: string;
    showreelAlt?: string;
    aboutEyebrow: string;
    aboutHeading: string;
    aboutCtaLabel: string;
  };
};

export type StudioLogo = {
  id: string;
  name: string;
  src?: string;
  href?: string;
};

export type Studio = {
  eyebrow: string;
  heading: string;
  intro: string;
  bigEyebrow: string;
  bigHeading: string;
  bigBlurb: string;
  artworksEyebrow: string;
  artworksHeading: string;
  artworksBlurb: string;
  /** Default label for the studio popup CTA button linking to the artwork detail page (default: "All images"). */
  artworksCtaLabel?: string;
  artworksCardSize: "md" | "lg" | "xl";
  artworksDefaultStyle: "slideshow" | "tag" | "folder";
  /** Kern game section (/play redirects here). */
  showPlay: boolean;
  playEyebrow: string;
  playHeading: string;
  playBlurb: string;
  showGrid: boolean;
  showDecor: boolean;
  showLogoMarquee: boolean;
  /** Seconds for one full loop. */
  logoMarqueeSpeed: number;
  logoMarqueeLabel: string;
  /** Also pick up logos/titles from gallery items and work projects. */
  logoMarqueeAuto: boolean;
  logos: StudioLogo[];
};

export type AppearancePreset =
  | "current"
  | "editorial"
  | "geometric"
  | "scrapbook"
  | "poster"
  | "custom";

/** Site-wide overrides for every `.font-display` headline. `null` keeps each heading's own value. */
export type DisplayTuning = {
  /** Multiplies headline size; 1 = as designed. */
  scale: number;
  lineHeight: number | null;
  /** In em. */
  letterSpacing: number | null;
  weight: number | null;
  uppercase: boolean;
};

export type Appearance = {
  preset: AppearancePreset;
  displayFont: string;
  sansFont: string;
  serifFont: string;
  /** Google Fonts CSS2 family fragments, e.g. "Syne:wght@700;800". */
  googleFamilies: string[];
  display?: DisplayTuning;
  sidebarBg?: string;
  sidebarBgDark?: string;
  /** Custom hex color for "Selected" on the /work page (defaults to #E85D4A). */
  workTitleLine1Color?: string;
  /** Custom hex color for "Works" on the /work page (defaults to #5E9BFF). */
  workTitleLine2Color?: string;
  /** Project card details display on the /work page: "show" | "hide" (defaults to "show"). */
  workCardDetailsMode?: "show" | "hide";
  /** Whether to show subtitle on project cards (defaults to true). */
  workCardShowSubtitle?: boolean;
  /** Whether to show description on project cards (defaults to true). */
  workCardShowDescription?: boolean;
  /** Whether to show metadata strip (Role, Users, Methods, Year, Tags) on project cards (defaults to true). */
  workCardShowMetadataStrip?: boolean;
  /** Placement of card details: "below" (beneath card image) or "overlay" (inside card) (defaults to "below"). */
  workCardDetailsPlacement?: "below" | "overlay";
  /** Cards per row on /work (admin-only; defaults to 3). */
  workCardColumns?: 1 | 2 | 3 | 4;
};

export type ContentData = {
  projects: Project[];
  presentationProjects: Project[];
  about: About;
  experience: ExperienceItem[];
  education: EducationItem[];
  gallery: GalleryItem[];
  identity: Identity;
  contact: Contact;
  files: Files;
  homepage: Homepage;
  studio: Studio;
  appearance: Appearance;
};

export type Asset = {
  id: string;
  url: string;
  filename: string;
  mime: string;
  size: number;
  width: number | null;
  height: number | null;
  createdAt: string;
};

export type AssetType = "all" | "image" | "gif" | "video";

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
  readAt: string | null;
  ip: string | null;
  userAgent: string | null;
};

export type PreflightInfo = {
  sectionSizes: { name: string; bytes: number; formatted: string }[];
  totalBytes: number;
  totalFormatted: string;
  oversizeSections: string[];
  largestSection: string;
  inlineMedia: { section: string; itemLabel: string; field: string }[];
  storageBackend: string;
  allClear: boolean;
};

export type PickerOpts = { type?: AssetType };
export type AssetPickMeta = { mime?: string };
export type AssetPickerFn = (
  onPick: (url: string, meta?: AssetPickMeta) => void,
  opts?: PickerOpts,
) => void;
export type AssetUploadOpts = {
  /** Where the media will appear — drives the editor's default crop and size recommendations. */
  usage?: MediaUsage;
  batch?: { index: number; total: number };
  /** Called with the file actually uploaded (cropped / re-encoded, or the original). */
  onPrepared?: (file: File) => void;
};
/** Rejects with UploadCancelledError when the user closes the editor. */
export type AssetUploadFn = (file: File, opts?: AssetUploadOpts) => Promise<string>;
