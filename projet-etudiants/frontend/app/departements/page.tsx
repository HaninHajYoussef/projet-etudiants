import DepartementForm from '../../components/DepartementForm'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://api-gateway:8080'

async function getDepartements() {
  try {
    const res = await fetch(`${API_URL}/api/departements`, { cache: 'no-store' })
    if (!res.ok) return []
    return res.json()
  } catch { return [] }
}

export default async function DepartementsPage() {
  const departements = await getDepartements()

  return (
    <div>
      <h1 className="text-3xl font-bold text-indigo-700 mb-6">🏛️ Départements</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Liste */}
        <div className="bg-white rounded-xl shadow p-4">
          <h2 className="font-semibold text-lg mb-3 text-gray-700">Liste des départements</h2>
          {departements.length === 0 ? (
            <p className="text-gray-400 text-sm">Aucun département créé.</p>
          ) : (
            <ul className="space-y-2">
              {departements.map((d: any) => (
                <li key={d.id}
                  className="flex items-center justify-between px-3 py-2 bg-indigo-50 rounded-lg">
                  <span className="font-medium text-indigo-800">{d.nom}</span>
                  <span className="text-xs text-gray-400">#{d.id}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Formulaire ajout */}
        <div>
          <h2 className="font-semibold text-lg mb-3 text-gray-700">Ajouter un département</h2>
          <DepartementForm />
        </div>
      </div>
    </div>
  )
}
