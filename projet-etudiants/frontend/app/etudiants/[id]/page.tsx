import EtudiantForm from '../../../components/EtudiantForm'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://api-gateway:8080'

async function getEtudiant(id: string) {
  if (id === 'nouveau') return undefined
  try {
    const res = await fetch(`${API_URL}/api/etudiants/${id}`, { cache: 'no-store' })
    if (!res.ok) return undefined
    return res.json()
  } catch { return undefined }
}

async function getDepartements() {
  try {
    const res = await fetch(`${API_URL}/api/departements`, { cache: 'no-store' })
    if (!res.ok) return []
    return res.json()
  } catch { return [] }
}

export default async function EtudiantDetailPage({ params }: { params: { id: string } }) {
  const [etudiant, departements] = await Promise.all([
    getEtudiant(params.id),
    getDepartements(),
  ])

  const isNew = params.id === 'nouveau'

  return (
    <div>
      <h1 className="text-2xl font-bold text-indigo-700 mb-6">
        {isNew ? '➕ Nouvel étudiant' : '✏️ Modifier l\'étudiant'}
      </h1>
      <EtudiantForm
        initial={etudiant ? {
          id: etudiant.id,
          cin: etudiant.cin,
          nom: etudiant.nom,
          dateNaissance: etudiant.dateNaissance,
          email: etudiant.email,
          anneePremiereInscription: etudiant.anneePremiereInscription,
          departementId: etudiant.departementId,
        } : undefined}
        departements={departements}
      />
    </div>
  )
}
