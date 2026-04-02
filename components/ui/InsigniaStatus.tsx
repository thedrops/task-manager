'use client'

import { clsx } from 'clsx'
import type { StatusTarefa } from '@/types/tarefa'
import { ROTULOS_STATUS } from '@/types/tarefa'

interface PropsInsigniaStatus {
  status: StatusTarefa
  tamanho?: 'sm' | 'md'
}

const coresInsignia: Record<StatusTarefa, string> = {
  PENDENTE: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  EM_ANDAMENTO: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  CONCLUIDA: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
}

const pontoCores: Record<StatusTarefa, string> = {
  PENDENTE: 'bg-amber-400',
  EM_ANDAMENTO: 'bg-blue-400',
  CONCLUIDA: 'bg-emerald-400',
}

export function InsigniaStatus({ status, tamanho = 'md' }: PropsInsigniaStatus) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-2 rounded-full font-bold border transition-premium',
        coresInsignia[status],
        tamanho === 'sm' ? 'px-2.5 py-1 text-[10px]' : 'px-3 py-1.5 text-xs'
      )}
    >
      <span
        className={clsx(
          'rounded-full',
          pontoCores[status],
          tamanho === 'sm' ? 'h-1.5 w-1.5' : 'h-2 w-2',
          status === 'EM_ANDAMENTO' && 'animate-pulse shadow-[0_0_8px_rgba(59,130,246,0.5)]'
        )}
      />
      <span className="uppercase tracking-wider">
        {ROTULOS_STATUS[status]}
      </span>
    </span>
  )
}
