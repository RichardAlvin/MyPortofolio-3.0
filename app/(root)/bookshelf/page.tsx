'use client'
import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import BookCard, { DataBookCard } from '../../components/BookCard';
import bookshelfCategories from '@/data/bookshelf-category.json';

// Kategori diambil dari data/bookshelf-category.json (value = slug)
const CATEGORIES: { label: string; value: string | null }[] = [
  { label: 'All Books', value: null },
  ...bookshelfCategories.map((cat) => ({ label: cat.name, value: cat.slug })),
];

const categoryLabel = (value?: string) =>
  CATEGORIES.find((c) => c.value === value?.toLowerCase())?.label || value || '';

const Page = () => {
  const [highlightBookshelfs, setHighlightBookshelfs] = useState<DataBookCard[] | null>([]);
  const [loadingHighlight, setLoadingHighlight] = useState(true);

  const [bookshelfs, setBookshelfs] = useState<DataBookCard[] | null>([]);
  const [loadingBookshelfs, setLoadingBookshelf] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const [visibleItems, setVisibleItems] = useState(6);

  const fetchBookshelfs = useCallback(async () => {
    setLoadingBookshelf(true);
    try {
      const queryParams = new URLSearchParams();
      if (searchQuery) queryParams.append("search", searchQuery);
      if (selectedCategory) queryParams.append("category", selectedCategory);

      const res = await fetch(`/api/bookshelfs?${queryParams.toString()}`);
      const data = await res.json();

      setBookshelfs(data.data || []);
    } catch (error) {
      console.error("Error fetching bookshelfs:", error);
    } finally {
      setTimeout(() => {
        setLoadingBookshelf(false);
      }, 500);
    }
  }, [searchQuery, selectedCategory]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const handleCategoryChange = (category: string | null) => {
    setSelectedCategory(category);
  };

  const loadMore = () => {
    setVisibleItems((prev) => prev + 6);
  };

  useEffect(() => {
    async function fetchHighlightBookshelfs() {
      try {
        const res = await fetch('/api/bookshelfs?IsHighlight=true');
        const data = await res.json();
        setHighlightBookshelfs(data.data || []);
      } catch (err) {
        console.error("Error fetching highlight:", err);
      } finally {
        setLoadingHighlight(false);
      }
    }
    fetchHighlightBookshelfs();
  }, []);

  useEffect(() => {
    fetchBookshelfs();
  }, [fetchBookshelfs]);

  // Ambil buku highlight pertama secara aman
  const highlightBook = highlightBookshelfs && highlightBookshelfs.length > 0 ? highlightBookshelfs[0] : null;
  const displayedBooks = bookshelfs ? bookshelfs.slice(0, visibleItems) : [];

  return (
    <div className="min-h-screen bg-[#060d20] text-slate-200 antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 space-y-12 md:space-y-16">
        
        {/* --- SECTION 1: HEADER & STATS BAR --- */}
        <section className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 tracking-wider">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>CONTINUOUS LEARNING</span>
              <span className="text-slate-600">{"// reading_log"}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              My Bookshelf <span className="text-cyan-400">&</span> Notes
            </h1>
            <p className="text-sm sm:text-base text-slate-400 max-w-3xl leading-relaxed">
              A collection of books I have read and am currently reading, from history, economy, and
              religion to self improvement, along with my personal notes and takeaways from each one.
            </p>
          </div>

        </section>

        {/* --- SECTION 2: FEATURED / HIGHLIGHT BOOK CARD --- */}
        {loadingHighlight ? (
          <div className="w-full h-64 rounded-2xl bg-slate-900/60 border border-slate-800 animate-pulse flex items-center justify-center text-slate-500 font-mono text-sm">
            Loading...
          </div>
        ) : highlightBook ? (
          <section className="relative rounded-2xl bg-gradient-to-br from-[#0c152e] via-[#091124] to-[#070e1e] border border-cyan-500/30 p-6 sm:p-8 shadow-2xl shadow-cyan-950/20 overflow-hidden">
            <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
              
              {/* Spine / Book Mockup Box */}
              {highlightBook.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={highlightBook.image}
                  alt={`Cover ${highlightBook.title}`}
                  className="w-40 sm:w-48 aspect-[2/3] object-cover flex-shrink-0 rounded-lg border border-slate-700/80 shadow-lg"
                />
              ) : (
              <div className="w-full sm:w-48 sm:h-64 flex-shrink-0 bg-[#0d1629] border border-slate-700/80 rounded-lg p-5 flex flex-col justify-between shadow-lg relative group">
                <div className="space-y-2">
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-widest flex justify-between">
                    <span>{categoryLabel(highlightBook.category)}</span>
                  </div>
                  <div className="h-0.5 w-6 bg-cyan-400"></div>
                  <h3 className="font-bold text-base text-white leading-snug">
                    {highlightBook.title}
                  </h3>
                  <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-3">
                    {highlightBook.description}
                  </p>
                </div>
                <div className="flex justify-between items-end text-[10px] font-mono text-slate-400 border-t border-slate-800 pt-2">
                  <span>{highlightBook.author}</span>
                  {highlightBook.pageCount ? (
                    <span className="text-cyan-400 font-bold">{highlightBook.pageCount} pp.</span>
                  ) : null}
                </div>
              </div>
              )}

              {/* Spotlight Content */}
              <div className="flex-1 space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-cyan-950/80 text-cyan-300 border border-cyan-500/40">
                    CURRENTLY READING
                  </span>
                  {highlightBook.category && (
                    <span className="text-xs text-slate-400 font-mono">
                      {categoryLabel(highlightBook.category)}
                    </span>
                  )}
                </div>

                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {highlightBook.title}
                  </h2>
                  {highlightBook.author && (
                    <p className="text-sm text-slate-400 font-medium mt-1">
                      by <span className="text-slate-200 font-semibold">{highlightBook.author}</span>
                    </p>
                  )}
                  {highlightBook.description && (
                    <p className="text-sm text-slate-300 leading-relaxed mt-3 line-clamp-3">{highlightBook.description}</p>
                  )}
                </div>

                {/* Progress bar */}
                {typeof highlightBook.progressPercent === 'number' && (
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-300">{highlightBook.currentChapter ? `📖 ${highlightBook.currentChapter}` : 'Reading progress'}</span>
                    <span className="text-emerald-400 font-bold">{highlightBook.progressPercent}% Complete</span>
                  </div>
                  <div className="w-full bg-slate-800/90 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-cyan-400 to-emerald-400 h-full rounded-full transition-all duration-500"
                      style={{ width: `${highlightBook.progressPercent}%` }}
                    />
                  </div>
                </div>
                )}

                <Link
                  href={`/bookshelf/${highlightBook.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 hover:text-cyan-300"
                >
                  Read my notes →
                </Link>

              </div>

            </div>
          </section>
        ) : null}

        {/* --- SECTION 3: SEARCH & FILTER CONTROLS --- */}
        <section className="space-y-4">
          <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
            
            {/* Horizontal Filter Tabs (Scrollable di Mobile) */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none no-scrollbar">
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.value;
                return (
                  <button
                    key={cat.label}
                    onClick={() => handleCategoryChange(cat.value)}
                    className={`whitespace-nowrap px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                        : 'bg-[#0f172a]/60 text-slate-400 hover:text-white border border-slate-800/80 hover:border-slate-700'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* Search Input Box */}
            <div className="relative w-full md:w-72">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500 text-xs">
                🔍
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search title, author, tag..."
                className="w-full pl-9 pr-4 py-1.5 text-xs bg-[#0b1328] border border-slate-800 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/30 transition-all font-mono"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs text-slate-500 hover:text-slate-300"
                >
                  ✕
                </button>
              )}
            </div>

          </div>
        </section>

        {/* --- SECTION 4: BOOK CARDS GRID DENGAN BOOKCARD MODULAR --- */}
        <section>
          {loadingBookshelfs ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-64 rounded-xl bg-slate-900/50 border border-slate-800 animate-pulse p-5 space-y-4">
                  <div className="h-4 bg-slate-800 rounded w-1/3"></div>
                  <div className="h-6 bg-slate-800 rounded w-3/4"></div>
                  <div className="h-16 bg-slate-800/60 rounded"></div>
                  <div className="h-4 bg-slate-800 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          ) : displayedBooks.length === 0 ? (
            <div className="text-center py-16 border border-dashed border-slate-800 rounded-2xl bg-[#081024]">
              <p className="text-sm font-mono text-slate-400">Tidak ada buku ditemukan untuk pencarian ini.</p>
              <button
                onClick={() => { setSelectedCategory(null); setSearchQuery(""); }}
                className="mt-3 text-xs font-mono text-cyan-400 hover:underline"
              >
                Reset filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {displayedBooks.map((item, idx) => (
                <BookCard
                  key={item.id || item.slug || idx}
                  data={item}
                  basePath="/bookshelf"
                />
              ))}
            </div>
          )}

          {/* Load More Button */}
          {bookshelfs && bookshelfs.length > visibleItems && (
            <div className="mt-8 text-center">
              <button
                onClick={loadMore}
                className="px-6 py-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 text-xs font-mono text-slate-300 hover:text-white transition-all shadow-md"
              >
                Load More Books ({bookshelfs.length - visibleItems} remaining)
              </button>
            </div>
          )}
        </section>

      </main>
    </div>
  );
};

export default Page