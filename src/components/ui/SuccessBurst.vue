<template>
  <canvas
    ref="canvas"
    class="fixed inset-0 h-full w-full pointer-events-none z-10"
    aria-hidden="true"
  ></canvas>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps({
  // Élément du DOM autour duquel l'explosion éclate (ici, le rond avec le ✓)
  target: {
    type: Object,
    default: null
  },
  // Couleurs des particules (au format CSS) : permet de réutiliser l'effet pour un refus
  palette: {
    type: Array,
    default: () => ['#38bdf8', '#f5b544', '#a78bfa', '#4ade80']
  }
})

const canvas = ref(null)
let stop = () => {}
let disposed = false

onMounted(async () => {
  // Pas d'animation si l'utilisateur a demandé à réduire les mouvements
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  // Three.js n'est chargé qu'ici, au moment où la page de confirmation s'affiche
  const {
    WebGLRenderer, Scene, PerspectiveCamera, BufferGeometry,
    BufferAttribute, PointsMaterial, Points, Color,
  } = await import('three')
  if (disposed || !canvas.value) return

  let renderer
  try {
    renderer = new WebGLRenderer({ canvas: canvas.value, alpha: true, antialias: true })
  } catch {
    return // Sans WebGL, la page reste utilisable : on n'affiche simplement pas l'animation
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setSize(window.innerWidth, window.innerHeight, false)

  const scene = new Scene()
  const camera = new PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100)
  camera.position.z = 30

  // Point de départ : le centre de l'élément visé, converti des pixels de l'écran
  // en coordonnées de la scène 3D (à z = 0, la scène couvre ±halfHeight en hauteur)
  const halfHeight = Math.tan((camera.fov / 2) * (Math.PI / 180)) * camera.position.z
  const halfWidth = halfHeight * camera.aspect
  let originX = 0
  let originY = 0
  if (props.target) {
    const rect = props.target.getBoundingClientRect()
    const ndcX = ((rect.left + rect.width / 2) / window.innerWidth) * 2 - 1
    const ndcY = -(((rect.top + rect.height / 2) / window.innerHeight) * 2 - 1)
    originX = ndcX * halfWidth
    originY = ndcY * halfHeight
  }
  // Rayon du rond en unités de la scène, pour que les particules naissent « sur » le ✓
  const radius = props.target
    ? (props.target.getBoundingClientRect().width / window.innerHeight) * halfHeight
    : 1

  // Chaque particule naît à un endroit aléatoire du rond, avec une vitesse aléatoire
  const count = window.innerWidth < 640 ? 150 : 300
  const positions = new Float32Array(count * 3)
  const velocities = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const palette = props.palette.map((c) => new Color(c))

  for (let i = 0; i < count; i++) {
    const spawnAngle = Math.random() * Math.PI * 2
    const spawnDistance = Math.sqrt(Math.random()) * radius
    positions[i * 3] = originX + Math.cos(spawnAngle) * spawnDistance
    positions[i * 3 + 1] = originY + Math.sin(spawnAngle) * spawnDistance
    const angle = Math.random() * Math.PI * 2
    const speed = 4 + Math.random() * 16
    velocities[i * 3] = Math.cos(angle) * speed
    velocities[i * 3 + 1] = Math.sin(angle) * speed + 4
    velocities[i * 3 + 2] = (Math.random() - 0.5) * 8
    const c = palette[Math.floor(Math.random() * palette.length)]
    colors[i * 3] = c.r
    colors[i * 3 + 1] = c.g
    colors[i * 3 + 2] = c.b
  }

  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(positions, 3))
  geometry.setAttribute('color', new BufferAttribute(colors, 3))
  const material = new PointsMaterial({
    size: 0.35,
    vertexColors: true,
    transparent: true,
    opacity: 1,
    depthWrite: false,
  })
  scene.add(new Points(geometry, material))

  const duration = 2.2 // secondes
  const gravity = 9
  let frame = 0
  let last = performance.now()
  const start = last

  const render = (now) => {
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now
    const elapsed = (now - start) / 1000

    for (let i = 0; i < count; i++) {
      velocities[i * 3 + 1] -= gravity * dt
      positions[i * 3] += velocities[i * 3] * dt
      positions[i * 3 + 1] += velocities[i * 3 + 1] * dt
      positions[i * 3 + 2] += velocities[i * 3 + 2] * dt
    }
    geometry.attributes.position.needsUpdate = true
    material.opacity = Math.max(0, 1 - elapsed / duration)
    renderer.render(scene, camera)

    // L'animation s'arrête d'elle-même : plus de boucle une fois les particules disparues
    if (elapsed < duration) frame = requestAnimationFrame(render)
  }
  frame = requestAnimationFrame(render)

  stop = () => {
    cancelAnimationFrame(frame)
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