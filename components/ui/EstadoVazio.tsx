'use client'

import { ClipboardList } from 'lucide-react'
import { Botao } from './Botao'

interface PropsEstadoVazio {
  aoClicarNovaTarefa: () => void
}

export function EstadoVazio({ aoClicarNovaTarefa }: PropsEstadoVazio) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="relative mb-6">
        <div className="absolute inset-0 rounded-full bg-violet-500/20 blur-2xl scale-150" />
        <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-white/5 border border-white/10 shadow-xl">
          <ClipboardList className="h-10 w-10 text-zinc-500" />
        </div>
      </div>
      <h3 className="text-xl font-semibold text-white mb-2">
        Nenhuma tarefa encontrada
      </h3>
      <p className="text-zinc-500 text-sm mb-8 max-w-xs">
        Comece criando sua primeira tarefa e mantenha seus projetos organizados.
      </p>
      <Botao tamanho="md" onClick={aoClicarNovaTarefa}>
        Criar primeira tarefa
      </Botao>
    </div>
  )
}
