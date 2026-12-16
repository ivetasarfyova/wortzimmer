import * as T from 'three'
import { box, cyl, group, mesh, model, oval, panel, plant, shade, shell } from './room.js'
import { paint, view } from './textures.js'

const walnut = 0x8c502e, dark = 0x532e21, honey = 0xcb9052, brass = 0xe3b456
const cream = 0xfff4dc, olive = 0x7d863f, moss = 0x515d2d, black = 0x262630

function rosette(ctx, x, y, radius, color) {
  ctx.save()
  ctx.translate(x, y)
  ctx.fillStyle = color
  for (let i = 0; i < 8; i++) {
    ctx.rotate(Math.PI / 4)
    ctx.beginPath()
    ctx.ellipse(0, radius * 0.65, radius * 0.18, radius * 0.45, 0, 0, 2 * Math.PI)
    ctx.fill()
  }
  ctx.restore()
}

function damask(ctx) {
  ctx.fillStyle = '#a04235'
  ctx.fillRect(0, 0, 512, 512)
  ctx.strokeStyle = '#ebbc96'
  for (let x = 0; x <= 512; x += 32) {
    for (let y = 0; y <= 512; y += 64) {
      ctx.beginPath()
      ctx.moveTo(x, y - 32)
      for (const s of [1, -1]) {
        ctx.bezierCurveTo(x + 3 * s, y - 8 * s, x + 28 * s, y - 8 * s, x, y + 32 * s)
      }
      ctx.stroke()
      rosette(ctx, x, y, 7, '#ebbc96')
    }
  }
}

function carpet(ctx) {
  for (const [inset, color] of [[0, '#f6e2ba'], [5, '#482b26'], [12, '#d4a86c'],
    [17, '#49302b'], [49, '#f9deb0'], [60, '#643b2d'], [66, '#d8ad7d']]) {
    ctx.fillStyle = color
    ctx.fillRect(inset, inset, 512 - inset * 2, 512 - inset * 2)
  }
  for (let i = 0; i < 4; i++) {
    for (let x = 32; x < 480; x += 32) rosette(ctx, x, 33, 13, '#f2dcaf')
    ctx.translate(512, 0)
    ctx.rotate(Math.PI / 2)
  }
  for (let i = -3; i <= 3; i++) {
    for (let j = -3; j <= 3; j++) {
      rosette(ctx, 256 + 54 * i, 256 + 54 * j, 19, (i + j) % 2 ? '#874938' : '#664733')
      rosette(ctx, 256 + 54 * i, 256 + 54 * j, 10, '#f8e4c1')
    }
  }
  for (const [r, color] of [[92, '#f7deae'], [70, '#543b31'], [42, '#a25738'], [24, '#fbe6bd']]) {
    rosette(ctx, 256, 256, r, color)
  }
}

function lace(ctx) {
  ctx.fillStyle = '#fff9edab'
  ctx.fillRect(0, 0, 512, 512)
  ctx.strokeStyle = '#fffdf5'
  for (let x = 0; x <= 512; x += 64) {
    for (let y = 0; y <= 512; y += 64) {
      rosette(ctx, x, y, 24, '#ffffffae')
      ctx.beginPath()
      ctx.arc(x, y, 30, 0, 2 * Math.PI)
      ctx.stroke()
    }
  }
}

function windows(wall, center, fabric) {
  const window = group(wall, 'window', center, 1.76, 0.06)
  box(window, walnut, 0, 0, 0, 2.52, 1.62, 0.12, 0.02)
  panel(window, view, 0, 0, 0.063, 2.38, 1.48)
  box(window, walnut, 0, 0, 0.08, 0.08, 1.55, 0.04)
  box(window, cream, 0, -0.83, 0.08, 2.69, 0.06, 0.26)
  const curtain = group(wall, 'curtain', center, 1.77, 0.25)
  cyl(curtain, dark, 0, 0.95, 0, 0.025, 3.02).rotation.z = Math.PI / 2
  const sheer = new T.MeshStandardMaterial({ map: fabric, transparent: true, depthWrite: false, side: T.DoubleSide })
  for (const s of [-1, 1]) {
    oval(curtain, walnut, s * 1.53, 0.95, 0, 0.07, 0.05, 0.05)
    const folds = new T.PlaneGeometry(1.24, 1.76, 64, 8)
    const p = folds.attributes.position
    for (let i = 0; i < p.count; i++) {
      const wave = Math.cos(p.getX(i) * 40)
      p.setZ(i, 0.048 * wave)
      if (p.getY(i) < -0.8) p.setY(i, -0.88 + 0.03 * wave)
    }
    folds.computeVertexNormals()
    mesh(curtain, folds, sheer, 0.79 * s, 0, 0).castShadow = false
    for (let i = 0; i < 9; i++) {
      mesh(curtain, new T.TorusGeometry(0.052, 0.009, 6, 12), walnut, (0.18 + i * 0.15) * s, 0.93, 0)
    }
  }
  curtain.userData.pin = [1.13, 0.26, 0]
  const radiator = group(wall, 'radiator', center, 0.45, 0.12)
  box(radiator, cream, 0, 0, 0, 1.9, 0.62, 0.13, 0.03)
  for (let i = -11; i <= 11; i++) box(radiator, 0xf1e9d8, i * 0.08, 0, 0.07, 0.057, 0.56, 0.035, 0.01)
  cyl(radiator, cream, 1.08, 0.21, 0, 0.022, 0.29).rotation.z = Math.PI / 2
  cyl(radiator, cream, 1.22, -0.085, 0, 0.022, 0.63)
  oval(radiator, dark, 0.99, 0.21, 0.04, 0.048, 0.048, 0.048)
}

