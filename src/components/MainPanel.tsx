'use client'

import { useState, useRef, useEffect } from 'react'
import type { Sector, Question, Answer, ClarityPoint, Discovery, DiscFormPrefill } from '@/lib/types'
import { STATUS_CFG, PRIO_CFG, TIPOS, IMPACTOS } from '@/lib/constants'

type Tab = 'perguntas' | 'descobertas' | 'clareza'

interface Props {
  sector: Sector | null
  sectors: Sector[]
  questions: Question[]
  answers: Answer[]
  clarity: ClarityPoint[]
  discoveries: Discovery[]
  activeTab: Tab
  expandedQ: string | null
  showDiscForm: boolean
  discPrefill: DiscFormPrefill
  onSetActiveTab: (t: Tab) => void
  onSetStatus: (s: string) => void
  onToggleQ: (id: string) => void
  onSaveAnswer: (qid: string, text: string) => void
  onEditAnswer: (qid: string) => Promise<string | undefined>
  onDeleteQuestion: (qid: string) => void
  onAddQuestion: (text: string) => void
  onToggleClarity: (cid: string) => void
  onAddClarity: (text: string) => void
  onToggleDiscForm: () => void
  onOpenDiscFromAnswer: (answerId: string, text: string) => void
  onSaveDisc: (p: { text: string; tipo: string; impacto: string; answerId: string }) => void
  onRemoveDisc: (id: string) => void
  onOpenSectorModal: (id: string | null) => void
}

