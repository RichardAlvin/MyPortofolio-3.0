import fs from "fs";
import path from "path";
import { Marked, Tokens } from "marked";

/**
 * Konten Works / Articles disimpan sebagai file Markdown:
 *   content/works/<slug>.md
 *   content/articles/<slug>.md
 * Bagian atas file (frontmatter, di antara dua baris `---`) berisi metadata,
 * sisanya isi tulisan dalam Markdown. Lihat content/README.md.
 */
export type Collection = "works" | "articles" | "bookshelf";

export type ContentMeta = {
  id: string;
  slug: string;
  title: string;
  category: string;
  image: string;
  isHighlight: boolean;
  createdAt: string;
  createdBy: string;
  updatedAt: string;
};

export type ContentItem = ContentMeta & {
  /** Isi tulisan yang sudah dirender ke HTML */
  description: string;
};

const CONTENT_ROOT = path.join(process.cwd(), "content");

// ---------- Frontmatter ----------

export type FrontmatterValue = string | boolean | number | string[];

function parseValue(raw: string): FrontmatterValue {
  const v = raw.trim();
  // tags: [Biografi, Sejarah]  -> array
  if (v.startsWith("[") && v.endsWith("]")) {
    return v.slice(1, -1).split(",").map((x) => String(parseValue(x))).filter(Boolean);
  }
  if (v === "true") return true;
  if (v === "false") return false;
  if (/^-?\d+(\.\d+)?$/.test(v)) return Number(v);
  if (v.startsWith('"') && v.endsWith('"')) {
    try { return JSON.parse(v); } catch { return v.slice(1, -1); }
  }
  if (v.startsWith("'") && v.endsWith("'")) return v.slice(1, -1).replace(/''/g, "'");
  return v;
}

export function parseFrontmatter(source: string): { data: Record<string, FrontmatterValue>; body: string } {
  const text = source.replace(/^﻿/, "").replace(/\r\n/g, "\n");
  const match = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: text };

  const data: Record<string, FrontmatterValue> = {};
  for (const line of match[1].split("\n")) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    data[line.slice(0, idx).trim()] = parseValue(line.slice(idx + 1));
  }
  return { data, body: match[2] };
}

// ---------- Markdown -> HTML ----------

const escapeAttr = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const markdown = new Marked({
  gfm: true,
  // Enter satu kali di dalam paragraf = baris baru (seperti di Word)
  breaks: true,
  renderer: {
    // ![Keterangan](/path.png "Keterangan") -> gambar + caption di bawahnya
    image({ href, title, text }: Tokens.Image) {
      const img = `<img src="${escapeAttr(href)}" alt="${escapeAttr(text || "")}" loading="lazy" />`;
      if (!title) return img;
      return `<figure>${img}<figcaption>${escapeAttr(title)}</figcaption></figure>`;
    },
    // Paragraf yang isinya hanya gambar tidak dibungkus <p>
    paragraph({ tokens }: Tokens.Paragraph) {
      const onlyImages = tokens.every(
        (t) => t.type === "image" || (t.type === "text" && !t.raw.trim()) || t.type === "br"
      );
      const inner = this.parser.parseInline(tokens);
      return onlyImages ? `${inner}\n` : `<p>${inner}</p>\n`;
    },
    // Link ke situs lain dibuka di tab baru
    link({ href, title, tokens }: Tokens.Link) {
      const text = this.parser.parseInline(tokens);
      const external = /^https?:\/\//.test(href);
      const titleAttr = title ? ` title="${escapeAttr(title)}"` : "";
      const target = external ? ' target="_blank" rel="noopener noreferrer"' : "";
      return `<a href="${escapeAttr(href)}"${titleAttr}${target}>${text}</a>`;
    },
  },
});

export function renderMarkdown(body: string): string {
  return markdown.parse(body, { async: false }) as string;
}

// ---------- Loader ----------

const str = (v: unknown) => (v === undefined || v === null ? "" : String(v));

function toMeta(slug: string, data: Record<string, FrontmatterValue>): ContentMeta {
  return {
    id: str(data.id) || slug,
    slug,
    title: str(data.title) || slug,
    category: str(data.category),
    image: str(data.image),
    isHighlight: data.isHighlight === true,
    createdAt: str(data.createdAt),
    createdBy: str(data.createdBy) || "Richard Alvin",
    updatedAt: str(data.updatedAt),
  };
}

function dirOf(collection: Collection) {
  return path.join(CONTENT_ROOT, collection);
}

/** Semua item (tanpa isi), terbaru di atas. Skip file yang diawali "_" (draft/template). */
export function getAllContent(collection: Collection): ContentMeta[] {
  const dir = dirOf(collection);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_") && f.toLowerCase() !== "readme.md")
    .map((file) => {
      const slug = file.replace(/\.md$/, "");
      const { data } = parseFrontmatter(fs.readFileSync(path.join(dir, file), "utf8"));
      return toMeta(slug, data);
    })
    .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
}

/** Satu item lengkap dengan isi yang sudah jadi HTML, atau null kalau tidak ada. */
export function getContentBySlug(collection: Collection, slug: string): ContentItem | null {
  if (!/^[a-z0-9][a-z0-9-]*$/i.test(slug)) return null;
  const file = path.join(dirOf(collection), `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const { data, body } = parseFrontmatter(fs.readFileSync(file, "utf8"));
  return { ...toMeta(slug, data), description: renderMarkdown(body) };
}
