# vanserey-chakriya-wedding

Khmer wedding invitation, 13 February 2027. Vue 3 (Composition API), Vite, GSAP and Lucide icons. Frontend only: no backend, no database. Needs Node.js 20+.

```bash
npm install
npm run dev      # local preview, usually http://localhost:5173
npm run build    # creates dist/, ready for Vercel or any static host
```

## Invite a guest by name
Add `?to=` and the name to the link: `https://your-site/?to=លោក+សុខ+ដារ៉ា`. Without it the card says "ភ្ញៀវកិត្តិយស".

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

## Music
Music starts when the guest taps the envelope button, because browsers block sound before a tap. The round button (bottom right on phones, top right on larger screens) turns it off and on. `music.m4a` is the sound taken from `music.mp4`; the video itself is not part of the site.

## RSVP
The site cannot store or send replies. After a guest confirms, it prepares a Khmer message they send by SMS to the first number in `wedding.phones`, or copy into any chat app.