export default function MainPanel(props: Props) {
  const { sector, activeTab } = props

  if (!sector) {
    return (
      <main className="overflow-y-auto p-8 flex items-center justify-center">
        {props.sectors.length === 0 ? (
          <div className="text-center">
            <div className="w-14 h-14 bg-brand-yellow rounded-dm mx-auto mb-4 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 5v14M5 12h14" stroke="#232323" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <p className="text-[14px] font-semibold text-ui-text mb-1">Nenhum setor criado</p>
            <p className="text-[13px] text-ui-text3 mb-5">Adicione o primeiro setor para começar o discovery.</p>
            <button onClick={() => props.onOpenSectorModal(null)} className={primBtn}>
              + Adicionar primeiro setor
            </button>
          </div>
        ) : (
          <p className="text-[13px] text-ui-text3">Selecione um setor na barra lateral.</p>
        )}
      </main>
    )
  }

  const pc          = PRIO_CFG[sector.priority]
  const answeredCount = props.questions.filter(q => props.answers.find(a => a.question_id === q.id)).length
  const TABS: { id: Tab; label: string }[] = [
    { id: 'perguntas',   label: 'Perguntas' },
    { id: 'descobertas', label: 'Descobertas' },
    { id: 'clareza',     label: 'Clareza' },
  ]

  return (
    <main className="overflow-y-auto">
      {/* Sector header */}
      <div className="px-7 pt-6 pb-5 bg-white border-b border-ui-border">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full" style={{ background: pc.bg, color: pc.color }}>
                {pc.label}
              </span>
            </div>
            <h2 className="text-[20px] font-bold tracking-tight">{sector.name}</h2>
            {sector.description && (
              <p className="text-[13px] text-ui-text2 mt-1 max-w-lg leading-relaxed">{sector.description}</p>
            )}
          </div>
        </div>

        {/* Status row */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[10px] font-bold tracking-[0.08em] uppercase text-ui-text3 mr-1">Status</span>
          {(Object.keys(STATUS_CFG) as Array<keyof typeof STATUS_CFG>).map(k => {
            const sc = STATUS_CFG[k]; const on = sector.status === k
            return (
              <button key={k} onClick={() => props.onSetStatus(k)}
                className="flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold border transition-all cursor-pointer"
                style={{ background: on ? '#FFC205' : 'transparent', borderColor: on ? '#FFC205' : '#EDEDED', color: on ? '#232323' : '#9A9A94' }}>
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: on ? '#232323' : sc.dot }} />
                {sc.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 px-7 py-4 bg-ui-bg border-b border-ui-border">
        <StatCard label="Perguntas respondidas" value={`${answeredCount}/${props.questions.length}`} highlight={answeredCount === props.questions.length && props.questions.length > 0} />
        <StatCard label="Descobertas" value={props.discoveries.length} />
        <StatCard label="Pontos de clareza" value={`${props.clarity.filter(c => c.resolved).length}/${props.clarity.length}`} />
      </div>

      {/* Tabs */}
      <div className="flex border-b border-ui-border bg-white px-7">
        {TABS.map(t => (
          <button key={t.id} onClick={() => props.onSetActiveTab(t.id)}
            className={`px-1 py-3.5 text-[13px] font-medium mr-6 border-b-2 transition-all cursor-pointer
              ${activeTab === t.id ? 'border-brand-yellow text-brand-dark font-semibold' : 'border-transparent text-ui-text3 hover:text-ui-text'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="px-7 py-5">
        {activeTab === 'perguntas'   && <QuestionsTab {...props} />}
        {activeTab === 'descobertas' && <DiscoveriesTab {...props} />}
        {activeTab === 'clareza'     && <ClarityTab {...props} />}
      </div>
    </main>
  )
}

function StatCard({ label, value, highlight }: { label: string; value: string | number; highlight?: boolean }) {
  return (
    <div className={`rounded-dm-sm px-4 py-3.5 border transition-all ${highlight ? 'bg-brand-yellow border-brand-yellow' : 'bg-white border-ui-border'}`}>
      <div className={`text-[11px] mb-1 ${highlight ? 'text-brand-dark/60' : 'text-ui-text3'}`}>{label}</div>
      <div className={`text-[22px] font-bold ${highlight ? 'text-brand-dark' : 'text-ui-text'}`}>{value}</div>
    </div>
  )
}

// ── Questions Tab ──────────────────────────────────────────────────────────────
function QuestionsTab({ questions, answers, expandedQ, onToggleQ, onSaveAnswer, onEditAnswer, onDeleteQuestion, onAddQuestion }: Props) {
  const [newQ, setNewQ] = useState('')
  function handleAdd() { if (!newQ.trim()) return; onAddQuestion(newQ.trim()); setNewQ('') }

  return (
    <div>
      <SectionLabel>Agenda de perguntas</SectionLabel>
      {questions.length === 0 && <EmptyMsg>Nenhuma pergunta adicionada ainda.</EmptyMsg>}
      {questions.map(q => (
        <QuestionItem key={q.id} question={q}
          answer={answers.find(a => a.question_id === q.id)}
          isExpanded={expandedQ === q.id}
          onToggle={() => onToggleQ(q.id)}
          onSave={text => onSaveAnswer(q.id, text)}
          onEdit={() => onEditAnswer(q.id)}
          onDelete={() => { if (confirm('Excluir esta pergunta?')) onDeleteQuestion(q.id) }}
        />
      ))}
      <div className="flex gap-2 mt-4 pt-4 border-t border-ui-border">
        <input type="text" value={newQ} onChange={e => setNewQ(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleAdd()}
          placeholder="Adicionar pergunta…" className={`${inputCls} flex-1`} />
        <button onClick={handleAdd} className={actBtn}>Adicionar</button>
      </div>
    </div>
  )
}

// ── Question Item ──────────────────────────────────────────────────────────────
interface QItemProps {
  question: Question; answer?: Answer; isExpanded: boolean
  onToggle: () => void; onSave: (t: string) => void
  onEdit: () => Promise<string | undefined>; onDelete: () => void
}
function QuestionItem({ question, answer, isExpanded, onToggle, onSave, onEdit, onDelete }: QItemProps) {
  const [text, setText] = useState('')
  const taRef = useRef<HTMLTextAreaElement>(null)

  async function handleEdit() {
    const old = await onEdit()
    if (old !== undefined) setText(old)
    setTimeout(() => { taRef.current?.focus() }, 60)
  }

  useEffect(() => {
    if (isExpanded && !answer && taRef.current) taRef.current.focus()
  }, [isExpanded, answer])

  return (
    <div className={`border rounded-dm-sm mb-2 overflow-hidden transition-all ${answer ? 'border-brand-yellow/40' : 'border-ui-border'}`}>
      <div onClick={onToggle} className="flex items-start gap-3 px-4 py-3 cursor-pointer hover:bg-ui-bg transition-colors select-none">
        {/* Checkbox */}
        <div className={`w-4 h-4 rounded border-[1.5px] flex-shrink-0 mt-0.5 flex items-center justify-center transition-all
          ${answer ? 'bg-brand-yellow border-brand-yellow' : 'border-ui-border-md'}`}>
          {answer && (
            <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
              <path d="M1 3.5L3 5.5L8 1" stroke="#232323" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </div>
        <span className={`text-[13px] flex-1 leading-relaxed ${answer ? 'text-ui-text3 line-through' : 'text-ui-text'}`}>
          {question.text}
        </span>
        <div className="flex items-center gap-2 flex-shrink-0 mt-0.5">
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${answer ? 'bg-brand-yellow text-brand-dark' : 'bg-ui-bg text-ui-text3'}`}>
            {answer ? '✓ Respondida' : 'Pendente'}
          </span>
          <button onClick={e => { e.stopPropagation(); onDelete() }}
            className="text-ui-text3 hover:text-ui-red text-[16px] leading-none transition-colors px-1">×</button>
        </div>
      </div>

      {isExpanded && (answer ? (
        <div className="border-t border-brand-yellow/30 bg-brand-yellow-pale px-4 py-3.5">
          <div className="text-[10px] font-bold uppercase tracking-[0.07em] text-brand-dark/50 mb-2">Resposta registrada</div>
          <p className="text-[13px] text-ui-text leading-relaxed whitespace-pre-wrap mb-3">{answer.text}</p>
          <div className="flex gap-2 flex-wrap">
            <button onClick={handleEdit} className={actBtn}>✎ Editar resposta</button>
            <button
              className="bg-brand-dark text-white font-semibold text-[12px] px-4 py-2 rounded-dm-xs hover:opacity-80 transition-opacity cursor-pointer"
              id={`disc-from-ans-${answer.id}`}
              data-answer-id={answer.id}
              data-answer-text={answer.text}
            >→ Criar descoberta</button>
          </div>
        </div>
      ) : (
        <div className="border-t border-ui-border bg-ui-bg px-4 py-3.5">
          <div className="text-[11px] text-ui-text3 mb-1.5">Registre a resposta do entrevistado</div>
          <textarea ref={taRef} value={text} onChange={e => setText(e.target.value)}
            placeholder="O que a pessoa respondeu…" className={`${inputCls} min-h-[90px]`} />
          <div className="flex gap-2 mt-2.5">
            <button onClick={() => { if (text.trim()) onSave(text.trim()) }} className={primBtn}>Salvar resposta</button>
            <button onClick={onToggle} className={actBtn}>Cancelar</button>
          </div>
        </div>
      ))}
    </div>
  )
}

// ── Discoveries Tab ────────────────────────────────────────────────────────────
function DiscoveriesTab({ discoveries, showDiscForm, discPrefill, onToggleDiscForm, onSaveDisc, onRemoveDisc, onOpenDiscFromAnswer }: Props) {
  const [discText, setDiscText] = useState(discPrefill.text)
  const [discTipo, setDiscTipo] = useState<string>('gargalo')
  const [discImp,  setDiscImp]  = useState<string>('alto')

  useEffect(() => { setDiscText(discPrefill.text) }, [discPrefill.text, showDiscForm])

  useEffect(() => {
    function handler(e: MouseEvent) {
      const btn = (e.target as HTMLElement).closest('[data-answer-id]')
      if (!btn) return
      onOpenDiscFromAnswer(btn.getAttribute('data-answer-id') ?? '', btn.getAttribute('data-answer-text') ?? '')
    }
    document.addEventListener('click', handler)
    return () => document.removeEventListener('click', handler)
  }, [onOpenDiscFromAnswer])

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <SectionLabel>Descobertas registradas</SectionLabel>
        <button onClick={onToggleDiscForm} className={actBtn}>+ Nova descoberta</button>
      </div>

      {discoveries.length === 0 && !showDiscForm && <EmptyMsg>Nenhuma descoberta ainda. Responda perguntas ou adicione manualmente.</EmptyMsg>}

      {discoveries.map(d => {
        const t = TIPOS[d.tipo]; const imp = IMPACTOS[d.impacto]
        return (
          <div key={d.id} className="bg-white border border-ui-border rounded-dm-sm p-4 mb-2">
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <p className="text-[13px] text-ui-text mb-2.5 leading-relaxed">{d.text}</p>
                <div className="flex gap-2 items-center flex-wrap">
                  <span className="text-[10px] font-bold uppercase tracking-[0.04em] px-2 py-0.5 rounded-full"
                    style={{ background: t.bg, color: t.color }}>{t.label}</span>
                  <span className="text-[11px]" style={{ color: imp.color }}>Impacto {imp.label.toLowerCase()}</span>
                  {d.source === 'from_answer' && (
                    <span className="text-[10px] text-ui-text3 bg-ui-bg px-2 py-0.5 rounded-full">via resposta</span>
                  )}
                </div>
              </div>
              <button onClick={() => onRemoveDisc(d.id)} className="text-ui-text3 hover:text-ui-red text-[18px] leading-none transition-colors">×</button>
            </div>
          </div>
        )
      })}

      {showDiscForm && (
        <div className="bg-white border border-ui-border rounded-dm-sm p-5 mt-3">
          <div className="text-[12px] font-semibold text-ui-text mb-3">Nova descoberta</div>
          <textarea value={discText} onChange={e => setDiscText(e.target.value)}
            placeholder="Descreva a descoberta…" className={`${inputCls} mb-3`} />
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div>
              <div className="text-[11px] text-ui-text3 mb-1">Tipo</div>
              <select value={discTipo} onChange={e => setDiscTipo(e.target.value)} className={inputCls}>
                {(Object.keys(TIPOS) as Array<keyof typeof TIPOS>).map(k => (
                  <option key={k} value={k}>{TIPOS[k].label}</option>
                ))}
              </select>
            </div>
            <div>
              <div className="text-[11px] text-ui-text3 mb-1">Impacto</div>
              <select value={discImp} onChange={e => setDiscImp(e.target.value)} className={inputCls}>
                {(Object.keys(IMPACTOS) as Array<keyof typeof IMPACTOS>).map(k => (
                  <option key={k} value={k}>{IMPACTOS[k].label}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => { if (discText.trim()) onSaveDisc({ text: discText.trim(), tipo: discTipo, impacto: discImp, answerId: discPrefill.answerId }) }} className={primBtn}>
              Salvar
            </button>
            <button onClick={onToggleDiscForm} className={actBtn}>Cancelar</button>
          </div>
        </div>
      )}
    </div>
  )
}

// ── Clarity Tab ────────────────────────────────────────────────────────────────
function ClarityTab({ clarity, onToggleClarity, onAddClarity }: Props) {
  const [newCl, setNewCl] = useState('')
  function handleAdd() { if (!newCl.trim()) return; onAddClarity(newCl.trim()); setNewCl('') }

  return (
    <div>
      <SectionLabel>Pontos de clareza</SectionLabel>
      {clarity.map(c => (
        <div key={c.id} onClick={() => onToggleClarity(c.id)}
          className="flex items-start gap-3 px-3 py-3 rounded-dm-xs cursor-pointer hover:bg-ui-bg transition-colors mb-0.5">
          <div className={`w-4 h-4 rounded border-[1.5px] flex-shrink-0 mt-0.5 flex items-center justify-center transition-all
            ${c.resolved ? 'bg-brand-yellow border-brand-yellow' : 'border-ui-border-md'}`}>
            {c.resolved && (
              <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
                <path d="M1 3.5L3 5.5L8 1" stroke="#232323" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </div>
          <span className={`text-[13px] ${c.resolved ? 'text-ui-text3 line-through' : 'text-ui-text'}`}>{c.text}</span>
        </div>
      ))}
      <div className="flex gap-2 mt-4 pt-4 border-t border-ui-border">
        <input type="text" value={newCl} onChange={e => setNewCl(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleAdd()}
          placeholder="Adicionar ponto de clareza…" className={`${inputCls} flex-1`} />
        <button onClick={handleAdd} className={actBtn}>Adicionar</button>
      </div>
    </div>
  )
}

// ── Utilities ──────────────────────────────────────────────────────────────────
function SectionLabel({ children }: { children: React.ReactNode }) {
  return <div className="text-[11px] font-bold tracking-[0.06em] text-ui-text3 uppercase mb-3">{children}</div>
}
function EmptyMsg({ children }: { children: React.ReactNode }) {
  return <p className="text-center py-8 text-[13px] text-ui-text3">{children}</p>
}

const inputCls = 'w-full font-sans text-[13px] bg-ui-bg border border-ui-border rounded-dm-xs px-3.5 py-2.5 text-ui-text outline-none focus:border-brand-dark focus:bg-white transition-all resize-y'
const primBtn  = 'bg-brand-yellow text-brand-dark font-bold text-[13px] px-4 py-2.5 rounded-dm-xs hover:bg-brand-yellow-mid transition-colors cursor-pointer whitespace-nowrap'
const actBtn   = 'border border-ui-border text-[12px] text-ui-text2 px-4 py-2.5 rounded-dm-xs hover:bg-ui-bg hover:text-ui-text transition-all cursor-pointer whitespace-nowrap bg-white'
