// Draws the 1080 x 1350 share picture. That size suits Instagram posts and WhatsApp.
import { TYPICAL_ERROR, toDisplay } from './verdicts.js'

const W = 1080
const H = 1350
const INK = '#242424'

async function svgToImage(svg) {
  const copy = svg.cloneNode(true)
  copy.setAttribute('width', 1440)
  copy.setAttribute('height', 1260)
  const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(copy)], { type: 'image/svg+xml' }))
  try {
    const image = new Image()
    image.src = url
    await image.decode()
    return image
  } finally {
    URL.revokeObjectURL(url)
  }
}

/** Finds the largest font size, up to max, that keeps the text inside the width. */
function fit(ctx, text, width, max) {
  ctx.font = `${max}px "Archivo Black"`
  const size = Math.min(max, (max * width) / ctx.measureText(text).width)
  ctx.font = `${size}px "Archivo Black"`
}

export async function drawShareCard(canvas, svg, score, verdict) {
  const [image] = await Promise.all([
    svgToImage(svg),
    document.fonts.load('40px "Archivo Black"'),
    document.fonts.load('600 40px "DM Sans Variable"'),
    document.fonts.load('700 40px "Caveat Variable"'),
  ])
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = verdict.color
  ctx.fillRect(0, 0, W, H)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  ctx.fillStyle = INK
  fit(ctx, 'AM I COOKED?', W - 140, 150)
  ctx.fillText('AM I COOKED?', W / 2, 180)

  ctx.drawImage(image, 200, 215, 720, 630)

  // Score
  const text = String(toDisplay(score))
  ctx.font = '230px "Archivo Black"'
  const scoreWidth = ctx.measureText(text).width
  ctx.font = '64px "Archivo Black"'
  const outOfWidth = ctx.measureText('/100').width
  const left = (W - scoreWidth - outOfWidth - 16) / 2
  ctx.textAlign = 'left'
  ctx.font = '230px "Archivo Black"'
  ctx.fillText(text, left, 1050)
  ctx.font = '64px "Archivo Black"'
  ctx.fillText('/100', left + scoreWidth + 16, 1050)
  ctx.textAlign = 'center'

  // Verdict label, slightly crooked like a sticker
  ctx.save()
  ctx.translate(W / 2, 1140)
  ctx.rotate(-0.025)
  ctx.fillStyle = '#3155D9'
  ctx.fillRect(-470, -56, 940, 112)
  ctx.lineWidth = 8
  ctx.strokeStyle = INK
  ctx.strokeRect(-470, -56, 940, 112)
  ctx.fillStyle = '#FFF3D6'
  fit(ctx, verdict.title, 860, 72)
  ctx.textBaseline = 'middle'
  ctx.fillText(verdict.title, 0, 5)
  ctx.restore()

  ctx.fillStyle = INK
  ctx.font = '700 62px "Caveat Variable"'
  ctx.fillText(verdict.message, W / 2, 1262)
  ctx.font = '600 28px "DM Sans Variable"'
  ctx.fillText(`Predicted exam score, give or take about ${TYPICAL_ERROR} marks. Just for fun.`, W / 2, 1312)
}
