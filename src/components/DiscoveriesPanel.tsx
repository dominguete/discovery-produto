'use client'

import type { Discovery, Sector } from '@/lib/types'
import { TIPOS, IMPACTOS, TIPO_ORDER } from '@/lib/constants'

interface Props {
  discoveries: Discovery[]
  sectors: Sector[]
}

export default function DiscoveriesPanel({ discoveries, sectors }: Props) {
  const byTipo: Partial<Record<string, Array<{ d: Discovery; s: Sector | undefined }>>> = {}
  discoveries.forEach(d => {
    if (!byTipo[d.tipo]) byTipo[d.tipo] = []
    byTipo[d.tipo]!.push({ d, s: sectors.find(s => s.id === d.sector_id) })
  })

  return (
    <aside className="border-l border-ui-border bg-white overflow-y-auto py-5 px-4">
      <div className="text-[10px] font-bold tracking-[0.1em] uppercase text-ui-text3 mb-4">
        Descobertas
      </div>

      {discoveries.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center pt-10 gap-3">
          <div className="w-10 h-10 bg-ui-bg rounded-full flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M9 2v4M9 12v4M2 9h4M12 9h4" stroke="#9A9A94" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <p className="text-[12px] text-ui-text3 leading-relaxed">
            Nenhuma descoberta ainda.<br/>Responda perguntas ou<br/>adicione manualmente.
          </p>
        </div>
      ) : (
        TIPO_ORDER.map(tipo => {
          const group = byTipo[tipo]
          if (!group?.length) return null
          const t = TIPOS[tipo]
          return (
            <div key={tipo} className="mb-5">
              <div className="flex items-center gap-1.5 mb-2">
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: t.color }} />
                <span className="text-[10px] font-bold tracking-[0.08em] uppercase" style={{ color: t.color }}>
                  {t.label}
                </span>
                <span className="ml-auto text-[10px] text-ui-text3">{group.length}</span>
              </div>
              {group.map(({ d, s }) => {
                const imp = IMPACTOS[d.impacto]
                return (
                  <div key={d.id} className="flex items-start gap-2 py-2.5 border-b border-ui-bg last:border-0">
                    <div className="w-[3px] self-stretch rounded-full flex-shrink-0 mt-0.5" style={{ background: s?.color ?? '#ccc' }} />
                    <div className="flex-1">
                      <p className="text-[12px] text-ui-text leading-relaxed mb-1">{d.text}</p>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-semibold" style={{ color: s?.color ?? '#ccc' }}>{s?.name ?? '?'}</span>
                        <span className="text-[10px] text-ui-text3">·</span>
                        <span className="text-[10px]" style={{ color: imp.color }}>{imp.label}</span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )
        })
      )}
    </aside>
  )
}
