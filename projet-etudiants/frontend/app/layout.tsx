import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Gestion des Étudiants',
  description: 'Application de gestion des étudiants et départements',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>
        <nav className="bg-indigo-700 text-white shadow-md">
          <div className="max-w-6xl mx-auto px-4 py-3 flex gap-6 items-center">
            <span className="font-bold text-xl">🎓 EtudiantApp</span>
            <a href="/" className="hover:underline text-sm">Accueil</a>
            <a href="/etudiants" className="hover:underline text-sm">Étudiants</a>
            <a href="/departements" className="hover:underline text-sm">Départements</a>
          </div>
        </nav>
        <main className="max-w-6xl mx-auto px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  )
}
