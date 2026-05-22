import type { TipoDesc, Impacto, Priority, Status } from './types'

export const TIPOS: Record<TipoDesc, { label: string; bg: string; color: string }> = {
  gargalo:      { label: 'Gargalo',      bg: '#FEE2E2', color: '#991B1B' },
  oportunidade: { label: 'Oportunidade', bg: '#D1FAE5', color: '#065F46' },
  processo:     { label: 'Processo',     bg: '#DBEAFE', color: '#1E40AF' },
  cultural:     { label: 'Cultural',     bg: '#FEF3C7', color: '#92400E' },
  dado:         { label: 'Dado',         bg: '#F3F4F6', color: '#374151' },
  tech:         { label: 'Tech',         bg: '#EDE9FE', color: '#5B21B6' },
}

export const IMPACTOS: Record<Impacto, { label: string; color: string }> = {
  alto:  { label: 'Alto',  color: '#991B1B' },
  medio: { label: 'Médio', color: '#92400E' },
  baixo: { label: 'Baixo', color: '#6B7280' },
}

export const STATUS_CFG: Record<Status, { label: string; dot: string }> = {
  'nao-iniciado': { label: 'Não iniciado', dot: '#D1D5DB' },
  agendado:       { label: 'Agendado',     dot: '#60A5FA' },
  'em-andamento': { label: 'Em andamento', dot: '#F59E0B' },
  concluido:      { label: 'Concluído',    dot: '#10B981' },
}

export const PRIO_CFG: Record<Priority, { label: string; bg: string; color: string }> = {
  alta:  { label: 'Alta',  bg: '#FEE2E2', color: '#991B1B' },
  media: { label: 'Média', bg: '#FEF3C7', color: '#92400E' },
  baixa: { label: 'Baixa', bg: '#F3F4F6', color: '#374151' },
}

export const TIPO_ORDER: TipoDesc[] = [
  'gargalo', 'cultural', 'oportunidade', 'processo', 'dado', 'tech',
]

export const COLORS = [
  '#2D6A4F', '#1A56DB', '#B45309', '#7E3AF2',
  '#C81E1E', '#6B7280', '#0E7490', '#BE185D',
  '#047857', '#9333EA', '#0F766E', '#92400E',
]
