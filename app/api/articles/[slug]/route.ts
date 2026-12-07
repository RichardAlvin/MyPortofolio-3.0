import { NextRequest, NextResponse } from "next/server";
import { getContentBySlug } from "@/app/lib/content";

// Konten dibaca dari content/articles/<slug>.md (lihat content/README.md)
export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {

  const slug = (await params).slug;
  if (!slug) {
    return NextResponse.json({ error: "Slug parameter is missing" }, { status: 400 });
  }

  const article = getContentBySlug("articles", slug);

  if (!article) {
    return NextResponse.json({ error: "Article not found" }, { status: 404 });
  }

  return NextResponse.json({ article }, { status: 200 });
}
