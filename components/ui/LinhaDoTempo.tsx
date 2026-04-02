'use client'

import { useMemo } from 'react'
import { clsx } from 'clsx'
import { Clock, Calendar as CalendarIcon } from 'lucide-react'
import type { Tarefa } from '@/types/tarefa'
import { InsigniaStatus } from './InsigniaStatus'

interface PropsLinhaDoTempo {
  tarefas: Tarefa[]
}

const HORA_INICIO = 6
const HORA_FIM = 23
const ALTURA_HORA = 100 // pixels por hora

export function LinhaDoTempo({ tarefas }: PropsLinhaDoTempo) {
  const horas = Array.from({ length: HORA_FIM - HORA_INICIO + 1 }, (_, i) => HORA_INICIO + i)

  const tarefasPosicionadas = useMemo(() => {
    return tarefas.map(tarefa => {
      const [horasStr, minutosStr] = tarefa.horaInicio.split(':')
      const h = parseInt(horasStr, 10)
      const m = parseInt(minutosStr, 10)
      
      const topo = (h - HORA_INICIO) * ALTURA_HORA + (m / 60) * ALTURA_HORA
      const altura = tarefa.tempoEstimado * ALTURA_HORA

      return {
        ...tarefa,
        topo,
        altura
      }
    })
  }, [tarefas])

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      {/* Header local se necessário, ou apenas o grid */}
      <div className="relative glass-card rounded-3xl overflow-hidden border border-white/10">
        {/* Linha de "Agora" (opcional, implementar se a data for hoje) */}
        
        <div className="flex">
          {/* Eixo de Horas */}
          <div className="w-16 sm:w-20 border-r border-white/5 bg-zinc-900/40 py-4">
            {horas.map(hora => (
              <div 
                key={hora} 
                className="text-[10px] sm:text-xs font-bold text-zinc-500 text-center h-[100px] flex items-start justify-center pt-1"
                style={{ height: `${ALTURA_HORA}px` }}
              >
                {String(hora).padStart(2, '0')}:00
              </div>
            ))}
          </div>

          {/* Área das Tarefas */}
          <div className="flex-1 relative py-4 min-h-[1800px] bg-zinc-950/20">
            {/* Linhas de fundo */}
            {horas.map(hora => (
              <div 
                key={`line-${hora}`} 
                className="absolute w-full border-t border-white/5"
                style={{ top: `${(hora - HORA_INICIO) * ALTURA_HORA + 4}px` }} // +4 por causa do padding do container
              />
            ))}

            {/* Tarefas */}
            <div className="relative mx-4 h-full">
              {tarefasPosicionadas.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-zinc-500">
                  <CalendarIcon className="h-12 w-12 mb-4 opacity-20" />
                  <p className="text-sm font-medium">Nenhuma atividade planejada para este horário.</p>
                </div>
              ) : (
                tarefasPosicionadas.map(tarefa => (
                  <div
                    key={tarefa.id}
                    className={clsx(
                      "absolute left-0 right-0 rounded-2xl p-4 transition-premium group",
                      "border border-white/10 shadow-xl overflow-hidden",
                      tarefa.status === 'PENDENTE' && "bg-amber-500/10 border-amber-500/20 hover:border-amber-500/40 shadow-amber-900/20",
                      tarefa.status === 'EM_ANDAMENTO' && "bg-blue-500/10 border-blue-500/20 hover:border-blue-500/40 shadow-blue-900/20",
                      tarefa.status === 'CONCLUIDA' && "bg-emerald-500/10 border-emerald-500/20 hover:border-emerald-500/40 shadow-emerald-900/20"
                    )}
                    style={{ 
                      top: `${tarefa.topo}px`, 
                      height: `${tarefa.altura}px`,
                      minHeight: '60px'
                    }}
                  >
                    {/* Efeito de brilho lateral */}
                    <div className={clsx(
                      "absolute left-0 top-0 bottom-0 w-1",
                      tarefa.status === 'PENDENTE' && "bg-amber-500",
                      tarefa.status === 'EM_ANDAMENTO' && "bg-blue-500",
                      tarefa.status === 'CONCLUIDA' && "bg-emerald-500"
                    )} />

                    <div className="flex flex-col h-full justify-between gap-1 overflow-hidden">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h4 className="text-sm font-bold text-white truncate group-hover:text-violet-300 transition-colors">
                            {tarefa.nome}
                          </h4>
                          <div className="flex items-center gap-2 text-[10px] text-zinc-400 mt-0.5 font-medium">
                            <Clock className="h-3 w-3" />
                            {tarefa.horaInicio} • {tarefa.tempoEstimado}h
                          </div>
                        </div>
                        <InsigniaStatus status={tarefa.status} tamanho="sm" />
                      </div>
                      
                      {tarefa.altura > 80 && (
                        <p className="text-[11px] text-zinc-400 line-clamp-2 leading-tight mt-2 opacity-80 group-hover:opacity-100 transition-opacity">
                          {tarefa.descricao}
                        </p>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
