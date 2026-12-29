import type { Metadata } from 'next'
import LegalShell from '@/app/components/LegalShell'

export const metadata: Metadata = { title: 'Mentions légales — HoReCa.Watch' }

export default function MentionsLegalesPage() {
  return (
    <LegalShell title="Mentions légales">
      <h2 style={{ fontSize: 17, fontWeight: 600, margin: '10px 0 0' }}>Éditeur du site</h2>
      <p style={{ margin: 0 }}>Le site horeca.watch est édité par HoReCa.Watch. Contact : <a href="mailto:support@horeca.watch" style={{ color: '#534AB7' }}>support@horeca.watch</a>.</p>
      <h2 style={{ fontSize: 17, fontWeight: 600, margin: '10px 0 0' }}>Hébergement</h2>
      <p style={{ margin: 0 }}>Le site est hébergé par Vercel Inc., États-Unis. La base de données et l&apos;authentification sont opérées par Supabase.</p>
      <h2 style={{ fontSize: 17, fontWeight: 600, margin: '10px 0 0' }}>Propriété intellectuelle</h2>
      <p style={{ margin: 0 }}>L&apos;ensemble des contenus de ce site (textes, analyses, graphismes et éléments de marque) est protégé par le droit de la propriété intellectuelle. Toute reproduction ou diffusion sans autorisation écrite préalable est interdite.</p>
      <h2 style={{ fontSize: 17, fontWeight: 600, margin: '10px 0 0' }}>Responsabilité</h2>
      <p style={{ margin: 0 }}>Les informations et indicateurs publiés sont fournis à titre informatif. Ils ne constituent ni une recommandation d&apos;achat, ni un conseil professionnel personnalisé.</p>
    </LegalShell>
  )
}
