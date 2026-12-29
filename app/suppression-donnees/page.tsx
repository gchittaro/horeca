import type { Metadata } from 'next'
import Link from 'next/link'
import LegalShell from '@/app/components/LegalShell'

export const metadata: Metadata = {
  title: 'Suppression des données — HoReCa.Watch',
  description: 'Comment demander la suppression de vos données personnelles et des données liées à l’application Meta HoReCa.',
}

const h2 = { fontSize: 17, fontWeight: 600, margin: '10px 0 0' }
const p = { margin: 0 }

export default function SuppressionDonneesPage() {
  return (
    <LegalShell title="Suppression des données">
      <p style={p}>Cette page explique comment demander la suppression des données liées au site horeca.watch et à l’application Meta « HoReCa ». Elle s’adresse à toute personne dont les données auraient été traitées par HoReCa.Watch.</p>

      <h2 style={h2}>1. Données concernées</h2>
      <p style={p}>Il peut s’agir des données de votre compte utilisateur (adresse e-mail, nom, préférences de veille et alertes), de votre historique de contact avec le support et, si vous avez relié un compte professionnel à l’application Meta HoReCa, des identifiants du compte Instagram et de la Page ainsi que du jeton d’accès utilisés pour publier les contenus de HoReCa.Watch.</p>

      <h2 style={h2}>2. Demander la suppression</h2>
      <p style={p}>Envoyez un e-mail à <a href="mailto:support@horeca.watch?subject=Demande%20de%20suppression%20des%20donn%C3%A9es" style={{ color: '#534AB7' }}>support@horeca.watch</a> avec l’objet « Demande de suppression des données ». Indiquez l’adresse e-mail utilisée pour votre compte et, le cas échéant, le nom d’utilisateur Instagram concerné. Une demande envoyée depuis l’adresse e-mail du compte facilite la vérification. Vous pouvez aussi nous écrire depuis la page <Link href="/contact" style={{ color: '#534AB7' }}>Contact</Link>.</p>

      <h2 style={h2}>3. Supprimer l’application Meta</h2>
      <p style={p}>Pour retirer l’accès de l’application, ouvrez Facebook, puis <strong>Paramètres et confidentialité → Paramètres → Applications et sites web → Applications</strong>. Sélectionnez « HoReCa » et supprimez-la. Pour que les données déjà reçues par HoReCa.Watch soient également effacées, adressez-nous ensuite la demande par e-mail comme indiqué ci-dessus.</p>

      <h2 style={h2}>4. Délai et confirmation</h2>
      <p style={p}>Nous accusons réception de votre demande sous 7 jours ouvrés et procédons à la suppression dans un délai maximal de 30 jours. Une confirmation vous est ensuite envoyée par e-mail. Si nous devons conserver certaines données, notamment des documents comptables ou des factures, nous vous l’indiquons et ne conservons que ce qui est requis par la loi.</p>

      <p style={p}>Pour plus d’informations sur l’ensemble de nos traitements, consultez notre <Link href="/confidentialite" style={{ color: '#534AB7' }}>politique de confidentialité</Link>.</p>
    </LegalShell>
  )
}
