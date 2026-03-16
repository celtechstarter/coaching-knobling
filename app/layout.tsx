import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
// TODO: Datenschutzhinweis für Vercel Analytics erforderlich
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geist = Geist({ 
  subsets: ["latin"],
  variable: "--font-geist-sans"
})
const geistMono = Geist_Mono({ 
  subsets: ["latin"],
  variable: "--font-geist-mono"
})

export const metadata: Metadata = {
  title: 'Python & Linux Training | Hubertus Knobling',
  description: 'Praxisnahe Python- und Linux-Schulungen für Teams in Unternehmen, Hochschulen und Forschungseinrichtungen. Professionelle Trainings mit fundierter Theorie und praktischen Übungen.',
  keywords: ['Python Training', 'Linux Schulung', 'Python Kurs', 'Linux Kurs', 'Python Course', 'Linux Training', 'Unternehmensschulung', 'IT Training', 'Hubertus Knobling'],
  authors: [{ name: 'Hubertus Knobling' }],
  openGraph: {
    title: 'Python & Linux Training | Hubertus Knobling',
    description: 'Praxisnahe Python- und Linux-Schulungen für Teams in Unternehmen, Hochschulen und Forschungseinrichtungen.',
    type: 'website',
    locale: 'de_DE',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32 16x16', type: 'image/x-icon' },
      { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0f172a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
