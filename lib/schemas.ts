import { z } from 'zod'

export const schemaCriarTarefa = z.object({
  nome: z
    .string()
    .min(1, 'O nome é obrigatório')
    .max(100, 'O nome deve ter no máximo 100 caracteres'),
  descricao: z
    .string()
    .min(1, 'A descrição é obrigatória')
    .max(1000, 'A descrição deve ter no máximo 1000 caracteres'),
  dataInicio: z
    .string()
    .min(1, 'A data de início é obrigatória')
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Formato de data inválido'),
  horaInicio: z
    .string()
    .min(1, 'A hora de início é obrigatória')
    .regex(/^\d{2}:\d{2}$/, 'Formato de hora inválido (HH:MM)'),
  tempoEstimado: z
    .number({ message: 'Informe um número válido' })
    .positive('O tempo estimado deve ser positivo')
    .max(9999, 'Tempo estimado muito alto'),
})

export const schemaAtualizarTarefa = z.object({
  nome: z
    .string()
    .min(1, 'O nome é obrigatório')
    .max(100, 'O nome deve ter no máximo 100 caracteres')
    .optional(),
  descricao: z
    .string()
    .min(1, 'A descrição é obrigatória')
    .max(1000, 'A descrição deve ter no máximo 1000 caracteres')
    .optional(),
  dataInicio: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Formato de data inválido')
    .optional(),
  horaInicio: z
    .string()
    .regex(/^\d{2}:\d{2}$/, 'Formato de hora inválido (HH:MM)')
    .optional(),
  tempoEstimado: z
    .number({ message: 'Informe um número válido' })
    .positive('O tempo estimado deve ser positivo')
    .max(9999, 'Tempo estimado muito alto')
    .optional(),
})

export type CriarTarefaSchema = z.infer<typeof schemaCriarTarefa>
export type AtualizarTarefaSchema = z.infer<typeof schemaAtualizarTarefa>