function balcony(wall) {
  const door = group(wall, 'door', -2.12, 1.16, 0.075)
  box(door, dark, 0, 0, 0, 0.96, 2.32, 0.14, 0.025)
  panel(door, view, 0, 0.33, 0.073, 0.74, 1.38)
  box(door, walnut, 0, -0.77, 0.073, 0.74, 0.57, 0.025)
  for (let i = 0; i < 16; i++) box(door, 0xe2cfa8, 0, -0.3 + i * 0.085, 0.079, 0.74, 0.014, 0.01)
  cyl(door, brass, 0.402, -0.06, 0.12, 0.022, 0.22)
  box(door, dark, 0, -1.1, 0.09, 1.05, 0.11, 0.28)
}

function riverside(ctx) {
  const sky = ctx.createLinearGradient(0, 0, 0, 290)
  sky.addColorStop(0, '#9fbab9')
  sky.addColorStop(1, '#ffedc7')
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, 512, 512)
  ctx.fillStyle = '#819486'
  ctx.beginPath()
  ctx.moveTo(0, 254)
  ctx.bezierCurveTo(110, 152, 200, 297, 361, 200)
  ctx.lineTo(512, 166)
  ctx.lineTo(512, 322)
  ctx.lineTo(0, 322)
  ctx.fill()
  ctx.fillStyle = '#c99f5c'
  ctx.fillRect(0, 283, 512, 229)
  ctx.fillStyle = '#929553'
  ctx.beginPath()
  ctx.moveTo(0, 300)
  ctx.lineTo(512, 348)
  ctx.lineTo(512, 512)
  ctx.lineTo(0, 512)
  ctx.fill()
  ctx.fillStyle = '#72b2b1'
  ctx.beginPath()
  ctx.moveTo(324, 288)
  ctx.bezierCurveTo(98, 333, 490, 347, 0, 447)
  ctx.lineTo(0, 512)
  ctx.lineTo(166, 512)
  ctx.bezierCurveTo(551, 365, 185, 339, 349, 288)
  ctx.fill()
  for (const [x, y, r] of [[44, 286, 42], [158, 289, 55], [404, 272, 55], [300, 283, 78]]) {
    ctx.fillStyle = '#694b32'
    ctx.fillRect(x - 6, y - r * 1.6, 12, r * 1.6)
    for (let i = 0; i < 22; i++) {
      ctx.fillStyle = ['#545e3e', '#77783e', '#a58b42', '#d3a849'][Math.floor(i / 6)]
      ctx.beginPath()
      ctx.arc(x + Math.sin(i * 8) * r * 0.56, y - r * (1.1 + i / 22 + Math.cos(i * 5) * 0.45), r * 0.434, 0, 2 * Math.PI)
      ctx.fill()
    }
  }
}

