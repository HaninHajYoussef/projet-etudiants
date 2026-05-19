'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

export default function DepartementForm() {
  const router = useRouter()
  const [nom, setNom] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')
    try {
      const res = await fetch(`${API_URL}/api/departements`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nom }),
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.message || 'Erreur')
      }
      setNom('')
      setSuccess('Département créé avec succès !')
      router.refresh()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-4">
      {error && <div className="mb-3 p-2 bg-red-50 text-red-600 rounded text-sm">{error}</div>}
      {success && <div className="mb-3 p-2 bg-green-50 text-green-600 rounded text-sm">{success}</div>}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">Nom du département</label>
        <input
          type="text"
          value={nom}
          onChange={e => setNom(e.target.value)}
          placeholder="Ex: Informatique"
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          required
        />
      </div>
      <button type="submit" disabled={loading}
        className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50 text-sm font-semibold w-full">
        {loading ? 'Création...' : 'Créer le département'}
      </button>
    </form>
  )
}
