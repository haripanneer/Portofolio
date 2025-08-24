"use client"

import { useEffect, useRef } from "react"

export default function Spline3DScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    // 3D Scene simulation with particles and geometric shapes
    const particles: Array<{
      x: number
      y: number
      z: number
      vx: number
      vy: number
      vz: number
      size: number
      color: string
      rotation: number
      rotationSpeed: number
    }> = []

    // Create particles
    for (let i = 0; i < 100; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        z: Math.random() * 1000,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        vz: (Math.random() - 0.5) * 2,
        size: Math.random() * 4 + 1,
        color: `hsl(${Math.random() * 60 + 200}, 70%, 60%)`,
        rotation: 0,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
      })
    }

    let animationId: number
    let time = 0

    const animate = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      time += 0.01

      // Draw floating geometric shapes
      ctx.save()
      ctx.translate(canvas.width / 2, canvas.height / 2)

      // Main rotating cube wireframe
      ctx.strokeStyle = "rgba(59, 130, 246, 0.6)"
      ctx.lineWidth = 2
      ctx.save()
      ctx.rotate(time * 0.5)
      ctx.scale(1 + Math.sin(time) * 0.1, 1 + Math.cos(time) * 0.1)

      // Draw 3D cube wireframe
      const size = 100
      ctx.beginPath()
      ctx.rect(-size, -size, size * 2, size * 2)
      ctx.stroke()

      // Inner rotating shape
      ctx.save()
      ctx.rotate(-time * 0.8)
      ctx.strokeStyle = "rgba(168, 85, 247, 0.4)"
      ctx.beginPath()
      ctx.arc(0, 0, 60, 0, Math.PI * 2)
      ctx.stroke()
      ctx.restore()

      ctx.restore()
      ctx.restore()

      // Update and draw particles
      particles.forEach((particle) => {
        // Update position
        particle.x += particle.vx
        particle.y += particle.vy
        particle.z += particle.vz
        particle.rotation += particle.rotationSpeed

        // Wrap around screen
        if (particle.x < 0) particle.x = canvas.width
        if (particle.x > canvas.width) particle.x = 0
        if (particle.y < 0) particle.y = canvas.height
        if (particle.y > canvas.height) particle.y = 0

        // 3D perspective effect
        const perspective = 1000
        const scale = perspective / (perspective + particle.z)
        const x = particle.x * scale
        const y = particle.y * scale

        // Draw particle with 3D effect
        ctx.save()
        ctx.translate(x, y)
        ctx.rotate(particle.rotation)
        ctx.fillStyle = particle.color
        ctx.globalAlpha = scale * 0.8

        const particleSize = particle.size * scale
        ctx.fillRect(-particleSize / 2, -particleSize / 2, particleSize, particleSize)

        ctx.restore()
      })

      // Draw connecting lines between nearby particles
      ctx.strokeStyle = "rgba(59, 130, 246, 0.1)"
      ctx.lineWidth = 1
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 100) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.globalAlpha = ((100 - distance) / 100) * 0.3
            ctx.stroke()
          }
        }
      }

      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)" }}
    />
  )
}
