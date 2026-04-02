import prisma from '@/lib/prisma'
import { VisaoCalendarioApp } from '@/components/VisaoCalendarioApp'
import { CalendarDays, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

type PrismaTarefa = {
  id: string
  nome: string
  descricao: string
  dataInicio: string
  horaInicio: string
  tempoEstimado: number
  status: string
  criadoEm: Date
  atualizadoEm: Date
}

export default async function CalendarioPagina() {
  const tarefasDB = await prisma.tarefa.findMany({ orderBy: { criadoEm: 'desc' } })
  const tarefas = tarefasDB.map((t: PrismaTarefa) => ({
    ...t,
    status: t.status as 'PENDENTE' | 'EM_ANDAMENTO' | 'CONCLUIDA',
    criadoEm: t.criadoEm.toISOString(),
    atualizadoEm: t.atualizadoEm.toISOString(),
  }))

  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        {/* Cabeçalho */}
        <header className="mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600/20 border border-violet-500/30">
                <CalendarDays className="h-4.5 w-4.5 text-violet-400" />
              </div>
              <h1
                className="text-2xl font-extrabold text-transparent bg-clip-text"
                style={{
                  backgroundImage: 'linear-gradient(135deg, #fff 0%, #a1a1aa 100%)',
                  fontFamily: "'Outfit', sans-serif",
                }}
              >
                Calendário de Tarefas
              </h1>
            </div>
            <p className="text-sm text-zinc-500 ml-12">
              Visualize suas tarefas ao longo do mês
            </p>
          </div>
          
          <Link
            href="/"
            className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-zinc-200 text-sm font-medium rounded-lg transition-colors border border-white/10"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar para Lista
          </Link>
        </header>

        <VisaoCalendarioApp tarefas={tarefas} />
      </div>
    </main>
  )
}
