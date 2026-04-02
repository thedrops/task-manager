'use client'

import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { clsx } from 'clsx'

interface PropsModal {
  aberto: boolean
  aoFechar: () => void
  titulo: string
  children: React.ReactNode
}

export function Modal({ aberto, aoFechar, titulo, children }: PropsModal) {
  const refConteudo = useRef<HTMLDivElement>(null)

  // Fechar com ESC
  useEffect(() => {
    if (!aberto) return
    const aoApertarTecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') aoFechar()
    }
    document.addEventListener('keydown', aoApertarTecla)
    return () => document.removeEventListener('keydown', aoApertarTecla)
  }, [aberto, aoFechar])

  // Bloquear scroll do body
  useEffect(() => {
    if (aberto) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [aberto])

  if (!aberto) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="titulo-modal"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-zinc-950/80 backdrop-blur-md animate-fade-in"
        onClick={aoFechar}
        aria-hidden="true"
      />

      {/* Conteúdo do modal */}
      <div
        ref={refConteudo}
        className={clsx(
          'relative z-10 w-full max-w-lg overflow-hidden',
          'bg-zinc-900 border border-white/10 rounded-[2.5rem] shadow-2xl',
          'animate-scale-in'
        )}
      >
        {/* Cabeçalho */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-white/5">
          <h2
            id="titulo-modal"
            className="text-xl font-bold text-white tracking-tight"
          >
            {titulo}
          </h2>
          <button
            onClick={aoFechar}
            className="flex h-10 w-10 items-center justify-center rounded-2xl text-zinc-500 hover:text-white hover:bg-white/5 transition-premium"
            aria-label="Fechar modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Corpo */}
        <div className="px-8 py-8">{children}</div>
      </div>
    </div>
  )
}
