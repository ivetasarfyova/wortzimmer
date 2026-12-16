import * as T from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'

function light(scene) {
  const sun = new T.DirectionalLight(0xfff2dc, 2.12)
  sun.position.set(4, 8, 3)
  scene.add(sun, new T.HemisphereLight(0xfffcf8, 0xffe4ce, 1.72))
  return sun
}

// Draw the selected model in isolation using the same WebGL context as the room.
function thumbnail(renderer, object) {
  const canvas = document.querySelector('#thumbnail')
  const scene = new T.Scene()
  light(scene)
  const model = object.clone()
  model.position.set(0, 0, 0)
  model.rotation.set(0, 0, 0)
  if (object.name === 'wall') model.clear().add(object.children[0].clone())
  scene.add(model)
  const center = new T.Box3().setFromObject(model).getCenter(new T.Vector3())
  model.position.sub(center)
  model.updateMatrixWorld()
  const camera = new T.OrthographicCamera(-1.6, 1.6, 1, -1, 0.01, 40)
  camera.position.set(5, 4.9, 9)
  camera.lookAt(0, 0, 0)
  camera.updateMatrixWorld()
  const bounds = new T.Box3()
  model.traverse(m => {
    if (!m.isMesh) return
    if (!m.geometry.boundingBox) m.geometry.computeBoundingBox()
    const transform = new T.Matrix4().multiplyMatrices(camera.matrixWorldInverse, m.matrixWorld)
    bounds.union(m.geometry.boundingBox.clone().applyMatrix4(transform))
  })
  const size = bounds.getSize(new T.Vector3())
  const offset = bounds.getCenter(new T.Vector3())
  camera.translateX(offset.x)
  camera.translateY(offset.y)
  camera.zoom = 0.78 * Math.min(3.2 / size.x, 2 / size.y)
  camera.updateProjectionMatrix()
  const { width, height } = renderer.domElement
  const scale = Math.min(width / canvas.width, height / canvas.height, 1)
  const w = Math.floor(canvas.width * scale), h = Math.floor(canvas.height * scale)
  const ratio = renderer.getPixelRatio()
  renderer.setViewport(0, 0, w / ratio, h / ratio)
  renderer.render(scene, camera)
  const ctx = canvas.getContext('2d')
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(renderer.domElement, 0, height - h, w, h, 0, 0, canvas.width, canvas.height)
  renderer.setViewport(0, 0, width / ratio, height / ratio)
}

function visible(object) {
  for (let node = object; node; node = node.parent) {
    if (!node.visible) return false
  }
  return true
}

function anchor(object) {
  const { name } = object
  if (object.userData.pin) return object.localToWorld(new T.Vector3(...object.userData.pin))
  if (name === 'floor') return new T.Vector3(-1, 0, 2.46)
  if (name === 'wall') return object.localToWorld(new T.Vector3(-1.69, 1.51, 0.08))
  if (name === 'rug') return new T.Vector3(0.254, 0.05, 1.86)
  if (name === 'sofa') return object.localToWorld(new T.Vector3(0, 0.72, -0.165))
  if (name === 'armchair') return object.localToWorld(new T.Vector3(0, 1.212, -0.32))
  if (name === 'table') return object.localToWorld(new T.Vector3(0, 0.635, -0.075))
  if (name === 'desk') return object.localToWorld(new T.Vector3(0.888, 0.93, 0.213))
  return new T.Box3().setFromObject(object).getCenter(new T.Vector3())
}

