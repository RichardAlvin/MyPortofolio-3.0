'use client'
import React from 'react';
import Link from 'next/link';
import Card, { DataCard } from './Card';

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import 'swiper/css/autoplay';
import { Navigation, Pagination, Autoplay } from "swiper/modules";

export function SectionHeader({ eyebrow, title, children }: { eyebrow: string; title?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-cyan-400">{eyebrow}</p>
        {title && <h2 className="mt-3 text-2xl sm:text-3xl font-semibold leading-snug text-white">{title}</h2>}
      </div>
      {children}
    </div>
  );
}

export function MoreButton({ href, label = "Show More", external = false }: { href: string; label?: string; external?: boolean }) {
  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/60 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-400/60 hover:bg-cyan-400/10 hover:text-cyan-200"
    >
      {label}
      <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
    </Link>
  );
}

export function StatusText({ children, pulse = false }: { children: React.ReactNode; pulse?: boolean }) {
  return (
    <div className={`py-16 text-center font-mono text-sm text-slate-500 ${pulse ? "animate-pulse" : ""}`}>
      {children}
    </div>
  );
}

export function HighlightCarousel({ id, items, basePath, loading, emptyText }: {
  id: string;
  items: DataCard[] | null;
  basePath: string;
  loading: boolean;
  emptyText: string;
}) {
  if (loading) return <StatusText pulse>Loading...</StatusText>;
  if (!items || items.length === 0) return <StatusText>{emptyText}</StatusText>;

  const canLoop = items.length > 3;
  const arrowClass =
    "flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 bg-slate-900/60 text-slate-300 transition-colors hover:border-cyan-400/60 hover:text-cyan-300 disabled:opacity-30 disabled:cursor-not-allowed [&.swiper-button-disabled]:opacity-30";

  return (
    <div className="home-carousel">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={24}
        slidesPerView={1}
        loop={canLoop}
        navigation={{ prevEl: `.${id}-prev`, nextEl: `.${id}-next` }}
        pagination={{ el: `.${id}-dots`, clickable: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {items.map((item) => (
          <SwiperSlide key={item.id} className="!h-auto">
            <Card data={item} basePath={basePath} />
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="mt-8 flex items-center justify-between gap-4">
        <div className={`${id}-dots home-carousel-dots flex items-center gap-2`} />
        <div className="flex items-center gap-2">
          <button type="button" aria-label="Previous" className={`${id}-prev ${arrowClass}`}>←</button>
          <button type="button" aria-label="Next" className={`${id}-next ${arrowClass}`}>→</button>
        </div>
      </div>
    </div>
  );
}
