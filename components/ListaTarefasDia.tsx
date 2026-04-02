'use client'

import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import type { Tarefa, StatusTarefa } from '@/types/tarefa'
import { CartaoTarefa } from './ui/CartaoTarefa'
import { Modal } from './ui/Modal'
import { FormularioTarefa } from './ui/FormularioTarefa'
import { useState, useTransition, useOptimistic } from 'react'
import type { CriarTarefaSchema } from '@/lib/schemas'
import { atualizarTarefa, atualizarStatusTarefa, excluirTarefa } from '@/app/actions/tarefas'
import { ClipboardList } from 'lucide-react'

interface PropsListaTarefasDia {
  dia: Date
  tarefas: Tarefa[]
}

export function ListaTarefasDia({ dia, tarefas }: PropsListaTarefasDia) {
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
    if (!tarefaEmEdicao) return
    setErroFormulario(null)
    iniciarTransicao(async () => {
      const resultado = await atualizarTarefa(tarefaEmEdicao.id, dados)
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
    <div className="glass-card rounded-3xl p-8 h-full flex flex-col border border-white/10 animate-fade-in shadow-2xl">
      <div className="flex items-center gap-4 mb-8">
        <div className="flex h-12 w-12 min-w-12 items-center justify-center rounded-2xl bg-blue-600/20 border border-blue-500/30">
          <ClipboardList className="h-6 w-6 text-blue-400" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-white capitalize tracking-tight">
            {format(dia, "EEEE", { locale: ptBR })}
          </h3>
          <p className="text-zinc-500 font-medium">
            {format(dia, "d 'de' MMMM 'de' yyyy", { locale: ptBR })}
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
        {tarefasOtimistas.length > 0 ? (
          <div className="flex flex-col gap-5">
            {tarefasOtimistas.map((tarefa, index) => (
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
        ) : (
          <div className="flex flex-col items-center justify-center h-full py-16 text-center animate-fade-in">
            <div className="h-20 w-20 mb-6 rounded-3xl bg-zinc-800/50 border border-white/5 flex items-center justify-center">
              <ClipboardList className="h-10 w-10 text-zinc-600" />
            </div>
            <p className="text-zinc-400 text-lg font-bold">Nenhuma tarefa para este dia.</p>
            <p className="text-sm text-zinc-500 mt-2 max-w-[200px]">
              Aproveite para descansar ou planejar suas próximas metas.
            </p>
          </div>
        )}
      </div>

      {/* Modal Editar */}
      <Modal
        aberto={modalAberto}
        aoFechar={fecharModal}
        titulo="Editar tarefa"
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
