'use client'
import React, { useState, useEffect } from 'react';
import Card, { DataCard } from './Card';
import { HighlightCarousel, SectionHeader } from './SectionUI';

export type CollectionCategory = { name: string; slug: string };

interface CollectionPageProps {
  /** e.g. "works" or "articles" — used for /api/{apiPath} and card links */
  apiPath: string;
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  categories: CollectionCategory[];
  allLabel: string;
  itemLabel: string;
}

export default function CollectionPage({ apiPath, eyebrow, title, description, categories, allLabel, itemLabel }: CollectionPageProps) {
  const tabs: { label: string; value: string | null }[] = [
    { label: allLabel, value: null },
    ...categories.map((cat) => ({ label: cat.name, value: cat.slug })),
  ];

  const [highlights, setHighlights] = useState<DataCard[] | null>([]);
  const [loadingHighlight, setLoadingHighlight] = useState(true);

  const [items, setItems] = useState<DataCard[] | null>([]);
  const [loadingItems, setLoadingItems] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [visibleItems, setVisibleItems] = useState(6);

  useEffect(() => {
    async function fetchHighlights() {
      try {
        const res = await fetch(`/api/${apiPath}?IsHighlight=true`);
        const data = await res.json();
        setHighlights(data.data || []);
      } catch (err) {
        console.error(`Error fetching highlight ${apiPath}:`, err);
      } finally {
        setLoadingHighlight(false);
      }
    }
    fetchHighlights();
  }, [apiPath]);

  useEffect(() => {
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    async function fetchItems() {
      setLoadingItems(true);
      try {
        const queryParams = new URLSearchParams();
        if (searchQuery) queryParams.append("search", searchQuery);
        if (selectedCategory) queryParams.append("category", selectedCategory);

        const res = await fetch(`/api/${apiPath}?${queryParams.toString()}`);
        const data = await res.json();
        if (!cancelled) setItems(data.data || []);
      } catch (error) {
        console.error(`Error fetching ${apiPath}:`, error);
      } finally {
        timer = setTimeout(() => {
          if (!cancelled) setLoadingItems(false);
        }, 400);
      }
    }
    fetchItems();

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [apiPath, searchQuery, selectedCategory]);

  const displayed = items ? items.slice(0, visibleItems) : [];
  const resetFilter = () => { setSelectedCategory(null); setSearchQuery(""); };

  return (
    <div className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />

      <main className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 space-y-16 md:space-y-20">
        {/* Header */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 tracking-wider">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>{eyebrow}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">{title}</h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-3xl leading-relaxed">{description}</p>
        </section>

        {/* Highlight carousel */}
        <section>
          <SectionHeader eyebrow="Highlight" />
          <div className="mt-6">
            <HighlightCarousel
              id={`${apiPath}-highlight`}
              items={highlights}
              basePath={apiPath}
              loading={loadingHighlight}
              emptyText={`No highlighted ${itemLabel} yet.`}
            />
          </div>
        </section>

        {/* Search & filter + list */}
        <section className="space-y-6">
          <SectionHeader eyebrow={`All ${itemLabel}`} />

          <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
              {tabs.map((tab) => {
                const isActive = selectedCategory === tab.value;
                return (
                  <button
                    key={tab.label}
                    onClick={() => { setSelectedCategory(tab.value); setVisibleItems(6); }}
                    className={`whitespace-nowrap px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                        : 'bg-[#0f172a]/60 text-slate-400 hover:text-white border border-slate-800/80 hover:border-slate-700'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500 text-xs">
                🔍
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setVisibleItems(6); }}
                placeholder={`Search ${itemLabel} title...`}
                className="w-full pl-9 pr-8 py-1.5 text-xs bg-[#0b1328] border border-slate-800 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/30 transition-all font-mono"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs text-slate-500 hover:text-slate-300"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {loadingItems ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="rounded-2xl bg-slate-900/50 border border-slate-800 animate-pulse overflow-hidden">
                  <div className="aspect-video bg-slate-800/60"></div>
                  <div className="p-5 space-y-3">
                    <div className="h-4 bg-slate-800 rounded w-1/4"></div>
                    <div className="h-5 bg-slate-800 rounded w-3/4"></div>
                    <div className="h-3 bg-slate-800 rounded w-1/3"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : displayed.length === 0 ? (
            <div className="text-center py-16 border border-dashed border-slate-800 rounded-2xl bg-[#081024]">
              <p className="text-sm font-mono text-slate-400">No {itemLabel} found for this search.</p>
              <button onClick={resetFilter} className="mt-3 text-xs font-mono text-cyan-400 hover:underline">
                Reset filter
              </button>
            </div>
          ) : (
            <div className="card-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {displayed.map((item) => (
                <Card key={item.id} data={item} basePath={apiPath} />
              ))}
            </div>
          )}

          {items && items.length > visibleItems && (
            <div className="pt-2 text-center">
              <button
                onClick={() => setVisibleItems((prev) => prev + 6)}
                className="px-6 py-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 text-xs font-mono text-slate-300 hover:text-white transition-all shadow-md"
              >
                Load More ({items.length - visibleItems} remaining)
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
