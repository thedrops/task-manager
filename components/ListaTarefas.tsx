'use client'

import { useState, useTransition, useOptimistic } from 'react'
import type { Tarefa, StatusTarefa } from '@/types/tarefa'
import { criarTarefa, atualizarStatusTarefa, excluirTarefa } from '@/app/actions/tarefas'
import type { CriarTarefaSchema } from '@/lib/schemas'
import { CartaoTarefa } from './ui/CartaoTarefa'
import { EstadoVazio } from './ui/EstadoVazio'
import { Modal } from './ui/Modal'
import { FormularioTarefa } from './ui/FormularioTarefa'
import { Botao } from './ui/Botao'
import { clsx } from 'clsx'

type FiltroStatus = 'TODAS' | StatusTarefa

const opcoesFiltro: { valor: FiltroStatus; rotulo: string }[] = [
  { valor: 'TODAS', rotulo: 'Todas' },
  { valor: 'PENDENTE', rotulo: 'Pendentes' },
  { valor: 'EM_ANDAMENTO', rotulo: 'Em Andamento' },
  { valor: 'CONCLUIDA', rotulo: 'Concluídas' },
]

interface PropsListaTarefas {
  tarefas: Tarefa[]
}

export function ListaTarefas({ tarefas }: PropsListaTarefas) {
  const [filtroAtivo, setFiltroAtivo] = useState<FiltroStatus>('TODAS')
  const [modalAberto, setModalAberto] = useState(false)
  const [tarefaEmEdicao, setTarefaEmEdicao] = useState<Tarefa | null>(null)
  const [aguardando, iniciarTransicao] = useTransition()
  const [erroFormulario, setErroFormulario] = useState<string | null>(null)

  // Optimistic UI for deletions and status updates
  const [tarefasOtimistas, definirTarefasOtimistas] = useOptimistic(
    tarefas,
    (estadoAtual, acao: { tipo: 'REMOVER' | 'ATUALIZAR_STATUS'; id: string; novoStatus?: StatusTarefa }) => {
      if (acao.tipo === 'REMOVER') {
        return estadoAtual.filter((t) => t.id !== acao.id)
      }
      if (acao.tipo === 'ATUALIZAR_STATUS' && acao.novoStatus) {
        return estadoAtual.map((t) =>
          t.id === acao.id ? { ...t, status: acao.novoStatus! } : t
        )
      }
      return estadoAtual
    }
  )

  const tarefasFiltradas =
    filtroAtivo === 'TODAS'
      ? tarefasOtimistas
      : tarefasOtimistas.filter((t) => t.status === filtroAtivo)

  const abrirModalCriacao = () => {
    setTarefaEmEdicao(null)
    setErroFormulario(null)
    setModalAberto(true)
  }

  const abrirModalEdicao = (tarefa: Tarefa) => {
    setTarefaEmEdicao(tarefa)
    setErroFormulario(null)
    setModalAberto(true)
  }

  const fecharModal = () => {
    setModalAberto(false)
    setTarefaEmEdicao(null)
    setErroFormulario(null)
  }

  const aoEnviarFormulario = async (dados: CriarTarefaSchema) => {
    setErroFormulario(null)
    iniciarTransicao(async () => {
      // Create/Update uses standard transition as it involves new data/validation
      // We could use optimistic UI here too, but it's more complex for NEW items without IDs
      let resultado
      if (tarefaEmEdicao) {
        // Here we could also use optimistic for editing, but let's keep it simple for now
        // since editing usually involves more data changes
        const { atualizarTarefa } = await import('@/app/actions/tarefas')
        resultado = await atualizarTarefa(tarefaEmEdicao.id, dados)
      } else {
        resultado = await criarTarefa(dados)
      }

      if (!resultado.sucesso) {
        setErroFormulario(resultado.mensagem)
        return
      }
      fecharModal()
    })
  }

  const aoMudarStatus = async (id: string, novoStatus: StatusTarefa) => {
    iniciarTransicao(async () => {
      definirTarefasOtimistas({ tipo: 'ATUALIZAR_STATUS', id, novoStatus })
      await atualizarStatusTarefa(id, novoStatus)
    })
  }

  const aoExcluir = async (id: string) => {
    iniciarTransicao(async () => {
      definirTarefasOtimistas({ tipo: 'REMOVER', id })
      await excluirTarefa(id)
    })
  }

  return (
    <div className="animate-fade-in">
      {/* Barra de filtros + botão */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-10">
        <div className="flex items-center gap-1.5 glass p-1.5 rounded-2xl">
          {opcoesFiltro.map((opcao) => (
            <button
              key={opcao.valor}
              onClick={() => setFiltroAtivo(opcao.valor)}
              className={clsx(
                'relative px-4 py-2 rounded-xl text-sm font-semibold transition-premium',
                filtroAtivo === opcao.valor
                  ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/30'
                  : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'
              )}
            >
              {opcao.rotulo}
              <span
                className={clsx(
                  'ml-2 text-[10px] px-1.5 py-0.5 rounded-md tabular-nums font-bold',
                  filtroAtivo === opcao.valor 
                    ? 'bg-white/20 text-white' 
                    : 'bg-zinc-800 text-zinc-500'
                )}
              >
                {opcao.valor === 'TODAS'
                  ? tarefasOtimistas.length
                  : tarefasOtimistas.filter((t) => t.status === opcao.valor).length}
              </span>
            </button>
          ))}
        </div>

        <Botao onClick={abrirModalCriacao} tamanho="md" className="w-full sm:w-auto shadow-lg shadow-violet-500/20">
          <span className="flex items-center gap-2">
            <span className="text-xl">+</span>
            Nova tarefa
          </span>
        </Botao>
      </div>

      {/* Grade de tarefas */}
      {tarefasFiltradas.length === 0 ? (
        <div className="glass-card rounded-3xl p-12 text-center animate-slide-up">
          <EstadoVazio aoClicarNovaTarefa={abrirModalCriacao} />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {tarefasFiltradas.map((tarefa, index) => (
            <div 
              key={tarefa.id} 
              className="animate-slide-up" 
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <CartaoTarefa
                tarefa={tarefa}
                aoEditar={abrirModalEdicao}
                aoMudarStatus={aoMudarStatus}
                aoExcluir={aoExcluir}
              />
            </div>
          ))}
        </div>
      )}

      {/* Modal criar/editar */}
      <Modal
        aberto={modalAberto}
        aoFechar={fecharModal}
        titulo={tarefaEmEdicao ? 'Editar tarefa' : 'Criar nova tarefa'}
      >
        <div className="animate-scale-in">
          {erroFormulario && (
            <div className="mb-6 rounded-xl bg-rose-500/10 border border-rose-500/20 px-4 py-3 text-sm text-rose-400 animate-slide-up">
              {erroFormulario}
            </div>
          )}
          <FormularioTarefa
            tarefaInicial={tarefaEmEdicao ?? undefined}
            aoEnviar={aoEnviarFormulario}
            aoCancelar={fecharModal}
            carregando={aguardando}
          />
        </div>
      </Modal>
    </div>
  )
}
