'use client'

import { clsx } from 'clsx'
import { forwardRef, InputHTMLAttributes, TextareaHTMLAttributes } from 'react'

interface PropsEntradaTexto extends InputHTMLAttributes<HTMLInputElement> {
  rotulo?: string
  erros?: string
  iconeEsquerda?: React.ReactNode
}

const EntradaTexto = forwardRef<HTMLInputElement, PropsEntradaTexto>(
  ({ rotulo, erros, iconeEsquerda, className, id, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-2">
        {rotulo && (
          <label htmlFor={id} className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">
            {rotulo}
          </label>
        )}
        <div className="relative group/input">
          {iconeEsquerda && (
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none group-focus-within/input:text-violet-400 transition-colors">
              {iconeEsquerda}
            </div>
          )}
          <input
            ref={ref}
            id={id}
            className={clsx(
              'w-full h-12 rounded-2xl bg-zinc-800/50 border border-white/5 text-white placeholder:text-zinc-600',
              'px-4 text-sm transition-premium',
              'focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500/50',
              'hover:border-white/10 hover:bg-zinc-800/80',
              iconeEsquerda && 'pl-11',
              erros && 'border-rose-500/50 focus:ring-rose-500/10 focus:border-rose-500/50',
              className
            )}
            {...props}
          />
        </div>
        {erros && (
          <p className="text-xs text-rose-400 font-medium ml-1 animate-slide-up">
            {erros}
          </p>
        )}
      </div>
    )
  }
)

EntradaTexto.displayName = 'EntradaTexto'

interface PropsAreaTexto extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  rotulo?: string
  erros?: string
}

const AreaTexto = forwardRef<HTMLTextAreaElement, PropsAreaTexto>(
  ({ rotulo, erros, className, id, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-2">
        {rotulo && (
          <label htmlFor={id} className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">
            {rotulo}
          </label>
        )}
        <textarea
          ref={ref}
          id={id}
          className={clsx(
            'w-full rounded-2xl bg-zinc-800/50 border border-white/5 text-white placeholder:text-zinc-600',
            'px-4 py-3.5 text-sm transition-premium resize-none',
            'focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500/50',
            'hover:border-white/10 hover:bg-zinc-800/80',
            erros && 'border-rose-500/50 focus:ring-rose-500/10 focus:border-rose-500/50',
            className
          )}
          {...props}
        />
        {erros && (
          <p className="text-xs text-rose-400 font-medium ml-1 animate-slide-up">
            {erros}
          </p>
        )}
      </div>
    )
  }
)

AreaTexto.displayName = 'AreaTexto'

export { EntradaTexto, AreaTexto }
