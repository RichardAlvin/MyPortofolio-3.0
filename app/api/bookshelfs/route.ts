import { getAllBooks, Book } from "@/app/lib/bookshelf";
import categories from "@/data/bookshelf-category.json"
import { NextResponse } from "next/server";

// Data buku dibaca dari content/bookshelf/*.md (lihat content/README.md)
export const dynamic = "force-dynamic";

// Terima slug ("self-improvement") atau nama ("Self Improvement") sebagai kategori
const toCategorySlug = (value: string) => {
    const v = value.toLowerCase();
    const match = categories.find(c => c.slug === v || c.name.toLowerCase() === v);
    return match ? match.slug : v;
};

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);

    // Get query parameters
    const isHighlight = searchParams.get("IsHighlight");
    const searchQuery = searchParams.get("search")?.toLowerCase().trim() || "";
    const category = searchParams.get("category") || "";

    // Filter data based on query params
    let filteredData: Book[] = getAllBooks();

    // Filter by highlight
    if (isHighlight) {
        const highlightFilter = isHighlight === "true";
        filteredData = filteredData.filter(bookshelf => bookshelf.isHighlight === highlightFilter);
    }

    // Filter by search query (title, author, tags)
    if (searchQuery) {
        filteredData = filteredData.filter(bookshelf =>
            bookshelf.title.toLowerCase().includes(searchQuery) ||
            (bookshelf.author || "").toLowerCase().includes(searchQuery) ||
            (bookshelf.tags || []).some(tag => tag.toLowerCase().includes(searchQuery))
        );
    }

    // Filter by category (dibandingkan dalam bentuk slug)
    if (category) {
        const categorySlug = toCategorySlug(category);
        filteredData = filteredData.filter(bookshelf => toCategorySlug(bookshelf.category || "") === categorySlug);
    }

    return NextResponse.json({ data: filteredData });
}
