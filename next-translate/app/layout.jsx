import './globals.css'
import Link from 'next/link'

export const metadata = {
  title: 'Traduction — Next Translate',
  description: 'Application de traduction moderne utilisant Gemini (server-side)'
}

function Header() {
  return (
    <header className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold text-lg">Traducteur moderne</Link>
        <nav className="flex items-center gap-3">
          <Link href="/" className="text-sm px-3 py-2 rounded hover:bg-white/5">Accueil</Link>
          <Link href="/encyclopedie" className="text-sm px-3 py-2 rounded bg-gradient-to-r from-indigo-600 to-sky-500 shadow-lg">Encyclopédie</Link>
        </nav>
      </div>
    </header>
  )
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <Header />
        {children}
      </body>
    </html>
  )
}
