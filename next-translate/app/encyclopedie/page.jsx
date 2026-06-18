'use client'

import React, { useState } from 'react'
import team7Data from '../data/team7Data'
import CharacterNav from '../components/CharacterNav'
import CharacterProfile from '../components/CharacterProfile'

export default function EncyclopediePage() {
  const [selected, setSelected] = useState(team7Data[0]?.id || null)
  const character = team7Data.find((c) => c.id === selected)

  return (
    <main className="min-h-screen bg-slate-900 text-white py-8 px-4 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
        <aside className="col-span-1">
          <div className="sticky top-6">
            <h2 className="text-2xl font-bold mb-4">Équipe 7 — Encyclopédie</h2>
            <CharacterNav data={team7Data} selectedId={selected} onSelect={setSelected} />
          </div>
        </aside>

        <section className="col-span-1 md:col-span-3">
          <CharacterProfile character={character} />
        </section>
      </div>
    </main>
  )
}

