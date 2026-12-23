/** Shared, framework-agnostic types for editable portfolio content. */

export type ContentStatus = "published" | "draft" | "todo";

export interface ContentLink {
  label: string;
  href?: string;
  ariaLabel?: string;
  external?: boolean;
  todo?: string;
}

export interface MediaAsset {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  aspectRatio?: string;
  caption?: string;
  credit?: string;
}

export interface DateRange {
  start?: string;
  end?: string;
  label?: string;
}

export interface Metric {
  label: string;
  value: string;
  context?: string;
  source?: string;
}

export interface NavigationItem {
  label: string;
  href: string;
}

export interface SeoMetadata {
  title?: string;
  description?: string;
  canonicalUrl?: string;
  image?: MediaAsset;
  noIndex?: boolean;
}

export interface Project {
  title: string;
  slug: string;
  summary: string;
  problem?: string;
  whyItMatters?: string;
  role?: string;
  dates?: DateRange | string;
  status?: ContentStatus | string;
  featured?: boolean;
  homepageOrder?: number;
  technologies?: string[];
  metrics?: Metric[];
  collaborators?: string[];
  institutions?: string[];
  publicationLinks?: ContentLink[];
  repositoryLinks?: ContentLink[];
  videoIds?: string[];
  images?: MediaAsset[];
  architecture?: string;
  technicalApproach?: string;
  implementationDecisions?: string[];
  challenges?: string[];
  currentStatus?: string;
  relatedProjects?: string[];
  todo?: string[];
  seo?: SeoMetadata;
}

export type PublicationType =
  | "journal article"
  | "conference paper"
  | "workshop paper"
  | "poster"
  | "preprint"
  | "thesis"
  | "other";

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  venue?: string;
  year?: number;
  type?: PublicationType;
  doi?: string;
  paperUrl?: string;
  citation?: string;
  bibtex?: string;
  associatedProject?: string;
  featured?: boolean;
  status?: ContentStatus;
  todo?: string[];
}

export type VideoProvider = "youtube" | "vimeo" | "local" | "todo";

export interface Video {
  id: string;
  title: string;
  provider: VideoProvider;
  status: ContentStatus;
  description?: string;
  url?: string;
  localSrc?: string;
  poster?: MediaAsset;
  caption?: string;
  duration?: string;
  projectSlug?: string;
  projectTitle?: string;
  whatToNotice?: string;
  sortOrder?: number;
  todo?: string[];
}

export interface Artwork {
  id: string;
  slug: string;
  title: string;
  status: ContentStatus;
  isPlaceholder?: boolean;
  year?: number | string;
  medium?: string;
  description?: string;
  fullImage?: MediaAsset;
  thumbnail?: MediaAsset;
  altText?: string;
  aspectRatio?: string;
  externalLink?: ContentLink;
  sortOrder?: number;
  todo?: string[];
}

export interface Experience {
  id: string;
  organization: string;
  role: string;
  dates?: DateRange | string;
  location?: string;
  summary?: string;
  highlights?: string[];
  links?: ContentLink[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field?: string;
  dates?: DateRange | string;
  location?: string;
  details?: string[];
}

export interface Award {
  id: string;
  title: string;
  issuer?: string;
  year?: number;
  description?: string;
  link?: ContentLink;
}

export interface Talk {
  id: string;
  title: string;
  event?: string;
  date?: string;
  location?: string;
  description?: string;
  links?: ContentLink[];
}

export interface Interest {
  id: string;
  title: string;
  status?: ContentStatus;
  description?: string;
  href?: string;
  featured?: boolean;
  media?: MediaAsset;
  todo?: string[];
}

export interface SocialLink {
  id: string;
  label: string;
  href?: string;
  handle?: string;
  ariaLabel?: string;
  external?: boolean;
  visible?: boolean;
  status?: ContentStatus;
  todo?: string;
}

export interface SiteConfig {
  name: string;
  fullName: string;
  title: string;
  role: string;
  institution: string;
  email: string;
  tagline: string;
  description: string;
  locale?: string;
  siteUrl?: string;
  resumeHref?: string;
  cvHref?: string;
  personalHref?: string;
  primaryNavigation: NavigationItem[];
  todo?: string[];
}
