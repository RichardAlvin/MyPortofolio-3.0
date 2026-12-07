import fs from "fs";
import path from "path";
import { parseFrontmatter, renderMarkdown, FrontmatterValue } from "./content";

/**
 * Bookshelf: satu file Markdown per buku di content/bookshelf/<slug>.md
 * Frontmatter = data buku (judul, penulis, rating, progress, dst).
 * Isi file dibagi dengan subjudul:
 *   ## Ringkasan  -> bagian "Summary" di halaman
 *   ## Review     -> bagian "My Notes" di halaman
 * Lihat content/README.md.
 */
export type Book = {
  id: string;
  slug: string;
  title: string;
  author: string;
  category: string;
  pageCount?: number;
  currentChapter: string;
  progressPercent?: number;
  statusBadge: string;
  description: string;
  rating?: number;
  tags: string[];
  image: string;
  isHighlight: boolean;
  createdAt: string;
  createdBy: string;
  updatedAt: string;
  noteTitle?: string;
};

export type BookDetail = Book & {
  /** HTML */
  summary: string;
  /** HTML */
  review: string;
};

const DIR = path.join(process.cwd(), "content", "bookshelf");

const str = (v: FrontmatterValue | undefined) => (v === undefined ? "" : Array.isArray(v) ? v.join(", ") : String(v));
const num = (v: FrontmatterValue | undefined) => {
  if (v === undefined || v === "") return undefined;
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : undefined;
};

function toBook(slug: string, d: Record<string, FrontmatterValue>): Book {
  const progress = d.progressPercent === undefined || d.progressPercent === "" ? undefined : Number(d.progressPercent);
  return {
    id: slug,
    slug,
    title: str(d.title) || slug,
    author: str(d.author),
    category: str(d.category),
    pageCount: num(d.pageCount),
    currentChapter: str(d.currentChapter),
    progressPercent: Number.isFinite(progress) ? progress : undefined,
    statusBadge: str(d.statusBadge),
    description: str(d.description),
    rating: num(d.rating),
    tags: Array.isArray(d.tags) ? d.tags : d.tags ? [String(d.tags)] : [],
    image: str(d.image),
    isHighlight: d.isHighlight === true,
    createdAt: str(d.createdAt),
    createdBy: str(d.createdBy) || "Richard Alvin",
    updatedAt: str(d.updatedAt),
    noteTitle: str(d.noteTitle) || undefined,
  };
}

/** Pisahkan isi file menjadi bagian Ringkasan dan Review berdasarkan subjudul "## ..." */
function splitSections(body: string): { summary: string; review: string } {
  const summaryNames = ["ringkasan", "summary"];
  const reviewNames = ["review", "catatan", "notes", "my notes"];
  let current: "summary" | "review" | null = null;
  const out = { summary: [] as string[], review: [] as string[] };
  const loose: string[] = [];

  for (const line of body.replace(/\r\n/g, "\n").split("\n")) {
    const m = line.match(/^##\s+(.+?)\s*#*\s*$/);
    if (m) {
      const name = m[1].toLowerCase();
      if (summaryNames.includes(name)) { current = "summary"; continue; }
      if (reviewNames.includes(name)) { current = "review"; continue; }
    }
    if (current) out[current].push(line);
    else loose.push(line);
  }
  // Teks tanpa subjudul Ringkasan/Review dianggap review
  const review = [loose.join("\n").trim(), out.review.join("\n").trim()].filter(Boolean).join("\n\n");
  const summary = out.summary.join("\n").trim();
  return {
    summary: summary ? renderMarkdown(summary) : "",
    review: review ? renderMarkdown(review) : "",
  };
}

const isBookFile = (f: string) => f.endsWith(".md") && !f.startsWith("_") && f.toLowerCase() !== "readme.md";

export function getAllBooks(): Book[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter(isBookFile)
    .map((f) => {
      const slug = f.replace(/\.md$/, "");
      return toBook(slug, parseFrontmatter(fs.readFileSync(path.join(DIR, f), "utf8")).data);
    })
    .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
}

export function getBookBySlug(slug: string): BookDetail | null {
  if (!/^[a-z0-9][a-z0-9-]*$/i.test(slug)) return null;
  const file = path.join(DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const { data, body } = parseFrontmatter(fs.readFileSync(file, "utf8"));
  return { ...toBook(slug, data), ...splitSections(body) };
}
