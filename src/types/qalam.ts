import type { LatLngTuple } from "leaflet";

/**
 * Shared types for Qalam Companion models
 * (importable across all tabs and components)
 */

export type Scholar = {
  id: string;
  name: string;
  name_ar: string;
  school: string;
  specialties: string[];
  home: string;
  restingPlace?: string;
  coords: LatLngTuple;
  teachers: string[];
  students: string[];
  notableWorks: string[];
  bio: string;
  era: { start: number; end: number };
  lifespan: { birth: string; death: string };
};

export type Work = {
  id: string;
  title: string;
  title_ar: string;
  authorId: string;
  discipline: string;
  writtenHijri: number;
  writtenGregorian: number;
  studiedStage: string;
  summary: string;
  highlights: string[];
};

export type CourseText = {
  title: string;
  courses: string[];
  disciplines: string[];
  years: string[];
};

export type FeatureTab = {
  id: string;
  label: string;
  blurb: string;
};

export type FeatureTabButtonsProps = {
  activeTab: string;
  onSelect: (id: string) => void;
  variant?: "top" | "section";
  ariaLabel?: string;
  idSuffix?: string;
  className?: string;
};

export type Assessment = {
  name: string;
  cadence: string;
  notes: string;
};

export type PracticeDeck = {
  title: string;
  focus: string;
  tools: string[];
};