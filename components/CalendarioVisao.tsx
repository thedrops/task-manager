'use client'

import { useState } from 'react'
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  isSameMonth,
  isSameDay,
  addDays,
  isToday
} from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react'
import { clsx } from 'clsx'
import type { Tarefa } from '@/types/tarefa'

interface PropsCalendario {
  tarefas: Tarefa[]
  diaSelecionado: Date | null
  aoSelecionarDia: (dia: Date) => void
}

export function CalendarioVisao({ tarefas, diaSelecionado, aoSelecionarDia }: PropsCalendario) {
  const [mesAtual, setMesAtual] = useState(new Date())

  const irParaMesAnterior = () => setMesAtual(subMonths(mesAtual, 1))
  const irParaProximoMes = () => setMesAtual(addMonths(mesAtual, 1))
  const irParaHoje = () => {
    const hoje = new Date()
    setMesAtual(hoje)
    aoSelecionarDia(hoje)
  }

  // Gera a matriz de dias
  const inicioDoMes = startOfMonth(mesAtual)
  const fimDoMes = endOfMonth(inicioDoMes)
  const dataInicial = startOfWeek(inicioDoMes)
  const dataFinal = endOfWeek(fimDoMes)

  const dias: Date[] = []
  let diaCorrente = dataInicial
  while (diaCorrente <= dataFinal) {
    dias.push(diaCorrente)
    diaCorrente = addDays(diaCorrente, 1)
  }

  // Helper para obter tarefas de um dia específico
  const obterTarefasDoDia = (dia: Date) => {
    return tarefas.filter(t => {
      if (!t.dataInicio) return false
      return t.dataInicio === format(dia, 'yyyy-MM-dd')
    })
  }

  const diasDaSemana = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']

  return (
    <div className="glass-card rounded-[2.5rem] p-8 animate-fade-in shadow-2xl flex flex-col border border-white/10">
      {/* Header do Calendário */}
      <div className="flex flex-col sm:flex-row items-center justify-between mb-10 gap-6">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-600/20 border border-violet-500/30">
            <CalendarIcon className="h-6 w-6 text-violet-400" />
          </div>
          <h2 className="text-3xl font-bold text-white capitalize tracking-tight">
            {format(mesAtual, 'MMMM yyyy', { locale: ptBR })}
          </h2>
        </div>
        
        <div className="flex items-center gap-3">
          <button
            onClick={irParaHoje}
            className="px-5 py-2.5 text-sm font-bold text-zinc-300 glass hover:bg-white/10 rounded-xl transition-premium"
          >
            Hoje
          </button>
          <div className="flex gap-1.5 glass rounded-xl p-1.5">
            <button
              onClick={irParaMesAnterior}
              className="p-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-lg transition-premium"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={irParaProximoMes}
              className="p-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-lg transition-premium"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Grid de Dias da Semana */}
      <div className="grid grid-cols-7 mb-4 gap-4">
        {diasDaSemana.map((dia) => (
          <div key={dia} className="text-center text-[10px] font-bold text-zinc-500 uppercase tracking-widest py-2">
            {dia}
          </div>
        ))}
      </div>

      {/* Grid do Calendário */}
      <div className="grid grid-cols-7 gap-3 flex-1 overflow-auto">
        {dias.map((dia, i) => {
          const tarefasDoDia = obterTarefasDoDia(dia)
          const isSelecionado = diaSelecionado ? isSameDay(dia, diaSelecionado) : false
          const isMesmoMes = isSameMonth(dia, mesAtual)
          
          const qtdPendentes = tarefasDoDia.filter(t => t.status === 'PENDENTE').length
          const qtdEmAndamento = tarefasDoDia.filter(t => t.status === 'EM_ANDAMENTO').length
          const qtdConcluidas = tarefasDoDia.filter(t => t.status === 'CONCLUIDA').length

          return (
            <button
              key={i}
              onClick={() => isMesmoMes && aoSelecionarDia(dia)}
              disabled={!isMesmoMes}
              className={clsx(
                "relative flex flex-col items-center sm:items-start justify-start min-h-[6rem] sm:min-h-[7rem] p-3 rounded-2xl transition-premium border",
                isMesmoMes 
                  ? "bg-zinc-800/30 hover:bg-zinc-800/60 border-white/5 hover:border-white/10 animate-slide-up" 
                  : "opacity-10 bg-transparent border-transparent cursor-default select-none",
                isSelecionado && isMesmoMes && "bg-violet-600/20 border-violet-500/50 hover:bg-violet-600/30",
                isToday(dia) && !isSelecionado && "border-zinc-500/30 ring-1 ring-zinc-500/20"
              )}
              style={{ animationDelay: `${(i % 7) * 40}ms` }}
            >
              <span className={clsx(
                "text-sm font-bold mb-2 w-full text-center sm:text-right px-1 transition-premium",
                isSelecionado ? "text-violet-400 scale-110" : isToday(dia) ? "text-white" : "text-zinc-500"
              )}>
                {format(dia, 'd')}
              </span>
              
              {/* Indicadores de Tarefas */}
              {tarefasDoDia.length > 0 && (
                <div className="flex flex-col gap-1.5 w-full mt-auto">
                  <div className="flex flex-wrap gap-1 justify-center sm:justify-end">
                    {Array.from({ length: Math.min(qtdPendentes, 3) }).map((_, idx) => (
                      <div key={`p-${idx}`} className="h-1.5 w-1.5 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.4)]" />
                    ))}
                    {Array.from({ length: Math.min(qtdEmAndamento, 3) }).map((_, idx) => (
                      <div key={`ea-${idx}`} className="h-1.5 w-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.4)]" />
                    ))}
                    {Array.from({ length: Math.min(qtdConcluidas, 3) }).map((_, idx) => (
                      <div key={`c-${idx}`} className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
                    ))}
                  </div>
                  
                  <div className="hidden sm:block text-[9px] font-bold text-zinc-500/80 text-right uppercase tracking-tighter">
                    {tarefasDoDia.length} {tarefasDoDia.length === 1 ? 'Tarefa' : 'Tarefas'}
                  </div>
                </div>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