function sofaWall(wall) {
  const picture = group(wall, 'picture', -0.38, 2.14, 0.065)
  picture.userData.pin = [-0.48, 0.33, 0.076]
  box(picture, dark, 0, 0, 0, 1.16, 0.91, 0.095, 0.019)
  box(picture, brass, 0, 0, 0.045, 1.12, 0.87, 0.042, 0.014)
  box(picture, walnut, 0, 0, 0.066, 1.027, 0.777, 0.016)
  panel(picture, paint(riverside), 0, 0, 0.076, 0.99, 0.74)

  const clock = group(wall, 'clock', 0.79, 2.19, 0.093)
  clock.userData.pin = [0, -0.321, 0.09]
  box(clock, 0x643022, 0, 0, 0, 0.579, 0.9, 0.154, 0.021)
  cyl(clock, brass, 0, 0.128, 0.088, 0.24, 0.025).rotation.x = Math.PI / 2
  cyl(clock, cream, 0, 0.128, 0.103, 0.219, 0.011).rotation.x = Math.PI / 2
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6
    box(clock, dark, Math.sin(a) * 0.187, 0.128 + Math.cos(a) * 0.187, 0.111,
      0.012, i % 3 ? 0.025 : 0.046, 0.005).rotation.z = -a
  }
  for (const [length, angle] of [[0.108, -0.96], [0.159, Math.PI / 3]]) {
    box(clock, black, Math.sin(angle) * length / 2, 0.128 + Math.cos(angle) * length / 2,
      0.117, 0.017, length, 0.008).rotation.z = -angle
  }
  oval(clock, brass, 0, 0.128, 0.125, 0.02, 0.02, 0.012)
  box(clock, black, 0, -0.348, 0.08, 0.535, 0.17, 0.011)
  for (let i = 0; i < 5; i++) box(clock, brass, 0, -0.424 + i * 0.037, 0.091, 0.53, 0.012, 0.013)

  for (const y of [2.215, 1.782]) {
    const plate = group(wall, 'wallPlate', 1.4, y, 0.046)
    cyl(plate, 0x6c3826, 0, 0, 0, 0.152, 0.051).rotation.x = Math.PI / 2
    cyl(plate, 0x42442e, 0, 0, 0.027, 0.123, 0.01).rotation.x = Math.PI / 2
    mesh(plate, new T.TorusGeometry(0.131, 0.008, 6, 32), brass, 0, 0, 0.03)
    oval(plate, 0xb77444, 0, 0, 0.036, 0.057, 0.057, 0.013)
  }
  const lightSwitch = group(wall, 'switch', 1.622, 1.47, 0.028)
  box(lightSwitch, dark, 0, 0, 0, 0.149, 0.149, 0.043, 0.008)
  box(lightSwitch, cream, 0, 0, 0.023, 0.118, 0.118, 0.023, 0.005).rotation.x = 0.14

  const door = group(wall, 'door', 2.238, 1.16, 0.076)
  box(door, dark, 0, 0, 0, 0.98, 2.32, 0.14, 0.015)
  box(door, 0x37271f, 0, -0.023, 0.074, 0.867, 2.22, 0.012)
  const hinge = group(door, '', 0.432, -0.021, 0.102, 0.66)
  box(hinge, walnut, -0.426, 0, 0, 0.852, 2.21, 0.055, 0.011)
  box(hinge, 0x6e8987, -0.426, 0.253, 0.031, 0.639, 1.471, 0.015)
  box(hinge, brass, -0.702, -0.12, 0.078, 0.174, 0.036, 0.065, 0.012)
}

function chinaCabinet(wall) {
  const wallpaper = group(wall, 'wallpaper', 0, 1.5, 0.003)
  panel(wallpaper, paint(damask), 0, 0, 0, 5.59, 2.84)
  wallpaper.userData.pin = [1.68, 1.23, 0]
  const unit = group(wall, 'cabinet', 0.34, 0, 0.32)
  unit.userData.pin = [1.48, 1.52, 0.3]
  box(unit, dark, 0, 1.16, -0.23, 4.54, 2.32, 0.08)
  for (const y of [0.08, 0.73, 0.98, 2.32]) box(unit, walnut, 0, y, 0, 4.6, 0.065, 0.56)
  for (let i = 0; i <= 4; i++) box(unit, walnut, -2.24 + i * 1.12, 1.19, 0, 0.055, 2.29, 0.54)
  const glass = new T.MeshStandardMaterial({ color: 0x9ac5c7, transparent: true, opacity: 0.23, roughness: 0.1 })
  for (const x of [-0.56, -1.68, 0.56, 1.68]) {
    for (const y of [0.21, 0.41, 0.61]) {
      box(unit, walnut, x, y, 0.04, 1.055, 0.19, 0.51, 0.009)
      box(unit, brass, x, y, 0.312, 0.19, 0.022, 0.025)
    }
    if (Math.abs(x) > 1) {
      for (const s of [-1, 1]) {
        box(unit, 0xa16036, x + s * 0.265, 1.65, 0.05, 0.523, 1.27, 0.49, 0.008)
        oval(unit, brass, x + s * 0.05, 1.55, 0.32, 0.026, 0.026, 0.025)
      }
    } else {
      const display = group(unit, 'display', x, 1.65, 0)
      for (const y of [-0.62, -0.21, 0.2]) {
        box(display, walnut, 0, y, 0, 1.08, 0.034, 0.51)
        for (let j = -1; j <= 1; j++) {
          const color = y < 0 ? cream : 0x91b9bc
          cyl(display, color, j * 0.29, y + 0.134, 0.04, 0.087, 0.19, 0.056)
          cyl(display, 0x497390, j * 0.29, y + 0.211, 0.04, 0.089, 0.024)
          cyl(display, cream, j * 0.29, y + 0.027, 0.04, 0.11, 0.024)
        }
      }
      box(display, glass, 0, 0, 0.27, 1.06, 1.26, 0.018).castShadow = false
      box(display, brass, -0.47, 0.02, 0.304, 0.034, 0.15, 0.034)
    }
    const plate = group(unit, 'plate', x, 0.78, 0.09)
    plate.userData.pin = [0, 0.064, 0.18]
    for (let i = 0; i < 3; i++) {
      const y = i * 0.042
      cyl(plate, cream, 0, y, 0, 0.19, 0.042, 0.125)
      cyl(plate, 0x82afba, 0, y + 0.021, 0, 0.189, 0.009)
      cyl(plate, cream, 0, y + 0.026, 0, 0.166, 0.005)
    }
  }
  const colors = [0x492e27, 0x578581, 0xdaa34c, 0x814735, 0x466964]
  for (let i = 0; i < 11; i++) {
    const x = -2 + i * 0.4, h = 0.18 + (i * 7 % 5) * 0.054
    const color = colors[i % colors.length]
    oval(unit, color, x, 2.36 + h * 0.34, 0, 0.1, h * 0.36, 0.1)
    cyl(unit, color, x, 2.36 + h * 0.74, 0, 0.048, h * 0.5, 0.065)
    cyl(unit, brass, x, 2.36 + h, 0, 0.056, 0.019)
  }
}

