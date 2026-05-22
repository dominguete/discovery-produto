export type Priority = 'alta' | 'media' | 'baixa'
export type Status = 'nao-iniciado' | 'agendado' | 'em-andamento' | 'concluido'
export type TipoDesc = 'gargalo' | 'oportunidade' | 'processo' | 'cultural' | 'dado' | 'tech'
export type Impacto = 'alto' | 'medio' | 'baixo'
export type Source = 'manual' | 'from_answer'

export interface Sector {
  id: string
  name: string
  description: string
  priority: Priority
  status: Status
  color: string
  position: number
  created_at: string
}

export interface Question {
  id: string
  sector_id: string
  text: string
  position: number
  created_at: string
}

export interface Answer {
  id: string
  question_id: string
  text: string
  created_at: string
}

export interface ClarityPoint {
  id: string
  sector_id: string
  text: string
  resolved: boolean
  position: number
  created_at: string
}

export interface Discovery {
  id: string
  sector_id: string
  text: string
  tipo: TipoDesc
  impacto: Impacto
  source: Source
  answer_id: string | null
  created_at: string
}

export interface DiscFormPrefill {
  text: string
  answerId: string
}
