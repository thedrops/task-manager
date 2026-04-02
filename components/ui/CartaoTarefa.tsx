'use client'

import { useState } from 'react'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { Calendar, Clock, Pencil, Trash2, ChevronDown } from 'lucide-react'
import { clsx } from 'clsx'
import type { Tarefa, StatusTarefa } from '@/types/tarefa'
import { ROTULOS_STATUS } from '@/types/tarefa'
import { InsigniaStatus } from './InsigniaStatus'

interface PropsCartaoTarefa {
  tarefa: Tarefa
  aoEditar: (tarefa: Tarefa) => void
  aoMudarStatus: (id: string, novoStatus: StatusTarefa) => void
  aoExcluir: (id: string) => void
}

const bordaStatus: Record<StatusTarefa, string> = {
  PENDENTE: 'hover:border-amber-500/50',
  EM_ANDAMENTO: 'hover:border-blue-500/50',
  CONCLUIDA: 'hover:border-emerald-500/50',
}

const gradienteStatus: Record<StatusTarefa, string> = {
  PENDENTE: 'from-amber-500/20 to-transparent',
  EM_ANDAMENTO: 'from-blue-500/20 to-transparent',
  CONCLUIDA: 'from-emerald-500/20 to-transparent',
}

export function CartaoTarefa({ tarefa, aoEditar, aoMudarStatus, aoExcluir }: PropsCartaoTarefa) {
  const [confirmarExclusao, setConfirmarExclusao] = useState(false)
  const [menuStatusAberto, setMenuStatusAberto] = useState(false)

  const dataFormatada = (() => {
    try {
      return format(new Date(tarefa.dataInicio + 'T00:00:00'), "d 'de' MMM, yyyy", { locale: ptBR })
    } catch {
      return tarefa.dataInicio
    }
  })()

  const tratarExcluir = () => {
    if (!confirmarExclusao) {
      setConfirmarExclusao(true)
      setTimeout(() => setConfirmarExclusao(false), 3000)
      return
    }
    aoExcluir(tarefa.id)
  }

  const tratarMudarStatus = (novoStatus: StatusTarefa) => {
    setMenuStatusAberto(false)
    aoMudarStatus(tarefa.id, novoStatus)
  }

  return (
    <div
      className={clsx(
        'group relative overflow-hidden rounded-3xl transition-premium',
        'glass-card border border-white/10',
        'hover:shadow-2xl hover:shadow-black/60 hover:-translate-y-1.5',
        bordaStatus[tarefa.status]
      )}
    >
      {/* Efeito de brilho no fundo */}
      <div className={clsx(
        "absolute -inset-px bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-premium",
        gradienteStatus[tarefa.status]
      )} />

      <div className="relative z-10 p-6">
        {/* Cabeçalho do cartão */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-white text-lg tracking-tight leading-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-linear-to-r group-hover:from-white group-hover:to-zinc-400 transition-premium">
              {tarefa.nome}
            </h3>
          </div>
          <InsigniaStatus status={tarefa.status} tamanho="sm" />
        </div>

        {/* Descrição */}
        <p className="text-zinc-400 text-sm leading-relaxed mb-6 line-clamp-2 min-h-[2.5rem]">
          {tarefa.descricao}
        </p>

        {/* Metadados */}
        <div className="flex items-center gap-5 text-xs font-medium text-zinc-500 mb-6">
          <span className="flex items-center gap-2 group-hover:text-zinc-300 transition-colors">
            <div className="p-1.5 rounded-lg bg-zinc-800/50 border border-white/5">
              <Calendar className="h-3.5 w-3.5 text-violet-400" />
            </div>
            {dataFormatada}
          </span>
          <span className="flex items-center gap-2 group-hover:text-zinc-300 transition-colors">
            <div className="p-1.5 rounded-lg bg-zinc-800/50 border border-white/5">
              <Clock className="h-3.5 w-3.5 text-blue-400" />
            </div>
            {tarefa.tempoEstimado}h estimadas
          </span>
        </div>

        {/* Ações */}
        <div className="flex items-center justify-between pt-4 border-t border-white/5">
          {/* Mudar status */}
          <div className="relative">
            <button
              onClick={() => setMenuStatusAberto(!menuStatusAberto)}
              className={clsx(
                "flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-premium",
                "bg-zinc-800/50 border border-white/10 hover:bg-zinc-700/50 text-zinc-300 hover:text-white"
              )}
            >
              Mover para
              <ChevronDown className={clsx('h-3.5 w-3.5 transition-transform duration-300', menuStatusAberto && 'rotate-180')} />
            </button>

            {menuStatusAberto && (
              <div className="absolute bottom-full mb-3 left-0 z-50 min-w-[180px] p-1.5 rounded-2xl bg-zinc-900 border border-white/10 shadow-2xl animate-scale-in">
                {(Object.entries(ROTULOS_STATUS) as [StatusTarefa, string][])
                  .filter(([s]) => s !== tarefa.status)
                  .map(([statusOpcao, rotulo]) => (
                    <button
                      key={statusOpcao}
                      onClick={() => tratarMudarStatus(statusOpcao)}
                      className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold text-zinc-400 hover:bg-white/5 hover:text-white transition-premium flex items-center justify-between group/item"
                    >
                      {rotulo}
                      <div className={clsx(
                        "h-2 w-2 rounded-full",
                        statusOpcao === 'PENDENTE' && 'bg-amber-500',
                        statusOpcao === 'EM_ANDAMENTO' && 'bg-blue-500',
                        statusOpcao === 'CONCLUIDA' && 'bg-emerald-500'
                      )} />
                    </button>
                  ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => aoEditar(tarefa)}
              className="p-2 rounded-xl bg-zinc-800/50 border border-white/10 text-zinc-400 hover:text-violet-400 hover:bg-violet-400/10 hover:border-violet-400/20 transition-premium"
              aria-label="Editar tarefa"
            >
              <Pencil className="h-4 w-4" />
            </button>
            <button
              onClick={tratarExcluir}
              className={clsx(
                "flex items-center gap-2 p-2 rounded-xl transition-premium border",
                confirmarExclusao 
                  ? "bg-rose-500/20 border-rose-500/40 text-rose-400 px-3" 
                  : "bg-zinc-800/50 border-white/10 text-zinc-400 hover:text-rose-400 hover:bg-rose-400/10 hover:border-rose-400/20"
              )}
              aria-label={confirmarExclusao ? 'Confirmar exclusão' : 'Excluir tarefa'}
            >
              <Trash2 className="h-4 w-4" />
              {confirmarExclusao && <span className="text-xs font-bold">Confirmar</span>}
            </button>
          </div>
        </div>
      </div>

      {/* Overlay de clique para fechar menu */}
      {menuStatusAberto && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setMenuStatusAberto(false)}
        />
      )}
    </div>
  )
}
