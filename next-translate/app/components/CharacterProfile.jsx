'use client'

import React, { useState } from 'react'

const Tab = ({ active, onClick, children }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-md transition-colors duration-200 ${active ? 'bg-white/6 text-white' : 'text-white/60 hover:bg-white/2'}`}
  >
    {children}
  </button>
)

const ChakraBadge = ({ type }) => {
  const map = {
    'Fūton': 'bg-cyan-600 text-white',
    'Katon': 'bg-red-600 text-white',
    'Raiton': 'bg-indigo-500 text-white',
    'Tai': 'bg-amber-600 text-white',
    'Bijū': 'bg-rose-700 text-white',
    'Chakra médical': 'bg-pink-500 text-white',
    'Doctrinal': 'bg-violet-600 text-white'
  }
  const cls = map[type] || 'bg-gray-600 text-white'
  return <span className={`text-xs px-2 py-1 rounded-full ${cls} mr-2`}>{type}</span>
}

export default function CharacterProfile({ character }) {
  const [tab, setTab] = useState('profile')
  if (!character) return <div className="p-6 text-white/70">Sélectionnez un personnage.</div>

  return (
    <section className="flex-1 p-6 md:p-10 text-white">
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-24 h-24 rounded-2xl bg-white/5 flex items-center justify-center text-3xl font-extrabold">
            {character.name.split(' ')[0][0]}
          </div>
          <div>
            <h1 className="text-2xl font-bold">{character.name}</h1>
            <div className="text-sm text-white/70">{character.role}</div>
          </div>
        </div>
        <div className="flex gap-2">
          <Tab active={tab === 'profile'} onClick={() => setTab('profile')}>Profil & Symboles</Tab>
          <Tab active={tab === 'bio'} onClick={() => setTab('bio')}>Biographie</Tab>
          <Tab active={tab === 'jutsu'} onClick={() => setTab('jutsu')}>Arsenal & Jutsu</Tab>
        </div>
      </header>

      <div className="rounded-2xl bg-gradient-to-b from-black/30 to-white/2 p-6 shadow-lg"> 
        {tab === 'profile' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Identité</h3>
              <p className="text-white/80">Âge: {character.profile.age}</p>
              <p className="text-white/80">Village: {character.profile.village}</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Symbole du clan</h3>
              <div className="text-white/80">
                <div className="font-semibold">{character.profile.clanSymbol.name}</div>
                <div className="text-sm mt-1">{character.profile.clanSymbol.etymology}</div>
                <div className="text-sm mt-2 text-white/70">{character.profile.clanSymbol.history}</div>
              </div>
            </div>
          </div>
        )}

        {tab === 'bio' && (
          <div className="space-y-4">
            {character.biography.map((b, i) => (
              <div key={i} className="p-4 bg-white/3 rounded-lg">
                <div className="text-sm text-white/60">{b.year}</div>
                <div className="font-medium">{b.text}</div>
              </div>
            ))}
          </div>
        )}

        {tab === 'jutsu' && (
          <div className="mt-2 grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Techniques Autorisées</h4>
              <div className="space-y-3">
                {character.jutsu.authorized.map((t, idx) => (
                  <div key={idx} className="p-4 bg-white/3 rounded-lg flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <div className="font-semibold">{t.name}</div>
                      <div className="text-xs text-white/60">{t.rank}</div>
                    </div>
                    <div className="text-sm text-white/70">{t.description}</div>
                    <div className="mt-2">
                      <ChakraBadge type={t.chakra} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3">Techniques Interdites / Kinjutsu</h4>
              <div className="space-y-3">
                {character.jutsu.forbidden.map((t, idx) => (
                  <div key={idx} className="p-4 bg-white/4 rounded-lg border-l-4 border-red-600">
                    <div className="flex items-center justify-between">
                      <div className="font-semibold">{t.name}</div>
                      <div className="text-xs bg-red-700 text-white px-2 py-1 rounded">{t.danger}</div>
                    </div>
                    <div className="text-sm text-white/70 mt-2">{t.sideEffects}</div>
                    <div className="mt-2">
                      <ChakraBadge type={t.chakra} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
