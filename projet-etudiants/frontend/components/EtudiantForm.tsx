'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

interface Departement { id: number; nom: string }
interface EtudiantDTO {
  id?: number; cin: string; nom: string; dateNaissance: string;
  email: string; anneePremiereInscription: number; departementId: number | null
}

export default function EtudiantForm({
  initial,
  departements,
}: {
  initial?: EtudiantDTO
  departements: Departement[]
}) {
  const router = useRouter()
  const [form, setForm] = useState<EtudiantDTO>(
    initial ?? { cin: '', nom: '', dateNaissance: '', email: '', anneePremiereInscription: new Date().getFullYear(), departementId: null }
  )
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const url = form.id ? `${API_URL}/api/etudiants/${form.id}` : `${API_URL}/api/etudiants`
      const method = form.id ? 'PUT' : 'POST'
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.message || 'Erreur lors de la sauvegarde')
      }
      router.push('/etudiants')
      router.refresh()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6 max-w-lg">
      {error && <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm">{error}</div>}

      {[
        { label: 'Nom', field: 'nom', type: 'text' },
        { label: 'CIN', field: 'cin', type: 'text' },
        { label: 'Email', field: 'email', type: 'email' },
        { label: 'Date de naissance', field: 'dateNaissance', type: 'date' },
        { label: "Année d'inscription", field: 'anneePremiereInscription', type: 'number' },
      ].map(({ label, field, type }) => (
        <div key={field} className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
          <input
            type={type}
            value={(form as any)[field]}
            onChange={e => setForm({ ...form, [field]: type === 'number' ? parseInt(e.target.value) : e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>
      ))}

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-1">Département</label>
        <select
          value={form.departementId ?? ''}
          onChange={e => setForm({ ...form, departementId: e.target.value ? parseInt(e.target.value) : null })}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          <option value="">-- Sélectionner --</option>
          {departements.map(d => <option key={d.id} value={d.id}>{d.nom}</option>)}
        </select>
      </div>

      <div className="flex gap-3">
        <button type="submit" disabled={loading}
          className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50 text-sm font-semibold">
          {loading ? 'Enregistrement...' : form.id ? 'Modifier' : 'Créer'}
        </button>
        <button type="button" onClick={() => router.back()}
          className="border border-gray-300 text-gray-600 px-5 py-2 rounded-lg hover:bg-gray-50 text-sm">
          Annuler
        </button>
      </div>
    </form>
  )
}
