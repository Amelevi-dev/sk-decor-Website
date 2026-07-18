import { useState, useEffect } from 'react'

export default function FontSwitcher() {
  const [playfair, setPlayfair] = useState(false)

  useEffect(() => {
    const el = document.documentElement
    if (playfair) el.classList.add('font-playfair')
    else el.classList.remove('font-playfair')
  }, [playfair])

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        onClick={() => setPlayfair((v) => !v)}
        className="bg-accent text-white px-3 py-2 rounded shadow"
      >
        {playfair ? 'Désactiver Playfair' : 'Activer Playfair'}
      </button>
    </div>
  )
}
