'use client'
import React from 'react';
import Link from 'next/link';

export type DataBookCard = {
  id?: string | number;
  title: string;
  slug: string;
  author: string;
  category?: string;
  description?: string;
  rating?: number;
  tags?: string[];
  pageCount?: number | string;
  currentChapter?: string;
  progressPercent?: number;
  statusBadge?: string; // e.g. 'MUST READ CANON' | 'COMPLETED' | 'LEADERSHIP' | 'REFERENCE'
  noteTitle?: string;
  noteExcerpt?: string;
  image?: string;
  createdAt?: string;
};

interface BookCardProps {
  data: DataBookCard;
  basePath?: string; // default: '/bookshelf'
}

const BookCard: React.FC<BookCardProps> = ({ data, basePath = '/bookshelf' }) => {
  if (!data) return null;

  const bookLink = data.slug ? `${basePath}/${data.slug}` : '#';

  return (
    <div className="flex flex-col justify-between rounded-xl bg-[#091122]/90 border border-slate-800/90 hover:border-cyan-500/40 p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-950/20 group">
      <div className="space-y-4">
        {/* Top Bar: Badge & Rating */}
        <div className="flex items-center justify-between text-[11px] font-mono">
          {data.statusBadge ? (
          <span
            className={`px-2 py-0.5 rounded font-semibold uppercase tracking-wider ${
              data.statusBadge === 'MUST READ CANON'
                ? 'bg-emerald-950/70 text-emerald-300 border border-emerald-500/30'
                : data.statusBadge === 'LEADERSHIP'
                ? 'bg-purple-950/70 text-purple-300 border border-purple-500/30'
                : 'bg-slate-800/90 text-slate-300 border border-slate-700/50'
            }`}
          >
            {data.statusBadge}
          </span>
          ) : <span />}
          {data.rating ? (
            <span className="flex items-center gap-1 text-amber-400 font-bold">
              ★ <span>{data.rating.toFixed(1)}</span>
            </span>
          ) : null}
        </div>

        {/* Header: Title & Author */}
        <div>
          <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug">
            <Link href={bookLink}>
              {data.title}
            </Link>
          </h3>
          <p className="text-xs text-slate-400 font-mono mt-0.5">{data.author}</p>
        </div>

        {/* Tags */}
        {data.tags && data.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {data.tags.map((tag, tIdx) => (
              <span
                key={tIdx}
                className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-800/60 text-slate-300 border border-slate-800"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Summary */}
        <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
          {data.description || data.noteExcerpt}
        </p>
      </div>

      {/* Footer: Bottom architectural note link */}
      <div className="border-t border-slate-800/80 pt-3 mt-4 flex items-center justify-between text-[11px] font-mono text-slate-400">
        <Link
          href={bookLink}
          className="flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 transition-colors font-medium"
        >
          <span>≡</span>
          <span>{data.noteTitle || "Read my notes"}</span>
        </Link>
        <span>{data.pageCount ? `${data.pageCount} pp.` : ''}</span>
      </div>
    </div>
  );
};

export default BookCard;