export function createViewer(onSelect) {
  const canvas = document.querySelector('#room')
  const tooltip = document.querySelector('#tooltip')
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFShadowMap
  const scene = new T.Scene()
  const sun = light(scene)
  sun.castShadow = true
  sun.shadow.autoUpdate = false
  sun.shadow.needsUpdate = true
  sun.shadow.mapSize.set(1536, 1536)
  sun.shadow.radius = 4
  sun.shadow.normalBias = 0.012
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 0.5, far: 18 })
  const models = new Map()
  let room, root, walls, objects, highlights, orient
  const camera = new T.OrthographicCamera(-4, 4, 4, -4, 0.1, 60)
  const controls = new OrbitControls(camera, canvas)
  controls.target.set(0, 1.36, 0)
  camera.position.set(6.6, 9.64, 11.6)
  controls.enablePan = false
  controls.minPolarAngle = 0.32
  controls.maxPolarAngle = 1.38
  controls.minZoom = 0.77
  controls.maxZoom = 2.6
  controls.rotateSpeed = 0.6
  controls.update()
  controls.saveState()

  const pins = new Map()
  function positionLabel(button) {
    const span = button.firstElementChild
    if (!span || button.hidden) return
    const half = span.offsetWidth / 2 + 2
    const x = button.offsetLeft
    span.style.setProperty('--shift', `${T.MathUtils.clamp(x, half, canvas.clientWidth - half) - x}px`)
  }
  function makePin(object) {
    const button = document.createElement('button')
    button.className = 'pin'
    button.ariaLabel = room.words[object.name][room.lang]
    button.lang = room.lang
    button.onclick = () => onSelect(object.name, object)
    button.onmouseenter = () => {
      if (!button.classList.contains('selected')) button.replaceChildren(label(object))
      positionLabel(button)
    }
    button.onmouseleave = () => {
      if (!button.classList.contains('selected')) button.replaceChildren()
    }
    document.querySelector('#pins').append(button)
    pins.set(object, { button, point: anchor(object) })
    return button
  }
  function label(object) {
    const span = document.createElement('span')
    span.textContent = room.words[object.name][room.lang]
    return span
  }
  let selected

  function render() {
    const { x, z } = camera.position
    const shown = [z >= 0, x >= 0, z < 0, x < 0]
    if (walls.some((wall, i) => wall.visible !== shown[i])) {
      walls.forEach((wall, i) => { wall.visible = shown[i] })
      sun.position.set(Math.sign(x) * 4, 8, Math.sign(z) * 3)
      sun.shadow.needsUpdate = true
    }
    renderer.render(scene, camera)
    const width = canvas.clientWidth, height = canvas.clientHeight
    for (const [object, { button, point }] of pins) {
      const p = point.clone().project(camera)
      const left = (1 + p.x) * width / 2
      const top = (1 - p.y) * height / 2
      button.hidden = !visible(object) || left < 8 || top < 8 || left > width - 8 || top > height - 8
      button.style.left = `${left}px`
      button.style.top = `${top}px`
      button.classList.toggle('below', top < 87)
    }
    if (selected) positionLabel(pins.get(selected).button)
  }

  function resize() {
    const width = canvas.clientWidth, height = canvas.clientHeight
    renderer.setSize(width, height, false)
    const scale = Math.min(width / 8.66, height / 7.44)
    camera.right = width / (2 * scale)
    camera.left = -camera.right
    camera.top = height / (2 * scale)
    camera.bottom = -camera.top
    camera.updateProjectionMatrix()
    render()
  }
  new ResizeObserver(resize).observe(canvas)
  controls.addEventListener('change', render)
  document.querySelector('.toolbar').onclick = event => {
    const action = event.target.closest('button')?.dataset.action
    if (action === 'reset') controls.reset()
    if (action === 'left') controls.rotateLeft(Math.PI / 6)
    if (action === 'right') controls.rotateLeft(-Math.PI / 6)
    if (action === 'in') controls.dollyIn(0.8)
    if (action === 'out') controls.dollyOut(0.8)
  }

  const ray = new T.Raycaster()
  function pick(event) {
    const rect = canvas.getBoundingClientRect()
    ray.setFromCamera({
      x: (event.clientX - rect.left) / rect.width * 2 - 1,
      y: 1 - (event.clientY - rect.top) / rect.height * 2,
    }, camera)
    const hit = ray.intersectObject(root).find(hit => visible(hit.object))
    let node = hit?.object
    while (node && !node.name) node = node.parent
    return node
  }

  let down
  canvas.addEventListener('pointerdown', event => {
    tooltip.hidden = true
    down = event.isPrimary ? { x: event.clientX, y: event.clientY } : null
  })
  canvas.addEventListener('pointerup', event => {
    if (!down) return
    const moved = Math.hypot(event.clientX - down.x, event.clientY - down.y)
    down = null
    if (moved < 5) {
      const object = pick(event)
      if (object) onSelect(object.name, object)
    }
  })
  canvas.addEventListener('pointercancel', () => { down = null })
  canvas.addEventListener('pointerleave', () => { tooltip.hidden = true })
  canvas.addEventListener('pointermove', event => {
    if (event.buttons || event.pointerType !== 'mouse') return
    const object = pick(event)
    canvas.style.cursor = object ? 'pointer' : 'grab'
    tooltip.hidden = !object || object === selected
    if (tooltip.hidden) return
    tooltip.textContent = room.words[object.name][room.lang]
    tooltip.style.left = `${event.offsetX}px`
    tooltip.style.top = `${event.offsetY}px`
  })

  return {
    showRoom(next) {
      if (!models.has(next)) models.set(next, next.build())
      if (root) scene.remove(root)
      room = next
      ;({ root, walls, objects, highlights, orient } = models.get(room))
      scene.add(root)
      root.updateMatrixWorld()
      sun.shadow.needsUpdate = true
      selected = down = null
      tooltip.hidden = true
      tooltip.lang = room.lang
      document.querySelector('#pins').replaceChildren()
      pins.clear()
      for (const key of highlights) makePin(objects.get(key))
      resize()
    },
    select(key, clicked) {
      const object = clicked ?? objects.get(key)
      if (selected) {
        const { button } = pins.get(selected)
        button.classList.remove('selected')
        button.replaceChildren()
        if (!highlights.includes(selected.name) || objects.get(selected.name) !== selected) {
          button.remove()
          pins.delete(selected)
        }
      }
      selected = object
      const pin = pins.get(object)?.button ?? makePin(object)
      pin.classList.add('selected')
      pin.replaceChildren(label(object))
      if (!clicked) {
        controls.reset()
        orient(controls, key)
      }
      thumbnail(renderer, object)
      render()
    },
  }
}
