import React from 'react'
import Link from 'next/link'
import './DetailPage.css'
import { formatDate } from "@/app/utils/dateFormatter";

export type DataDetailPageProps = {
  id: string;
  title: string;
  slug: string;
  description: string;
  createdAt: string;
  createdBy: string;
  category?: string;
  image?: string;
}

interface DetailPageProps {
  detailPage: DataDetailPageProps;
  /** Where the "back" link goes, e.g. "/works" */
  backHref?: string;
  backLabel?: string;
}

const DetailPage: React.FC<DetailPageProps> = ({ detailPage, backHref, backLabel }) => {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 md:pt-16">
      <header className="space-y-5">
        {backHref && (
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-cyan-300 transition-colors"
          >
            ← {backLabel || 'Back'}
          </Link>
        )}

        {detailPage.category && (
          <div>
            <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
              {detailPage.category}
            </span>
          </div>
        )}

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight text-white">
          {detailPage.title}
        </h1>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-400">
          <span className="font-medium text-slate-200">{detailPage.createdBy}</span>
          <span className="text-slate-600">•</span>
          <span className="font-mono text-xs">{formatDate(detailPage.createdAt)}</span>
        </div>
      </header>

      {detailPage.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={detailPage.image}
          alt={detailPage.title}
          className="mt-10 w-full rounded-2xl border border-slate-800 object-cover"
        />
      )}

      <div className="mt-10 border-t border-slate-800 pt-10">
        <div className="detail-page-body" dangerouslySetInnerHTML={{ __html: detailPage.description }} />
      </div>
    </article>
  )
}

export default DetailPage
