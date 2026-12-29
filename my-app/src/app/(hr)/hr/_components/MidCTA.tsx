import React from 'react'
import { ArrowRight } from 'lucide-react'
import { Reveal } from './Reveal'

/**
 * ページ中盤の再接触点。
 * 最下部のフォームまで到達しない読者を、ここで一度受け止める。
 */
export function MidCTA() {
  return (
    <section aria-labelledby="midcta-title" className="border-b border-hr-rule bg-hr-raised">
      <div className="hr-container py-10 lg:py-12">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-16">
          <Reveal>
            <p className="hr-label">実 証 フ ェ ー ズ 概 要 資 料</p>
            <h2 id="midcta-title" className="hr-heading mt-3 text-hr-ink">
              解析項目・レポート見本・実証の進め方まで、1冊にまとめています
            </h2>

            <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-2.5">
              {[
                '全解析項目と算出ロジックの一覧',
                '開示レベル別のレポート見本',
                '実証のスケジュールと参加条件',
              ].map((t) => (
                <li key={t} className="flex items-baseline gap-2.5 text-[13px] text-hr-muted">
                  <span
                    aria-hidden
                    className="block size-1.5 shrink-0"
                    style={{ background: 'var(--color-hr-accent)' }}
                  />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="flex flex-col gap-3 lg:items-end">
              <a href="#lead-form" className="hr-btn hr-btn-primary">
                実証への参加を相談する
                <ArrowRight size={16} strokeWidth={2} aria-hidden />
              </a>
              <p className="text-[12px] text-hr-faint">入力は30秒・2営業日以内にご連絡します</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
