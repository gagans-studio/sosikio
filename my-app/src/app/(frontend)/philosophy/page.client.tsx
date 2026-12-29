// src/app/(frontend)/philosophy/page.client.tsx
'use client'

import * as React from 'react'
import Link from 'next/link'
import { ArrowDown } from 'lucide-react'

import { HeroSection } from '@/sections/hero'
import { PolicySection } from '@/app/(frontend)/philosophy/policy'
import type { TimelineItem, RelatedCompany } from '@/lib/philosophy'
import { HistoryTimeline } from '@/app/(frontend)/philosophy/timeline'
import { getHighlightedTitle } from '@/sections/overview'

type PhilosophyPageClientProps = {
  vision: {
    tagline: string
    lead: string
  } | null
  timeline: TimelineItem[]
  company: RelatedCompany | null
  keywords: string[]
}

export default function PhilosophyPageClient({
  vision,
  timeline,
  company,
  keywords,
}: PhilosophyPageClientProps) {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <HeroSection
        keywords={keywords}
        containerHeight="calc(90vh)"
        wordFontWeight="lighter"
        title={
          <>
            日常に
            <br className="hidden lg:block" />
            組織が変わる
            <br />
            歓びを
          </>
        }
      />
      <PageGuide />
      <PolicySection />

      {/* 2) リード */}
      {vision && (
        <section className="bg-gray-50 text-center container mx-auto px-6 py-16 sm:py-20 pt-10">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight font-zenKakuGothicAntique">
            {getHighlightedTitle(vision?.tagline || '')}
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl mt-8 whitespace-pre-wrap leading-relaxed font-zenKakuGothicAntique md:font-medium text-gray-700">
            {vision?.lead}
          </p>
        </section>
      )}

      {/* 2)〜4) 背景ドットエリア */}
      <div className="relative">
        <div
          className="absolute inset-0 z-0 pointer-events-none opacity-40"
          style={{
            backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
        <div className="relative z-10">
          {/* 3) 沿革 */}
          {timeline.length > 0 && (
            <section className="" id="history">
              <div className="container mx-auto px-6 py-16 sm:py-24">
                <h2 className="text-2xl sm:text-3xl font-bold">沿革</h2>
                <div className="mt-12 max-w-3xl mx-auto md:mx-0">
                  <HistoryTimeline items={timeline} />
                </div>
              </div>
            </section>
          )}
        </div>
      </div>

      {/* 5) 運営元会社情報（北菱電興） */}
      {company && <RelatedAndOffices company={company} />}

    </main>
  )
}

// --- コンポーネント: ページ内ガイド ---
function PageGuide() {
  const items = [
    { label: 'Philosophy', href: '#policy-section', jp: '理念・想い' },
    { label: 'History', href: '#history', jp: '沿革' },
    { label: 'Company', href: '#related-offices', jp: '会社情報' },
  ]

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, href: string) => {
    e.preventDefault()
    const targetId = href.replace('#', '')
    const elem = document.getElementById(targetId)
    if (elem) {
      const headerOffset = 80 // ヘッダーの高さ分オフセット（HeaderClientと同様）
      const elementPosition = elem.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.scrollY - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      })
    }
  }

  return (
    <div className="relative bg-[#f1f1f1]">
      <div className="container mx-auto px-6 py-8 border-b border-gray-300/50">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* 左側: コンテンツ一覧 */}
          <nav className="w-full md:w-auto">
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3 text-center md:text-left">
              SOSIKIO O シル
            </p>
            <ul className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-3">
              {items.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={(e) => handleScroll(e, item.href)}
                    className="group flex items-center gap-2 text-base font-medium text-gray-600 hover:text-black transition-colors"
                  >
                    <span className="font-bold font-zenKakuGothicAntique">{item.label}</span>
                    <span className="text-base text-gray-400 group-hover:text-gray-600">
                      {item.jp}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* 右側: スクロール促進アニメーション */}
          <div className="hidden md:flex items-center gap-2 text-gray-400 animate-bounce">
            <span className="text-xs font-bold tracking-widest uppercase">Scroll</span>
            <ArrowDown className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  )
}

function RelatedAndOffices({ company }: { company: RelatedCompany }) {
  const c = company

  return (
    <section id="related-offices" className="bg-white py-16 sm:py-24">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">所在 & 運営元</h2>

        {/* 会社ボックス */}
        <div className="mt-8 sm:mt-10 rounded-lg border bg-white/70 shadow-sm p-6 sm:p-8 flex flex-col lg:flex-row gap-6">
          <div className="w-full lg:w-64 flex items-center justify-center">
            <img src={c.logoUrl} alt={c.name} className="h-44 w-auto object-contain" />
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-3 flex-wrap">
              <h3 className="text-2xl font-bold">{c.name}</h3>
              <Link
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-lg border px-3 py-1.5 text-sm font-semibold hover:bg-gray-50"
              >
                公式サイトへ
              </Link>
            </div>

            {c.description && <p className="mt-3 text-gray-600 leading-relaxed">{c.description}</p>}

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              {c.established && (
                <div>
                  <span className="font-semibold">設立：</span>
                  <span>{c.established}</span>
                </div>
              )}
              {c.capital && (
                <div>
                  <span className="font-semibold">資本金：</span>
                  <span>{c.capital}</span>
                </div>
              )}
              {c.motto && (
                <div>
                  <span className="font-semibold">社是：</span>
                  <span>{c.motto}</span>
                </div>
              )}
              {c.employees && (
                <div>
                  <span className="font-semibold">従業員数：</span>
                  <span>{c.employees}</span>
                </div>
              )}
              {c.bases?.length ? (
                <div className="sm:col-span-2">
                  <span className="font-semibold">活動拠点：</span>
                  <span>{c.bases.join('、')}</span>
                </div>
              ) : null}
            </div>

            {c.businesses?.length ? (
              <div className="mt-4">
                <div className="text-sm font-semibold text-gray-800 mb-1">主な事業領域</div>
                <ul className="text-sm text-gray-700 list-disc pl-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6">
                  {c.businesses.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>

        {/* 拠点リスト */}
        {c.offices?.length ? (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {c.offices.map((o) => (
              <div
                key={o.label}
                className={`
          rounded-lg border bg-white/70 p-5 hover:shadow-md transition-shadow
          ${o.mapEmbedUrl ? 'lg:col-span-3 md:col-span-2 lg:w-1/2 md:w-3/4' : ''}
        `}
              >
                <h4 className="font-bold">{o.label}</h4>
                <p className="mt-1 text-sm text-gray-700 whitespace-pre-line">{o.address}</p>
                {(o.tel || o.fax) && (
                  <p className="mt-1 text-sm text-gray-600">
                    {o.tel ? <>TEL {o.tel}</> : null}
                    {o.tel && o.fax ? '　/　' : null}
                    {o.fax ? <>FAX {o.fax}</> : null}
                  </p>
                )}
                {o.mapEmbedUrl ? (
                  <div className="mt-3 overflow-hidden rounded-lg">
                    <iframe
                      src={o.mapEmbedUrl}
                      loading="lazy"
                      className="w-full h-48 border-0"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  )
}
