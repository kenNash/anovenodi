import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Anovenodi - Boat Experiences in Cefalù, Sicily',
  description: 'Experience the beauty of Cefalù aboard our traditional 13-meter wooden gozzo boat. Book your Morning or Evening Experience with dinner onboard.',
  keywords: 'boat experiences, Cefalù, Sicily, gozzo boat, sunset cruise, dinner cruise, Mediterranean, Italian coast',
  authors: [{ name: 'Anovenodi' }],
  openGraph: {
    title: 'Anovenodi - Boat Experiences in Cefalù, Sicily',
    description: 'Experience the beauty of Cefalù aboard our traditional 13-meter wooden gozzo boat. Book your Morning or Evening Experience with dinner onboard.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Anovenodi - Boat Experiences in Cefalù, Sicily',
    description: 'Experience the beauty of Cefalù aboard our traditional 13-meter wooden gozzo boat.',
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
