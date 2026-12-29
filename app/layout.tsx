import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'HoReCa.Watch — Le pouls du marché CHR',
  description: 'Veille marché pour les professionnels de l\'hôtellerie-restauration en France.',
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
  openGraph: {
    title: 'HoReCa.Watch — Le pouls du marché CHR',
    description: 'Veille marché pour les professionnels de l\'hôtellerie-restauration en France.',
    images: [{ url: '/logo.png', width: 1000, height: 1000 }],
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    images: ['/logo.png'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-G435FPK69S" />
        <script dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-G435FPK69S');` }} />
      </head>
      <body suppressHydrationWarning>
        {children}
        <footer style={{ background: '#1FA855', color: '#fff', padding: '10px 20px', textAlign: 'center', fontSize: 13, lineHeight: 1.5 }}>
          Le brief hebdomadaire CHR sur WhatsApp :{' '}
          <a href="https://whatsapp.com/channel/0029VbE9i6XLNSa4ZHdhlk3g" target="_blank" rel="noopener noreferrer" style={{ color: '#fff', fontWeight: 600, textDecoration: 'underline' }}>
            suivre le canal HoReCa.Watch
          </a>
        </footer>
      </body>
    </html>
  )
}
