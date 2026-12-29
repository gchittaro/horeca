import Link from 'next/link'
import type { ReactNode } from 'react'

export default function LegalShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main style={{ minHeight: '100vh', background: '#F8F8FC', color: '#26215C', padding: '32px 20px' }}>
      <div style={{ maxWidth: 780, margin: '0 auto', background: '#fff', border: '0.5px solid #CECBF6', borderRadius: 16, padding: '28px 30px' }}>
        <Link href="/" style={{ display: 'inline-block', fontSize: 13, color: '#534AB7', textDecoration: 'none', marginBottom: 22 }}>
          ← Retour à HoReCa.Watch
        </Link>
        <h1 style={{ fontSize: 26, fontWeight: 600, margin: '0 0 18px' }}>{title}</h1>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 14, lineHeight: 1.65, color: '#3F3D56' }}>
          {children}
        </div>
      </div>
    </main>
  )
}