function rugs(root) {
  const fabric = new T.MeshStandardMaterial({ map: paint(carpet) })
  for (const z of [1.25, -1.19]) {
    const rug = group(root, 'rug', 0.27, 0.024, z)
    box(rug, cream, 0, -0.012, 0, 3.76, 0.022, 2.26)
    const top = mesh(rug, new T.PlaneGeometry(3.68, 2.26), fabric, 0, 0, 0)
    top.rotation.x = -Math.PI / 2
    rug.userData.pin = [0.84, 0.02, 0.73]
    for (const s of [-1, 1]) {
      for (let j = 0; j < 41; j++) box(rug, cream, s * 1.89, -0.012, j * 0.054 - 1.08, 0.086, 0.012, 0.03)
    }
  }
}

function upholsteredSeat(root, id, x, z, yaw, count) {
  const seat = group(root, id, x, 0.03, z, yaw)
  const width = count * 0.84 + 0.24
  shade(root, x, 0.029, z, 1.83, width + 0.62)
  box(seat, moss, 0, 0.26, 0, width, 0.4, 0.96, 0.13)
  for (let i = 0; i < count; i++) {
    const offset = (i - (count - 1) / 2) * 0.84
    box(seat, olive, offset, 0.5, 0.09, 0.83, 0.23, 0.86, 0.095)
    box(seat, olive, offset, 0.84, -0.36, count === 1 ? width : 0.839, 1.11, 0.29, 0.14).rotation.x = -0.23
    for (let j = -1; j <= 1; j++) oval(seat, moss, offset + j * 0.21, 1.12, -0.273, 0.028, 0.028, 0.02)
  }
  for (const s of [-1, 1]) {
    const arm = (width / 2 - 0.06) * s
    box(seat, moss, arm, 0.47, 0.02, 0.205, 0.58, 0.87, 0.1)
    cyl(seat, olive, arm, 0.74, 0.045, 0.123, 0.92).rotation.x = Math.PI / 2
    oval(seat, olive, arm, 0.74, 0.507, 0.123, 0.123, 0.043)
    for (const side of [-1, 1]) cyl(seat, walnut, arm - 0.07 * s, 0.073, side * 0.34, 0.044, 0.14)
  }
  return seat
}

