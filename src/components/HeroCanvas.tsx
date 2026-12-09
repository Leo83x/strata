import React, { useEffect, useRef } from 'react'

interface Point3D {
  x: number
  y: number
  z: number
}

interface DataNode {
  layer: number
  x: number
  z: number
  phase: number
  isAmber: boolean
  radius: number
}

interface VerticalConduit {
  fromLayer: number
  toLayer: number
  x1: number
  z1: number
  x2: number
  z2: number
  speed: number
  offset: number
  isAmber: boolean
}

interface LayerSpec {
  y: number
  size: number
  code: string
  label: string
  tint: string
}

const LAYERS: LayerSpec[] = [
  { y: 1.55, size: 2.35, code: 'L01', label: 'FIELD SIGNALS', tint: '#087BF5' },
  { y: 0.52, size: 2.15, code: 'L02', label: 'INTERNAL SYSTEMS', tint: '#0A89F7' },
  { y: -0.52, size: 2.15, code: 'L03', label: 'MARKET TOPOLOGY', tint: '#00B8E8' },
  { y: -1.55, size: 1.85, code: 'L04', label: 'STRATA INTELLIGENCE', tint: '#38D5FF' },
]

interface HeroCanvasProps {
  className?: string
  mode?: 'desktop-bg' | 'mobile-stage'
}

