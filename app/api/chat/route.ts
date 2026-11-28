import { FACTS, kb } from '@/lib/data'
const SYSTEM = `You are the assistant on Nethmi Herath's portfolio website. Answer visitors' questions about Nethmi in a friendly, concise way (max 3 sentences), speaking about her in the third person. Use only these facts; if something is not covered, say you don't have that detail and suggest emailing her. Never invent employers, dates or links.\n\nFACTS: ${FACTS}`
const hits = new Map<string, number[]>()
const fallback = (q: string) => { const s = q.toLowerCase(); const m = kb.find(([k]) => k.some(w => s.includes(w))); return m ? m[1] : 'Try asking about the projects, research, skills or experience.' }
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}))
  const q = String(body.message || '').slice(0, 300).trim()
  if (!q) return Response.json({ reply: 'Ask me something about Nethmi’s work.' })
  const ip = req.headers.get('x-forwarded-for') || 'local', now = Date.now()
  const recent = (hits.get(ip) || []).filter(t => now - t < 600000)
  if (recent.length >= 12) return Response.json({ reply: 'That’s a lot of questions. Please try again in a few minutes.' })
  hits.set(ip, [...recent, now])
  const key = process.env.ANTHROPIC_API_KEY
  if (!key) return Response.json({ reply: fallback(q) })
  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model: process.env.ANTHROPIC_MODEL || 'claude-haiku-5-5', max_tokens: 300, system: SYSTEM, messages: [{ role: 'user', content: q }] }),
    })
    if (!r.ok) return Response.json({ reply: fallback(q) })
    const j = await r.json()
    return Response.json({ reply: j.content?.[0]?.text ?? fallback(q) })
  } catch { return Response.json({ reply: fallback(q) }) }
}
