import type { Metadata } from 'next'
import { Crimson_Text, Pinyon_Script } from 'next/font/google'
import './globals.css'

const crimson = Crimson_Text({
  subsets: ['latin'],
  weight: ['400', '600'],
  style: ['normal', 'italic'],
  variable: '--font-crimson',
  display: 'swap',
})
const pinyon = Pinyon_Script({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-pinyon',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'PickleClub — Private Pickleball Club in Ahmedabad',
  description:
    'PickleClub is a private pickleball club in Ahmedabad with premium courts, a friendly community and flexible plans. Open every day, 6 AM to 10 PM.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${crimson.variable} ${pinyon.variable}`}>
      <body>{children}</body>
    </html>
  )
}
