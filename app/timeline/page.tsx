import prisma from '@/lib/prisma'
import { LinhaDoTempo } from '@/components/ui/LinhaDoTempo'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { CalendarDays, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import type { Tarefa } from '@/types/tarefa'

interface PrismaTarefa {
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

export default async function PaginaLinhaDoTempo({
  searchParams,
}: {
  searchParams: Promise<{ data?: string }>
}) {
  const params = await searchParams
  const dataSelecionada = params.data || format(new Date(), 'yyyy-MM-dd')
  
  const tarefasDB = (await prisma.tarefa.findMany({
    where: {
      dataInicio: dataSelecionada
    },
    orderBy: {
      horaInicio: 'asc'
    }
  })) as PrismaTarefa[]

  const tarefas: Tarefa[] = tarefasDB.map((t) => ({
    id: t.id,
    nome: t.nome,
    descricao: t.descricao,
    dataInicio: t.dataInicio,
    horaInicio: t.horaInicio,
    tempoEstimado: t.tempoEstimado,
    status: t.status as 'PENDENTE' | 'EM_ANDAMENTO' | 'CONCLUIDA',
    criadoEm: t.criadoEm.toISOString(),
    atualizadoEm: t.atualizadoEm.toISOString(),
  }))

  const dataFormatadaStr = format(new Date(dataSelecionada + 'T12:00:00'), "EEEE, d 'de' MMMM", { locale: ptBR })

  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10">
        {/* Cabeçalho */}
        <header className="mb-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <Link 
              href="/"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10 transition-premium"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-2xl font-extrabold text-white font-outfit tracking-tight">
                  Linha do Tempo
                </h1>
                <div className="px-2 py-0.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-[10px] font-bold text-violet-400 uppercase tracking-widest">
                  Hoje
                </div>
              </div>
              <p className="text-sm text-zinc-500 capitalize">
                {dataFormatadaStr}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
             <Link
              href="/calendario"
              className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-zinc-200 text-sm font-medium rounded-xl transition-premium border border-white/10"
            >
              <CalendarDays className="w-4 h-4" />
              Calendário
            </Link>
          </div>
        </header>

        <LinhaDoTempo tarefas={tarefas} />
      </div>
    </main>
  )
}
