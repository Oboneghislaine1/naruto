import raw from '../content/naruto_team7_characters.json'

const accentsMap = {
  naruto: {
    color: 'from-orange-500 to-yellow-400',
    text: 'text-yellow-300',
    ring: 'ring-yellow-400'
  },
  sasuke: {
    color: 'from-indigo-700 to-sky-500',
    text: 'text-sky-300',
    ring: 'ring-sky-400'
  },
  sakura: {
    color: 'from-rose-500 to-pink-400',
    text: 'text-pink-300',
    ring: 'ring-pink-400'
  }
}

function shortId(id) {
  return id ? id.split('_')[0] : id
}

function summarizeBiographie(bioSection) {
  const parts = []
  if (!bioSection) return ''
  if (bioSection.contexte) parts.push(Array.isArray(bioSection.contexte) ? bioSection.contexte.join(' ') : bioSection.contexte)
  if (bioSection.impact_psychologique) parts.push(Array.isArray(bioSection.impact_psychologique) ? bioSection.impact_psychologique.join(' ') : bioSection.impact_psychologique)
  if (bioSection.points_cles) parts.push(Array.isArray(bioSection.points_cles) ? bioSection.points_cles.join(' ') : bioSection.points_cles)
  if (bioSection.progres) parts.push(Array.isArray(bioSection.progres) ? bioSection.progres.join(' ') : bioSection.progres)
  if (bioSection.quete_personnelle) parts.push(Array.isArray(bioSection.quete_personnelle) ? bioSection.quete_personnelle.join(' ') : bioSection.quete_personnelle)
  if (bioSection.jalons) parts.push(Array.isArray(bioSection.jalons) ? bioSection.jalons.join(' ') : bioSection.jalons)
  if (bioSection.jalons_majeurs) parts.push(Array.isArray(bioSection.jalons_majeurs) ? bioSection.jalons_majeurs.join(' ') : bioSection.jalons_majeurs)
  if (bioSection.statut_final_dans_boruto) parts.push(Array.isArray(bioSection.statut_final_dans_boruto.accomplissement) ? bioSection.statut_final_dans_boruto.accomplissement.join(' ') : '')
  return parts.join(' ').replace(/\s+/g, ' ').trim()
}

const team7Data = (raw?.characters || [])
  // limiter uniquement aux personnages bien connus de l'équipe 7
  .filter((c) => {
    const id = c.id || ''
    return /naruto|sasuke|sakura/i.test(id)
  })
  .map((c) => {
    const id = shortId(c.id)
    const accents = accentsMap[id] || { color: 'from-gray-600 to-gray-700', text: 'text-gray-300', ring: 'ring-gray-400' }
    const fiche = c.fiche_identite_et_etymologie || {}
    const profile = {
      age: 'Variable',
      village: 'Konohagakure',
      clanSymbol: {
        name: fiche.nom_complet_et_clan?.clan || fiche.nom_complet_et_clan?.nom || '',
        etymology: fiche.etymologie_exacte ? Object.values(fiche.etymologie_exacte).join(' ') : fiche.symbole_associe?.description || '',
        history: fiche.symbole_associe?.histoire || ''
      }
    }

    const bioRaw = c.biographie_complete_evolution || {}
    const biography = Object.keys(bioRaw).map((k) => ({
      year: k.replace(/_/g, ' '),
      text: summarizeBiographie(bioRaw[k]).slice(0, 600)
    }))

    const jstd = c.techniques_autorisees_et_standards || {}
    const authorized = (jstd.liste_detaillee_techniques_autorisees || []).map((t) => ({
      name: t.nom || t.name || 'Inconnu',
      rank: t.rank || null,
      chakra: jstd.nature_du_chakra_affinites_elementaires?.afinity_dominante || '',
      description: t.effets || t.description || ''
    }))

    const forbidden = (c.techniques_interdites_kinjutsu_et_formes_speciales?.formes_interdites_ou_exceptionnelles || []).map((t) => ({
      name: t.nom || t.name || 'Inconnu',
      danger: t.type || t.danger || '',
      chakra: '',
      sideEffects: t.explication || t.explanation || ''
    }))

    // essayer d'extraire un rôle succinct
    const roleObj = fiche.role_precis_dans_lequipe_7 || {}
    const role = Object.values(roleObj)
      .map((v) => (typeof v === 'string' ? v : Array.isArray(Object.values(v)) ? Object.values(v).join(' ') : JSON.stringify(v)))
      .join(' / ')
      .slice(0, 80) || 'Membre de l\'Équipe 7'

    return {
      id,
      name: c.character || fiche.nom_complet_et_clan?.nom || id,
      role,
      accents,
      profile,
      biography,
      jutsu: {
        authorized,
        forbidden
      }
    }
  })

export default team7Data
