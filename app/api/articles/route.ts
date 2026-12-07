import { getAllContent } from "@/app/lib/content";
import categories from "@/data/article-category.json";
import { NextResponse } from "next/server";

// Konten dibaca dari content/articles/*.md (lihat content/README.md)
export const dynamic = "force-dynamic";

// Terima slug ("development") atau nama ("Development") sebagai kategori
const toCategorySlug = (value: string) => {
    const v = value.toLowerCase();
    const match = categories.find(c => c.slug === v || c.name.toLowerCase() === v);
    return match ? match.slug : v;
};

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);

    // Get query parameters
    const isHighlight = searchParams.get("IsHighlight");
    const searchQuery = searchParams.get("search")?.toLowerCase() || "";
    const category = searchParams.get("category")?.toLowerCase() || "";

    let filteredData = getAllContent("articles");

    // Filter by highlight
    if (isHighlight) {
        const highlightFilter = isHighlight === "true";
        filteredData = filteredData.filter(item => item.isHighlight === highlightFilter);
    }

    // Filter by search query (title)
    if (searchQuery) {
        filteredData = filteredData.filter(item => item.title.toLowerCase().includes(searchQuery));
    }

    // Filter by category
    if (category) {
        const categorySlug = toCategorySlug(category);
        filteredData = filteredData.filter(item => toCategorySlug(item.category || "") === categorySlug);
    }

    return NextResponse.json({ data: filteredData });
}
