// Prepares the wedding's Telegram bot. Run: npm run bot
// The token is typed here, sent only to Telegram, and never saved or printed.
import readline from 'node:readline'
globalThis.location ??= { search: '' } // wedding.js reads the page address
const { wedding } = await import('../src/data/wedding.js')

let hidden = false
const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: process.stdin.isTTY })
const write = rl._writeToOutput?.bind(rl)
if (write) rl._writeToOutput = (text) => { if (!hidden) write(text) }
const lines = rl[Symbol.asyncIterator]()
async function ask(question, secret = false) {
  process.stdout.write(question)
  hidden = secret
  const { value, done } = await lines.next()
  hidden = false
  if (secret) process.stdout.write('\n')
  if (done) stop('Cancelled.')
  return value.trim()
}
function stop(message) { console.error(`\n✗ ${message}`); process.exit(1) }

const token = await ask('Paste the bot token from @BotFather (it stays hidden), then press Enter: ', true)
if (!/^\d+:[\w-]{30,}$/.test(token)) stop('That does not look like a bot token. Copy the whole line, such as 123456789:AA...')

async function call(method, body = {}) {
  let result
  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(40000),
    })
    result = await response.json()
  } catch { stop('Telegram could not be reached. Check the internet connection and try again.') }
  if (!result.ok) stop(`Telegram said: ${result.description}`)
  return result.result
}

const bot = await call('getMe')
console.log(`\n✓ Bot found: @${bot.username}`)

const couple = `${wedding.groom.short} & ${wedding.bride.short}`
await call('setMyShortDescription', { short_description: `💌 ${wedding.title} ${couple}` })
await call('setMyDescription', { description: `${wedding.title}\n${couple}\n\n📅 ${wedding.date}\n🕓 ${wedding.time}\n📍 ${wedding.venue} ${wedding.address}` })
await call('setChatMenuButton', { menu_button: { type: 'web_app', text: 'បើកធៀប', web_app: { url: wedding.siteUrl } } })
console.log('✓ Wedding details and the "បើកធៀប" button are set')

console.log(`\nNow, in the Telegram account that should RECEIVE the RSVPs, open https://t.me/${bot.username}\nand tap Start (or send "hi"). Waiting up to 5 minutes...`)
const until = Date.now() + 5 * 60 * 1000
const refused = new Set()
let offset = 0
let person
while (!person) {
  if (Date.now() > until) stop('No message arrived. Run this again when ready.')
  for (const update of await call('getUpdates', { offset, timeout: 25, allowed_updates: ['message'] })) {
    offset = update.update_id + 1
    const chat = update.message?.chat
    if (person || chat?.type !== 'private' || refused.has(chat.id)) continue
    const name = [chat.first_name, chat.last_name].filter(Boolean).join(' ') + (chat.username ? ` (@${chat.username})` : '')
    if (/^y/i.test(await ask(`\nSend all RSVPs to ${name}? (y/n) `))) person = chat
    else refused.add(chat.id)
  }
}
await call('sendMessage', { chat_id: person.id, text: `✅ Bot រួចរាល់!\nចម្លើយ RSVP របស់ភ្ញៀវនឹងមកដល់ទីនេះ។\n\n${wedding.title} ${couple}` })

console.log(`✓ A test message was sent.

Last step: in Vercel, open the project > Settings > Environment Variables and add:
  TELEGRAM_BOT_TOKEN = the token you pasted
  TELEGRAM_CHAT_ID   = ${person.id}
Then Deployments > ... > Redeploy.`)
process.exit(0)
