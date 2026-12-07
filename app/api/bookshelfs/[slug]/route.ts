import { NextRequest, NextResponse } from "next/server";
import { getBookBySlug } from "@/app/lib/bookshelf";

// Data buku dibaca dari content/bookshelf/<slug>.md (lihat content/README.md)
export const dynamic = "force-dynamic";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {

  const slug = (await params).slug;
  if (!slug) {
    return NextResponse.json({ error: "Slug parameter is missing" }, { status: 400 });
  }

  const bookshelf = getBookBySlug(slug);

  if (!bookshelf) {
    return NextResponse.json({ error: "Bookshelf not found" }, { status: 404 });
  }

  return NextResponse.json({ bookshelf }, { status: 200 });
}
