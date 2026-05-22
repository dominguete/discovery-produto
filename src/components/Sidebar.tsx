'use client'

import type { Sector, Question, Answer, Discovery } from '@/lib/types'
import { STATUS_CFG } from '@/lib/constants'

interface Props {
  sectors: Sector[]
  questions: Question[]
  answers: Answer[]
  discoveries: Discovery[]
  selSectorId: string | null
  onSelectSector: (id: string) => void
  onOpenSectorModal: (id: string | null) => void
}

function pct(a: number, b: number) { return b === 0 ? 0 : Math.round(a / b * 100) }

export default function Sidebar({ sectors, questions, answers, discoveries, selSectorId, onSelectSector, onOpenSectorModal }: Props) {
  const garg     = discoveries.filter(d => d.tipo === 'gargalo' || d.tipo === 'cultural').length
  const opp      = discoveries.filter(d => d.tipo === 'oportunidade').length
  const totalQ   = questions.length
  const totalAns = answers.length
  const globalPct = pct(totalAns, totalQ)

  return (
    <aside className="border-r border-ui-border bg-white overflow-y-auto flex flex-col gap-0 py-5">

      {/* Sectors header */}
      <div className="px-4 mb-2">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold tracking-[0.1em] uppercase text-ui-text3">Setores</span>
          <button
            onClick={() => onOpenSectorModal(null)}
            className="w-5 h-5 rounded flex items-center justify-center text-ui-text3 hover:bg-ui-bg hover:text-ui-text transition-all text-[16px] leading-none"
            title="Adicionar setor"
          >+</button>
        </div>
      </div>

      {/* Sector list */}
      <div className="px-2 mb-4">
        {sectors.length === 0 && (
          <p className="text-[12px] text-ui-text3 px-2 py-2">Nenhum setor ainda.</p>
        )}
        {sectors.map(s => {
          const qs     = questions.filter(q => q.sector_id === s.id)
          const ans    = qs.filter(q => answers.find(a => a.question_id === q.id)).length
          const p      = pct(ans, qs.length)
          const active = s.id === selSectorId

          return (
            <div
              key={s.id}
              onClick={() => onSelectSector(s.id)}
              className={`group relative flex items-start gap-2.5 px-3 py-2.5 rounded-dm-xs cursor-pointer mb-0.5 transition-all
                ${active ? 'bg-brand-yellow-pale' : 'hover:bg-ui-bg'}`}
            >
              {/* Active yellow bar */}
              <div className={`absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full transition-all ${active ? 'bg-brand-yellow' : 'bg-transparent'}`} />

              <div className="flex-1 min-w-0">
                <div className={`text-[13px] font-semibold truncate mb-1 ${active ? 'text-brand-dark' : 'text-ui-text'}`}>
                  {s.name}
                </div>
                {/* Progress bar */}
                <div className="h-[3px] bg-ui-border rounded-full overflow-hidden">
                  <div className="pbar-fill h-full rounded-full" style={{ width: `${p}%`, background: active ? '#FFC205' : s.color }} />
                </div>
              </div>

              {/* % + edit */}
              <div className="flex items-center gap-1 flex-shrink-0 mt-0.5">
                <span className="text-[10px] text-ui-text3">{p}%</span>
                <button
                  onClick={e => { e.stopPropagation(); onOpenSectorModal(s.id) }}
                  className="opacity-0 group-hover:opacity-100 text-[12px] text-ui-text3 hover:text-ui-text px-1 transition-all"
                  title="Editar"
                >✎</button>
              </div>
            </div>
          )
        })}

        {/* Add sector */}
        <button
          onClick={() => onOpenSectorModal(null)}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-dm-xs border border-dashed border-ui-border text-[12px] text-ui-text3 hover:border-brand-yellow hover:text-brand-dark hover:bg-brand-yellow-pale transition-all mt-1"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="flex-shrink-0">
            <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          Adicionar setor
        </button>
      </div>

      {/* Divider */}
      <div className="border-t border-ui-border mx-4 mb-4" />

      {/* Progress section */}
      <div className="px-4">
        <div className="text-[10px] font-bold tracking-[0.1em] uppercase text-ui-text3 mb-3">
          Progresso geral
        </div>

        {/* Global progress */}
        <div className="flex justify-between text-[12px] mb-1.5">
          <span className="text-ui-text3">Perguntas respondidas</span>
          <span className="font-semibold text-ui-text">{totalAns}/{totalQ}</span>
        </div>
        <div className="h-1.5 bg-ui-border rounded-full overflow-hidden mb-4">
          <div className="pbar-fill h-full rounded-full bg-brand-yellow" style={{ width: `${globalPct}%` }} />
        </div>

        {/* Gargalos / Oportunidades */}
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-dm-xs border border-ui-border p-2.5 text-center">
            <div className="text-[20px] font-bold text-ui-text">{garg}</div>
            <div className="text-[10px] text-ui-text3 mt-0.5">Gargalos</div>
          </div>
          <div className="bg-brand-yellow rounded-dm-xs p-2.5 text-center">
            <div className="text-[20px] font-bold text-brand-dark">{opp}</div>
            <div className="text-[10px] text-brand-dark/60 mt-0.5 font-medium">Oportunidades</div>
          </div>
        </div>
      </div>
    </aside>
  )
}
