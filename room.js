import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { artwork, parquet, rugPattern, shadow, view } from './textures.js'

const oak = 0xd9a571, birch = 0xf1cd98, white = 0xfffaf1, ink = 0x303441
const brass = 0xc78d4a, blue = 0x3269ae, gold = 0xffb624, red = 0xdf4054
const materials = new Map()

function group(parent, id, x, y, z, yaw = 0) {
  const g = new T.Group()
  g.position.set(x, y, z)
  g.rotation.y = yaw
  g.name = id
  parent.add(g)
  return g
}

function mesh(parent, geometry, color, x, y, z) {
  if (!color.isMaterial && !materials.has(color)) {
    materials.set(color, new T.MeshStandardMaterial({ color, roughness: 0.83 }))
  }
  const m = new T.Mesh(geometry, color.isMaterial ? color : materials.get(color))
  m.position.set(x, y, z)
  m.castShadow = m.receiveShadow = !m.material.isMeshBasicMaterial
  parent.add(m)
  return m
}

function box(g, c, x, y, z, w, h, d, r = 0) {
  const shape = r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d)
  return mesh(g, shape, c, x, y, z)
}

function cyl(g, c, x, y, z, r, h, bottom = r) {
  return mesh(g, new T.CylinderGeometry(r, bottom, h, 32), c, x, y, z)
}

function oval(g, c, x, y, z, w, h, d) {
  const m = mesh(g, new T.SphereGeometry(1, 24, 16), c, x, y, z)
  m.scale.set(w, h, d)
  return m
}

function shade(g, x, y, z, w, d, opacity = 0.58) {
  const mat = new T.MeshBasicMaterial({ map: shadow, transparent: true, depthWrite: false, opacity })
  const m = mesh(g, new T.PlaneGeometry(w, d), mat, x, y, z)
  m.rotation.x = -Math.PI / 2
  m.raycast = () => {}
  m.userData.shadow = true
}

function panel(g, map, x, y, z, w, h) {
  const mat = new T.MeshBasicMaterial({ map })
  return mesh(g, new T.PlaneGeometry(w, h), mat, x, y, z)
}

export function shell(root, floorTint = 0xffffff) {
  const floor = group(root, 'floor', 0, 0, 0)
  box(floor, 0xb0774e, 0, -0.14, 0, 5.86, 0.23, 5.86, 0.065)
  box(floor, birch, 0, -0.055, 0, 5.86, 0.095, 5.86, 0.032)
  const boards = panel(floor, parquet, 0, 0, 0, 5.82, 5.82)
  boards.material = new T.MeshStandardMaterial({ map: parquet, color: floorTint })
  boards.receiveShadow = true
  boards.rotation.x = -Math.PI / 2
  shade(root, 0, -0.265, 0, 10, 9, 0.38)
  for (const x of [-1.55, 1.55]) {
    for (const z of [-1.55, 1.55]) shade(root, x, -0.26, z, 4.95, 4.95, 0.39)
  }

  // Only the two walls facing the camera are shown, like a cutaway model.
  const walls = []
  for (let i = 0; i < 4; i++) {
    const yaw = i * Math.PI / 2
    const wall = group(root, 'wall', -2.8 * Math.sin(yaw), 0, -2.8 * Math.cos(yaw), yaw)
    walls.push(wall)
    box(wall, i % 2 ? 0xfff8e9 : 0xf3f1e7, 0, 1.47, -0.065, i % 2 ? 5.6 : 5.86, 2.94, 0.13)
    box(wall, white, 0, 0.066, 0.018, 5.6, 0.13, 0.036, 0.009)
    box(wall, 0xf7e8d5, 0, 2.94, -0.067, i % 2 ? 5.6 : 5.86, 0.035, 0.14, 0.012)
  }
  return walls
}

