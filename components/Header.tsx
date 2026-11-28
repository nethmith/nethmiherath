'use client'
import { useEffect, useState } from 'react'
const NAV = [['About', '#about'], ['Work', '#work'], ['Skills', '#toolkit'], ['Experience', '#journey'], ['Ask AI', '#ask'], ['Contact', '#contact']]
export default function Header() {
  const [open, setOpen] = useState(false)
  const [pull, setPull] = useState(false)
  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    addEventListener('keydown', esc); return () => removeEventListener('keydown', esc)
  }, [])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])
  const toggle = () => {
    setPull(true); setTimeout(() => setPull(false), 220)
    const r = document.documentElement, n = r.getAttribute('data-theme') === 'light' ? 'dark' : 'light'
    r.setAttribute('data-theme', n); try { localStorage.setItem('th', n) } catch {}
  }
  return (<>
    <header className="nv"><nav>
      <a className="lg" href="#hero">NH<i>.</i></a>
      <ul className="lk">{NAV.map(([t, h]) => <li key={h}><a href={h}>{t}</a></li>)}</ul>
      <div className="cw">
        <a className="btn p cta" style={{ margin: 0 }} href="#contact">Let’s talk ↗</a>
        <button id="mb" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(true)}>☰</button>
        <button id="cord" className={pull ? 'pull' : ''} aria-label="Pull to switch light and dark theme" onClick={toggle} />
      </div>
    </nav></header>
    <aside id="dr" className={'dr' + (open ? ' open' : '')} aria-label="Menu" onClick={e => { if ((e.target as HTMLElement).closest('a')) setOpen(false) }}>
      <div className="dh"><div><b>Nethmi Herath</b><span>Software Engineer</span></div><button id="dx" aria-label="Close menu" onClick={() => setOpen(false)}>✕</button></div>
      {NAV.map(([t, h]) => <a key={h} href={h}>{t}<i>↘</i></a>)}
    </aside>
    <div id="ov" className={open ? 'open' : ''} onClick={() => setOpen(false)} />
  </>)
}
