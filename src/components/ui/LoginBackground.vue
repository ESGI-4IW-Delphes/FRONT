<template>
  <canvas
    ref="canvas"
    class="fixed inset-0 h-full w-full pointer-events-none"
    aria-hidden="true"
  ></canvas>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const canvas = ref(null)
let stop = () => {}
let disposed = false

onMounted(async () => {
  // Three.js n'est chargé que sur la page de login, pas de interet pou les reste de nos pages
  const {
    WebGLRenderer, Scene, PerspectiveCamera, BufferGeometry,
    BufferAttribute, PointsMaterial, Points, Color,
  } = await import('three')
  if (disposed || !canvas.value) return

  let renderer
  try {
    renderer = new WebGLRenderer({ canvas: canvas.value, alpha: true, antialias: true })
  } catch {
    return // SI WebGL indisponible : la page reste utilisable sans animation
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

  const scene = new Scene()
  const camera = new PerspectiveCamera(60, 1, 0.1, 100)
  camera.position.z = 30

  // Moins de particules sur petit écran, on allege la charge pour le mobile
  const count = window.innerWidth < 640 ? 450 : 1000
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const palette = ['#38bdf8', '#38bdf8', '#f5b544', '#a78bfa'].map((c) => new Color(c))

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 80
    positions[i * 3 + 1] = (Math.random() - 0.5) * 50
    positions[i * 3 + 2] = (Math.random() - 0.5) * 40
    const c = palette[Math.floor(Math.random() * palette.length)]
    colors[i * 3] = c.r
    colors[i * 3 + 1] = c.g
    colors[i * 3 + 2] = c.b
  }

  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(positions, 3))
  geometry.setAttribute('color', new BufferAttribute(colors, 3))
  const material = new PointsMaterial({
    size: 0.1,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
    depthWrite: false,
  })
  const points = new Points(geometry, material)
  scene.add(points)

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const resize = () => {
    const w = window.innerWidth
    const h = window.innerHeight
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }

  // Léger effet de profondeur quand la souris bouge
  let mx = 0
  let my = 0
  const onMove = (e) => {
    mx = (e.clientX / window.innerWidth - 0.5) * 2
    my = (e.clientY / window.innerHeight - 0.5) * 2
  }

  resize()
  window.addEventListener('resize', resize)
  if (!reduceMotion) window.addEventListener('pointermove', onMove)

  let frame = 0
  const start = performance.now()
  const render = (now) => {
    const t = (now - start) / 1000
    points.rotation.y = t * 0.03
    points.rotation.x = Math.sin(t * 0.1) * 0.08
    camera.position.x += (mx * 2 - camera.position.x) * 0.03
    camera.position.y += (-my * 1.2 - camera.position.y) * 0.03
    camera.lookAt(0, 0, 0)
    renderer.render(scene, camera)
    // prefers-reduced-motion : une seule image fixe, pas de boucle
    if (!reduceMotion) frame = requestAnimationFrame(render)
  }
  frame = requestAnimationFrame(render)

  stop = () => {
    cancelAnimationFrame(frame)
    window.removeEventListener('resize', resize)
    window.removeEventListener('pointermove', onMove)
    geometry.dispose()
    material.dispose()
    renderer.dispose()
  }
})

onBeforeUnmount(() => {
  disposed = true
  stop()
})
</script>