function architecture(root) {
  const walls = shell(root)
  const [back, left, front] = walls
  for (const s of [-1, 1]) {
    const eave = new T.Shape()
    eave.moveTo(0.82, 0)
    eave.lineTo(0.82, 1.02)
    eave.lineTo(0, 1.02)
    const slope = mesh(back, new T.ExtrudeGeometry(eave, { depth: 0.74, bevelEnabled: false }),
      0xf3eee3, s * 1.97, 1.9, 0)
    slope.scale.x = s
  }
  const window = group(back, 'window', 0, 1.77, 0.06)
  box(window, white, 0, 0, 0, 2.42, 1.65, 0.12, 0.03)
  panel(window, view, 0, 0, 0.065, 2.26, 1.49)
  box(window, white, 0, 0, 0.09, 0.085, 1.51, 0.06)
  box(window, white, 0, 0.38, 0.09, 2.28, 0.05, 0.05)
  box(window, white, 0, -0.84, 0.08, 2.65, 0.08, 0.3, 0.018)
  const radiator = group(back, 'radiator', 0, 0.46, 0.1)
  box(radiator, 0xd9d5cb, 0, 0, 0, 1.86, 0.62, 0.1, 0.025)
  for (let i = -10; i <= 10; i++) box(radiator, white, i * 0.087, 0, 0.06, 0.067, 0.61, 0.08, 0.025)
  cyl(back, oak, 0, 2.74, 0.24, 0.032, 3.36).rotation.z = Math.PI / 2
  for (const s of [-1, 1]) {
    oval(back, brass, s * 1.68, 2.74, 0.24, 0.065, 0.065, 0.065)
    const curtain = group(back, 'curtain', 1.31 * s, 0, 0.25)
    for (let i = -2; i <= 2; i++) {
      const fold = cyl(curtain, i % 2 ? 0xb1aba8 : 0xd3cecb, i * 0.102, 1.46, i % 2 * 0.04, 0.069, 2.5, 0.098)
      fold.rotation.z = i * 0.024
      mesh(curtain, new T.TorusGeometry(0.05, 0.012, 8, 16), brass, i * 0.074, 2.73, 0).rotation.y = Math.PI / 2
    }
  }

  const door = group(front, 'door', 0.2, 1.14, 0.07)
  box(door, 0xd7cabb, 0, 0, 0, 1.32, 2.28, 0.09, 0.035)
  box(door, white, 0, -0.03, 0.04, 1.2, 2.22, 0.075, 0.015)
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) box(door, 0xacc8ca, s * 0.234, -0.1 + 0.4 * i, 0.08, 0.433, 0.37, 0.02)
  }
  box(door, 0xe7e4d9, 0, -0.7, 0.08, 0.93, 0.58, 0.04, 0.02)
  box(door, brass, -0.48, -0.14, 0.15, 0.19, 0.04, 0.055, 0.02)
  const art = [
    [-0.7, 1.95, 0.69, 0.79, ['#ffd440', '#ff8c15', '#e53622']],
    [-0.02, 2.22, 0.46, 0.55, ['#25193f', '#b14487', '#006872', '#a1c746']],
    [-0.02, 1.59, 0.46, 0.55, ['#006879', '#6ccac2', '#bad444']],
    [0.65, 1.95, 0.66, 0.73, ['#d53570', '#ff978e']],
  ]
  for (const [x, y, w, h, colors] of art) {
    const picture = group(left, 'picture', x - 0.36, y, 0.046)
    box(picture, oak, 0, 0, 0, w + 0.035, h + 0.035, 0.07, 0.01)
    panel(picture, artwork(colors), 0, 0, 0.036, w, h)
  }
  return walls
}

