// Work in the same coordinates as the orbit, independent of layout and pixel density.
const size = 640
const colors = ["#224aff", "#386aff", "#5487ff", "#83b1ff", "#e1eeff"]
const { sin, cos, random, PI } = Math

function smooth(value: number) {
  const t = Math.max(0, Math.min(1, value))
  return t * t * (3 - 2 * t)
}

function samplePortrait(ctx: CanvasRenderingContext2D, image: HTMLImageElement, step: number) {
  const width = ctx.canvas.width
  ctx.drawImage(image, 0, 0, size, size)
  const pixels = ctx.getImageData(0, 0, width, width).data
  ctx.clearRect(0, 0, size, size)

  const points = []
  for (let row = 0; row < size; row += step) {
    for (let col = 0; col < size; col += step) {
      const x = col + random() * step
      const y = row + random() * step
      if (x >= size || y >= size) continue
      const i = 4 * (Math.floor(y * width / size) * width + Math.floor(x * width / size))
      const brightness = (.28 * pixels[i] + .37 * pixels[i+1] + .35 * pixels[i+2]) * pixels[i+3] / 65025
      if (brightness < .105 || random() > brightness * 1.65 + .13) continue

      const shade = Math.min(4, Math.floor(brightness * 5.4))
      const angle = random() * 2 * PI
      const radius = 95 + random() * 285
      points.push({
        x, y, color: colors[shade],
        startX: size / 2 + radius * cos(angle),
        startY: size / 2 + radius * sin(angle) * .86,
        curve: (random() - .5) * 155,
        delay: random() * .53 + .26 * y / size,
        width: (.8 + random() * .72 + .12 * shade) * step / 2
      })
    }
  }
  return points
}

export function animatePortrait(image: HTMLImageElement, canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d")
  if (!context) return
  const ctx = context
  const width = Math.min(1152, Math.ceil(canvas.clientWidth * 2))
  if (!width) return
  canvas.width = canvas.height = width
  ctx.scale(width / size, width / size)
  const points = samplePortrait(ctx, image, width < 850 ? 2.75 : 2.05)
  const started = performance.now()
  let frame = 0

  function draw(now: number) {
    const time = (now - started) / 1000
    const reveal = smooth((time - 1.52) / .94)
    ctx.clearRect(0, 0, size, size)

    if (reveal === 1) {
      image.style.visibility = ""
      points.length = 0
      return
    }

    image.style.visibility = "hidden"
    if (reveal > 0) {
      ctx.globalAlpha = reveal
      ctx.drawImage(image, 0, 0, size, size)
    }

    ctx.globalAlpha = (1 - reveal) * (.24 + .76 * smooth(time / 1.38))
    for (const point of points) {
      const f = 1 - smooth((time - point.delay) / 1.13)
      const x = point.x + (point.startX - point.x) * f + point.curve * 4 * f * (1 - f)
      const y = point.y + (point.startY - point.y) * f + (point.startX - size / 2) * f * (1 - f)
      const width = point.width * (1 - f * .39)
      ctx.fillStyle = point.color
      ctx.fillRect(x, y, width, width)
    }
    ctx.globalAlpha = 1
    frame = requestAnimationFrame(draw)
  }

  frame = requestAnimationFrame(draw)
  return () => {
    cancelAnimationFrame(frame)
    image.style.visibility = ""
    ctx.clearRect(0, 0, size, size)
  }
}