function seating(root) {
  for (const [x, z, yaw] of [[-0.53, 0.49, 1.69], [0.22, 1.87, 2.55]]) {
    const seat = upholsteredSeat(root, 'armchair', x, z, yaw, 1)
    seat.scale.setScalar(0.9)
    const cushion = group(seat, 'cushion', 0, 0.82, -0.02, 0.12)
    box(cushion, 0x9fa459, 0, 0, 0, 0.565, 0.46, 0.189, 0.084).rotation.x = -0.31
  }
  const sofa = upholsteredSeat(root, 'sofa', 2.17, 0.15, -Math.PI / 2, 3)
  sofa.userData.pin = [-0.19, 0.614, 0.17]
  const bolster = group(sofa, 'cushion', -0.93, 0.844, 0.029, 0.27)
  oval(bolster, moss, 0, 0, 0, 0.254, 0.25, 0.117)
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6
    oval(bolster, 0x999449, Math.sin(a) * 0.14, Math.cos(a) * 0.14, 0.049, 0.046, 0.114, 0.057).rotation.z = -a
  }
  oval(bolster, brass, 0, 0, 0.116, 0.037, 0.037, 0.023)
  const pillow = group(sofa, 'cushion', 0.94, 0.83, -0.012, -0.29)
  box(pillow, 0x939447, 0, 0, 0, 0.52, 0.45, 0.18, 0.075).rotation.x = -0.28
}

function coffeeTable(root) {
  const table = group(root, 'coffeeTable', 0.97, 0.03, 0.435, -Math.PI / 2)
  table.userData.pin = [0, 0.519, 0.37]
  shade(root, 0.97, 0.029, 0.435, 1.23, 2.06)
  box(table, walnut, 0, 0.525, 0, 1.53, 0.109, 0.76, 0.023)
  box(table, 0xc38358, 0, 0.582, 0, 1.45, 0.012, 0.68)
  for (const x of [-0.65, 0.65]) for (const z of [-0.27, 0.27]) box(table, walnut, x, 0.24, z, 0.074, 0.48, 0.074)
  const cup = group(table, 'cup', -0.499, 0.59, -0.02)
  cyl(cup, cream, 0, 0.015, 0, 0.18, 0.03, 0.14)
  cyl(cup, cream, 0, 0.12, 0, 0.119, 0.18, 0.069)
  cyl(cup, dark, 0, 0.212, 0, 0.102, 0.005)
  cyl(cup, 0x577e87, 0, 0.174, 0, 0.114, 0.027)
  mesh(cup, new T.TorusGeometry(0.06, 0.016, 8, 18), cream, 0.118, 0.125, 0)

  const basket = group(table, 'basket', 0, 0.59, 0)
  basket.userData.pin = [0, 0.08, 0.22]
  cyl(basket, honey, 0, 0.072, 0, 0.243, 0.142, 0.19)
  for (let i = 0; i < 4; i++) {
    mesh(basket, new T.TorusGeometry(0.195 + i * 0.017, 0.016, 6, 36),
      i % 2 ? brass : walnut, 0, 0.016 + i * 0.042, 0).rotation.x = Math.PI / 2
  }
  const colors = [0xf4e5b6, 0xc94d38, 0x4d95ae, 0xf3bb30, 0x7d985a, 0xbd605f, 0x669998]
  colors.forEach((color, i) => {
    const angle = i * Math.PI / 3
    const radius = i ? 0.143 : 0
    const egg = group(basket, 'egg', Math.sin(angle) * radius, i ? 0.174 : 0.235, Math.cos(angle) * radius)
    oval(egg, color, 0, 0, 0, 0.071, 0.102, 0.071)
    cyl(egg, i ? cream : 0xb44536, 0, 0, 0, 0.072, 0.021)
  })
  const magazine = group(table, 'magazine', 0.49, 0.605, 0.045, -0.16)
  box(magazine, cream, 0, 0, 0, 0.336, 0.033, 0.437, 0.007)
  box(magazine, 0x528ba2, 0, 0.019, 0, 0.338, 0.006, 0.437)
  box(magazine, 0xc24030, 0, 0.024, -0.164, 0.338, 0.006, 0.101)
  for (let i = 0; i < 3; i++) box(magazine, cream, -0.04, 0.024, 0.056 + i * 0.044, 0.19, 0.005, 0.018)
}