function lounge(root) {
  const sofa = group(root, 'sofa', -2.18, 0, 0.34, Math.PI / 2)
  shade(root, -2.09, 0.006, 0.34, 1.92, 4.26)
  box(sofa, 0x214979, 0, 0.225, 0, 3.02, 0.35, 1.03, 0.085)
  for (const i of [-1, 0, 1]) {
    box(sofa, blue, i * 0.86, 0.47, 0.12, 0.856, 0.24, 0.88, 0.1)
    box(sofa, 0x336eb4, i * 0.86, 0.805, -0.36, 0.865, 0.84, 0.34, 0.13).rotation.x = -0.14
  }
  for (const s of [-1, 1]) {
    box(sofa, blue, s * 1.413, 0.53, 0, 0.27, 0.54, 1.11, 0.11)
    const cushion = group(sofa, 'cushion', s * 0.964, 0.83, 0.05, -s * 0.4)
    box(cushion, s > 0 ? gold : 0xffedcc, 0, 0, 0, 0.56, 0.53, 0.25, 0.115).rotation.set(-0.28, 0, -s * 0.21)
  }
  const chest = group(root, 'chest', -2.36, 0, 2.32, Math.PI / 2)
  shade(root, -2.36, 0.006, 2.32, 1.2, 1.4)
  box(chest, 0x97623e, 0, 0.305, 0, 0.81, 0.56, 0.61)
  for (let i = -6; i <= 6; i++) box(chest, birch, i * 0.062, 0.3, 0.315, 0.032, 0.55, 0.024)
  for (let i = 0; i < 9; i++) box(chest, oak, 0, 0.047 + 0.06 * i, 0.33, 0.83, 0.033, 0.021)
  box(chest, birch, 0, 0.61, 0, 0.87, 0.085, 0.71, 0.028)
  box(chest, brass, 0, 0.555, 0.36, 0.105, 0.13, 0.03, 0.012)

  for (const s of [-1, 1]) {
    const armchair = group(root, 'armchair', 0.68 * s, 0, -1.63, -s * 0.16)
    shade(root, s * 0.68, 0.01, -1.63, 1.58, 1.55)
    for (const side of [-1, 1]) {
      for (const z of [-0.35, 0.33]) {
        box(armchair, oak, side * 0.487, 0.35, z, 0.086, 0.73, 0.086, 0.022).rotation.x = -z * 0.48
      }
      box(armchair, birch, side * 0.487, 0.728, 0, 0.126, 0.085, 0.95, 0.035)
    }
    box(armchair, oak, 0, 0.346, 0, 0.99, 0.1, 0.9, 0.03)
    box(armchair, 0xe6d7be, 0, 0.477, 0.03, 0.89, 0.19, 0.9, 0.073)
    box(armchair, 0xece0cc, 0, 0.954, -0.378, 0.891, 1.07, 0.208, 0.085).rotation.x = -0.195
    for (let i = 0; i < 5; i++) {
      box(armchair, 0xe2d5c3, 0, 0.94 + i * 0.097, -0.27 - i * 0.019, 0.78, 0.013, 0.013)
    }
    const cushion = group(armchair, 'cushion', 0, 0.785, -0.034)
    oval(cushion, s > 0 ? red : gold, 0, 0, 0, s > 0 ? 0.28 : 0.36, 0.248, 0.158).rotation.x = -0.2
  }
  const rug = group(root, 'rug', -0.14, 0.025, 0.695)
  cyl(rug, 0x314057, 0, 0, 0, 1.587, 0.036, 1.6)
  const pattern = mesh(rug, new T.CircleGeometry(1.565, 96),
    new T.MeshStandardMaterial({ map: rugPattern }), 0, 0.02, 0)
  pattern.rotation.x = -Math.PI / 2
  const table = group(root, 'table', -0.546, 0.046, 0.745, Math.PI / 2)
  shade(root, -0.546, 0.048, 0.745, 1.58, 2.45)
  box(table, 0xf9dbab, 0, 0.562, 0, 1.49, 0.11, 0.83, 0.041)
  for (const x of [-0.63, 0.63]) {
    for (const z of [-0.31, 0.31]) box(table, birch, x, 0.273, z, 0.108, 0.55, 0.108, 0.015)
  }
  for (let i = 0; i < 2; i++) {
    const book = group(table, 'book', 0.401, 0.621 + 0.085 * i, -0.054, i * 0.22)
    box(book, i ? 0x266f73 : red, 0, 0.04, 0, 0.32, 0.08, 0.423, 0.008)
    box(book, white, 0.015, 0.04, 0, 0.305, 0.055, 0.424)
    box(book, birch, 0, 0.081, -0.083, 0.162, 0.002, 0.06)
  }
  const glass = group(table, 'glass', -0.435, 0.62, 0.088)
  cyl(glass, new T.MeshStandardMaterial({ color: 0x91d4d1, transparent: true, opacity: 0.68 }), 0, 0.135, 0, 0.094, 0.27, 0.077)
  mesh(glass, new T.TorusGeometry(0.09, 0.009, 8, 28), white, 0, 0.27, 0).rotation.x = Math.PI / 2
}

function plant(parent, x, y, z, scale) {
  const pot = group(parent, 'plant', x, y, z)
  pot.scale.setScalar(scale)
  cyl(pot, 0xe89362, 0, 0.132, 0, 0.185, 0.26, 0.135)
  cyl(pot, 0xffb37d, 0, 0.26, 0, 0.2, 0.055)
  cyl(pot, 0x65462d, 0, 0.29, 0, 0.167, 0.01)
  for (let i = 0; i < 11; i++) {
    const stem = group(pot, '', 0, 0.28, 0, i * 2.4)
    const height = 0.21 + i * 0.018
    const leaf = oval(stem, [0x337453, 0x87ab51, 0x4d9464][i % 3], 0.13, height * 0.75, 0, 0.074, height, 0.037)
    leaf.rotation.z = -1.05 + i * 0.085
  }
}

