export type StatusTarefa = 'PENDENTE' | 'EM_ANDAMENTO' | 'CONCLUIDA'

export interface Tarefa {
  id: string
  nome: string
  descricao: string
  dataInicio: string // ISO date string
  horaInicio: string // HH:MM
  tempoEstimado: number // em horas
  status: StatusTarefa
  criadoEm: string // ISO datetime string
  atualizadoEm: string // ISO datetime string
}

export interface CriarTarefaEntrada {
  nome: string
  descricao: string
  dataInicio: string
  horaInicio: string
  tempoEstimado: number
}

export interface AtualizarTarefaEntrada {
  nome?: string
  descricao?: string
  dataInicio?: string
  horaInicio?: string
  tempoEstimado?: number
  status?: StatusTarefa
}

export const ROTULOS_STATUS: Record<StatusTarefa, string> = {
  PENDENTE: 'Pendente',
  EM_ANDAMENTO: 'Em Andamento',
  CONCLUIDA: 'Concluída',
}

export const CORES_STATUS: Record<StatusTarefa, string> = {
  PENDENTE: 'amber',
  EM_ANDAMENTO: 'blue',
  CONCLUIDA: 'emerald',
}
