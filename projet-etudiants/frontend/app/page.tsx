export default function Home() {
  return (
    <div className="text-center py-16">
      <h1 className="text-4xl font-bold text-indigo-700 mb-4">🎓 Gestion des Étudiants</h1>
      <p className="text-gray-500 text-lg mb-8">Plateforme de gestion des étudiants et des départements</p>
      <div className="flex gap-4 justify-center">
        <a href="/etudiants"
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition font-semibold">
          Voir les Étudiants
        </a>
        <a href="/departements"
          className="bg-white text-indigo-600 border border-indigo-600 px-6 py-3 rounded-lg hover:bg-indigo-50 transition font-semibold">
          Voir les Départements
        </a>
      </div>
    </div>
  )
}
