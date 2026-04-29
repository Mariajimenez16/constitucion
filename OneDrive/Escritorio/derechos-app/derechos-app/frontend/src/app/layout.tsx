// app/layout.tsx
import type { Metadata } from 'next'
import { Toaster } from 'react-hot-toast'
import { Providers } from '@/components/layout/Providers'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: '⚖️ Viaje por tus Derechos',
  description: 'Plataforma educativa — Constitución Política de Colombia, Ley 107 de 1994',
  icons: { icon: '/favicon.ico' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Providers>
          {children}
          <Toaster
            position="bottom-center"
            toastOptions={{
              style: {
                fontFamily: 'Poppins, sans-serif',
                fontSize: '13px',
                background: '#2d1b69',
                color: '#fff',
                borderRadius: '99px',
                padding: '10px 20px',
              },
            }}
          />
        </Providers>
      </body>
    </html>
  )
}
