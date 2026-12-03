import type { ReactNode } from "react";

export type EvidenceImage = {
  /** Full-size image opened in the lightbox. */
  src: string;
  /** Smaller version for the in-page thumbnail; defaults to `src`. */
  thumb?: string;
  caption: string;
};

export type NavLink = {
  href: string;
  label: string;
};

export type TimelineItem = {
  period: string;
  title: string;
  desc?: string;
  badge?: string;
};

export type StrengthBullet = {
  lead: ReactNode;
  /**
   * If `href` is provided, the sub-line renders as an in-page anchor link
   * (with the bouncing chevron from the source design).
   */
  sub?: ReactNode;
  href?: string;
  stack?: readonly string[];
};

export type StrengthCard = {
  icon: string;
  title: string;
  bullets: readonly StrengthBullet[];
};

export type ReviewQuote = { text: string; source: string };

export type ReviewBoardData = {
  scores: readonly {
    /** `name` tells the figures apart when one tile holds more than one. */
    values: readonly { value: string; unit: string; name?: string }[];
    label: string;
    source: string;
  }[];
  featured: ReviewQuote;
  themes: readonly {
    icon: string;
    title: string;
    reviews: readonly ReviewQuote[];
  }[];
};

export type TeachingRow = {
  title: string;
  period: string;
  org: string;
};

export type CareerRow = {
  company: string;
  period: string;
  role: string;
  job: string;
};

export type ProjectBandTone = "base" | "tone-2" | "tone-3";
export type ProjectBandPhoto = "lecture" | "workshop" | "overseas" | "techExchange" | "railway" | "mail" | "research" | "maker" | "starfield";
