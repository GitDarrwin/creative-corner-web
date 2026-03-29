import { google } from "googleapis";
import { fallbackContent } from "@/lib/fallback-data";
import type {
  CreativePost,
  EventItem,
  SectionName,
  SiteContent,
  WinnerItem,
} from "@/types/content";

type SheetRow = Record<string, string>;

const PLACEHOLDER_IMAGE =
  "https://via.placeholder.com/1200x675/e8eef4/516172?text=Creative+Corner";

const DEFAULT_RANGE = process.env.GOOGLE_SHEETS_RANGE || "Content!A1:K500";
const MAX_ITEMS_PER_SECTION = 6;
const MAX_UPCOMING_ITEMS = 8;
const MAX_WINNERS = 8;

function normalizeHeader(value: string): string {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "");
}

function safeText(value: string | undefined): string {
  return (value || "").trim();
}

function parseTags(value: string): string[] {
  if (!value) return [];
  return value
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean)
    .slice(0, 4);
}

function parseDateValue(value: string): string {
  const v = safeText(value);
  if (!v) return new Date().toISOString();

  const maybeDate = new Date(v);
  if (Number.isNaN(maybeDate.getTime())) return new Date().toISOString();
  return maybeDate.toISOString();
}

function parseRows(values: string[][]): SheetRow[] {
  if (!values.length) return [];
  const headerRow = values[0];
  const headers = headerRow.map(normalizeHeader);

  return values
    .slice(1)
    .filter((row) => row.some((cell) => safeText(cell).length > 0))
    .map((row) => {
      const item: SheetRow = {};
      headers.forEach((header, index) => {
        if (!header) return;
        item[header] = safeText(row[index]);
      });
      return item;
    });
}

function sectionFromRow(value: string): SectionName | null {
  const normalized = safeText(value).toLowerCase();
  if (normalized === "writing" || normalized === "art" || normalized === "music") {
    return normalized;
  }
  return null;
}

function toPost(row: SheetRow): CreativePost | null {
  const section = sectionFromRow(row.section);
  const title = row.title;
  if (!section || !title) return null;

  return {
    id: row.id || `${section}-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    section,
    title,
    author: row.author || "Club Executive",
    summary: row.summary || "Open the post to read more.",
    imageUrl: row.imageurl || PLACEHOLDER_IMAGE,
    link: row.link || "#",
    tags: parseTags(row.tags || `${section}`),
    publishedAt: parseDateValue(row.publishedat || row.date),
  };
}

function toEvent(row: SheetRow): EventItem | null {
  const status = safeText(row.status).toLowerCase();
  const title = row.title;
  if (!title) return null;
  if (status !== "comp-open" && status !== "event-upcoming") return null;

  return {
    id: row.id || `event-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    title,
    author: row.author || "Creative Committee",
    date: parseDateValue(row.date || row.publishedat),
    status,
    link: row.link || "#",
  };
}

function toWinner(row: SheetRow): WinnerItem | null {
  const status = safeText(row.status).toLowerCase();
  const type = safeText(row.type).toLowerCase();
  const isWinner = status === "winner" || type === "winner";

  if (!isWinner || !row.title) return null;

  return {
    id: row.id || `winner-${row.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    title: row.title,
    author: row.author || "Creative Committee",
    date: parseDateValue(row.date || row.publishedat),
    link: row.link || "#",
  };
}

function sortByDateDesc<T>(items: T[], getDate: (item: T) => string): T[] {
  return [...items].sort(
    (a, b) => new Date(getDate(b)).getTime() - new Date(getDate(a)).getTime(),
  );
}

function sortByDateAsc<T>(items: T[], getDate: (item: T) => string): T[] {
  return [...items].sort(
    (a, b) => new Date(getDate(a)).getTime() - new Date(getDate(b)).getTime(),
  );
}

function hasGoogleSheetsEnv(): boolean {
  return Boolean(
    process.env.GOOGLE_SHEETS_ID &&
      process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL &&
      process.env.GOOGLE_PRIVATE_KEY,
  );
}

async function fetchRowsFromGoogleSheets(): Promise<SheetRow[]> {
  const spreadsheetId = process.env.GOOGLE_SHEETS_ID;
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!spreadsheetId || !clientEmail || !privateKey) {
    throw new Error("Google Sheets environment variables are not fully configured.");
  }

  const auth = new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
  });

  const sheets = google.sheets({ version: "v4", auth });

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: DEFAULT_RANGE,
  });

  const values = (response.data.values as string[][] | undefined) || [];
  return parseRows(values);
}

function mapRowsToContent(rows: SheetRow[]): SiteContent {
  const posts = rows
    .filter((row) => safeText(row.type).toLowerCase() !== "event")
    .map(toPost)
    .filter((item): item is CreativePost => Boolean(item));

  const writing = sortByDateDesc(
    posts.filter((post) => post.section === "writing"),
    (post) => post.publishedAt,
  ).slice(0, MAX_ITEMS_PER_SECTION);

  const art = sortByDateDesc(
    posts.filter((post) => post.section === "art"),
    (post) => post.publishedAt,
  ).slice(0, MAX_ITEMS_PER_SECTION);

  const music = sortByDateDesc(
    posts.filter((post) => post.section === "music"),
    (post) => post.publishedAt,
  ).slice(0, MAX_ITEMS_PER_SECTION);

  const upcoming = sortByDateAsc(
    rows.map(toEvent).filter((item): item is EventItem => Boolean(item)),
    (item) => item.date,
  ).slice(0, MAX_UPCOMING_ITEMS);

  const winners = sortByDateDesc(
    rows.map(toWinner).filter((item): item is WinnerItem => Boolean(item)),
    (item) => item.date,
  ).slice(0, MAX_WINNERS);

  return {
    source: "google-sheets",
    updatedAt: new Date().toISOString(),
    writing,
    art,
    music,
    upcoming,
    winners,
  };
}

export async function getSiteContent(): Promise<SiteContent> {
  if (!hasGoogleSheetsEnv()) {
    return fallbackContent;
  }

  try {
    const rows = await fetchRowsFromGoogleSheets();
    if (!rows.length) {
      return {
        ...fallbackContent,
        updatedAt: new Date().toISOString(),
      };
    }

    return mapRowsToContent(rows);
  } catch {
    return {
      ...fallbackContent,
      updatedAt: new Date().toISOString(),
    };
  }
}
