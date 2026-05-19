import EtudiantListClient from '../../components/EtudiantListClient'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://api-gateway:8080'

async function getEtudiants() {
  try {
    const res = await fetch(`${API_URL}/api/etudiants`, { cache: 'no-store' })
    if (!res.ok) return []
    return res.json()
  } catch {
    return []
  }
}

async function getDepartements() {
  try {
    const res = await fetch(`${API_URL}/api/departements`, { cache: 'no-store' })
    if (!res.ok) return []
    return res.json()
  } catch {
    return []
  }
}

export default async function EtudiantsPage() {
  const [etudiants, departements] = await Promise.all([getEtudiants(), getDepartements()])

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-indigo-700">👨‍🎓 Étudiants</h1>
        <a href="/etudiants/nouveau"
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition text-sm font-semibold">
          + Nouvel étudiant
        </a>
      </div>
      <EtudiantListClient etudiants={etudiants} departements={departements} />
    </div>
  )
}
