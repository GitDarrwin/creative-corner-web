export type SectionName = "writing" | "art" | "music";

export type FeedSource = "google-sheets" | "fallback";

export interface CreativePost {
  id: string;
  section: SectionName;
  title: string;
  author: string;
  summary: string;
  imageUrl: string;
  link: string;
  tags: string[];
  publishedAt: string;
}

export interface EventItem {
  id: string;
  title: string;
  author: string;
  date: string;
  status: "comp-open" | "event-upcoming";
  link: string;
}

export interface WinnerItem {
  id: string;
  title: string;
  author: string;
  date: string;
  link: string;
}

export interface SiteContent {
  source: FeedSource;
  updatedAt: string;
  writing: CreativePost[];
  art: CreativePost[];
  music: CreativePost[];
  upcoming: EventItem[];
  winners: WinnerItem[];
}
