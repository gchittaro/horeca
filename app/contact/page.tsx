import type { Metadata } from 'next'
import LegalShell from '@/app/components/LegalShell'

export const metadata: Metadata = { title: 'Contact — HoReCa.Watch' }

export default function ContactPage() {
  return (
    <LegalShell title="Contact">
      <p style={{ margin: 0 }}>Une question sur HoReCa.Watch, votre compte ou l&apos;abonnement Pro ? Écrivez-nous à l&apos;adresse suivante :</p>
      <p style={{ margin: '8px 0' }}><a href="mailto:support@horeca.watch" style={{ display: 'inline-block', background: '#26215C', color: '#fff', padding: '10px 18px', borderRadius: 9, textDecoration: 'none', fontWeight: 500 }}>support@horeca.watch</a></p>
      <p style={{ margin: '14px 0 4px', fontSize: 15 }}>
        Recevez le brief hebdomadaire sur WhatsApp :{' '}
        <a href="https://whatsapp.com/channel/0029VbE9i6XLNSa4ZHdhlk3g" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', background: '#1FA855', color: '#fff', padding: '10px 16px', borderRadius: 9, textDecoration: 'none', fontWeight: 500 }}>
          Suivre le canal HoReCa.Watch
        </a>
      </p>
      <p style={{ margin: '10px 0 0', fontSize: 13, color: '#888780' }}>Vous pouvez aussi consulter les <a href="/cgu" style={{ color: '#534AB7' }}>CGU</a> ou les <a href="/mentions-legales" style={{ color: '#534AB7' }}>mentions légales</a>.</p>
    </LegalShell>
  )
}
