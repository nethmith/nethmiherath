'use client'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
const L: [number, string][] = [[0, '> loading journey...'], [34, '> compiling projects...'], [67, '> energizing filament...'], [90, '> waking the AI...'], [100, '> all systems ready']]
export default function Boot() {
  const [pc, setPc] = useState(0)
  const [go, setGo] = useState(false)
  const [open, setOpen] = useState(false)
  const [gone, setGone] = useState(false)
  const done = useRef(false)
  const end = () => {
    if (done.current) return
    done.current = true; setPc(100); setGo(true)
    const calm = matchMedia('(prefers-reduced-motion:reduce)').matches
    setTimeout(() => setOpen(true), calm ? 0 : 450)
    setTimeout(() => setGone(true), calm ? 60 : 1500)
  }
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) { end(); return }
    const iv = setInterval(() => setPc(p => Math.min(100, p + 2)), 52)
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') end() }
    addEventListener('keydown', esc)
    return () => { clearInterval(iv); removeEventListener('keydown', esc) }
  }, [])
  useEffect(() => { if (pc >= 100) { const t = setTimeout(end, 250); return () => clearTimeout(t) } }, [pc])
  if (gone) return null
  const msg = L.reduce((t, [p, m]) => (pc >= p ? m : t), L[0][1])
  return (
    <div id="boot" className={(go ? 'go ' : '') + (open ? 'open' : '')} style={{ '--g': pc / 100 } as CSSProperties} onClick={end}>
      <span className="bc a">+ SYS.NH // 2026 <i className="ok" /> SRI LANKA, LK</span>
      <div className="bm">
        <div className="bulb"><svg viewBox="0 0 80 150" width="78" height="146" aria-hidden="true"><defs><radialGradient id="bgr" cx="50%" cy="45%" r="60%"><stop offset="0" stopColor="#fff3c4"/><stop offset="1" stopColor="#ffb347"/></radialGradient></defs><line x1="40" y1="0" x2="40" y2="44" stroke="currentColor" strokeWidth="1.5"/><rect x="31" y="44" width="18" height="12" rx="2" fill="currentColor" opacity=".55"/><path className="fl" d="M40 56c-17 0-26 12-26 28 0 11 6 18 10 24 2 3 3 6 3 9h26c0-3 1-6 3-9 4-6 10-13 10-24 0-16-9-28-26-28z" fill="url(#bgr)"/><path d="M40 56c-17 0-26 12-26 28 0 11 6 18 10 24 2 3 3 6 3 9h26c0-3 1-6 3-9 4-6 10-13 10-24 0-16-9-28-26-28z" fill="none" stroke="currentColor" strokeWidth="1.6" opacity=".6"/><path d="M33 102l3-15 4 8 4-8 3 15" fill="none" stroke="#e8923a" strokeWidth="1.8"/></svg><span className="gw" /></div>
        <i className="mg">NH<em>.</em></i><span className="bn">NETHMI HERATH</span><span className="bs">SOFTWARE ENGINEER · WEB · QA</span>
        <span className="bp"><b>{pc}</b><u>%</u></span><div className="bar"><div id="bk" style={{ width: pc + '%' }} /></div>
        <span id="bl">{msg}</span><span className="bs" style={{ marginTop: 18, opacity: 0.7 }}>PRESS [ESC] OR CLICK TO SKIP</span>
      </div>
      <span className="bc c">+ NEXT.JS · REACT 19</span><span className="bc d">[SYS_OK] +</span><span className="beam" />
    </div>
  )
}
