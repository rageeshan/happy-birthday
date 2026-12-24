export type MediaOrientation = "portrait" | "landscape" | "square";

export type MemoryFrameStyle = "editorial" | "polaroid" | "cinematic";

export interface SiteConfig {
  /** Brand / website title shown in navigation, metadata, and entrance */
  websiteName: string;
  /** Main opening headline */
  siteTitle: string;
  /** Supporting subtitle */
  subtitle: string;
  /** Her name or nickname — replace "[Her Name]" before sharing */
  girlfriendName: string;
  /** Your name or signature — replace "[My Name]" before sharing */
  boyfriendName: string;
  /** Optional initials shown in the minimal navigation bar (e.g. "R & A") */
  initials: string;
  /**
   * ISO date string for when your relationship started (e.g. "2026-10-28" or "2026-10-28T20:00:00+05:30").
   * Leave empty "" until you replace it with your real date.
   * The live counter only displays when this is set to a valid date and showRelationshipCounter is true.
   */
  relationshipStartDate: string;
  /**
   * Optional display date for the birthday (e.g. "December 24, 2026" or "YYYY-MM-DD").
   * Leave empty "" until configured.
   */
  birthdayDate: string;
  /** Year displayed in the footer (defaults to current year if empty) */
  birthdayYear: string;
  /** Full-bleed hero image path under public/ */
  heroImage: string;
  /** Focal point CSS object-position for the hero image (e.g. "50% 35%") */
  heroImageFocalPoint: string;
  /** Final chapter photograph path under public/ */
  finalImage: string;
  /** Focal point CSS object-position for the final image */
  finalImageFocalPoint: string;
  /** Birthday portrait image path under public/ */
  birthdayImage: string;
  /** Focal point CSS object-position for the birthday image */
  birthdayImageFocalPoint: string;
  /** Set true after configuring relationshipStartDate to reveal the subtle live time counter */
  showRelationshipCounter: boolean;
  /** Set true after placing an audio file at audioSrc */
  showMusic: boolean;
  /** Local audio path under public/ (e.g. "/audio/our-song.mp3") */
  audioSrc: string;
  /** Display label for the optional song */
  audioTitle: string;
  /** Whether to show the dark cinematic entrance screen on first visit in a session */
  enableEntrance: boolean;
  /** Secret message revealed when she discovers and taps the hidden heart */
  easterEggMessage: string;
  /** Metadata settings (noindex/nofollow enabled by default for privacy) */
  seo: {
    pageTitle: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    ogImage: string;
  };
}

export interface StoryImage {
  src: string;
  alt: string;
  caption?: string;
  focalPoint?: string;
}

export interface BeginningStoryContent {
  chapterLabel: string;
  heading: string;
  supportingCopy: string;
  dateLabel: string;
  paragraphs: string[];
  primaryImage: StoryImage;
  secondaryImages: [StoryImage, StoryImage];
  handwrittenMarginNote: string;
}

export interface Memory {
  id: string;
  title: string;
  description: string;
  date?: string;
  location?: string;
  image: string;
  alt: string;
  note?: string;
  orientation?: MediaOrientation;
  focalPoint?: string;
  frameStyle?: MemoryFrameStyle;
  /** Optional local video path under public/ (e.g. "/videos/moment.mp4") */
  video?: string;
  /** Optional poster image path under public/ when using video */
  poster?: string;
}

export interface TimelineMilestone {
  id: string;
  chapter: string;
  title: string;
  dateLabel: string;
  description: string;
  annotation?: string;
  image: string;
  alt: string;
  focalPoint?: string;
}

export interface HerPhoto {
  id: string;
  title: string;
  note?: string;
  image: string;
  alt: string;
  focalPoint?: string;
}

export interface AppreciationNote {
  id: string;
  number: string;
  shortTitle: string;
  previewLine: string;
  fullNote: string;
  handwrittenTag?: string;
}

export interface OpenWhenNote {
  id: string;
  prompt: string;
  sealLabel: string;
  title: string;
  message: string;
  closingNote: string;
}

export interface LoveLetterContent {
  sectionLabel: string;
  heading: string;
  envelopePrompt: string;
  sealInitials: string;
  salutation: string;
  paragraphs: string[];
  closing: string;
  signature: string;
  postscript?: string;
}

export interface FuturePromise {
  id: string;
  title: string;
  detail: string;
}

export interface FinalChapterContent {
  sectionLabel: string;
  heading: string;
  supportingText: string;
  futureIntro: string;
  futureItems: FuturePromise[];
  revealButtonLabel: string;
  finalRevealMessage: string;
  finalWish: string;
  signatureLine: string;
}
