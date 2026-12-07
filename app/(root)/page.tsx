'use client'
import React, { useState, useEffect } from 'react'
import { DataCard } from '../components/Card';
import { SectionHeader, MoreButton, StatusText, HighlightCarousel } from '../components/SectionUI';
import Link from "next/link";


import { formatDate } from "@/app/utils/dateFormatter";

interface CertificationCard {
  id: string;
  title: string;
  description: string;
  expiredAt: string;
  link: string;
}

const SKILLS = [
  { src: "assets/skills/csharp-logo.webp", alt: "C#" },
  { src: "assets/skills/netcore-logo.png", alt: ".NET Core" },
  { src: "assets/skills/laravel-logo.svg", alt: "Laravel" },
  { src: "assets/skills/go-logo.png", alt: "Go" },
  { src: "assets/skills/sqlserver-logo.png", alt: "SQL Server" },
  { src: "assets/skills/ssms-logo.webp", alt: "SSMS" },
  { src: "assets/skills/postgresql-logo.png", alt: "PostgreSQL" },
  { src: "assets/skills/blazor-logo.png", alt: "Blazor" },
  { src: "assets/skills/js-ts-logo.png", alt: "JavaScript / TypeScript" },
  { src: "assets/skills/next-logo.png", alt: "Next.js" },
  { src: "assets/skills/gcp-logo.png", alt: "Google Cloud" },
  { src: "assets/skills/sharepoint-logo.jpeg", alt: "SharePoint" },
  { src: "assets/skills/powerautomate-logo.jpeg", alt: "Power Automate" },
];

const CONTRIBUTIONS = [
  {
    title: "Suitmedia",
    badge: "Software Engineer (.NET)",
    badgeClass: "bg-cyan-500/10 text-cyan-300 ring-cyan-500/30",
    items: ["IDX Website", "IDX SPOP+", "IDClear KPEI", "Anugerah Pharmindo Lestari", "Bank Maspion", "PLN Indonesia Power", ".NET & Blazor Boilerplate"],
  },
  {
    title: "Other Teams",
    badge: "Fullstack",
    badgeClass: "bg-violet-500/10 text-violet-300 ring-violet-500/30",
    items: ["Visitory Indonesia", "Sahabat Pensiun", "Curug Sangereng", "Medio Sport Agency", "AI Lecture Research", "Kresna Nusantara Group"],
  },
];

/* ---------- Page ---------- */

