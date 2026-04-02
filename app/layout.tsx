import type { Metadata } from 'next'
import { Inter, Outfit } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--fonte-corpo',
  display: 'swap',
})

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--fonte-titulo',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Gerenciador de Tarefas',
  description: 'Gerencie suas tarefas de desenvolvimento com eficiência — crie, organize e acompanhe o progresso das suas atividades.',
  keywords: ['gerenciador de tarefas', 'produtividade', 'desenvolvimento', 'task manager'],
  authors: [{ name: 'Gerenciador de Tarefas' }],
}

export default function LayoutRaiz({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={`dark ${inter.variable} ${outfit.variable}`}>
      <body className="fundo-gradiente antialiased">
        {children}
      </body>
    </html>
  )
}