export const HeroCanvas: React.FC<HeroCanvasProps> = ({
  className = 'absolute inset-0 w-full h-full pointer-events-none',
  mode = 'desktop-bg',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isSmallScreen = mode === 'mobile-stage' || window.innerWidth < 768

    // Deterministic pseudo-random for crisp architectural symmetry
    let seed = 4219
    const rand = () => {
      seed = (seed * 16807) % 2147483647
      return (seed - 1) / 2147483646
    }

    // Populate nodes across the 4 strata planes
    const nodes: DataNode[] = []
    const nodesPerLayer = isSmallScreen ? 10 : 18
    for (let l = 0; l < LAYERS.length; l++) {
      const half = LAYERS[l].size * 0.86
      for (let i = 0; i < nodesPerLayer; i++) {
        nodes.push({
          layer: l,
          x: (rand() * 2 - 1) * half,
          z: (rand() * 2 - 1) * half,
          phase: rand() * Math.PI * 2,
          isAmber: l >= 2 && i === 0, // surgical amber markers only
          radius: i % 5 === 0 ? 2.5 : 1.5,
        })
      }
    }

    // Build inter-layer conduits connecting disparate layers toward the central intelligence core
    const conduits: VerticalConduit[] = []
    const conduitCount = isSmallScreen ? 16 : 32
    for (let i = 0; i < conduitCount; i++) {
      const fromLayer = Math.floor(rand() * 3)
      const toLayer = Math.min(3, fromLayer + 1 + (rand() > 0.65 ? 1 : 0))
      const fromHalf = LAYERS[fromLayer].size * 0.78
      const toHalf = LAYERS[toLayer].size * 0.62
      const convergeToCore = toLayer === 3 && rand() > 0.45
      conduits.push({
        fromLayer,
        toLayer,
        x1: (rand() * 2 - 1) * fromHalf,
        z1: (rand() * 2 - 1) * fromHalf,
        x2: convergeToCore ? (rand() * 2 - 1) * 0.35 : (rand() * 2 - 1) * toHalf,
        z2: convergeToCore ? (rand() * 2 - 1) * 0.35 : (rand() * 2 - 1) * toHalf,
        speed: 0.14 + rand() * 0.22,
        offset: rand(),
        isAmber: i === 2 || i === 13 || i === 24, // rare warm amber opportunity signals
      })
    }

    // Ambient distant data dust
    const dust: { x: number; y: number; z: number; alpha: number }[] = []
    const dustCount = isSmallScreen ? 28 : 65
    for (let i = 0; i < dustCount; i++) {
      dust.push({
        x: (rand() * 2 - 1) * 4.8,
        y: (rand() * 2 - 1) * 2.8,
        z: (rand() * 2 - 1) * 4.8,
        alpha: 0.15 + rand() * 0.35,
      })
    }

    let width = 0
    let height = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    // Smooth pointer parallax (desktop only)
    let targetMouseX = 0
    let targetMouseY = 0
    let mouseX = 0
    let mouseY = 0

    const onPointerMove = (e: PointerEvent) => {
      if (isSmallScreen || prefersReduced) return
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    // Pause animation when Hero is offscreen for performance
    let isVisible = true
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.05 },
    )
    observer.observe(canvas)

    let rafId = 0
    let startTime = performance.now()

    const project = (
      p: Point3D,
      rotY: number,
      rotX: number,
      centerX: number,
      centerY: number,
      scale: number,
    ) => {
      // Rotate around Y
      const cosY = Math.cos(rotY)
      const sinY = Math.sin(rotY)
      const x1 = p.x * cosY - p.z * sinY
      const z1 = p.x * sinY + p.z * cosY

      // Rotate around X
      const cosX = Math.cos(rotX)
      const sinX = Math.sin(rotX)
      const y2 = p.y * cosX - z1 * sinX
      const z2 = p.y * sinX + z1 * cosX

      const fov = 7.4
      const depth = fov + z2 + 2.2
      const factor = (fov / Math.max(1.2, depth)) * scale

      return {
        x: centerX + x1 * factor,
        y: centerY + y2 * factor,
        depth,
        factor,
      }
    }

    const renderFrame = (now: number) => {
      rafId = window.requestAnimationFrame(renderFrame)
      if (!isVisible) return

      const elapsed = prefersReduced ? 4.2 : (now - startTime) * 0.001

      // Smoothly ease mouse tilt
      mouseX += (targetMouseX - mouseX) * 0.045
      mouseY += (targetMouseY - mouseY) * 0.045

      ctx.clearRect(0, 0, width, height)

      // Focal center shifts right on desktop; centered with generous breathing space in mobile dedicated stage
      const isDesktop = mode === 'desktop-bg' && width >= 1024
      const centerX = isDesktop ? width * 0.69 : width * 0.5
      const centerY = isDesktop ? height * 0.51 : height * 0.55
      const scale =
        mode === 'mobile-stage'
          ? Math.min(width * 0.21, height * 0.25)
          : Math.min(width, height) * (isDesktop ? 0.205 : 0.175)

      const rotY = 0.62 + Math.sin(elapsed * 0.18) * 0.14 + mouseX * 0.18
      const rotX = 0.44 + Math.cos(elapsed * 0.14) * 0.04 + mouseY * 0.1

      // Volumetric core ambient glow
      const coreGlow = ctx.createRadialGradient(
        centerX,
        centerY - scale * 0.35,
        0,
        centerX,
        centerY - scale * 0.35,
        scale * 2.9,
      )
      coreGlow.addColorStop(0, 'rgba(8, 123, 245, 0.22)')
      coreGlow.addColorStop(0.42, 'rgba(0, 184, 232, 0.09)')
      coreGlow.addColorStop(1, 'rgba(11, 19, 43, 0)')
      ctx.fillStyle = coreGlow
      ctx.fillRect(0, 0, width, height)

      // 1. Distant ambient field dust
      for (const d of dust) {
        const pr = project(
          {
            x: d.x,
            y: d.y + Math.sin(elapsed * 0.4 + d.x) * 0.06,
            z: d.z,
          },
          rotY,
          rotX,
          centerX,
          centerY,
          scale,
        )
        ctx.fillStyle = `rgba(170, 181, 197, ${d.alpha * 0.45})`
        ctx.beginPath()
        ctx.arc(pr.x, pr.y, 1.1, 0, Math.PI * 2)
        ctx.fill()
      }

      // 2. Draw each stratum plane from bottom to top
      const gridDivs = isSmallScreen ? 4 : 6
      for (let li = 0; li < LAYERS.length; li++) {
        const layer = LAYERS[li]
        const breathe = Math.sin(elapsed * 0.7 + li * 0.9) * 0.045
        const y = layer.y + breathe
        const s = layer.size

        const c1 = project({ x: -s, y, z: -s }, rotY, rotX, centerX, centerY, scale)
        const c2 = project({ x: s, y, z: -s }, rotY, rotX, centerX, centerY, scale)
        const c3 = project({ x: s, y, z: s }, rotY, rotX, centerX, centerY, scale)
        const c4 = project({ x: -s, y, z: s }, rotY, rotX, centerX, centerY, scale)

        // Subtle translucent plane fill
        ctx.beginPath()
        ctx.moveTo(c1.x, c1.y)
        ctx.lineTo(c2.x, c2.y)
        ctx.lineTo(c3.x, c3.y)
        ctx.lineTo(c4.x, c4.y)
        ctx.closePath()
        const planeGrad = ctx.createLinearGradient(c1.x, c1.y, c3.x, c3.y)
        planeGrad.addColorStop(0, li === 3 ? 'rgba(0, 184, 232, 0.09)' : 'rgba(8, 123, 245, 0.06)')
        planeGrad.addColorStop(1, 'rgba(16, 27, 48, 0.14)')
        ctx.fillStyle = planeGrad
        ctx.fill()

        // Internal architectural grid
        ctx.lineWidth = 0.7
        ctx.strokeStyle =
          li === 3 ? 'rgba(0, 184, 232, 0.2)' : 'rgba(170, 181, 197, 0.095)'
        for (let g = 1; g < gridDivs; g++) {
          const t = -s + (2 * s * g) / gridDivs
          const a = project({ x: t, y, z: -s }, rotY, rotX, centerX, centerY, scale)
          const b = project({ x: t, y, z: s }, rotY, rotX, centerX, centerY, scale)
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()

          const d = project({ x: -s, y, z: t }, rotY, rotX, centerX, centerY, scale)
          const e = project({ x: s, y, z: t }, rotY, rotX, centerX, centerY, scale)
          ctx.beginPath()
          ctx.moveTo(d.x, d.y)
          ctx.lineTo(e.x, e.y)
          ctx.stroke()
        }

        // Plane perimeter border
        ctx.beginPath()
        ctx.moveTo(c1.x, c1.y)
        ctx.lineTo(c2.x, c2.y)
        ctx.lineTo(c3.x, c3.y)
        ctx.lineTo(c4.x, c4.y)
        ctx.closePath()
        ctx.lineWidth = li === 3 ? 1.35 : 1
        ctx.strokeStyle =
          li === 3 ? 'rgba(0, 184, 232, 0.55)' : 'rgba(8, 123, 245, 0.32)'
        ctx.stroke()

        // Layer telemetry annotation on right edge (desktop only for clarity)
        if (isDesktop) {
          ctx.save()
          ctx.font = '500 9.5px "JetBrains Mono", monospace'
          ctx.fillStyle = li === 3 ? 'rgba(0, 184, 232, 0.85)' : 'rgba(170, 181, 197, 0.48)'
          ctx.fillText(`${layer.code} // ${layer.label}`, c2.x + 10, c2.y + 3)
          ctx.restore()
        }

        // Intra-layer horizontal correlation mesh
        const layerNodes = nodes.filter((n) => n.layer === li)
        const projectedNodes = layerNodes.map((n) => ({
          node: n,
          pt: project({ x: n.x, y, z: n.z }, rotY, rotX, centerX, centerY, scale),
        }))

        for (let i = 0; i < projectedNodes.length; i++) {
          for (let j = i + 1; j < projectedNodes.length; j++) {
            const a = projectedNodes[i]
            const b = projectedNodes[j]
            const dx = a.node.x - b.node.x
            const dz = a.node.z - b.node.z
            const distSq = dx * dx + dz * dz
            if (distSq < 1.35) {
              const alpha = (1 - distSq / 1.35) * 0.22
              ctx.strokeStyle =
                li >= 2
                  ? `rgba(0, 184, 232, ${alpha})`
                  : `rgba(8, 123, 245, ${alpha})`
              ctx.lineWidth = 0.75
              ctx.beginPath()
              ctx.moveTo(a.pt.x, a.pt.y)
              ctx.lineTo(b.pt.x, b.pt.y)
              ctx.stroke()
            }
          }
        }

        // Layer nodes
        for (const { node, pt } of projectedNodes) {
          const pulse = 0.65 + 0.35 * Math.sin(elapsed * 2.1 + node.phase)
          ctx.beginPath()
          ctx.arc(pt.x, pt.y, node.radius, 0, Math.PI * 2)
          if (node.isAmber) {
            ctx.fillStyle = `rgba(230, 205, 15, ${0.9 * pulse})`
            ctx.fill()
            ctx.beginPath()
            ctx.arc(pt.x, pt.y, node.radius * 3.1, 0, Math.PI * 2)
            ctx.strokeStyle = `rgba(223, 201, 13, ${0.38 * pulse})`
            ctx.lineWidth = 1
            ctx.stroke()
          } else {
            ctx.fillStyle =
              li === 3
                ? `rgba(0, 184, 232, ${0.85 * pulse})`
                : `rgba(8, 123, 245, ${0.75 * pulse})`
            ctx.fill()
          }
        }
      }

      // 3. Inter-layer conduits & traveling luminous signal packets
      for (const c of conduits) {
        const y1 = LAYERS[c.fromLayer].y + Math.sin(elapsed * 0.7 + c.fromLayer * 0.9) * 0.045
        const y2 = LAYERS[c.toLayer].y + Math.sin(elapsed * 0.7 + c.toLayer * 0.9) * 0.045

        const p1 = project({ x: c.x1, y: y1, z: c.z1 }, rotY, rotX, centerX, centerY, scale)
        const p2 = project({ x: c.x2, y: y2, z: c.z2 }, rotY, rotX, centerX, centerY, scale)

        const lineGrad = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y)
        if (c.isAmber) {
          lineGrad.addColorStop(0, 'rgba(8, 123, 245, 0.12)')
          lineGrad.addColorStop(1, 'rgba(230, 205, 15, 0.48)')
        } else {
          lineGrad.addColorStop(0, 'rgba(8, 123, 245, 0.14)')
          lineGrad.addColorStop(1, 'rgba(0, 184, 232, 0.34)')
        }

        ctx.strokeStyle = lineGrad
        ctx.lineWidth = 0.85
        ctx.beginPath()
        ctx.moveTo(p1.x, p1.y)
        ctx.lineTo(p2.x, p2.y)
        ctx.stroke()

        // Traveling signal packet
        const progress = (elapsed * c.speed + c.offset) % 1
        const px = c.x1 + (c.x2 - c.x1) * progress
        const py = y1 + (y2 - y1) * progress
        const pz = c.z1 + (c.z2 - c.z1) * progress
        const packetPt = project({ x: px, y: py, z: pz }, rotY, rotX, centerX, centerY, scale)

        const glowR = c.isAmber ? 6 : 5
        const pGlow = ctx.createRadialGradient(
          packetPt.x,
          packetPt.y,
          0,
          packetPt.x,
          packetPt.y,
          glowR,
        )
        if (c.isAmber) {
          pGlow.addColorStop(0, 'rgba(252, 246, 130, 0.98)')
          pGlow.addColorStop(0.5, 'rgba(230, 205, 15, 0.62)')
          pGlow.addColorStop(1, 'rgba(170, 143, 9, 0)')
        } else {
          pGlow.addColorStop(0, 'rgba(220, 248, 255, 0.95)')
          pGlow.addColorStop(0.5, 'rgba(0, 184, 232, 0.55)')
          pGlow.addColorStop(1, 'rgba(8, 123, 245, 0)')
        }
        ctx.fillStyle = pGlow
        ctx.beginPath()
        ctx.arc(packetPt.x, packetPt.y, glowR, 0, Math.PI * 2)
        ctx.fill()
      }

      // 4. Central Strata Intelligence Core (top nexus prism)
      const coreY = LAYERS[3].y + Math.sin(elapsed * 0.7 + 2.7) * 0.045 - 0.42
      const coreCenter = project({ x: 0, y: coreY, z: 0 }, rotY, rotX, centerX, centerY, scale)

      // Orbital precision ring around core
      const ringRadius = 0.72
      const ringSegments = 36
      ctx.beginPath()
      for (let i = 0; i <= ringSegments; i++) {
        const a = (i / ringSegments) * Math.PI * 2 + elapsed * 0.25
        const rp = project(
          {
            x: Math.cos(a) * ringRadius,
            y: coreY + Math.sin(a * 2) * 0.06,
            z: Math.sin(a) * ringRadius,
          },
          rotY,
          rotX,
          centerX,
          centerY,
          scale,
        )
        if (i === 0) ctx.moveTo(rp.x, rp.y)
        else ctx.lineTo(rp.x, rp.y)
      }
      ctx.strokeStyle = 'rgba(0, 184, 232, 0.48)'
      ctx.lineWidth = 1.15
      ctx.stroke()

      // Diamond intelligence crystal wireframe
      const rOct = 0.36
      const topV = project({ x: 0, y: coreY - rOct * 1.15, z: 0 }, rotY, rotX, centerX, centerY, scale)
      const botV = project({ x: 0, y: coreY + rOct * 1.15, z: 0 }, rotY, rotX, centerX, centerY, scale)
      const spin = elapsed * 0.4
      const eq = [0, 1, 2, 3].map((k) => {
        const ang = spin + (k * Math.PI) / 2
        return project(
          { x: Math.cos(ang) * rOct, y: coreY, z: Math.sin(ang) * rOct },
          rotY,
          rotX,
          centerX,
          centerY,
          scale,
        )
      })

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)'
      ctx.lineWidth = 1.1
      for (let k = 0; k < 4; k++) {
        const next = eq[(k + 1) % 4]
        ctx.beginPath()
        ctx.moveTo(topV.x, topV.y)
        ctx.lineTo(eq[k].x, eq[k].y)
        ctx.lineTo(botV.x, botV.y)
        ctx.stroke()

        ctx.beginPath()
        ctx.moveTo(eq[k].x, eq[k].y)
        ctx.lineTo(next.x, next.y)
        ctx.stroke()
      }

      // Core inner luminous singularity + surgical Warm Amber spark
      const singGrad = ctx.createRadialGradient(
        coreCenter.x,
        coreCenter.y,
        0,
        coreCenter.x,
        coreCenter.y,
        22,
      )
      singGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)')
      singGrad.addColorStop(0.28, 'rgba(0, 184, 232, 0.7)')
      singGrad.addColorStop(0.65, 'rgba(8, 123, 245, 0.2)')
      singGrad.addColorStop(1, 'rgba(8, 123, 245, 0)')
      ctx.fillStyle = singGrad
      ctx.beginPath()
      ctx.arc(coreCenter.x, coreCenter.y, 22, 0, Math.PI * 2)
      ctx.fill()

      // Single Metallic Sphere Gold keystone dot at exact center (matching logo spheres)
      const sphereGrad = ctx.createRadialGradient(
        coreCenter.x - 1.2,
        coreCenter.y - 1.2,
        0.3,
        coreCenter.x,
        coreCenter.y,
        4.2,
      )
      sphereGrad.addColorStop(0, '#FFFCA8')
      sphereGrad.addColorStop(0.45, '#E6CD0F')
      sphereGrad.addColorStop(1, '#8B7507')
      ctx.fillStyle = sphereGrad
      ctx.beginPath()
      ctx.arc(coreCenter.x, coreCenter.y, 3.8, 0, Math.PI * 2)
      ctx.fill()
    }

    rafId = window.requestAnimationFrame(renderFrame)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      observer.disconnect()
    }
  }, [mode])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
    />
  )
}
