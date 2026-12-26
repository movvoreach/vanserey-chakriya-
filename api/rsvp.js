// Vercel Function: sends an RSVP to the groom's Telegram through a bot.
// Needs TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in Vercel > Settings > Environment Variables.
// Never write the token in this file: the repository is public.
const LIMIT = 5
const WINDOW = 10 * 60 * 1000
const recent = new Map() // per running instance only: slows down spam, does not fully stop it

const reply = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })
const khmer = (n) => String(n).replace(/\d/g, (d) => '០១២៣៤៥៦៧៨៩'[d])

function tooMany(ip) {
  const now = Date.now()
  if (recent.size > 500) recent.clear()
  const times = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW)
  if (times.length >= LIMIT) return true
  recent.set(ip, [...times, now])
  return false
}
function sameSite(request) {
  try { return new URL(request.headers.get('origin')).host === request.headers.get('host') } catch { return false }
}

export async function POST(request) {
  if (!sameSite(request)) return reply(403, { ok: false })

  let data
  try {
    const text = await request.text()
    if (text.length > 2000) return reply(413, { ok: false })
    data = JSON.parse(text)
  } catch { return reply(400, { ok: false }) }

  const name = typeof data?.name === 'string' ? data.name.replace(/[\p{Cc}\u2028\u2029]+/gu, ' ').trim() : ''
  const { coming, count, edited } = data ?? {}
  const validCount = coming === false || (Number.isInteger(count) && count >= 1 && count <= 10)
  if (!name || name.length > 80 || typeof coming !== 'boolean' || !validCount) return reply(400, { ok: false })

  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chat } = process.env
  if (!token || !chat) return reply(503, { ok: false })
  if (tooMany(request.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? '')) return reply(429, { ok: false })

  const text = [
    edited === true ? '✏️ កែចម្លើយការចូលរួម' : '💌 បញ្ជាក់ការចូលរួម',
    `ឈ្មោះ៖ ${name}`,
    coming ? `✅ ចូលរួម ${khmer(count)} នាក់` : '❌ មិនអាចចូលរួម',
  ].join('\n')
  try {
    const sent = await fetch(`https://api.telegram.org/bot${token.trim()}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chat.trim(), text, link_preview_options: { is_disabled: true } }),
      signal: AbortSignal.timeout(7000),
    })
    if (sent.ok) return reply(200, { ok: true })
    // Telegram's reason, such as "chat not found", without the token
    console.error('Telegram refused the message:', sent.status, (await sent.json().catch(() => ({}))).description)
  } catch (error) {
    console.error('Telegram could not be reached:', error.name)
  }
  return reply(502, { ok: false })
}
