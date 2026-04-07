import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function ThreeScene() {
  const mountRef = useRef(null)

  useEffect(() => {
    if (!mountRef.current) return

    const el = mountRef.current
    const w = el.clientWidth
    const h = el.clientHeight

    // Scene
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, w / h, 0.1, 1000)
    camera.position.z = 5

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(w, h)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    el.appendChild(renderer.domElement)

    // --- Icosahedron wireframe core ---
    const icoGeo = new THREE.IcosahedronGeometry(1.2, 1)
    const icoMat = new THREE.MeshBasicMaterial({
      color: 0x6c63ff,
      wireframe: true,
      transparent: true,
      opacity: 0.25,
    })
    const ico = new THREE.Mesh(icoGeo, icoMat)
    scene.add(ico)

    // --- Outer sphere wireframe ---
    const outerGeo = new THREE.IcosahedronGeometry(1.8, 2)
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x6c63ff,
      wireframe: true,
      transparent: true,
      opacity: 0.06,
    })
    const outerSphere = new THREE.Mesh(outerGeo, outerMat)
    scene.add(outerSphere)

    // --- Particles ---
    const particleCount = 1200
    const positions = new Float32Array(particleCount * 3)
    const scales = new Float32Array(particleCount)

    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = 2.2 + (Math.random() - 0.5) * 3

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)
      scales[i] = Math.random()
    }

    const particleGeo = new THREE.BufferGeometry()
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particleGeo.setAttribute('scale', new THREE.BufferAttribute(scales, 1))

    const particleMat = new THREE.PointsMaterial({
      color: 0x6c63ff,
      size: 0.025,
      transparent: true,
      opacity: 0.5,
      sizeAttenuation: true,
    })

    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // --- Ring ---
    const ringGeo = new THREE.TorusGeometry(2.4, 0.004, 2, 120)
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x6c63ff,
      transparent: true,
      opacity: 0.35,
    })
    const ring = new THREE.Mesh(ringGeo, ringMat)
    ring.rotation.x = Math.PI * 0.4
    scene.add(ring)

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.0, 0.002, 2, 120),
      new THREE.MeshBasicMaterial({ color: 0xa78bfa, transparent: true, opacity: 0.2 })
    )
    ring2.rotation.x = -Math.PI * 0.3
    ring2.rotation.y = Math.PI * 0.2
    scene.add(ring2)

    // Mouse interaction
    let mouseX = 0
    let mouseY = 0
    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouseMove)

    // Animation
    let frame
    const clock = new THREE.Clock()
    const animate = () => {
      frame = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()

      ico.rotation.y = t * 0.15
      ico.rotation.x = t * 0.08
      outerSphere.rotation.y = -t * 0.08
      outerSphere.rotation.x = t * 0.05
      ring.rotation.z = t * 0.12
      ring2.rotation.z = -t * 0.09
      particles.rotation.y = t * 0.04

      // Mouse parallax
      camera.position.x += (mouseX * 0.6 - camera.position.x) * 0.05
      camera.position.y += (-mouseY * 0.6 - camera.position.y) * 0.05
      camera.lookAt(scene.position)

      renderer.render(scene, camera)
    }
    animate()

    // Resize
    const handleResize = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', handleResize)
      renderer.dispose()
      if (el.contains(renderer.domElement)) {
        el.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div ref={mountRef} className="w-full h-full" />
}