export default function Page() {
  const [highlightWorks, setHighlightWorks] = useState<DataCard[] | null>([]);
  const [loadingWorksHighlight, setLoadingWorksHighlight] = useState(true);

  const [highlightCertifications, setHighlightCertifications] = useState<CertificationCard[] | null>([]);
  const [loadingCertificationsHighlight, setLoadingCertificationHighlight] = useState(true);

  const [highlightArticles, setHighlightArticles] = useState<DataCard[] | null>([]);
  const [loadingArticlesHighlight, setLoadingArticlesHighlight] = useState(true);

  useEffect(() => {
    async function fetchHighlightWorks() {
      const res = await fetch('/api/works?IsHighlight=true')
      const data = await res.json()
      setHighlightWorks(data.data)
      setLoadingWorksHighlight(false)
    }

    async function fetchHighlightCertifications() {
      const res = await fetch('/api/certifications?IsHighlight=true')
      const data = await res.json()
      setHighlightCertifications(data.data)
      setLoadingCertificationHighlight(false)
    }

    async function fetchHighlightArticles() {
      const res = await fetch('/api/articles?IsHighlight=true')
      const data = await res.json()
      setHighlightArticles(data.data)
      setLoadingArticlesHighlight(false)
    }
    fetchHighlightWorks()
    fetchHighlightCertifications()
    fetchHighlightArticles()
  }, [])

  const container = "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8";

  return (
    <div className="relative overflow-hidden">
      {/* Soft background glow */}
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />

      {/* Hero */}
      <section className={`${container} relative pt-20 pb-24 sm:pt-28 sm:pb-32`}>
        <p className="text-sm font-mono text-cyan-400">Hi there! 👋</p>
        <h1 className="mt-5 max-w-4xl text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight tracking-tight text-slate-300">
          I&apos;m <span className="text-white">Richard Alvin Pratama</span>, a Software Engineer with a deep interest in{" "}
          <span className="text-cyan-300">System Development, Databases, and Cloud.</span>
        </h1>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Link
            href="/works"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-cyan-100"
          >
            See my works
          </Link>
          <MoreButton href="https://www.linkedin.com/in/richard-alvin-pratama/" label="Learn more" external />
        </div>
      </section>

      {/* Recent Works */}
      <section className={`${container} relative pb-24`}>
        <SectionHeader eyebrow="Recent Works" title="Things I've built recently">
          <MoreButton href="/works" />
        </SectionHeader>
        <div className="mt-10">
          <HighlightCarousel
            id="works"
            items={highlightWorks}
            basePath="works"
            loading={loadingWorksHighlight}
            emptyText="No works found."
          />
        </div>
      </section>

      {/* Contributions, Skills, Certifications */}
      <section className="border-y border-slate-800/80 bg-[#050914]">
        <div className={`${container} space-y-24 py-24`}>
          {/* Contributed Projects */}
          <div>
            <SectionHeader
              eyebrow="Contributed Projects"
              title="Collection of my contributed projects, both personal and team based."
            />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {CONTRIBUTIONS.map((group) => (
                <div key={group.title} className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
                    <span className="text-xl font-semibold text-white">{group.title}</span>
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ring-1 ${group.badgeClass}`}>{group.badge}</span>
                  </div>
                  <ul className="divide-y divide-slate-800">
                    {group.items.map((item) => (
                      <li key={item} className="py-2.5 text-sm text-slate-400">{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div>
            <SectionHeader
              eyebrow="Skills"
              title={<>All programming languages are just tools,<br className="hidden sm:block" /> but logic is the heart of programming.</>}
            />
            <div className="mt-10 grid grid-cols-3 gap-4 sm:grid-cols-5 lg:grid-cols-7">
              {SKILLS.map((skill) => (
                <div
                  key={skill.src}
                  title={skill.alt}
                  className="flex aspect-square items-center justify-center rounded-2xl border border-slate-800 bg-slate-900/40 p-4 transition-colors hover:border-cyan-400/50"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={skill.src} alt={skill.alt} className="max-h-full max-w-full rounded-lg object-contain" />
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <SectionHeader eyebrow="Certification" title="Proved by certifications owned">
              <MoreButton href="https://www.linkedin.com/in/richard-alvin-pratama/details/certifications/" external />
            </SectionHeader>
            <div className="mt-10">
              {loadingCertificationsHighlight ? (
                <StatusText pulse>Loading...</StatusText>
              ) : highlightCertifications && highlightCertifications.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {highlightCertifications.map((cert) => (
                    <Link
                      key={cert.id}
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col rounded-2xl border border-slate-800 bg-slate-900/40 p-6 transition-colors hover:border-cyan-400/50"
                    >
                      <h4 className="text-lg font-semibold text-white group-hover:text-cyan-200">{cert.title}</h4>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{cert.description}</p>
                      <p className="mt-5 font-mono text-xs text-slate-500">Valid until {formatDate(cert.expiredAt)}</p>
                    </Link>
                  ))}
                </div>
              ) : (
                <StatusText>No certificates found.</StatusText>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Recent Articles */}
      <section className={`${container} py-24`}>
        <SectionHeader
          eyebrow="Recent Articles"
          title={<>Research and experiment are my middle name.<br className="hidden sm:block" /> Here&apos;s some of what I do.</>}
        >
          <MoreButton href="/articles" />
        </SectionHeader>
        <div className="mt-10">
          <HighlightCarousel
            id="articles"
            items={highlightArticles}
            basePath="articles"
            loading={loadingArticlesHighlight}
            emptyText="No articles found."
          />
        </div>
      </section>
    </div>
  );
}
