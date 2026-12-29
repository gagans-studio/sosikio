// src/app/(frontend)/philosophy/timeline.tsx
'use client'

import * as React from 'react'
import type { TimelineItem } from '@/lib/philosophy'

/**
 * 沿革のタイムライン。
 * - スクロールに合わせて縦線が下へ伸びる
 * - 各項目は画面に入ると、ドットが色づきながらふわっと表示される
 * - prefers-reduced-motion の環境では、アニメーションなしで全項目を表示する
 */
export function HistoryTimeline({ items }: { items: TimelineItem[] }) {
  const listRef = React.useRef<HTMLOListElement>(null)
  const [progress, setProgress] = React.useState(0) // 0〜1: 縦線の伸び
  const [visible, setVisible] = React.useState<Set<number>>(new Set())
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // 縦線の伸び（画面の中央付近まで届いた割合）
  React.useEffect(() => {
    const el = listRef.current
    if (!el) return
    let raf = 0
    const update = () => {
      raf = 0
      const rect = el.getBoundingClientRect()
      const mid = window.innerHeight * 0.6
      const p = (mid - rect.top) / rect.height
      setProgress(Math.min(1, Math.max(0, p)))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  // 各項目の表示（一度表示したら戻さない）
  React.useEffect(() => {
    const el = listRef.current
    if (!el) return
    const nodes = Array.from(el.querySelectorAll<HTMLElement>('[data-tl-index]'))
    const io = new IntersectionObserver(
      (entries) => {
        setVisible((prev) => {
          const next = new Set(prev)
          for (const e of entries) {
            if (e.isIntersecting) next.add(Number((e.target as HTMLElement).dataset.tlIndex))
          }
          return next.size === prev.size ? prev : next
        })
      },
      { rootMargin: '0px 0px -15% 0px', threshold: 0.2 },
    )
    nodes.forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [items.length])

  return (
    <ol ref={listRef} className="relative ml-1.5 space-y-12 border-l border-gray-300">
      {/* スクロールで伸びる線 */}
      <span
        aria-hidden
        className="absolute -left-px top-0 w-0.5 origin-top bg-gray-800"
        style={{
          height: '100%',
          transform: `scaleY(${reduced ? 1 : progress})`,
          transition: reduced ? 'none' : 'transform 120ms linear',
        }}
      />
      {items.map((t, i) => {
        const shown = reduced || visible.has(i)
        return (
          <li
            key={i}
            data-tl-index={i}
            className="relative ml-6 sm:ml-10"
            style={{
              opacity: shown ? 1 : 0,
              transform: shown ? 'none' : 'translateY(16px)',
              transition: reduced ? 'none' : 'opacity 600ms ease, transform 600ms ease',
            }}
          >
            <span
              aria-hidden
              className="absolute -left-[calc(1.5rem+0.4rem)] sm:-left-[calc(2.5rem+0.4rem)] top-2 h-3 w-3 rounded-full border-2 border-white"
              style={{
                backgroundColor: shown ? '#1f2937' : '#9ca3af',
                boxShadow: shown ? '0 0 0 4px rgba(31,41,55,0.12)' : 'none',
                transition: reduced ? 'none' : 'background-color 500ms ease, box-shadow 500ms ease',
              }}
            />
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-6">
              <span className="min-w-24 font-zenKakuGothicAntique text-lg font-bold tabular-nums text-gray-500">
                {t.year}
                {t.month?.trim() ? `.${t.month.trim()}` : ''}
              </span>
              <div>
                <h3 className="text-xl font-medium text-gray-900 md:font-bold">{t.title.trim()}</h3>
                {t.detail && (
                  <p className="mt-2 whitespace-pre-wrap text-base leading-relaxed text-gray-600">
                    {t.detail}
                  </p>
                )}
              </div>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
