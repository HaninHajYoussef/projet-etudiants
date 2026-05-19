'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

interface Etudiant {
  id: number
  cin: string
  nom: string
  dateNaissance: string
  email: string
  age: number
  anneePremiereInscription: number
  departementNom: string
}

interface Departement {
  id: number
  nom: string
}

export default function EtudiantListClient({
  etudiants,
  departements,
}: {
  etudiants: Etudiant[]
  departements: Departement[]
}) {
  const router = useRouter()
  const [selectedDept, setSelectedDept] = useState<string>('all')

  const filtered = selectedDept === 'all'
    ? etudiants
    : etudiants.filter(e => e.departementNom === selectedDept)

  const handleDelete = async (id: number) => {
    if (!confirm('Supprimer cet étudiant ?')) return
    await fetch(`${API_URL}/api/etudiants/${id}`, { method: 'DELETE' })
    router.refresh()
  }

  return (
    <div>
      {/* Filtre par département */}
      <div className="mb-4 flex items-center gap-3">
        <label className="font-medium text-gray-600 text-sm">Filtrer par département :</label>
        <select
          value={selectedDept}
          onChange={e => setSelectedDept(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          <option value="all">Tous</option>
          {departements.map(d => (
            <option key={d.id} value={d.nom}>{d.nom}</option>
          ))}
        </select>
        <span className="text-sm text-gray-400 ml-auto">{filtered.length} étudiant(s)</span>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="px-4 py-3 text-left">Nom</th>
              <th className="px-4 py-3 text-left">CIN</th>
              <th className="px-4 py-3 text-left">Date naissance</th>
              <th className="px-4 py-3 text-left">Âge</th>
              <th className="px-4 py-3 text-left">Email</th>
              <th className="px-4 py-3 text-left">Département</th>
              <th className="px-4 py-3 text-left">Inscription</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={8} className="text-center py-10 text-gray-400">Aucun étudiant trouvé</td>
              </tr>
            ) : filtered.map((e, i) => (
              <tr key={e.id} className={i % 2 === 0 ? 'bg-white' : 'bg-indigo-50'}>
                <td className="px-4 py-3 font-semibold text-gray-800">{e.nom}</td>
                <td className="px-4 py-3 text-gray-500">{e.cin}</td>
                <td className="px-4 py-3 text-gray-500">{e.dateNaissance}</td>
                <td className="px-4 py-3 text-gray-500">{e.age} ans</td>
                <td className="px-4 py-3 text-gray-500">{e.email}</td>
                <td className="px-4 py-3">
                  <span className="bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full text-xs font-semibold">
                    {e.departementNom || '-'}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-500">{e.anneePremiereInscription}</td>
                <td className="px-4 py-3 flex gap-2">
                  <a href={`/etudiants/${e.id}`}
                    className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded hover:bg-blue-200">
                    Modifier
                  </a>
                  <button
                    onClick={() => handleDelete(e.id)}
                    className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded hover:bg-red-200">
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
