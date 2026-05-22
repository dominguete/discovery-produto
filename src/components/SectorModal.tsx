'use client'

import { useState, useEffect } from 'react'
import type { Sector, Priority } from '@/lib/types'
import { COLORS } from '@/lib/constants'

interface Props {
  editSector: Sector | null
  sectorCount: number
  onSave: (data: { name: string; description: string; priority: string; color: string }) => void
  onDelete?: () => void
  onClose: () => void
}

export default function SectorModal({ editSector, sectorCount, onSave, onDelete, onClose }: Props) {
  const [name, setName]         = useState(editSector?.name ?? '')
  const [desc, setDesc]         = useState(editSector?.description ?? '')
  const [priority, setPriority] = useState<Priority>(editSector?.priority ?? 'media')
  const [color, setColor]       = useState(editSector?.color ?? COLORS[sectorCount % COLORS.length])

  useEffect(() => { document.getElementById('sm-name-input')?.focus() }, [])

  function handleSave() {
    if (!name.trim()) return
    onSave({ name: name.trim(), description: desc.trim(), priority, color })
  }

  return (
    <div className="fixed inset-0 bg-brand-dark/50 backdrop-blur-sm flex items-center justify-center z-50" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="bg-white rounded-dm p-8 w-[480px] max-w-[95vw] shadow-2xl border border-ui-border">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[17px] font-bold">{editSector ? 'Editar setor' : 'Novo setor'}</h2>
          <button onClick={onClose} className="text-ui-text3 hover:text-ui-text text-[20px] leading-none transition-colors">×</button>
        </div>

        <div className="mb-4">
          <Label>Nome do setor</Label>
          <input id="sm-name-input" type="text" value={name} onChange={e => setName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSave()}
            placeholder="Ex: Suprimentos" className={inputCls} />
        </div>

        <div className="mb-4">
          <Label>Descrição (opcional)</Label>
          <input type="text" value={desc} onChange={e => setDesc(e.target.value)}
            placeholder="Escopo deste setor no discovery" className={inputCls} />
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <Label>Prioridade</Label>
            <select value={priority} onChange={e => setPriority(e.target.value as Priority)} className={inputCls}>
              <option value="alta">Alta</option>
              <option value="media">Média</option>
              <option value="baixa">Baixa</option>
            </select>
          </div>
          <div>
            <Label>Cor</Label>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {COLORS.map(c => (
                <button key={c} onClick={() => setColor(c)}
                  className={`c-swatch w-[22px] h-[22px] rounded-full border-2 ${c === color ? 'c-swatch-selected border-brand-dark' : 'border-transparent'}`}
                  style={{ background: c }} />
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-2 items-center">
          <button onClick={handleSave} className="bg-brand-yellow text-brand-dark font-bold text-[13px] px-5 py-2.5 rounded-dm-xs hover:bg-brand-yellow-mid transition-colors cursor-pointer">
            Salvar
          </button>
          <button onClick={onClose} className={actBtn}>Cancelar</button>
          {onDelete && editSector && (
            <button onClick={() => { if (confirm('Excluir setor e todos os seus dados?')) onDelete() }}
              className="ml-auto text-[12px] text-ui-red border border-red-200 px-3 py-2 rounded-dm-xs hover:bg-ui-red-bg transition-all cursor-pointer">
              Excluir setor
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

function Label({ children }: { children: React.ReactNode }) {
  return <div className="text-[10px] font-bold tracking-[0.08em] uppercase text-ui-text3 mb-1.5">{children}</div>
}

const inputCls = 'w-full font-sans text-[13px] bg-ui-bg border border-ui-border rounded-dm-xs px-3.5 py-2.5 text-ui-text outline-none focus:border-brand-dark focus:bg-white transition-all'
const actBtn   = 'border border-ui-border text-[12px] text-ui-text2 px-4 py-2.5 rounded-dm-xs hover:bg-ui-bg hover:text-ui-text transition-all cursor-pointer'
