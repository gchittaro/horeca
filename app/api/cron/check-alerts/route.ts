import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { sendLoopsTransactional, LOOPS_TX } from '@/lib/loops'

function getISOWeek(date: Date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()))
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7))
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1))
  return Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7)
}

function volumeKey(nom: string): string | null {
  const n = nom.toLowerCase()
  if (n.includes('café') || n.includes('cafe')) return 'vol_cafe'
  if (n.includes('bœuf') || n.includes('boeuf') || n.includes('viande bovine')) return 'vol_viandes'
  if ((n.includes('lait') || n.includes('beurre') || n.includes('crème') || n.includes('creme')) && !n.includes('laitue')) return 'vol_laitiers'
  if (n.includes('farine')) return 'vol_farine'
  if (n.includes('tournesol')) return 'vol_huiles'
  if (n.includes('électricité') || n.includes('electricite') || n.includes('gaz')) return 'vol_energie'
  return null
}

const VOLUME_PRODUCTS: Record<string, string[]> = {
  vol_cafe: ['café', 'cafe', 'cacao'],
  vol_viandes: ['viande', 'bœuf', 'boeuf', 'volaille', 'porc'],
  vol_laitiers: ['lait', 'beurre', 'crème', 'fromage'],
  vol_farine: ['blé', 'ble', 'farine', 'céréale'],
  vol_huiles: ['huile', 'tournesol', 'olive'],
  vol_energie: ['électricité', 'electricite', 'gaz', 'énergie', 'energie'],
}

export async function GET(request: Request) {
  const auth = request.headers.get('authorization')
  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

  const semaine = getISOWeek(new Date())
  const annee = new Date().getFullYear()

  const { data: indicateurs } = await supabase
    .from('indicateurs')
    .select('nom, variation_pct, categorie')
    .eq('semaine', semaine)
    .eq('annee', annee)

  const { data: signaux } = await supabase
    .from('signaux_geopolitiques')
    .select('titre, produits_lies, impact_probable, horizon')
    .gte('fetched_at', new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString())

  const { data: profils } = await supabase
    .from('etablissements')
    .select('user_id, vol_cafe, vol_viandes, vol_laitiers, vol_farine, vol_huiles, vol_energie, seuil_alerte_euros, alert_surcout, alert_geopolitique, alert_reglementation')

  let alertsSent = 0

  for (const profil of profils || []) {
    const { data: { user } } = await supabase.auth.admin.getUserById(profil.user_id)
    if (!user?.email) continue

    const metaPlan = user.user_metadata?.plan || 'free'
    const { data: etab } = await supabase.from('etablissements').select('plan').eq('user_id', profil.user_id).single()
    const plan = (metaPlan === 'pro' || metaPlan === 'team') ? metaPlan : (etab?.plan || 'free')
    if (plan !== 'pro' && plan !== 'team') continue

    const alertEmails: { eventName: string; properties: Record<string, unknown> }[] = []

    // Calcul surcoût
    if (profil.alert_surcout && indicateurs) {
      const usedVolumeKeys = new Set<string>()
      let totalImpact = 0
      for (const ind of indicateurs as { nom: string; variation_pct: number }[]) {
        const key = volumeKey(ind.nom)
        if (!key || usedVolumeKeys.has(key)) continue
        usedVolumeKeys.add(key)
        const vol = Number((profil as Record<string, unknown>)[key] ?? 0)
        totalImpact += Math.round(vol * Number(ind.variation_pct ?? 0) / 100)
      }

      const seuil = profil.seuil_alerte_euros || 200
      if (totalImpact > seuil) {
        alertEmails.push({
          eventName: 'alert_cost',
          properties: {
            impactEstime: `+${totalImpact} €`,
            seuilEuros: seuil,
            semaine,
            annee,
            dashboardUrl: 'https://horeca.watch/profil',
          },
        })
      }
    }

    // Signaux géopolitiques sur produits achetés
    if (profil.alert_geopolitique && signaux) {
      const produitsCHR = Object.entries(VOLUME_PRODUCTS)
        .filter(([volKey]) => Number((profil as Record<string, unknown>)[volKey] ?? 0) > 0)
        .flatMap(([, produits]) => produits)

      for (const signal of signaux) {
        const produits = (signal.produits_lies as string[]) || []
        const match = produits.some((p: string) =>
          produitsCHR.some(pc => pc.includes(p.toLowerCase()) || p.toLowerCase().includes(pc.split(' ')[0]))
        )
        if (match && signal.impact_probable === 'hausse') {
          alertEmails.push({
            eventName: 'alert_geopolitical',
            properties: {
              titrSignal: signal.titre,
              produitsLies: produits.join(', '),
              horizon: signal.horizon,
              dashboardUrl: 'https://horeca.watch/dashboard/geopolitique',
            },
          })
        }
      }
    }

    // Envoyer les alertes via Loops transactional
    for (const alert of alertEmails) {
      const txId = alert.eventName === 'alert_cost' ? LOOPS_TX.ALERT_COST : LOOPS_TX.ALERT_GEO
      if (txId) {
        await sendLoopsTransactional(user.email!, txId, alert.properties).catch(() => {})
        alertsSent++
      }
    }
  }

  return NextResponse.json({ ok: true, alertsSent })
}
