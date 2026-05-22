'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import type { Sector, Question, Answer, ClarityPoint, Discovery, DiscFormPrefill } from '@/lib/types'
import Sidebar from './Sidebar'
import MainPanel from './MainPanel'
import DiscoveriesPanel from './DiscoveriesPanel'
import SectorModal from './SectorModal'

function showToast(msg: string, type: 'ok' | 'err' | '' = '') {
  const el = document.createElement('div')
  const colors = { ok: '#16A34A', err: '#DC2626', '': '#232323' }
  el.className = 'fixed bottom-6 right-6 z-50 text-white text-[13px] font-medium px-4 py-2.5 rounded-dm-sm shadow-xl toast-enter'
  el.style.background = colors[type]
  el.textContent = msg
  document.body.appendChild(el)
  setTimeout(() => el.remove(), 3000)
}

function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7) }

export default function DiscoveryMap({ projectName }: { projectName: string }) {
  const router = useRouter()

  const [sectors, setSectors]         = useState<Sector[]>([])
  const [questions, setQuestions]     = useState<Question[]>([])
  const [answers, setAnswers]         = useState<Answer[]>([])
  const [clarity, setClarity]         = useState<ClarityPoint[]>([])
  const [discoveries, setDiscoveries] = useState<Discovery[]>([])
  const [selSectorId, setSelSectorId] = useState<string | null>(null)
  const [activeTab, setActiveTab]     = useState<'perguntas' | 'descobertas' | 'clareza'>('perguntas')
  const [expandedQ, setExpandedQ]     = useState<string | null>(null)
  const [showDiscForm, setShowDiscForm] = useState(false)
  const [discPrefill, setDiscPrefill] = useState<DiscFormPrefill>({ text: '', answerId: '' })
  const [isSaving, setIsSaving]       = useState(false)
  const [loading, setLoading]         = useState(true)
  const [loadError, setLoadError]     = useState('')
  const [sectorModalOpen, setSectorModalOpen] = useState(false)
  const [editSectorId, setEditSectorId]       = useState<string | null>(null)

  const loadAll = useCallback(async () => {
    try {
      const [s, q, a, cl, d] = await Promise.all([
        supabase.from('sectors').select('*').order('position').order('created_at'),
        supabase.from('questions').select('*').order('position').order('created_at'),
        supabase.from('answers').select('*'),
        supabase.from('clarity_points').select('*').order('position').order('created_at'),
        supabase.from('discoveries').select('*').order('created_at', { ascending: false }),
      ])
      if (s.error) throw s.error
      setSectors(s.data ?? []); setQuestions(q.data ?? []); setAnswers(a.data ?? [])
      setClarity(cl.data ?? []); setDiscoveries(d.data ?? [])
      setSelSectorId(prev => prev ?? s.data?.[0]?.id ?? null)
    } catch (e: unknown) {
      setLoadError(e instanceof Error ? e.message : String(e))
    } finally { setLoading(false) }
  }, [])

  useEffect(() => { loadAll() }, [loadAll])

  const selSector     = sectors.find(s => s.id === selSectorId) ?? null
  const sectorQs      = (id = selSectorId) => questions.filter(q => q.sector_id === id)
  const getAnswer     = (qid: string) => answers.find(a => a.question_id === qid)
  const sectorClarity = (id = selSectorId) => clarity.filter(c => c.sector_id === id)
  const sectorDiscs   = (id = selSectorId) => discoveries.filter(d => d.sector_id === id)

  function flash() {
    const el = document.getElementById('save-ind')
    if (!el) return
    el.classList.add('flash')
    setTimeout(() => el.classList.remove('flash'), 1400)
  }

  async function handleLogout() {
    await fetch('/api/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'logout' }) })
    router.push('/')
  }

  function openSectorModal(id: string | null = null) { setEditSectorId(id); setSectorModalOpen(true) }
  function closeSectorModal() { setSectorModalOpen(false) }

  async function saveSector(data: { name: string; description: string; priority: string; color: string }) {
    if (editSectorId) {
      await supabase.from('sectors').update(data).eq('id', editSectorId)
      setSectors(prev => prev.map(s => s.id === editSectorId ? { ...s, ...data } as Sector : s))
      showToast('Setor atualizado', 'ok')
    } else {
      const body = { ...data, id: uid(), position: sectors.length, status: 'nao-iniciado' }
      const { data: ns } = await supabase.from('sectors').insert(body).select().single()
      if (ns) { setSectors(prev => [...prev, ns]); setSelSectorId(ns.id) }
      showToast('Setor criado', 'ok')
    }
    closeSectorModal(); flash()
  }

  async function deleteSector(id: string) {
    await supabase.from('sectors').delete().eq('id', id)
    setSectors(prev => prev.filter(s => s.id !== id))
    setQuestions(prev => prev.filter(q => q.sector_id !== id))
    setClarity(prev => prev.filter(c => c.sector_id !== id))
    setDiscoveries(prev => prev.filter(d => d.sector_id !== id))
    if (selSectorId === id) setSelSectorId(sectors.find(s => s.id !== id)?.id ?? null)
    closeSectorModal(); showToast('Setor excluído'); flash()
  }

  async function setStatus(status: string) {
    if (!selSector) return
    await supabase.from('sectors').update({ status }).eq('id', selSector.id)
    setSectors(prev => prev.map(s => s.id === selSector.id ? { ...s, status: status as Sector['status'] } : s))
    flash()
  }

  async function addQuestion(text: string) {
    if (!selSector) return
    const { data } = await supabase.from('questions').insert({ id: uid(), sector_id: selSector.id, text, position: sectorQs().length }).select().single()
    if (data) setQuestions(prev => [...prev, data]); flash()
  }

  async function deleteQuestion(qid: string) {
    await supabase.from('questions').delete().eq('id', qid)
    setQuestions(prev => prev.filter(q => q.id !== qid))
    setAnswers(prev => prev.filter(a => a.question_id !== qid)); flash()
  }

  async function saveAnswer(qid: string, text: string) {
    if (isSaving) return; setIsSaving(true)
    const { data } = await supabase.from('answers').insert({ id: uid(), question_id: qid, text }).select().single()
    if (data) { setAnswers(prev => [...prev, data]); setExpandedQ(qid); showToast('Resposta salva!', 'ok'); flash() }
    setIsSaving(false)
  }

  async function editAnswer(qid: string) {
    const ans = getAnswer(qid); if (!ans) return undefined
    await supabase.from('answers').delete().eq('id', ans.id)
    setAnswers(prev => prev.filter(a => a.question_id !== qid))
    setExpandedQ(qid); return ans.text
  }

  async function addClarity(text: string) {
    if (!selSector) return
    const { data } = await supabase.from('clarity_points').insert({ id: uid(), sector_id: selSector.id, text, resolved: false, position: sectorClarity().length }).select().single()
    if (data) setClarity(prev => [...prev, data]); flash()
  }

  async function toggleClarity(cid: string) {
    const c = clarity.find(x => x.id === cid); if (!c) return
    await supabase.from('clarity_points').update({ resolved: !c.resolved }).eq('id', cid)
    setClarity(prev => prev.map(x => x.id === cid ? { ...x, resolved: !x.resolved } : x)); flash()
  }

  function openDiscFromAnswer(answerId: string, answerText: string) {
    setActiveTab('descobertas'); setShowDiscForm(true); setDiscPrefill({ text: answerText, answerId })
  }

  async function saveDisc(payload: { text: string; tipo: string; impacto: string; answerId: string }) {
    if (!selSector || isSaving) return; setIsSaving(true)
    const body = { id: uid(), sector_id: selSector.id, text: payload.text, tipo: payload.tipo, impacto: payload.impacto, source: payload.answerId ? 'from_answer' : 'manual', answer_id: payload.answerId || null }
    const { data } = await supabase.from('discoveries').insert(body).select().single()
    if (data) { setDiscoveries(prev => [data, ...prev]); setShowDiscForm(false); setDiscPrefill({ text: '', answerId: '' }); showToast('Descoberta salva!', 'ok'); flash() }
    setIsSaving(false)
  }

  async function removeDisc(did: string) {
    await supabase.from('discoveries').delete().eq('id', did)
    setDiscoveries(prev => prev.filter(d => d.id !== did)); flash()
  }

  if (loading) return (
    <div className="flex-1 flex items-center justify-center gap-3 text-ui-text3 text-[13px]">
      <div className="spinner" /> Carregando dados…
    </div>
  )

  if (loadError) return (
    <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center px-6">
      <div className="w-12 h-12 bg-brand-yellow rounded-dm flex items-center justify-center text-[20px]">⚠</div>
      <p className="text-[15px] font-semibold">Erro ao carregar dados</p>
      <p className="text-[13px] text-ui-text3 max-w-sm">{loadError}</p>
    </div>
  )

  return (
    <>
      {/* Topbar */}
      <header className="bg-brand-dark text-white px-6 flex items-center h-[52px] gap-4 flex-shrink-0">
        {/* Logo */}
        <div className="flex items-center gap-2 border-r border-white/10 pr-4">
          <div className="w-5 h-5 bg-brand-yellow rounded flex items-center justify-center flex-shrink-0">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <circle cx="5" cy="5" r="3.5" stroke="#232323" strokeWidth="1.4"/>
              <path d="M5 3v2l1.5 1" stroke="#232323" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/40">Guidance</span>
        </div>

        <span className="text-[13px] font-semibold tracking-tight truncate max-w-sm">
          {projectName}
        </span>

        <div className="ml-auto flex items-center gap-2.5">
          <span id="save-ind" className="text-[11px] text-white/20">✓ salvo</span>
          <div className="bg-brand-yellow/10 border border-brand-yellow/20 rounded-full px-3 py-1 text-[11px] font-semibold text-brand-yellow">
            {answers.length}/{questions.length} respondidas
          </div>
          <button onClick={handleLogout}
            className="border border-white/15 rounded-dm-xs text-[11px] text-white/40 px-2.5 py-1 hover:border-white/30 hover:text-white/70 transition-all">
            Sair
          </button>
        </div>
      </header>

      {/* Layout */}
      <div className="grid grid-cols-[244px_1fr_272px] flex-1 min-h-0 overflow-hidden">
        <Sidebar sectors={sectors} questions={questions} answers={answers} discoveries={discoveries}
          selSectorId={selSectorId}
          onSelectSector={id => { setSelSectorId(id); setActiveTab('perguntas'); setExpandedQ(null); setShowDiscForm(false) }}
          onOpenSectorModal={openSectorModal} />

        <MainPanel sector={selSector} sectors={sectors}
          questions={sectorQs()} answers={answers} clarity={sectorClarity()} discoveries={sectorDiscs()}
          activeTab={activeTab} expandedQ={expandedQ} showDiscForm={showDiscForm} discPrefill={discPrefill}
          onSetActiveTab={tab => { setActiveTab(tab); setExpandedQ(null); setShowDiscForm(false); setDiscPrefill({ text: '', answerId: '' }) }}
          onSetStatus={setStatus} onToggleQ={id => setExpandedQ(prev => prev === id ? null : id)}
          onSaveAnswer={saveAnswer} onEditAnswer={editAnswer} onDeleteQuestion={deleteQuestion} onAddQuestion={addQuestion}
          onToggleClarity={toggleClarity} onAddClarity={addClarity}
          onToggleDiscForm={() => { setShowDiscForm(p => !p); setDiscPrefill({ text: '', answerId: '' }) }}
          onOpenDiscFromAnswer={openDiscFromAnswer} onSaveDisc={saveDisc} onRemoveDisc={removeDisc}
          onOpenSectorModal={openSectorModal} />

        <DiscoveriesPanel discoveries={discoveries} sectors={sectors} />
      </div>

      {sectorModalOpen && (
        <SectorModal
          editSector={editSectorId ? (sectors.find(s => s.id === editSectorId) ?? null) : null}
          sectorCount={sectors.length}
          onSave={saveSector}
          onDelete={editSectorId ? () => deleteSector(editSectorId) : undefined}
          onClose={closeSectorModal} />
      )}
    </>
  )
}