function dining(root, fabric) {
  const table = group(root, 'table', 0.22, 0.03, -1.41)
  table.userData.pin = [0.65, 0.29, 0.14]
  shade(root, 0.22, 0.028, -1.41, 2.46, 1.73)
  box(table, honey, 0, 0.834, 0, 1.72, 0.082, 1.02, 0.023)
  for (const s of [-1, 1]) {
    box(table, honey, 0.61 * s, 0.42, 0, 0.102, 0.8, 0.32)
    box(table, honey, 0.61 * s, 0.063, 0, 0.126, 0.114, 0.89, 0.025)
  }
  box(table, honey, 0, 0.26, 0, 1.2, 0.1, 0.082)
  const cloth = group(table, 'cloth', 0, 0.876, 0)
  const linen = new T.MeshStandardMaterial({ map: paint(ctx => {
    ctx.fillStyle = '#c29980'
    ctx.fillRect(0, 0, 512, 512)
    ctx.drawImage(fabric.image, 0, 0)
  }), side: T.DoubleSide })
  mesh(cloth, new T.PlaneGeometry(1.76, 1.06), linen, 0, 0.004, 0).rotation.x = -Math.PI / 2
  for (let i = 0; i < 4; i++) {
    const edge = group(cloth, '', 0, 0, 0, i * Math.PI / 2)
    const width = i % 2 ? 1.06 : 1.76
    const strip = new T.PlaneGeometry(width, 0.266, 48, 3)
    const pos = strip.attributes.position
    for (let j = 0; j < pos.count; j++) {
      const fold = Math.cos(pos.getX(j) * 58)
      pos.setZ(j, (0.135 - pos.getY(j)) * (0.08 + 0.071 * fold))
      if (pos.getY(j) < -0.12) pos.setY(j, -0.14 + 0.015 * fold)
    }
    strip.computeVertexNormals()
    mesh(edge, strip, linen, 0, -0.128, i % 2 ? 0.88 : 0.53)
  }
  cloth.userData.pin = [0, -0.11, 0.56]
  const vase = group(table, 'vase', 0.31, 0.88, -0.154)
  oval(vase, 0xdb8726, 0, 0.128, 0, 0.147, 0.145, 0.147)
  cyl(vase, 0x49ab99, 0, 0.275, 0, 0.054, 0.115)
  vase.userData.pin = [0, 0.14, 0]
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3
    oval(vase, 0xb83c29, 0.135 * Math.sin(a), 0.122, 0.135 * Math.cos(a), 0.038, 0.049, 0.037)
  }
  for (const i of [0, -1, 1]) {
    const stem = group(vase, 'flower', 0, 0.29, 0)
    stem.rotation.z = i * 0.72
    cyl(stem, moss, 0, 0.31, 0, 0.011, 0.62)
    for (let j = 0; j < 5; j++) {
      const bud = group(stem, '', (j % 2 ? 1 : -1) * 0.041, 0.285 + j * 0.084, 0, j * 1.4)
      for (let k = 0; k < 4; k++) oval(bud, 0xffc41c, Math.sin(k * Math.PI / 2) * 0.034, 0,
        Math.cos(k * Math.PI / 2) * 0.034, 0.028, 0.046, 0.029)
    }
  }
  const glass = group(table, 'glass', -0.49, 0.88, -0.08)
  cyl(glass, new T.MeshStandardMaterial({ color: 0xcee9eb, transparent: true, opacity: 0.46 }), 0, 0.135, 0, 0.109, 0.27, 0.083)
  cyl(glass, 0xee8f20, 0, 0.064, 0, 0.094, 0.108, 0.08)
  const glasses = group(table, 'case', -0.11, 0.933, 0.29, 0.23)
  box(glasses, 0x9f3022, 0, 0, 0, 0.373, 0.105, 0.18, 0.047)
  box(glasses, 0x63251c, 0, -0.011, 0, 0.37, 0.008, 0.182)
  const chair = group(root, 'chair', 0.31, 0.03, -0.55, Math.PI - 0.29)
  box(chair, honey, 0, 0.46, 0, 0.65, 0.08, 0.58, 0.02)
  box(chair, moss, 0, 0.55, 0, 0.62, 0.125, 0.56, 0.054)
  for (const x of [-0.276, 0.276]) {
    cyl(chair, honey, x, 0.55, -0.26, 0.04, 1.1)
    cyl(chair, honey, x, 0.24, 0.23, 0.04, 0.48)
  }
  box(chair, honey, 0, 0.956, -0.26, 0.56, 0.245, 0.062, 0.025)
}

