import './globals.css'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Inter, Playfair_Display } from 'next/font/google'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })
const playfair = Playfair_Display({ subsets: ['latin'], weight: ['700', '900'], variable: '--font-display' })

export const metadata: Metadata = {
  title: 'I-Smile Portfolio',
  description: 'Creative portfolio website showcasing projects, testimonials, and a contact form.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} bg-slate-950 text-slate-100`}>
        {children}
      </body>
    </html>
  )
}
