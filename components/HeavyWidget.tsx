'use client'
import { useEffect, useState } from 'react'
export default function HeavyWidget() {
  const [count, setCount] = useState(0)
  useEffect(() => { let s = 0; for (let i = 0; i < 1000000; i++) s += i }, [])
  return (
    <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
      <h3 className="text-lg font-medium mb-2">Heavy widget (dynamically imported)</h3>
      <p className="text-gray-300">Client-only component loaded lazily.</p>
      <button onClick={() => setCount(c => c + 1)} className="mt-3 rounded-lg bg-white/10 px-3 py-2 hover:bg-white/20">
        Clicks: {count}
      </button>
    </div>
  )
}