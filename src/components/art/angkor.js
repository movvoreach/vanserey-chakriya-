// Angkor Wat, west front, built from simple shapes on an 800 × 272 canvas.
// Each layer is a solid outline plus fine detail lines; later layers sit in front.
const f = (n) => +n.toFixed(1)
const layers = []
const add = (solid, detail = '') => layers.push({ solid, detail })

// Lotus-bud tower: stepped tiers that swell slightly, then close to a point
function tower(cx, base, half, height, tiers = 9) {
  const r = (t) => half * (1 - t ** 2.1) * (1 + 0.16 * Math.sin(Math.PI * t))
  const right = []
  let detail = ''
  for (let i = 0; i < tiers; i++) {
    const a = r(i / tiers), b = r((i + 0.72) / tiers)
    const y0 = base - height * (1 - (1 - i / tiers) ** 1.12), y1 = base - height * (1 - (1 - (i + 1) / tiers) ** 1.12)
    right.push([a + 2, y0], [a + 2.6, y0 - (y0 - y1) * 0.42], [b, y0 - (y0 - y1) * 0.3], [b, y1])
    detail += `M${f(cx - a)} ${f(y0)}H${f(cx + a)}`
    if (i < tiers - 2) for (const k of [-0.55, 0, 0.55]) {
      const x = cx + a * k, w = a * 0.17
      detail += `M${f(x - w)} ${f(y0 - 1)}Q${f(x - w)} ${f(y0 - (y0 - y1) * 0.6)} ${f(x)} ${f(y1 + 1)}Q${f(x + w)} ${f(y0 - (y0 - y1) * 0.6)} ${f(x + w)} ${f(y0 - 1)}`
    }
  }
  const pts = [...right.map(([x, y]) => [cx + x, y]), [cx + 1, base - height - 2], [cx, base - height - 11], [cx - 1, base - height - 2], ...right.reverse().map(([x, y]) => [cx - x, y])]
  add('M' + pts.map((p) => p.map(f).join(' ')).join('L') + 'Z', detail)
}

// Flame-shaped gable over a doorway
function porch(cx, foot, half, wall, gable) {
  const y = foot - wall
  const g = (k, h) => `M${f(cx - half * k)} ${y}C${f(cx - half * k)} ${f(y - h * 0.5)} ${f(cx - half * 0.3 * k)} ${f(y - h * 0.55)} ${cx} ${f(y - h)}C${f(cx + half * 0.3 * k)} ${f(y - h * 0.55)} ${f(cx + half * k)} ${f(y - h * 0.5)} ${f(cx + half * k)} ${y}`
  add(`${g(1.12, gable)}H${f(cx + half)}V${foot}H${f(cx - half)}V${y}Z`,
    `${g(0.78, gable * 0.72)}ZM${f(cx - half * 0.36)} ${foot}V${f(y + 4)}H${f(cx + half * 0.36)}V${foot}M${f(cx - half * 0.72)} ${foot}V${y}M${f(cx + half * 0.72)} ${foot}V${y}`)
}

// Long gallery: curved roof, ridge finials and a row of pillars
function gallery(x0, x1, foot, wall, roof, step) {
  const y = foot - wall, top = y - roof
  let detail = `M${x0} ${y}H${x1}M${x0 + 5} ${f(top + roof * 0.5)}H${x1 - 5}`
  for (let x = x0 + step / 2; x < x1; x += step) detail += `M${f(x)} ${y + 2}V${foot}`
  for (let x = x0 + 10; x < x1 - 6; x += 7) detail += `M${x} ${top}v-3`
  add(`M${x0} ${foot}V${y}H${x0 - 4}Q${x0 + 3} ${top + 2} ${x0 + 8} ${top}H${x1 - 8}Q${x1 - 3} ${top + 2} ${x1 + 4} ${y}H${x1}V${foot}Z`, detail)
}

function terrace(x0, x1, top, foot, lines = 3) {
  let detail = ''
  for (let i = 1; i < lines; i++) { const y = f(top + ((foot - top) * i) / lines); detail += `M${x0 - 2} ${y}H${x1 + 2}` }
  add(`M${x0} ${top}H${x1}L${x1 + 6} ${foot}H${x0 - 6}Z`, detail)
}

tower(400, 122, 33, 98, 10)
for (const s of [-1, 1]) tower(400 + s * 104, 140, 25, 72)
gallery(292, 508, 146, 12, 8, 7)
porch(400, 146, 20, 14, 24)
for (const s of [-1, 1]) porch(400 + s * 104, 146, 15, 12, 17)
terrace(278, 522, 146, 186, 6)
add('M386 146H414L420 186H380Z', 'M385 152H415M384 158H416M383 164H417M382 170H418M381 176H419')
for (const s of [-1, 1]) tower(400 + s * 196, 178, 21, 54, 8)
gallery(190, 610, 200, 13, 9, 8)
for (const s of [-1, 1]) porch(400 + s * 196, 200, 15, 13, 17)
porch(400, 200, 21, 15, 22)
terrace(180, 620, 200, 234, 4)
gallery(52, 748, 250, 18, 12, 9)
for (const s of [-1, 1]) { porch(400 + s * 340, 250, 19, 20, 25); porch(400 + s * 58, 250, 15, 19, 21) }
porch(400, 250, 27, 22, 34)
terrace(40, 760, 250, 272, 4)
add('M378 250H422L432 272H368Z', 'M376 255H424M374 260H426M372 266H428')

export default layers