function storage(parent, x, z, width, yaw) {
  const unit = group(parent, 'shelf', x, 0, z, yaw)
  const count = Math.round(width / 0.58)
  const cell = width / count
  const colors = [ink, 0x477579, red, 0xd2b88d, blue, gold, 0x9d5355]
  shade(parent, x, 0.008, z, 1.28, width * 1.6)
  for (const y of [0.05, 0.55, 1.05]) box(unit, birch, 0, y, 0, width, 0.07, 0.55, 0.014)
  for (let i = 0; i <= count; i++) {
    const offset = cell * i - width / 2
    box(unit, oak, offset, 0.52, 0, 0.052, 1.026, 0.53)
    if (i === count) break
    const y = i % 2 ? 0.8 : 0.3
    box(unit, white, offset + cell / 2, y, 0, cell - 0.06, 0.42, 0.535, 0.013)
    for (const s of [-1, 1]) {
      oval(unit, brass, offset + cell * 0.78, y, s * 0.286, 0.031, 0.031, 0.026)
    }
    for (let j = 0; j < 6; j++) {
      const height = 0.295 + ((j * 3 + i) % 5) * 0.029
      const book = group(unit, 'book', offset + 0.075 + 0.069 * j, (i % 2 ? 0.086 : 0.586) + height / 2, 0)
      box(book, colors[(j + 2 * i) % colors.length], 0, 0, 0, 0.065, height, 0.432, 0.009)
      box(book, birch, 0, height * 0.24, 0, 0.054, 0.019, 0.438)
    }
  }
}

function decorations(root, back) {
  storage(root, -2.415, -1.879, 1.17, Math.PI / 2)
  storage(root, 2.403, -0.893, 2.23, -Math.PI / 2)
  plant(back, -0.81, 0.976, 0.21, 0.51)
  plant(back, 0.84, 0.976, 0.21, 0.39)
  const globe = group(root, 'globe', -2.4, 1.09, -1.88)
  cyl(globe, brass, 0, 0.036, 0, 0.18, 0.072, 0.21)
  cyl(globe, brass, 0, 0.11, 0, 0.03, 0.15)
  const earth = group(globe, '', 0, 0.48, 0, 0.615)
  earth.rotation.z = -0.34
  mesh(earth, new T.TorusGeometry(0.364, 0.019, 8, 48), brass, 0, 0, 0)
  oval(earth, 0x78b4be, 0, 0, 0, 0.32, 0.32, 0.32)
  for (const [x, y, w, h] of [[-0.15, 0.11, 0.12, 0.08], [-0.09, -0.088, 0.062, 0.118],
    [0.09, 0.12, 0.13, 0.072], [0.066, -0.002, 0.08, 0.1], [0.216, -0.104, 0.041, 0.05]]) {
    const land = oval(earth, 0xe0be79, x, y, Math.sqrt(0.092 - x * x - y * y), w, h, 0.029)
    land.lookAt(earth.getWorldPosition(new T.Vector3()))
  }
  const lamp = group(root, 'lamp', 1.912, 0, -2.372)
  cyl(lamp, oak, 0, 0.052, 0, 0.25, 0.104)
  box(lamp, new T.MeshStandardMaterial({ color: 0xffebbb, emissive: 0xffce77, emissiveIntensity: 0.36 }),
    0, 0.952, 0, 0.491, 1.74, 0.491, 0.063)
  for (let i = 1; i <= 5; i++) box(lamp, birch, 0, i * 0.33, 0, 0.495, 0.014, 0.495, 0.007)

  const vase = group(root, 'vase', 2.386, 1.086, -1.265)
  const profile = [[0, 0], [0.112, 0], [0.15, 0.071], [0.14, 0.15], [0.065, 0.28],
    [0.064, 0.375], [0.092, 0.424]].map(([r, y]) => new T.Vector2(r, y))
  mesh(vase, new T.LatheGeometry(profile, 32), 0x57a9a7, 0, 0, 0)
  for (let i = -1; i <= 1; i++) {
    const flower = group(vase, 'flower', 0, 0.36, 0)
    flower.rotation.x = i * 0.409
    const height = i === 0 ? 0.66 : 0.486
    cyl(flower, 0x548257, 0, height / 2, 0, 0.012, height)
    oval(flower, 0x548257, -0.05, 0.16, 0, 0.038, 0.107, 0.024).rotation.z = 0.56
    for (let k = 0; k < 8; k++) {
      const a = k * Math.PI / 4
      oval(flower, [0xfff4ea, 0xba6dce, 0xee567f][i + 1], Math.sin(a) * 0.08, height,
        Math.cos(a) * 0.08, 0.061, 0.074, 0.064)
    }
    oval(flower, gold, 0, height + 0.038, 0, 0.07, 0.063, 0.07)
  }
  plant(root, 2.38, 1.09, -0.185, 0.69)
}