function exerciseBike(root) {
  const bike = group(root, 'bike', -1.25, 0.03, -1.16, 1.18)
  bike.userData.pin = [-0.42, 0.466, 0.06]
  shade(root, -1.25, 0.028, -1.16, 1.41, 2.14)
  const steel = 0xb7bec2, red = 0xc6382d
  function tube(start, end, radius, color = black) {
    const a = new T.Vector3(...start), b = new T.Vector3(...end)
    const center = a.clone().lerp(b, 0.5)
    const rod = cyl(bike, color, center.x, center.y, center.z, radius, a.distanceTo(b))
    rod.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), b.sub(a).normalize())
  }
  box(bike, black, 0, 0.13, 0, 1.32, 0.104, 0.125, 0.014)
  for (const s of [-1, 1]) {
    box(bike, black, s * 0.63, 0.069, 0, 0.106, 0.107, 0.74, 0.019)
    for (const t of [-1, 1]) cyl(bike, black, s * 0.63, 0.061, t * 0.343, 0.061, 0.078).rotation.x = Math.PI / 2
  }
  cyl(bike, steel, -0.42, 0.466, 0, 0.341, 0.103).rotation.x = Math.PI / 2
  cyl(bike, black, -0.42, 0.466, 0, 0.314, 0.111).rotation.x = Math.PI / 2
  for (const s of [-1, 1]) {
    for (const r of [0.149, 0.216, 0.279]) {
      mesh(bike, new T.TorusGeometry(r, 0.012, 6, 40), red, -0.42, 0.466, s * 0.057)
    }
    tube([-0.615, 0.14, s * 0.09], [-0.305, 0.91, s * 0.09], 0.039)
    tube([0.256, 0.46, s * 0.13], [0.256 + 0.17 * s, 0.46, s * 0.13], 0.024, steel)
    box(bike, black, 0.256 + 0.17 * s, 0.46, s * 0.23, 0.142, 0.054, 0.19, 0.015)
  }
  tube([-0.31, 0.87, 0], [0.38, 0.35, 0], 0.077)
  tube([0.6, 0.13, 0], [0.237, 0.5, 0], 0.046)
  tube([0.255, 0.45, 0], [0.446, 1.13, 0], 0.062)
  box(bike, black, 0.46, 1.14, 0, 0.41, 0.122, 0.29, 0.055)
  cyl(bike, black, 0.255, 0.46, 0, 0.168, 0.223).rotation.x = Math.PI / 2
  cyl(bike, red, -0.17, 0.898, 0, 0.052, 0.073)
  tube([-0.31, 0.86, 0], [-0.48, 1.38, 0], 0.044, steel)
  tube([-0.48, 1.38, -0.355], [-0.48, 1.38, 0.355], 0.042)
  for (const s of [-1, 1]) {
    tube([-0.48, 1.38, 0.328 * s], [-0.69, 1.52, 0.328 * s], 0.04)
    tube([-0.69, 1.52, 0.328 * s], [-0.69, 1.63, 0.328 * s], 0.04)
  }
  const step = group(root, 'step', -1.58, 0.029, 0.02, -0.12)
  for (const s of [-1, 1]) {
    box(step, steel, 0.275 * s, 0.16, 0, 0.042, 0.33, 0.05).rotation.x = 0.31
    box(step, steel, 0.275 * s, 0.16, -0.23, 0.042, 0.33, 0.05).rotation.x = -0.31
  }
  for (const i of [0, 1]) {
    box(step, steel, 0, 0.15 + i * 0.18, 0.089 - i * 0.19, 0.63, 0.039, 0.16 + i * 0.11, 0.009)
    box(step, 0xdee1dd, 0, 0.171 + i * 0.18, 0.089 - i * 0.19, 0.61, 0.006, 0.125 + i * 0.1)
  }
}

function tower(root) {
  const stack = group(root, 'tower', -1.43, 0.03, 1.69, 0.12)
  shade(root, -1.43, 0.028, 1.69, 0.88, 0.76)
  for (let i = 0; i < 37; i++) {
    const layer = group(stack, '', 0, i * 0.062 + 0.03, 0, i % 2 * Math.PI / 2 + i * 0.006)
    for (const s of [-1, 1]) box(layer, i % 3 ? 0xecc786 : 0xf9dc9e, 0, 0, s * 0.118, 0.32, 0.06, 0.082)
  }
}

function television(root) {
  const tv = group(root, 'tv', 1.975, 0, -1.991, -0.68)
  box(tv, dark, 0, 0.47, 0, 1.59, 0.085, 0.52, 0.028)
  box(tv, walnut, 0, 0.105, 0, 1.44, 0.14, 0.495, 0.02)
  for (const s of [-1, 1]) {
    box(tv, walnut, s * 0.665, 0.3, 0, 0.064, 0.274, 0.46)
    box(tv, black, s * 0.49, 0.56, 0, 0.05, 0.143, 0.27).rotation.z = s * 0.39
  }
  box(tv, black, 0, 1.065, 0, 1.59, 0.922, 0.078, 0.034)
  const landscape = paint(ctx => {
    const sky = ctx.createLinearGradient(0, 0, 0, 512)
    sky.addColorStop(0, '#25405a')
    sky.addColorStop(1, '#a8daf5')
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, 512, 512)
    for (let i = 0; i < 55; i++) {
      ctx.fillStyle = '#ffffffcc'
      ctx.fillRect(i * 77 % 512, i * 119 % 398, 4, 6)
    }
    ctx.fillStyle = '#e2f3fc'
    ctx.fillRect(0, 399, 512, 113)
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = '#165451'
      ctx.beginPath()
      ctx.moveTo(260, 56 + i * 87)
      ctx.lineTo(199 - i * 20, 228 + i * 90)
      ctx.lineTo(321 + i * 20, 228 + i * 90)
      ctx.fill()
    }
    rosette(ctx, 260, 60, 27, '#ffcf56')
    for (const x of [142, 307, 357]) {
      ctx.fillStyle = x === 307 ? '#168da8' : '#e34138'
      ctx.fillRect(x, 350, 46, 72)
      ctx.fillStyle = '#ffcb57'
      ctx.fillRect(x + 19, 350, 8, 72)
    }
  })
  panel(tv, landscape, 0, 1.065, 0.041, 1.51, 0.844)
  plant(root, 1.19, 0.03, -2.28, 1.36)
}

