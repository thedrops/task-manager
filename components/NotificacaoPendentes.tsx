'use client'

import { useState } from 'react'
import { BellRing, X } from 'lucide-react'

interface NotificacaoPendentesProps {
  quantidade: number
}

export function NotificacaoPendentes({ quantidade }: NotificacaoPendentesProps) {
  const [visivel, setVisivel] = useState(true)

  if (!visivel || quantidade === 0) return null

  return (
    <div className="mb-8 w-full animate-in fade-in slide-in-from-top-4 duration-500">
      <div className="relative overflow-hidden rounded-xl bg-violet-500/10 border border-violet-500/20 p-4 shadow-lg shadow-violet-500/5 backdrop-blur-md">
        {/* Efeito de brilho de fundo estético */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-violet-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-fuchsia-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex items-start sm:items-center gap-3 pr-8">
          <div className="shrink-0 mt-0.5 sm:mt-0 flex h-10 w-10 items-center justify-center rounded-full bg-violet-500/20 text-violet-400 ring-1 ring-violet-500/30">
            <BellRing className="w-5 h-5 animate-pulse" />
          </div>
          
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-violet-100">
              {quantidade === 1 ? 'Tarefa Pendente Hoje' : 'Tarefas Pendentes Hoje'}
            </h3>
            <p className="text-sm text-violet-200/70 mt-0.5">
              Você tem <strong className="text-violet-300 mx-0.5">{quantidade}</strong> 
              {quantidade === 1 ? 'tarefa agendada para hoje' : 'tarefas agendadas para hoje'} que ainda não {quantidade === 1 ? 'foi concluída' : 'foram concluídas'}.
            </p>
          </div>
        </div>

        <button
          onClick={() => setVisivel(false)}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 p-1.5 rounded-lg text-violet-400/60 hover:text-violet-300 hover:bg-violet-500/20 transition-all"
          aria-label="Dispensar notificação"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
