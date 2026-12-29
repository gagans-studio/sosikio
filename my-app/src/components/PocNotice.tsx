// src/components/PocNotice.tsx
'use client'

import * as React from 'react'

/**
 * 「現在は実証フェーズです」を示す小さな固定バッジ。
 * 販売中のサービスと誤解されないようにするためのもの。
 * 閉じると、そのタブでは再表示しない（sessionStorage）。
 * lift=true のときは、画面下に固定の CTA がある画面向けに少し上へ上げる。
 */
export function PocNotice({ lift = false }: { lift?: boolean }) {
  const [closed, setClosed] = React.useState(true) // 初期は非表示（ちらつき防止）

  React.useEffect(() => {
    try {
      setClosed(sessionStorage.getItem('poc-notice-closed') === '1')
    } catch {
      setClosed(false)
    }
  }, [])

  if (closed) return null

  return (
    <aside
      role="note"
      aria-label="実証フェーズのお知らせ"
      className={`fixed left-3 z-30 max-w-[calc(100vw-1.5rem)] rounded-full border border-gray-300 bg-white/95 py-1.5 pl-3 pr-1.5 text-gray-800 shadow-md backdrop-blur-sm sm:left-5 ${
        lift ? 'bottom-20 lg:bottom-5' : 'bottom-3 sm:bottom-5'
      }`}
    >
      <div className="flex items-center gap-2 text-[11px] leading-tight sm:text-xs">
        <span className="shrink-0 rounded-full bg-gray-900 px-2 py-0.5 font-bold tracking-wider text-white">
          実証フェーズ
        </span>
        <span className="truncate">現在は検証中で、販売はしていません</span>
        <button
          type="button"
          aria-label="閉じる"
          className="grid size-6 shrink-0 place-items-center rounded-full text-gray-500 hover:bg-gray-100"
          onClick={() => {
            setClosed(true)
            try {
              sessionStorage.setItem('poc-notice-closed', '1')
            } catch {}
          }}
        >
          ×
        </button>
      </div>
    </aside>
  )
}