function lighting(root, front) {
  const lamp = group(root, 'lamp', -1.82, 0, 2.31)
  cyl(lamp, dark, 0, 0.065, 0, 0.22, 0.13, 0.29)
  cyl(lamp, walnut, 0, 0.82, 0, 0.043, 1.52)
  for (let i = 0; i < 8; i++) oval(lamp, dark, 0, 0.24 + 0.16 * i, 0, 0.069, 0.073, 0.069)
  cyl(lamp, 0x91472e, 0, 1.71, 0, 0.23, 0.56, 0.44)
  cyl(lamp, brass, 0, 1.98, 0, 0.24, 0.052)
  for (let i = 0; i < 32; i++) {
    oval(lamp, 0xf0bd66, 0.419 * Math.cos(i * Math.PI / 16), 1.433, 0.419 * Math.sin(i * Math.PI / 16), 0.05, 0.078, 0.05)
  }
  const tree = group(front, 'tree', -1.65, 0.03, 0.65)
  cyl(tree, dark, 0, 0.24, 0, 0.085, 0.48)
  const lights = new T.MeshBasicMaterial({ color: 0xffed97 })
  for (let i = 0; i < 5; i++) {
    const y = 0.4 + i * 0.319, r = 0.592 - i * 0.082
    cyl(tree, i % 2 ? 0x285f43 : 0x327453, 0, y + 0.32, 0, 0.01, 0.64, r)
    for (let j = 0; j < 13; j++) {
      const angle = j * 2 * Math.PI / 13 + i
      const size = j % 2 ? 0.021 : 0.052
      oval(tree, j % 2 ? lights : j % 4 ? brass : 0xc92828, r * 0.85 * Math.sin(angle),
        y + 0.107, r * 0.85 * Math.cos(angle), size, size, size)
    }
  }
  oval(tree, brass, 0, 2.305, 0, 0.093, 0.133, 0.093)
  for (const s of [-1, 1]) {
    box(tree, s > 0 ? 0xc03927 : 0x368779, s * 0.23, 0.13, 0.26, 0.32, 0.26, 0.29, 0.01)
    box(tree, brass, s * 0.23, 0.13, 0.26, 0.044, 0.27, 0.3)
  }
}

export function buildOmaRoom() {
  const root = new T.Group()
  const walls = shell(root, 0xcf9e7b)
  const [back, left, front, right] = walls
  back.userData.pin = [2.16, 2.22, 0]
  const fabric = paint(lace)
  windows(back, 0.17, fabric)
  windows(front, 0, fabric)
  balcony(back)
  chinaCabinet(left)
  sofaWall(right)
  rugs(root)
  dining(root, fabric)
  seating(root)
  coffeeTable(root)
  exerciseBike(root)
  tower(root)
  television(root)
  lighting(root, front)
  const highlights = ['sofa', 'clock', 'picture', 'armchair', 'bike', 'tower', 'cabinet', 'window', 'table', 'tv', 'lamp', 'tree']
  return model(root, walls, highlights, (controls, key) => {
    if (['sofa', 'clock', 'picture', 'wallPlate', 'switch', 'coffeeTable', 'basket', 'egg', 'cup', 'magazine'].includes(key)) {
      controls.rotateLeft(1.91)
    }
    if (['coffeeTable', 'basket', 'egg', 'cup', 'magazine'].includes(key)) controls.rotateUp(0.31)
    if (key === 'tree') controls.rotateLeft(Math.PI)
    if (['tv', 'window', 'radiator', 'door'].includes(key)) controls.rotateLeft(Math.PI / 4)
    if (['cabinet', 'display', 'plate', 'wallpaper', 'table'].includes(key)) controls.rotateLeft(-0.77)
    if (['radiator', 'plate', 'step', 'bike', 'plant'].includes(key)) controls.rotateUp(0.46)
  })
}
