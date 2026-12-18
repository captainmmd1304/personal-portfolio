import { createHmac, randomBytes, randomInt, timingSafeEqual } from "node:crypto"

const lifetime = 5 * 60_000
const spent = new Map<string, number>()

// Each stroke is sampled at equal intervals so the SVG contains no font,
// character IDs, or reusable glyph references.
const strokes = [
  "11,0 5,2 1,10 1,24 5,32 11,34 17,32 21,24 21,10 17,2 11,0",
  "4,8 12,1 12,33 4,33 20,33",
  "1,8 4,3 10,0 17,2 21,8 19,15 1,33 22,33",
  "1,3 10,0 18,2 21,8 18,14 10,16 18,18 21,24 19,30 12,34 4,32 1,29",
  "17,33 17,1 1,23 22,23",
  "21,1 4,1 2,16 9,13 16,14 21,20 20,28 15,33 7,33 1,29",
  "19,2 13,1 6,5 2,14 1,24 5,32 13,34 20,29 21,21 16,16 8,15 2,20",
  "1,1 22,1 7,34",
  "11,16 3,11 3,5 10,0 17,2 20,8 16,13 5,19 1,25 4,31 11,34 19,31 21,24 17,19 11,16",
  "3,32 10,33 17,28 21,19 21,10 17,2 9,0 2,5 1,13 6,18 14,19 20,14"
].map(line => line.split(" ").map(pair => pair.split(",").map(Number)))

function image(code: string) {
  const paths = Array.from(code, (digit, index) => {
    const tilt = randomInt(-18, 19) / 100
    const left = 14 + index * 36 + randomInt(-2, 3)
    const top = randomInt(10, 21)
    const points = strokes[Number(digit)].map(([x,y]) =>
      [left + x + tilt * (y - 17) + randomInt(-1, 2), top + y + randomInt(-1, 2)])
    const lengths = [0]
    for (let i = 1; i < points.length; i++) {
      lengths.push(lengths[i-1] + Math.hypot(points[i][0]-points[i-1][0], points[i][1]-points[i-1][1]))
    }
    let edge = 1
    return "M" + Array.from({length: 49}, (_, i) => {
      const distance = lengths[lengths.length-1] * (i / 48)
      while (lengths[edge] < distance) edge++
      const t = (distance - lengths[edge-1]) / (lengths[edge] - lengths[edge-1])
      return points[edge].map((v,j) => Math.round(v*t + points[edge-1][j]*(1-t))).join(",")
    }).join(" ")
  })
  const noise = Array.from({length: 5}, () =>
    "M0 " + randomInt(64) + " Q110 " + randomInt(-20,85) + " 230 " + randomInt(64)).join(" ")
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="230" height="64" fill="none">' +
    '<rect width="230" height="64" rx="9" fill="#05060A"/>' +
    '<path stroke="#E8ECF5" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" d="' + paths.join(" ") + '"/>' +
    '<path stroke="#1F4BFF" stroke-width="1.5" opacity=".65" d="' + noise + '"/></svg>'
  return "data:image/svg+xml;base64," + Buffer.from(svg).toString("base64")
}

function signature(id: string, answer: string, secret: string) {
  return createHmac("sha256", secret).update(id + ":" + answer).digest()
}

export function issueCaptcha() {
  const secret = process.env.CAPTCHA_SECRET
  if (!secret) return null
  const code = randomInt(1_000_000).toString().padStart(6,"0")
  const id = Date.now() + "." + randomBytes(16).toString("hex")
  return { token: id + "." + signature(id,code,secret).toString("hex"), image: image(code) }
}

export function verifyCaptcha(form: FormData) {
  const secret = process.env.CAPTCHA_SECRET
  const token = form.get("challenge")
  const answer = form.get("answer")
  if (!secret || typeof token !== "string" || typeof answer !== "string" ||
      !/^\d{13}\.[a-f0-9]{32}\.[a-f0-9]{64}$/.test(token) || !/^\d{6}$/.test(answer)) return null
  const [time, nonce, mac] = token.split(".")
  const now = Date.now()
  const expires = Number(time) + lifetime
  if (now >= expires || Number(time) > now + 5000 || spent.has(nonce)) return null
  const expected = signature(time + "." + nonce, answer, secret)
  if (!timingSafeEqual(expected, Buffer.from(mac,"hex"))) return null
  for (const [key, expiry] of spent) if (expiry <= now) spent.delete(key)
  spent.set(nonce, expires)
  return nonce
}
