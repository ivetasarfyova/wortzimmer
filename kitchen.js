import * as T from 'three'
import { box, cyl, group, mesh, model, oval, panel, shell } from './room.js'
import { paint, view } from './textures.js'

const cream = 0xf3ead5, wood = 0xa36b3c, dark = 0x68472e, white = 0xfffcf3
const steel = 0xaeb4b1, blue = 0x48677f, mustard = 0xc3a453

function patterns() {
  const tiles = paint((ctx, size) => {
    ctx.fillStyle = '#e6d8bc'
    ctx.fillRect(0, 0, size, size)
    ctx.strokeStyle = '#bfae90'
    ctx.lineWidth = 3
    for (let n = 0; n <= size; n += 64) {
      ctx.beginPath()
      ctx.moveTo(n, 0); ctx.lineTo(n, size)
      ctx.moveTo(0, n); ctx.lineTo(size, n)
      ctx.stroke()
    }
  })
  const cloth = paint((ctx, size) => {
    ctx.fillStyle = '#f5ead1'
    ctx.fillRect(0, 0, size, size)
    for (let x = 0; x < size; x += 64) {
      for (let y = 0; y < size; y += 64) {
        ctx.strokeStyle = '#b48166'
        ctx.lineWidth = 2
        ctx.strokeRect(x + 5, y + 5, 54, 54)
        ctx.fillStyle = '#bf6d65'
        for (let i = 0; i < 4; i++) {
          ctx.beginPath()
          ctx.ellipse(x + 32 + Math.cos(i * Math.PI / 2) * 7, y + 32 + Math.sin(i * Math.PI / 2) * 7, 5, 8, i * Math.PI / 2, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.fillStyle = '#829474'
        ctx.fillRect(x + 30, y + 29, 4, 6)
      }
    }
  })
  const checks = paint((ctx, size) => {
    ctx.fillStyle = '#c9aa61'
    ctx.fillRect(0, 0, size, size)
    ctx.strokeStyle = '#796d4d'
    ctx.lineWidth = 5
    for (let n = 0; n < size; n += 48) {
      ctx.beginPath()
      ctx.moveTo(n, 0); ctx.lineTo(n, size)
      ctx.moveTo(0, n); ctx.lineTo(size, n)
      ctx.stroke()
    }
  })
  return { tiles, cloth, checks }
}

function kitchenUnits(back, tiles) {
  const backsplash = panel(back, tiles, 0, 1.37, 0.012, 5.48, 0.91)
  backsplash.material = new T.MeshStandardMaterial({ map: tiles })
  const units = group(back, 'kitchenCabinet', 0, 0, 0)
  box(units, cream, 0, 0.43, 0.36, 5.45, 0.86, 0.72)
  box(units, wood, 0, 0.07, 0.73, 5.45, 0.1, 0.04)
  for (let i = 0; i < 7; i++) {
    const x = -2.31 + i * 0.77
    box(units, wood, x, 0.46, 0.733, 0.73, 0.67, 0.025)
    box(units, cream, x, 0.46, 0.75, 0.66, 0.6, 0.02)
    box(units, dark, x + 0.23, 0.61, 0.775, 0.18, 0.025, 0.025, 0.008)
  }
  box(units, wood, 0, 2.67, 0.28, 5.48, 0.08, 0.56)
  for (let i = 0; i < 6; i++) {
    const x = -2.27 + i * 0.91
    box(units, wood, x, 2.14, 0.27, 0.89, 1.02, 0.53)
    box(units, cream, x, 2.14, 0.55, 0.82, 0.94, 0.035)
    if (i === 1 || i === 4) {
      box(units, 0xb9c6c1, x, 2.2, 0.574, 0.63, 0.66, 0.012)
      box(units, cream, x, 2.2, 0.584, 0.025, 0.66, 0.014)
    }
    box(units, dark, x + 0.31, 2.02, 0.585, 0.025, 0.17, 0.025, 0.008)
  }
  units.userData.pin = [-1.85, 2.35, 0.6]
  for (const x of [-2.25, -1.65, 1.35, 2.15]) {
    const plate = group(back, 'plate', x, 2.78, 0.31)
    cyl(plate, white, 0, 0, 0, 0.14, 0.035).rotation.x = Math.PI / 2
    mesh(plate, new T.TorusGeometry(0.095, 0.008, 8, 24), 0x9c7658, 0, 0, 0.021)
  }

  const countertop = group(back, 'countertop', 0, 0.88, 0.37)
  box(countertop, 0x898c88, 0, 0, 0, 5.5, 0.09, 0.78, 0.018)
  countertop.userData.pin = [-1.6, 0.07, 0.25]
  const sink = group(back, 'sink', -0.75, 0.94, 0.43)
  box(sink, steel, 0, 0, 0, 0.94, 0.035, 0.57, 0.03)
  box(sink, 0x727d7b, 0, 0.02, 0, 0.73, 0.015, 0.4, 0.05)
  const faucet = group(back, 'faucet', -0.75, 0.97, 0.15)
  cyl(faucet, steel, 0, 0.13, 0, 0.035, 0.26)
  mesh(faucet, new T.TorusGeometry(0.11, 0.025, 8, 24, Math.PI), steel, 0, 0.26, 0.11).rotation.y = Math.PI / 2

  const stove = group(back, 'stove', 1.1, 0.95, 0.4)
  box(stove, white, 0, 0, 0, 0.78, 0.055, 0.65)
  for (const x of [-0.2, 0.2]) for (const z of [-0.16, 0.16]) cyl(stove, 0x383c3b, x, 0.035, z, 0.12, 0.012)
  const oven = group(back, 'oven', 1.1, 0.47, 0.75)
  box(oven, white, 0, 0, 0, 0.77, 0.8, 0.05)
  box(oven, 0x343b3c, 0, -0.07, 0.035, 0.6, 0.43, 0.025, 0.02)
  box(oven, steel, 0, 0.23, 0.055, 0.58, 0.035, 0.03)
  for (const x of [-0.25, -0.08, 0.08, 0.25]) cyl(oven, dark, x, 0.32, 0.04, 0.025, 0.02).rotation.x = Math.PI / 2

  const microwave = group(back, 'microwave', 2.05, 0.96, 0.39)
  box(microwave, white, 0, 0.23, 0, 0.76, 0.46, 0.49, 0.03)
  box(microwave, 0x3c4748, -0.08, 0.24, 0.25, 0.5, 0.3, 0.02)
  for (const y of [0.17, 0.28, 0.37]) cyl(microwave, steel, 0.28, y, 0.26, 0.025, 0.02).rotation.x = Math.PI / 2
}

function windowWall(wall) {
  const window = group(wall, 'window', -0.25, 1.76, 0.06)
  box(window, white, 0, 0, 0, 2.25, 1.48, 0.1)
  panel(window, view, 0, 0, 0.055, 2.1, 1.34)
  box(window, white, 0, 0, 0.07, 0.07, 1.4, 0.04)
  box(window, white, 0, -0.76, 0.1, 2.4, 0.07, 0.24)
  const curtain = group(wall, 'curtain', -0.25, 1.77, 0.2)
  const lace = new T.MeshStandardMaterial({ color: white, transparent: true, opacity: 0.68, side: T.DoubleSide })
  for (const s of [-1, 1]) {
    box(curtain, lace, s * 0.77, 0, 0, 0.57, 1.35, 0.025)
    for (let y = -0.5; y <= 0.5; y += 0.2) box(curtain, white, s * 0.77, y, 0.02, 0.56, 0.012, 0.01)
  }
  box(curtain, white, 0, 0.57, 0.02, 2.1, 0.2, 0.02)
  curtain.userData.pin = [0.77, 0.25, 0.04]
  const radiator = group(wall, 'radiator', -0.25, 0.44, 0.12)
  box(radiator, 0xdedbd0, 0, 0, 0, 1.75, 0.6, 0.15, 0.02)
  for (let i = -8; i <= 8; i++) box(radiator, white, i * 0.095, 0, 0.08, 0.065, 0.57, 0.06, 0.02)
}

function dining(root, clothTexture, checks) {
  const table = group(root, 'table', 0.35, 0, 0.8)
  box(table, wood, 0, 0.72, 0, 1.75, 0.1, 1.22, 0.025)
  for (const x of [-0.72, 0.72]) for (const z of [-0.45, 0.45]) box(table, wood, x, 0.36, z, 0.1, 0.72, 0.1)
  table.userData.pin = [-0.78, 0.69, 0.52]
  const cloth = group(table, 'cloth', 0, 0.78, 0)
  box(cloth, new T.MeshStandardMaterial({ map: clothTexture }), 0, 0, 0, 1.81, 0.03, 1.28)
  box(cloth, cream, 0, -0.09, 0.63, 1.8, 0.18, 0.025)
  cloth.userData.pin = [0, 0.04, 0.48]
  for (const x of [-0.4, 1.1]) {
    const chair = group(root, 'chair', x, 0, 1.95)
    for (const sx of [-1, 1]) for (const z of [-0.29, 0.29]) box(chair, wood, sx * 0.3, 0.27, z, 0.07, 0.54, 0.07)
    box(chair, blue, 0, 0.51, 0, 0.69, 0.12, 0.68, 0.04)
    box(chair, wood, 0, 0.95, 0.31, 0.7, 0.85, 0.09)
    box(chair, blue, 0, 1.02, 0.25, 0.52, 0.52, 0.08, 0.03)
  }
  const bench = group(root, 'bench', 2.2, 0, 0.42, -Math.PI / 2)
  box(bench, wood, 0, 0.24, 0, 2.05, 0.48, 0.65)
  const fabric = new T.MeshStandardMaterial({ map: checks, color: mustard })
  box(bench, fabric, 0, 0.52, 0, 2.05, 0.12, 0.72, 0.03)
  box(bench, fabric, 0, 0.95, -0.3, 2.05, 0.9, 0.18, 0.04)
  bench.userData.pin = [0.5, 0.85, 0.12]

  const bowl = group(table, 'bowl', -0.35, 0.8, -0.13)
  cyl(bowl, 0xe9e1d0, 0, 0.11, 0, 0.21, 0.22, 0.13)
  cyl(bowl, 0xcbbca3, 0, 0.225, 0, 0.17, 0.01)
  const board = group(table, 'board', 0.34, 0.8, -0.04)
  box(board, 0xc7975b, 0, 0.025, 0, 0.65, 0.05, 0.43, 0.04)
  const cake = group(table, 'cake', 0.34, 0.86, -0.04)
  box(cake, 0xb67a3f, 0, 0.08, 0, 0.48, 0.16, 0.3, 0.035)
  box(cake, 0xe5bd78, 0, 0.17, 0, 0.48, 0.04, 0.3, 0.02)
  for (const x of [-0.13, 0, 0.13]) oval(cake, 0x9b4838, x, 0.2, 0, 0.055, 0.02, 0.06)
  const cup = group(table, 'cup', -0.57, 0.8, 0.3)
  cyl(cup, white, 0, 0.09, 0, 0.075, 0.18, 0.065)
  mesh(cup, new T.TorusGeometry(0.045, 0.012, 8, 16), white, 0.08, 0.1, 0)
  const glass = group(table, 'glass', 0.62, 0.8, 0.33)
  cyl(glass, new T.MeshStandardMaterial({ color: 0xa8d2d3, transparent: true, opacity: 0.7 }), 0, 0.11, 0, 0.07, 0.22, 0.055)
}

export function buildKitchen() {
  const root = new T.Group()
  const { tiles, cloth, checks } = patterns()
  const walls = shell(root, 0xeadcc4)
  const floor = root.getObjectByName('floor')
  const surface = floor.children[floor.children.length - 1]
  surface.material = new T.MeshStandardMaterial({ map: tiles })
  kitchenUnits(walls[0], tiles)
  windowWall(walls[1])
  dining(root, cloth, checks)
  const refrigerator = group(root, 'refrigerator', -2.34, 0, 1.72)
  box(refrigerator, white, 0, 0.95, 0, 0.84, 1.9, 0.82, 0.06)
  box(refrigerator, 0xd0cec2, 0, 1.28, 0.42, 0.77, 0.025, 0.02)
  box(refrigerator, steel, 0.29, 0.91, 0.43, 0.035, 0.29, 0.035, 0.01)
  box(refrigerator, steel, 0.29, 1.53, 0.43, 0.035, 0.22, 0.035, 0.01)
  const tv = group(walls[1], 'tv', 1.72, 2.12, 0.2)
  box(tv, 0x36393a, 0, 0, 0, 0.7, 0.48, 0.16, 0.035)
  box(tv, 0x687d7a, 0, 0, 0.09, 0.59, 0.36, 0.02)
  const highlights = ['kitchenCabinet', 'sink', 'faucet', 'refrigerator', 'microwave', 'table', 'chair', 'bench', 'window']
  return model(root, walls, highlights, (controls, key) => {
    if (key === 'radiator') controls.rotateUp(0.3)
  })
}
