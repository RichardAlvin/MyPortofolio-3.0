'use client'
import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Card, { DataCard } from './Card';
import DetailPage, { DataDetailPageProps } from './DetailPage';
import { SectionHeader, MoreButton, StatusText } from './SectionUI';

interface CollectionDetailProps {
  /** "works" or "articles" */
  apiPath: string;
  /** Key of the item in the detail API response, e.g. "work" or "article" */
  responseKey: string;
  backLabel: string;
  relatedTitle: string;
  itemLabel: string;
}

export default function CollectionDetail({ apiPath, responseKey, backLabel, relatedTitle, itemLabel }: CollectionDetailProps) {
  const { slug } = useParams();
  const router = useRouter();

  const [detail, setDetail] = useState<DataDetailPageProps | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(true);

  const [related, setRelated] = useState<DataCard[] | null>([]);
  const [loadingRelated, setLoadingRelated] = useState(true);

  useEffect(() => {
    async function fetchDetail() {
      if (!slug) return;
      try {
        const res = await fetch(`/api/${apiPath}/${slug}`);
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setDetail(data[responseKey]);
      } catch (error) {
        console.error(`Error fetching ${apiPath} detail:`, error);
        router.push("/error/404");
      } finally {
        setLoadingDetail(false);
      }
    }
    fetchDetail();
  }, [slug, apiPath, responseKey, router]);

  useEffect(() => {
    async function fetchRelated() {
      try {
        const res = await fetch(`/api/${apiPath}?IsHighlight=true`);
        const data = await res.json();
        setRelated(data.data || []);
      } catch (error) {
        console.error(`Error fetching related ${apiPath}:`, error);
      } finally {
        setLoadingRelated(false);
      }
    }
    fetchRelated();
  }, [apiPath]);

  const relatedItems = (related || []).filter((item) => item.slug !== slug).slice(0, 3);

  return (
    <div className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative">
        {loadingDetail ? (
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 space-y-5 animate-pulse">
            <div className="h-3 w-20 rounded bg-slate-800"></div>
            <div className="h-6 w-24 rounded-full bg-slate-800"></div>
            <div className="h-10 w-3/4 rounded bg-slate-800"></div>
            <div className="h-4 w-40 rounded bg-slate-800"></div>
            <div className="mt-10 aspect-video w-full rounded-2xl bg-slate-900 border border-slate-800"></div>
          </div>
        ) : detail ? (
          <DetailPage detailPage={detail} backHref={`/${apiPath}`} backLabel={backLabel} />
        ) : (
          <StatusText>{itemLabel} not found.</StatusText>
        )}
      </div>

      <section className="relative mt-24 border-t border-slate-800/80 bg-[#050914]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <SectionHeader eyebrow={relatedTitle} title={`More ${itemLabel.toLowerCase()} you might like`}>
            <MoreButton href={`/${apiPath}`} label={`See all ${itemLabel.toLowerCase()}`} />
          </SectionHeader>
          <div className="mt-10">
            {loadingRelated ? (
              <StatusText pulse>Loading...</StatusText>
            ) : relatedItems.length > 0 ? (
              <div className="card-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {relatedItems.map((item) => (
                  <Card key={item.id} data={item} basePath={apiPath} />
                ))}
              </div>
            ) : (
              <StatusText>No related {itemLabel.toLowerCase()} yet.</StatusText>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
