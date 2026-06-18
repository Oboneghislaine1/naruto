'use client'

import React from 'react'

export default function CharacterNav({ data, selectedId, onSelect }) {
  return (
    <nav className="w-full flex gap-4 md:flex-col items-center md:items-stretch p-4 md:p-6">
      {data.map((c) => (
        <button
          key={c.id}
          onClick={() => onSelect(c.id)}
          className={`flex-1 md:flex-none group relative overflow-hidden rounded-xl p-3 md:p-4 text-left transform transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-4 ${c.accents.ring} bg-gradient-to-r ${c.accents.color}`}
          aria-pressed={selectedId === c.id}
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-xl font-bold tracking-tight">
              {c.name.split(' ')[0][0]}
            </div>
            <div className="flex-1">
              <div className={`font-semibold ${c.accents.text}`}>{c.name}</div>
              <div className="text-xs text-white/70 mt-1">{c.role}</div>
            </div>
          </div>
          <span className={`absolute -bottom-3 -right-6 rotate-12 text-[10px] text-white/20`}>TEAM 7</span>
        </button>
      ))}
    </nav>
  )
}
