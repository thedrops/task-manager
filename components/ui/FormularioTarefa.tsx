'use client'

import { useForm, SubmitHandler } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { schemaCriarTarefa, type CriarTarefaSchema } from '@/lib/schemas'
import { EntradaTexto, AreaTexto } from './EntradaTexto'
import { Botao } from './Botao'
import type { Tarefa } from '@/types/tarefa'
import { clsx } from 'clsx'

interface PropsFormularioTarefa {
  tarefaInicial?: Tarefa
  aoEnviar: (dados: CriarTarefaSchema) => Promise<void>
  aoCancelar: () => void
  carregando?: boolean
}

export function FormularioTarefa({
  tarefaInicial,
  aoEnviar,
  aoCancelar,
  carregando = false,
}: PropsFormularioTarefa) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CriarTarefaSchema>({
    resolver: zodResolver(schemaCriarTarefa),
    defaultValues: {
      nome: tarefaInicial?.nome ?? '',
      descricao: tarefaInicial?.descricao ?? '',
      dataInicio: tarefaInicial?.dataInicio ?? new Date().toISOString().split('T')[0],
      horaInicio: tarefaInicial?.horaInicio ?? '09:00',
      tempoEstimado: tarefaInicial?.tempoEstimado ?? 1,
    },
  })

  // Explicitly type the submit handler to match CriarTarefaSchema
  const tratarEnvio: SubmitHandler<CriarTarefaSchema> = (dados) => {
    aoEnviar(dados)
  }

  const modoEdicao = Boolean(tarefaInicial)

  return (
    <form onSubmit={handleSubmit(tratarEnvio)} className="flex flex-col gap-6">
      <EntradaTexto
        id="nome"
        rotulo="Nome da tarefa"
        placeholder="Ex: Implementar autenticação OAuth"
        erros={errors.nome?.message}
        {...register('nome')}
      />

      <AreaTexto
        id="descricao"
        rotulo="Descrição"
        placeholder="Descreva detalhes, objetivos e critérios de aceitação..."
        rows={4}
        erros={errors.descricao?.message}
        {...register('descricao')}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <EntradaTexto
          id="dataInicio"
          rotulo="Data"
          type="date"
          erros={errors.dataInicio?.message}
          {...register('dataInicio')}
        />

        <EntradaTexto
          id="horaInicio"
          rotulo="Hora"
          type="time"
          erros={errors.horaInicio?.message}
          {...register('horaInicio')}
        />

        <div className="flex flex-col gap-2">
          <label htmlFor="tempoEstimado" className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">
            Duração (h)
          </label>
          <input
            id="tempoEstimado"
            type="number"
            inputMode="decimal"
            step="0.5"
            min="0.5"
            placeholder="Ex: 8"
            className={clsx(
              "h-12 w-full rounded-2xl bg-zinc-800/50 border border-white/5 text-white placeholder:text-zinc-600 px-4 text-sm transition-premium",
              "focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500/50 hover:border-white/10 hover:bg-zinc-800/80 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none",
              errors.tempoEstimado && "border-rose-500/50 focus:ring-rose-500/10 focus:border-rose-500/50"
            )}
            {...register('tempoEstimado', { valueAsNumber: true })}
          />
          {errors.tempoEstimado && (
            <p className="text-xs text-rose-400 font-medium ml-1 animate-slide-up">{errors.tempoEstimado.message}</p>
          )}
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 pt-6 border-t border-white/5">
        <Botao
          type="button"
          variante="fantasma"
          onClick={aoCancelar}
          disabled={carregando}
          className="font-bold text-zinc-400 hover:text-white"
        >
          Cancelar
        </Botao>
        <Botao 
          type="submit" 
          carregando={carregando}
          className="px-8 shadow-lg shadow-violet-500/20 font-bold"
        >
          {modoEdicao ? 'Salvar alterações' : 'Criar tarefa'}
        </Botao>
      </div>
    </form>
  )
}
