import type { Metadata } from 'next'
import { Quicksand, Playfair_Display } from 'next/font/google'
import { CartProvider } from '@/lib/CartContext'
import './globals.css'

const quicksand = Quicksand({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

export const metadata: Metadata = {
  title: "Mom's Meys Cake - Katalog Kue & Kuker Homemade",
  description:
    'Katalog Cake & Kue Kering Spesial. Homemade with love dari Neglasari, Darangdan, Purwakarta. Pesan via WhatsApp.',
  keywords: [
    'kue',
    'cake',
    'kuker',
    'kue kering',
    'lebaran',
    'purwakarta',
    'homemade',
    'nastar',
    'kastengels',
  ],
  openGraph: {
    title: "Mom's Meys Cake - Katalog Kue & Kuker Homemade",
    description:
      'Cake & Kue Kering Spesial Lebaran. Homemade with Love.',
    type: 'website',
    locale: 'id_ID',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id">
      <body
        className={`${quicksand.variable} ${playfair.variable} font-sans bg-blush text-text-main antialiased selection:bg-pink-200 selection:text-text-main`}
      >
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  )
}
