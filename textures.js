import { CanvasTexture, SRGBColorSpace } from 'three'

export function paint(draw, size = 512) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  draw(canvas.getContext('2d'), size)
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

export const shadow = paint((ctx) => {
  const gradient = ctx.createRadialGradient(128, 128, 0, 128, 128, 128)
  gradient.addColorStop(0, '#301e16bd')
  gradient.addColorStop(0.55, '#331f174f')
  gradient.addColorStop(1, '#402d1b00')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 256, 256)
}, 256)

export const parquet = paint((ctx, size) => {
  let seed = 11
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647
  ctx.fillStyle = '#b48153'
  ctx.fillRect(0, 0, size, size)
  ctx.translate(size / 2, size / 2)
  ctx.rotate(Math.PI / 4)
  function plank(x, y, angle) {
    ctx.save()
    ctx.translate(x * 42, y * 42)
    ctx.rotate(angle)
    ctx.fillStyle = `hsl(${31 + random() * 4} 58% ${68 + random() * 12}%)`
    ctx.fillRect(0, 0, 209, 41)
    for (let i = 0; i < 35; i++) {
      ctx.fillStyle = i % 2 ? '#7832140c' : '#fffbdb27'
      ctx.fillRect(random() * 110, random() * 40, random() * 98, 1)
    }
    ctx.restore()
  }
  for (let j = -5; j <= 5; j++) {
    for (let i = -25; i <= 25; i++) {
      plank(j * 5 + i, j * 5 - i, 0)
      plank(j * 5 + i + 6, j * 5 - i, Math.PI / 2)
    }
  }
}, 1536)

export const rugPattern = paint((ctx, size) => {
  const colors = ['#e96c62', '#e6a332', '#28536a', '#cf475f', '#339b95', '#efb865',
    '#28405c', '#903c66', '#f4d4a1', '#367a87', '#ec9051', '#834260']
  ctx.fillStyle = colors[2]
  ctx.fillRect(0, 0, size, size)
  for (let j = 0; j <= 6; j++) {
    for (let i = 0; i <= 6; i++) {
      for (let k = 0; k < 2; k++) {
        const x = i * 80, y = j * 80
        ctx.fillStyle = colors[(i * 5 + j * 3 + k * 7 + i * j) % colors.length]
        ctx.beginPath()
        ctx.moveTo(x, y + (j % 2) * 80)
        ctx.lineTo(x + 80, y + (1 - j % 2) * 80)
        ctx.lineTo(x + 80 * k, y + (k === j % 2 ? 80 : 0))
        ctx.fill()
      }
    }
  }
})

export function artwork(colors) {
  return paint((ctx, size) => {
    const gradient = ctx.createLinearGradient(0, 0, 128, size)
    colors.forEach((color, i) => gradient.addColorStop(i / (colors.length - 1), color))
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, size, size)
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = '#ffffff19'
      ctx.beginPath()
      ctx.moveTo(0, 120 + 64 * i)
      ctx.bezierCurveTo(250, 160 + 64 * i, 360, 50 + 60 * i, size, 40 + 50 * i)
      ctx.lineTo(size, 0)
      ctx.lineTo(0, 0)
      ctx.fill()
    }
  })
}

export const view = paint((ctx, size) => {
  const sky = ctx.createLinearGradient(0, 0, 0, 350)
  sky.addColorStop(0, '#80cafa')
  sky.addColorStop(1, '#fffbee')
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, size, size)
  for (const [x, y, r] of [[60, 90, 52], [110, 88, 30], [400, 170, 50], [355, 180, 35]]) {
    ctx.fillStyle = '#ffffffab'
    ctx.beginPath()
    ctx.ellipse(x, y, r, r / 2, 0, 0, 2 * Math.PI)
    ctx.fill()
  }
  for (let i = 0; i < 6; i++) {
    const x = i * 110 - 50, y = 375 - (i * 37) % 90
    ctx.fillStyle = i % 2 ? '#ffedcf' : '#f5ceaa'
    ctx.fillRect(x, y, 110, 220)
    ctx.fillStyle = '#df8262'
    ctx.fillRect(x + 72, y - 55, 12, 47)
    ctx.beginPath()
    ctx.moveTo(x - 6, y)
    ctx.lineTo(x + 55, y - 65)
    ctx.lineTo(x + 116, y)
    ctx.fill()
    ctx.fillStyle = '#8198a3'
    for (let j = 0; j < 6; j++) ctx.fillRect(x + 13 + j % 3 * 34, y + 14 + Math.floor(j / 3) * 55, 15, 32)
  }
})