function office(root) {
  const desk = group(root, 'desk', 2.22, 0, 1.525, -Math.PI / 2)
  shade(root, 2.14, 0.006, 1.52, 1.8, 3.1, 0.39)
  box(desk, white, 0, 0.874, 0, 2.116, 0.088, 1.017, 0.029)
  for (const s of [-1, 1]) {
    box(desk, white, s * 0.893, 0.45, 0, 0.104, 0.807, 0.192, 0.018)
    box(desk, white, s * 0.893, 0.049, 0, 0.141, 0.093, 0.926, 0.027)
  }
  plant(desk, -0.809, 0.92, -0.226, 0.669)
  const monitor = group(desk, 'monitor', 0.026, 0.92, -0.32)
  box(monitor, ink, 0, 0.018, 0, 0.39, 0.036, 0.25, 0.015)
  box(monitor, ink, 0, 0.183, 0, 0.13, 0.345, 0.071)
  box(monitor, ink, 0, 0.586, 0, 1.05, 0.65, 0.076, 0.031)
  panel(monitor, artwork(['#123764', '#5c8cb4', '#fda779']), 0, 0.59, 0.04, 0.989, 0.584)
  const laptop = group(desk, 'laptop', -0.14, 0.92, 0.239)
  box(laptop, 0xaab0b3, 0, 0.024, 0, 0.65, 0.048, 0.442, 0.018)
  box(laptop, ink, 0, 0.049, -0.041, 0.571, 0.01, 0.232)
  box(laptop, 0x818593, 0, 0.049, 0.149, 0.2, 0.01, 0.104)
  const screen = group(laptop, '', 0, 0.251, -0.254)
  screen.rotation.x = -0.208
  box(screen, ink, 0, 0, 0, 0.65, 0.432, 0.034, 0.016)
  panel(screen, artwork(['#63adbb', '#215473']), 0, 0, 0.019, 0.602, 0.377)
  const mouse = group(desk, 'mouse', 0.423, 0.92, 0.23)
  box(mouse, 0xc78375, 0, 0.007, 0, 0.342, 0.014, 0.39)
  oval(mouse, ink, 0, 0.05, 0, 0.074, 0.058, 0.122)
  const cup = group(desk, 'cup', 0.81, 0.92, -0.082)
  cyl(cup, 0x31588a, 0, 0.117, 0, 0.109, 0.234, 0.09)
  cyl(cup, 0x513024, 0, 0.235, 0, 0.095, 0.004)
  mesh(cup, new T.TorusGeometry(0.064, 0.019, 9, 16), 0x31588a, 0.114, 0.122, 0)

  const chair = group(root, 'chair', 1.321, 0, 1.532, 1.035)
  shade(root, 1.321, 0.052, 1.532, 1.442, 1.44)
  cyl(chair, ink, 0, 0.332, 0, 0.069, 0.566)
  for (let i = 0; i < 5; i++) {
    const spoke = group(chair, '', 0, 0, 0, i * Math.PI * 0.4)
    box(spoke, ink, 0, 0.19, 0.233, 0.067, 0.064, 0.447, 0.021).rotation.x = 0.209
    cyl(spoke, 0x202431, 0, 0.098, 0.444, 0.074, 0.086).rotation.z = Math.PI / 2
  }
  box(chair, ink, 0, 0.613, 0, 0.752, 0.17, 0.723, 0.082)
  box(chair, 0x222633, 0, 1.069, -0.325, 0.663, 0.878, 0.142, 0.069).rotation.x = -0.134
  box(chair, ink, 0, 1.581, -0.379, 0.466, 0.206, 0.15, 0.059)
  for (const s of [-1, 1]) {
    box(chair, ink, 0.367 * s, 0.744, 0, 0.047, 0.379, 0.059)
    box(chair, ink, 0.367 * s, 0.947, 0, 0.093, 0.063, 0.482, 0.026)
  }
}

export { group, mesh, box, cyl, oval, shade, panel, plant }

export function model(root, walls, highlights, orient) {
  const objects = new Map()
  root.traverse(obj => {
    if (obj.name && !objects.has(obj.name)) objects.set(obj.name, obj)
  })
  return { root, walls, objects, highlights, orient }
}

export function buildRoom() {
  const root = new T.Group()
  const walls = architecture(root)
  lounge(root)
  decorations(root, walls[0])
  office(root)
  const highlights = ['sofa', 'picture', 'window', 'armchair', 'table', 'vase', 'chair', 'desk', 'door']
  return model(root, walls, highlights, (controls, key) => {
    if (key === 'door') controls.rotateLeft(Math.PI)
    if (['monitor', 'laptop', 'mouse', 'cup', 'desk', 'shelf', 'vase', 'flower', 'lamp'].includes(key)) {
      controls.rotateLeft(Math.PI / 3)
    }
    if (key === 'radiator') controls.rotateUp(0.59)
  })
}
