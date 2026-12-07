'use client'
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import BookCard, { DataBookCard } from '../../../components/BookCard';
import { formatDate } from '@/app/utils/dateFormatter';
import bookshelfCategories from '@/data/bookshelf-category.json';

type DataBookDetail = DataBookCard & {
  summary?: string; // HTML dari bagian "## Ringkasan" di content/bookshelf/<slug>.md
  review?: string; // HTML dari bagian "## Review"
  isHighlight?: boolean;
  createdBy?: string;
  updatedAt?: string;
};

const Page = () => {
  const { slug } = useParams();
  const router = useRouter();

  const [book, setBook] = useState<DataBookDetail | null>(null);
  const [loadingBook, setLoadingBook] = useState(true);

  const [relatedBooks, setRelatedBooks] = useState<DataBookCard[]>([]);
  const [loadingRelated, setLoadingRelated] = useState(true);

  useEffect(() => {
    async function fetchBook() {
      if (!slug) return;
      try {
        const res = await fetch(`/api/bookshelfs/${slug}`);
        if (!res.ok) throw new Error('Failed to fetch');
        const data = await res.json();
        setBook(data.bookshelf);
      } catch (error) {
        console.error('Error fetching book:', error);
        router.push('/error/404');
      } finally {
        setLoadingBook(false);
      }
    }
    fetchBook();
  }, [slug, router]);

  useEffect(() => {
    async function fetchRelated() {
      if (!book) return;
      try {
        const query = book.category ? `?category=${encodeURIComponent(book.category)}` : '';
        const res = await fetch(`/api/bookshelfs${query}`);
        const data = await res.json();
        const others = (data.data || []).filter((b: DataBookCard) => b.slug !== book.slug);
        setRelatedBooks(others.slice(0, 3));
      } catch (error) {
        console.error('Error fetching related books:', error);
      } finally {
        setLoadingRelated(false);
      }
    }
    fetchRelated();
  }, [book]);

  if (loadingBook) {
    return (
      <div className="min-h-screen bg-[#060d20] text-slate-200">
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
          <div className="h-72 rounded-2xl bg-slate-900/60 border border-slate-800 animate-pulse" />
        </main>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="min-h-screen bg-[#060d20] text-slate-200 flex items-center justify-center">
        <p className="font-mono text-sm text-slate-400">Buku tidak ditemukan.</p>
      </div>
    );
  }

  const progress = typeof book.progressPercent === 'number' ? book.progressPercent : null;
  const categoryName =
    bookshelfCategories.find((c) => c.slug === book.category?.toLowerCase())?.name || book.category;

  return (
    <div className="min-h-screen bg-[#060d20] text-slate-200 antialiased">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 space-y-10">
        <Link href="/bookshelf" className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 hover:text-cyan-300">
          ← Back to Bookshelf
        </Link>

        {/* Header buku */}
        <section className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start">
          {book.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={book.image}
              alt={`Cover ${book.title}`}
              className="w-40 sm:w-48 aspect-[2/3] object-cover rounded-lg border border-slate-700/80 shadow-lg flex-shrink-0"
            />
          ) : (
            <div className="w-40 sm:w-48 aspect-[2/3] rounded-lg border border-slate-700/80 bg-[#0d1629] p-4 flex flex-col justify-end flex-shrink-0">
              <div className="h-0.5 w-6 bg-cyan-400 mb-2" />
              <p className="font-bold text-sm text-white leading-snug">{book.title}</p>
            </div>
          )}

          <div className="flex-1 space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
              {book.category && (
                <span className="px-2 py-0.5 rounded bg-cyan-950/80 text-cyan-300 border border-cyan-500/40 uppercase tracking-wider">
                  {categoryName}
                </span>
              )}
              {book.statusBadge && (
                <span className="px-2 py-0.5 rounded bg-slate-800/90 text-slate-300 border border-slate-700/50 uppercase tracking-wider">
                  {book.statusBadge}
                </span>
              )}
              {book.rating ? (
                <span className="text-amber-400 font-bold">★ {book.rating.toFixed(1)}</span>
              ) : null}
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">{book.title}</h1>

            <p className="text-sm text-slate-400">
              {book.author && <>by <span className="text-slate-200 font-semibold">{book.author}</span></>}
              {book.pageCount ? <span className="font-mono"> • {book.pageCount} pages</span> : null}
            </p>

            {book.description && (
              <p className="text-sm text-slate-300 leading-relaxed">{book.description}</p>
            )}

            {progress !== null && (
              <div className="space-y-1.5 max-w-md">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-300">{book.currentChapter ? `📖 ${book.currentChapter}` : 'Reading progress'}</span>
                  <span className="text-emerald-400 font-bold">{progress}%</span>
                </div>
                <div className="w-full bg-slate-800/90 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-cyan-400 to-emerald-400 h-full rounded-full"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            {book.tags && book.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {book.tags.map((tag) => (
                  <span key={tag} className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-800/60 text-slate-300 border border-slate-800">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Ringkasan */}
        {book.summary && (
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">Summary</h2>
            <div
              className="text-sm text-slate-300 leading-relaxed space-y-3 [&_a]:text-cyan-400 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_h3]:text-white [&_h3]:font-semibold [&_strong]:text-slate-100"
              dangerouslySetInnerHTML={{ __html: book.summary }}
            />
          </section>
        )}

        {/* Review / catatan (HTML) */}
        {book.review && (
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">{book.noteTitle || 'My Notes'}</h2>
            <div
              className="text-sm text-slate-300 leading-relaxed space-y-3 [&_a]:text-cyan-400 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_h3]:text-white [&_h3]:font-semibold [&_strong]:text-slate-100"
              dangerouslySetInnerHTML={{ __html: book.review }}
            />
          </section>
        )}

        {!book.summary && !book.review && (
          <p className="text-sm font-mono text-slate-500 border border-dashed border-slate-800 rounded-xl p-6 text-center">
            Catatan untuk buku ini belum ditulis.
          </p>
        )}

        {book.createdAt && (
          <p className="text-xs font-mono text-slate-500">Added {formatDate(book.createdAt)}</p>
        )}

        {/* Buku terkait */}
        {(loadingRelated || relatedBooks.length > 0) && (
          <section className="space-y-4 pt-6 border-t border-slate-800">
            <h2 className="text-xl font-bold text-white">Related Books</h2>
            {loadingRelated ? (
              <div className="h-40 rounded-xl bg-slate-900/50 border border-slate-800 animate-pulse" />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {relatedBooks.map((item) => (
                  <BookCard key={item.id || item.slug} data={item} basePath="/bookshelf" />
                ))}
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
};

export default Page;
