import type { Metadata } from 'next'
import { Manrope } from 'next/font/google'
import './globals.css'

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-manrope',
})

export const metadata: Metadata = {
  title: 'Discovery Map · Guidance',
  description: 'Ferramenta de discovery para times de produto',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={manrope.variable}>
      <body className="font-sans bg-ui-bg text-ui-text text-sm leading-relaxed h-screen overflow-hidden flex flex-col">
        {children}
      </body>
    </html>
  )
}
