'use client'
import { useRef, useState } from 'react'
const SUGGEST = ['What is Argus?', 'Tell me about CRUMBS', 'Tech stack?', 'Where do you work?']
export default function Chat() {
  const [log, setLog] = useState<{ r: 'u' | 'b'; t: string }[]>([{ r: 'b', t: 'Hi, I’m Nethmi’s assistant. What would you like to know?' }])
  const [q, setQ] = useState(''), [busy, setBusy] = useState(false)
  const end = useRef<HTMLDivElement>(null)
  const ask = async (text: string) => {
    if (!text.trim() || busy) return
    setLog(l => [...l, { r: 'u', t: text }]); setQ(''); setBusy(true)
    try {
      const res = await fetch('/api/chat', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ message: text }) })
      const j = await res.json(); setLog(l => [...l, { r: 'b', t: j.reply }])
    } catch { setLog(l => [...l, { r: 'b', t: 'Something went wrong. Please try again.' }]) }
    setBusy(false); setTimeout(() => end.current?.scrollIntoView({ block: 'nearest' }), 50)
  }
  return (<>
    <div id="chat" className="gl"><div id="log">{log.map((m, i) => <p key={i} className={m.r}>{m.r === 'u' ? '> ' : ''}{m.t}</p>)}{busy && <p>...</p>}<div ref={end} /></div>
      <form id="cf" onSubmit={e => { e.preventDefault(); ask(q) }}><span>&gt;</span><input id="q" value={q} onChange={e => setQ(e.target.value)} placeholder="type a question" autoComplete="off" aria-label="Ask a question" maxLength={300} /></form></div>
    <div className="sg">{SUGGEST.map(s => <button key={s} onClick={() => ask(s)}>{s}</button>)}</div>
  </>)
}
