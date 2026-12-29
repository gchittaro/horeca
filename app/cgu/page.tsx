import type { Metadata } from 'next'
import LegalShell from '@/app/components/LegalShell'

export const metadata: Metadata = { title: 'Conditions générales d’utilisation — HoReCa.Watch' }

export default function CGUPage() {
  return (
    <LegalShell title="Conditions générales d’utilisation">
      <p style={{ margin: 0 }}>L&apos;accès au site et l&apos;utilisation des services HoReCa.Watch impliquent l&apos;acceptation des présentes conditions générales d&apos;utilisation.</p>
      <h2 style={{ fontSize: 17, fontWeight: 600, margin: '10px 0 0' }}>1. Compte utilisateur</h2>
      <p style={{ margin: 0 }}>Vous êtes responsable de l&apos;exactitude des informations fournies et de la confidentialité de vos identifiants.</p>
      <h2 style={{ fontSize: 17, fontWeight: 600, margin: '10px 0 0' }}>2. Abonnement Pro</h2>
      <p style={{ margin: 0 }}>L&apos;abonnement Pro est proposé à 19 € TTC par mois, sans engagement. Il peut être résilié depuis l&apos;espace client ; l&apos;accès reste actif jusqu&apos;à la fin de la période payée.</p>
      <h2 style={{ fontSize: 17, fontWeight: 600, margin: '10px 0 0' }}>3. Contenus</h2>
      <p style={{ margin: 0 }}>Les indicateurs, briefs et analyses sont fournis à titre informatif. HoReCa.Watch ne garantit pas l&apos;exactitude ou l&apos;exhaustivité des données et ne peut être tenu responsable des décisions prises sur cette base.</p>
      <h2 style={{ fontSize: 17, fontWeight: 600, margin: '10px 0 0' }}>4. Usage</h2>
      <p style={{ margin: 0 }}>L&apos;accès est réservé à un usage professionnel. Toute extraction automatisée non autorisée ou revente des contenus est interdite.</p>
      <h2 style={{ fontSize: 17, fontWeight: 600, margin: '10px 0 0' }}>5. Droit applicable</h2>
      <p style={{ margin: 0 }}>Les présentes conditions sont régies par le droit français.</p>
    </LegalShell>
  )
}
