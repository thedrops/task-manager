'use client'

import { clsx } from 'clsx'
import { Loader2 } from 'lucide-react'
import { ButtonHTMLAttributes, forwardRef } from 'react'

type VarianteBotao = 'primario' | 'secundario' | 'perigo' | 'fantasma'
type TamanhoBotao = 'sm' | 'md' | 'lg'

interface PropsBotao extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: VarianteBotao
  tamanho?: TamanhoBotao
  carregando?: boolean
  iconeEsquerda?: React.ReactNode
  iconeDireita?: React.ReactNode
}

const Botao = forwardRef<HTMLButtonElement, PropsBotao>(
  (
    {
      variante = 'primario',
      tamanho = 'md',
      carregando = false,
      iconeEsquerda,
      iconeDireita,
      children,
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    const estilosBase = clsx(
      'inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-200',
      'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-zinc-900',
      'disabled:opacity-50 disabled:cursor-not-allowed',
      'select-none active:scale-[0.97]'
    )

    const estilosVariante: Record<VarianteBotao, string> = {
      primario: clsx(
        'bg-violet-600 text-white hover:bg-violet-500',
        'focus:ring-violet-500 shadow-lg shadow-violet-500/20'
      ),
      secundario: clsx(
        'bg-white/10 text-white hover:bg-white/15 border border-white/10',
        'focus:ring-white/30 backdrop-blur-sm'
      ),
      perigo: clsx(
        'bg-rose-600/90 text-white hover:bg-rose-500',
        'focus:ring-rose-500 shadow-lg shadow-rose-500/20'
      ),
      fantasma: clsx(
        'text-zinc-400 hover:text-white hover:bg-white/8',
        'focus:ring-white/20'
      ),
    }

    const estilosTamanho: Record<TamanhoBotao, string> = {
      sm: 'h-8 px-3 text-xs',
      md: 'h-10 px-4 text-sm',
      lg: 'h-12 px-6 text-base',
    }

    return (
      <button
        ref={ref}
        disabled={disabled || carregando}
        className={clsx(
          estilosBase,
          estilosVariante[variante],
          estilosTamanho[tamanho],
          className
        )}
        {...props}
      >
        <span className="flex items-center justify-center gap-2">
          {carregando ? (
            <Loader2 key="loader" className="h-4 w-4 animate-spin" />
          ) : (
            iconeEsquerda && <span key="icon-left">{iconeEsquerda}</span>
          )}
          <span key="children">{children}</span>
          {!carregando && iconeDireita && <span key="icon-right">{iconeDireita}</span>}
        </span>
      </button>
    )
  }
)

Botao.displayName = 'Botao'

export { Botao }
