'use client'

import { useState } from 'react'
import type { Tarefa } from '@/types/tarefa'
import { CalendarioVisao } from './CalendarioVisao'
import { ListaTarefasDia } from './ListaTarefasDia'
import { format } from 'date-fns'

interface Props {
  tarefas: Tarefa[]
}

export function VisaoCalendarioApp({ tarefas }: Props) {
  const [diaSelecionado, setDiaSelecionado] = useState<Date>(new Date())

  const tarefasDoDia = tarefas.filter(t => {
    if (!t.dataInicio) return false
    return t.dataInicio === format(diaSelecionado, 'yyyy-MM-dd')
  })

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
      <div className="lg:col-span-2">
        <CalendarioVisao
          tarefas={tarefas}
          diaSelecionado={diaSelecionado}
          aoSelecionarDia={setDiaSelecionado}
        />
      </div>
      <div className="lg:col-span-1 min-h-[500px] h-full">
        <ListaTarefasDia
          dia={diaSelecionado}
          tarefas={tarefasDoDia}
        />
      </div>
    </div>
  )
}
