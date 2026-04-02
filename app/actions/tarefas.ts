'use server'

import { revalidatePath } from 'next/cache'
import prisma from '@/lib/prisma'
import { schemaCriarTarefa, schemaAtualizarTarefa } from '@/lib/schemas'
import type { StatusTarefa } from '@/types/tarefa'

export type ResultadoAcao<T = void> =
  | { sucesso: true; dados: T }
  | { sucesso: false; mensagem: string }

export async function criarTarefa(
  entrada: unknown
): Promise<ResultadoAcao<{ id: string }>> {
  const validacao = schemaCriarTarefa.safeParse(entrada)
  if (!validacao.success) {
    console.error('Validation error:', validacao.error)
    const primeiraMensagem = validacao.error.issues[0]?.message ?? 'Dados inválidos'
    return { sucesso: false, mensagem: primeiraMensagem }
  }

  try {
    const novaTarefa = await prisma.tarefa.create({
      data: {
        ...validacao.data,
        status: 'PENDENTE',
      },
    })

    revalidatePath('/')
    return { sucesso: true, dados: { id: novaTarefa.id } }
  } catch {
    console.error('Database error in criarTarefa:')
    return { sucesso: false, mensagem: 'Erro interno ao salvar a tarefa' }
  }
}

export async function atualizarTarefa(
  id: string,
  entrada: unknown
): Promise<ResultadoAcao> {
  const validacao = schemaAtualizarTarefa.safeParse(entrada)
  if (!validacao.success) {
    const primeiraMensagem = validacao.error.issues[0]?.message ?? 'Dados inválidos'
    return { sucesso: false, mensagem: primeiraMensagem }
  }

  try {
    await prisma.tarefa.update({
      where: { id },
      data: { ...validacao.data },
    })

    revalidatePath('/')
    return { sucesso: true, dados: undefined }
  } catch {
    return { sucesso: false, mensagem: 'Tarefa não encontrada' }
  }
}

export async function excluirTarefa(id: string): Promise<ResultadoAcao> {
  try {
    await prisma.tarefa.delete({ where: { id } })
    revalidatePath('/')
    return { sucesso: true, dados: undefined }
  } catch {
    return { sucesso: false, mensagem: 'Tarefa não encontrada' }
  }
}

export async function atualizarStatusTarefa(
  id: string,
  novoStatus: StatusTarefa
): Promise<ResultadoAcao> {
  try {
    await prisma.tarefa.update({
      where: { id },
      data: { status: novoStatus },
    })

    revalidatePath('/')
    return { sucesso: true, dados: undefined }
  } catch {
    return { sucesso: false, mensagem: 'Tarefa não encontrada' }
  }
}
