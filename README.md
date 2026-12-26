# vanserey-chakriya-wedding

Khmer wedding invitation, 13 February 2027. Vue 3 (Composition API), Vite, GSAP and Lucide icons. No database; one small Vercel Function (`api/rsvp.js`) sends RSVPs to Telegram. Needs Node.js 20+.

```bash
npm install
npm run dev      # local preview, usually http://localhost:5173
npm run build    # creates dist/, ready for Vercel or any static host
```

## Invite a guest by name
Open `https://your-site/?links`, type the guest's name and tap ផ្ញើ. On a phone this opens the share menu (Telegram, Messenger and so on); otherwise the link is copied. No names are stored.

By hand: Add `?to=` and the name to the link: `https://your-site/?to=លោក+សុខ+ដារ៉ា`. Without it the card says "ភ្ញៀវកិត្តិយស".

## Where things are
| To change | Edit |
|---|---|
| Names, parents, date, address, phones, map, program | `src/data/wedding.js` |
| Invitation wording | `src/components/sections/InvitationSection.vue` |
| Opening envelope and its timing | `src/components/OpeningEnvelope.vue` |
| Each screen | `src/components/sections/` |
| Ornaments (Angkor Wat, roof, flowers, seal, route map) | `src/components/art/` |
| Scroll, reveal and page-transition animation | `src/composables/motion.js` |
| Colours (top of the file) and layout | `src/style.css` |
| Photos | `src/assets/` (replace a file, keep its name) |
| Background music | Replace `src/assets/music.m4a`, or add another audio file and change its name in `src/composables/music.js` |
| Page title and link-preview text | `index.html` |

`data-enter="flip | zoom | slide"` on a screen picks its page transition. `v-reveal`, `v-reveal:left`, `:right`, `:zoom`, `:flip` and `:fade` animate a part each time it comes into view. Guests who set their phone to reduce motion see everything without animation.

## Gift QR
`src/assets/khqr-card.png` is shown in the payment sheet on the gift screen and `khqr-full.jpg` is what guests save. Replace both together, and test the new code with a bank app. The site cannot check payments: "ខ្ញុំបានផ្ញើចំណងដៃ" only opens Telegram so the guest can send a receipt, and the groom confirms it in his bank app. To remove the screen, delete `<GiftSection />` from `src/App.vue`.

## Music
Music starts when the guest taps the envelope button, because browsers block sound before a tap. The round button (bottom right on phones, top right on larger screens) turns it off and on. `music.m4a` is the sound taken from `music.mp4`; the video itself is not part of the site.

## RSVP
When a guest confirms, `api/rsvp.js` sends the answer to the groom's Telegram through a bot. Nothing is stored. If the bot is not set up or cannot be reached, the guest instead gets a button that opens a chat with `wedding.telegram` with the message already typed.

Set up once:
1. In Telegram, open @BotFather, send `/newbot`, and keep the token secret.
2. The person who receives RSVPs opens the new bot and taps Start.
3. In a browser, open `https://api.telegram.org/bot<TOKEN>/getUpdates` and copy the number after `"chat":{"id":`.
4. In Vercel, Settings > Environment Variables, add `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`, then redeploy.

Never put the token in this repository. If it leaks, send `/revoke` to @BotFather. `npm run dev` does not run the function, so local previews show the fallback button.
