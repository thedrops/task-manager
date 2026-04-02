import prisma from '@/lib/prisma'
import { ListaTarefas } from '@/components/ListaTarefas'
import { LayoutGrid, CalendarDays } from 'lucide-react'
import Link from 'next/link'
import { format } from 'date-fns'
import { NotificacaoPendentes } from '@/components/NotificacaoPendentes'
import type { Tarefa } from '@/types/tarefa'

interface PrismaTarefa {
  id: string
  nome: string
  descricao: string
  dataInicio: string | null
  horaInicio: string
  tempoEstimado: number
  status: string
  criadoEm: Date
  atualizadoEm: Date
}

export default async function PaginaPrincipal() {
  const tarefasDB = (await prisma.tarefa.findMany({ orderBy: { criadoEm: 'desc' } })) as PrismaTarefa[]
  const tarefas: Tarefa[] = tarefasDB.map((t) => ({
    id: t.id,
    nome: t.nome,
    descricao: t.descricao,
    dataInicio: t.dataInicio ?? '',
    horaInicio: t.horaInicio,
    tempoEstimado: t.tempoEstimado,
    status: t.status as 'PENDENTE' | 'EM_ANDAMENTO' | 'CONCLUIDA',
    criadoEm: t.criadoEm.toISOString(),
    atualizadoEm: t.atualizadoEm.toISOString(),
  }))

  const quantidadePorStatus = {
    PENDENTE: tarefas.filter((t) => t.status === 'PENDENTE').length,
    EM_ANDAMENTO: tarefas.filter((t) => t.status === 'EM_ANDAMENTO').length,
    CONCLUIDA: tarefas.filter((t) => t.status === 'CONCLUIDA').length,
  }

  const hojeLocal = format(new Date(), 'yyyy-MM-dd')
  const tarefasPendentesHoje = tarefas.filter(
    (t) => t.dataInicio === hojeLocal && t.status !== 'CONCLUIDA'
  )

  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <NotificacaoPendentes quantidade={tarefasPendentesHoje.length} />

        {/* Cabeçalho */}
        <header className="mb-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600/20 border border-violet-500/30">
                <LayoutGrid className="h-4.5 w-4.5 text-violet-400" />
              </div>
              <h1
                className="text-2xl font-extrabold text-transparent bg-clip-text"
                style={{
                  backgroundImage: 'linear-gradient(135deg, #fff 0%, #a1a1aa 100%)',
                  fontFamily: "'Outfit', sans-serif",
                }}
              >
                Gerenciador de Tarefas
              </h1>
            </div>
            <p className="text-sm text-zinc-500 ml-12">
              Organize e acompanhe o progresso das suas tarefas
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/timeline"
              className="flex items-center gap-2 px-4 py-2 bg-violet-600/20 hover:bg-violet-600/30 text-violet-300 text-sm font-bold rounded-xl transition-premium border border-violet-500/30 shadow-lg shadow-violet-500/10"
            >
              <LayoutGrid className="w-4 h-4" />
              Linha do Tempo
            </Link>
            <Link
              href="/calendario"
              className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-zinc-200 text-sm font-medium rounded-xl transition-premium border border-white/10"
            >
              <CalendarDays className="w-4 h-4" />
              Calendário
            </Link>
          </div>
        
        {/* Barra de estatísticas */}
          {tarefas.length > 0 && (
            <div className="mt-6 grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-amber-500/8 border border-amber-500/15 px-4 py-3">
                <p className="text-2xl font-bold text-amber-400 tabular-nums">
                  {quantidadePorStatus.PENDENTE}
                </p>
                <p className="text-xs text-zinc-500 mt-0.5">Pendentes</p>
              </div>
              <div className="rounded-xl bg-blue-500/8 border border-blue-500/15 px-4 py-3">
                <p className="text-2xl font-bold text-blue-400 tabular-nums">
                  {quantidadePorStatus.EM_ANDAMENTO}
                </p>
                <p className="text-xs text-zinc-500 mt-0.5">Em Andamento</p>
              </div>
              <div className="rounded-xl bg-emerald-500/8 border border-emerald-500/15 px-4 py-3">
                <p className="text-2xl font-bold text-emerald-400 tabular-nums">
                  {quantidadePorStatus.CONCLUIDA}
                </p>
                <p className="text-xs text-zinc-500 mt-0.5">Concluídas</p>
              </div>
            </div>
          )}
        </header>

        {/* Lista interativa de tarefas */}
        <ListaTarefas tarefas={tarefas} />
      </div>
    </main>
  )
}
