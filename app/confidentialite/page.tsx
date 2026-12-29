import type { Metadata } from 'next'
import Link from 'next/link'
import LegalShell from '@/app/components/LegalShell'

export const metadata: Metadata = {
  title: 'Politique de confidentialité — HoReCa.Watch',
  description: 'Données personnelles, finalités, durées de conservation et droits des utilisateurs de HoReCa.Watch.',
}

const h2 = { fontSize: 17, fontWeight: 600, margin: '10px 0 0' }
const p = { margin: 0 }

export default function ConfidentialitePage() {
  return (
    <LegalShell title="Politique de confidentialité">
      <p style={p}>Dernière mise à jour : 29 décembre 2026.</p>

      <h2 style={h2}>1. Responsable du traitement</h2>
      <p style={p}>Le site www.horeca.watch et l’application Meta « HoReCa » sont exploités par HoReCa.Watch. Pour toute question ou demande relative à vos données : <a href="mailto:support@horeca.watch" style={{ color: '#534AB7' }}>support@horeca.watch</a>.</p>

      <h2 style={h2}>2. Données collectées</h2>
      <p style={p}>Pour utiliser le site, nous pouvons traiter votre adresse e-mail et votre nom lorsque vous créez un compte, vos préférences de veille (par exemple secteur, région, volumes ou seuils d’alerte), l’état de votre abonnement et vos échanges avec le support. Des données techniques (adresse IP, journaux de connexion, appareil) sont enregistrées pour assurer la sécurité et le fonctionnement du service.</p>
      <p style={p}>L’application Meta HoReCa, lorsqu’elle est autorisée par le titulaire du compte professionnel, reçoit uniquement les identifiants du compte Instagram et de la Page Facebook HoReCa.Watch ainsi qu’un jeton d’accès, afin de publier les contenus de HoReCa.Watch. Elle ne collecte ni les messages privés, ni les listes d’abonnés, ni les données des visiteurs des pages.</p>

      <h2 style={h2}>3. Finalités et bases légales</h2>
      <p style={p}>Les données servent à fournir le service d’information et les briefs hebdomadaires, gérer votre compte et vos alertes, percevoir les abonnements, publier nos propres contenus, assurer la sécurité du service et répondre à vos demandes. Ces traitements reposent sur l’exécution du contrat, notre intérêt légitime à exploiter et sécuriser le service, ou votre consentement lorsque la loi l’exige.</p>

      <h2 style={h2}>4. Destinataires et sous-traitants</h2>
      <p style={p}>Les données peuvent être hébergées ou traitées par nos prestataires techniques : Supabase (base de données et authentification), Vercel (hébergement), OVHcloud (messagerie), Meta (publication sur Facebook et Instagram) et, le cas échéant, notre prestataire de paiement. Ils agissent pour notre compte et selon nos instructions. Nous ne vendons pas vos données.</p>

      <h2 style={h2}>5. Durées de conservation</h2>
      <p style={p}>Les données du compte sont conservées pendant la durée de son utilisation, puis supprimées après une demande de suppression, sauf obligation légale de conservation. Les jetons d’accès aux services tiers sont supprimés lorsqu’ils sont révoqués ou lorsque le service concerné est arrêté. Les documents comptables et factures sont conservés pendant la durée légale applicable.</p>

      <h2 style={h2}>6. Vos droits et la suppression des données</h2>
      <p style={p}>Vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation, d’opposition et, lorsque applicable, de portabilité. Vous pouvez demander la suppression de vos données en suivant les instructions de la page <Link href="/suppression-donnees" style={{ color: '#534AB7' }}>Suppression des données</Link>, ou en écrivant à <a href="mailto:support@horeca.watch" style={{ color: '#534AB7' }}>support@horeca.watch</a>. Vous pouvez aussi saisir la CNIL : <a href="https://www.cnil.fr" style={{ color: '#534AB7' }}>www.cnil.fr</a>.</p>

      <h2 style={h2}>7. Cookies et sécurité</h2>
      <p style={p}>Le site utilise uniquement les cookies techniques nécessaires à l’authentification et au fonctionnement du service. Nous ne réalisons pas de publicité comportementale sur le site. Des mesures techniques et organisationnelles raisonnables sont mises en œuvre pour protéger les données contre l’accès non autorisé.</p>
    </LegalShell>
  )
}
