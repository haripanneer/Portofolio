"use client"

import { useEffect, useRef } from "react"

export default function Skills3DBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    // Tech-themed 3D elements
    const elements = Array.from({ length: 15 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      z: Math.random() * 100,
      rotationX: Math.random() * 360,
      rotationY: Math.random() * 360,
      rotationZ: Math.random() * 360,
      speedX: (Math.random() - 0.5) * 0.5,
      speedY: (Math.random() - 0.5) * 0.5,
      speedZ: (Math.random() - 0.5) * 0.3,
      rotSpeedX: (Math.random() - 0.5) * 2,
      rotSpeedY: (Math.random() - 0.5) * 2,
      rotSpeedZ: (Math.random() - 0.5) * 2,
      type: i % 4, // 0: code block, 1: gear, 2: circuit, 3: bracket
      size: 20 + Math.random() * 30,
      opacity: 0.1 + Math.random() * 0.3,
    }))

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      elements.forEach((element) => {
        // Update position
        element.x += element.speedX
        element.y += element.speedY
        element.z += element.speedZ

        // Update rotation
        element.rotationX += element.rotSpeedX
        element.rotationY += element.rotSpeedY
        element.rotationZ += element.rotSpeedZ

        // Wrap around screen
        if (element.x > canvas.width + 50) element.x = -50
        if (element.x < -50) element.x = canvas.width + 50
        if (element.y > canvas.height + 50) element.y = -50
        if (element.y < -50) element.y = canvas.height + 50

        // 3D perspective effect
        const scale = 1 + element.z / 100
        const perspective = 1000 / (1000 + element.z)

        ctx.save()
        ctx.translate(element.x, element.y)
        ctx.scale(scale * perspective, scale * perspective)
        ctx.rotate((element.rotationZ * Math.PI) / 180)
        ctx.globalAlpha = element.opacity * perspective

        // Draw different tech elements based on type
        ctx.strokeStyle = `hsl(${200 + element.type * 30}, 70%, 60%)`
        ctx.fillStyle = `hsla(${200 + element.type * 30}, 70%, 60%, 0.1)`
        ctx.lineWidth = 2

        switch (element.type) {
          case 0: // Code block
            ctx.strokeRect(-element.size / 2, -element.size / 2, element.size, element.size * 0.6)
            ctx.fillRect(-element.size / 2, -element.size / 2, element.size, element.size * 0.6)
            // Add code lines
            ctx.beginPath()
            for (let i = 0; i < 3; i++) {
              const y = -element.size / 4 + (i * element.size) / 6
              ctx.moveTo(-element.size / 3, y)
              ctx.lineTo(element.size / 3, y)
            }
            ctx.stroke()
            break

          case 1: // Gear
            ctx.beginPath()
            const teeth = 8
            const outerRadius = element.size / 2
            const innerRadius = outerRadius * 0.7
            for (let i = 0; i < teeth * 2; i++) {
              const angle = (i * Math.PI) / teeth
              const radius = i % 2 === 0 ? outerRadius : innerRadius
              const x = Math.cos(angle) * radius
              const y = Math.sin(angle) * radius
              if (i === 0) ctx.moveTo(x, y)
              else ctx.lineTo(x, y)
            }
            ctx.closePath()
            ctx.stroke()
            ctx.fill()
            // Inner circle
            ctx.beginPath()
            ctx.arc(0, 0, innerRadius * 0.5, 0, Math.PI * 2)
            ctx.stroke()
            break

          case 2: // Circuit pattern
            ctx.beginPath()
            // Draw circuit lines
            ctx.moveTo(-element.size / 2, 0)
            ctx.lineTo(-element.size / 4, 0)
            ctx.lineTo(-element.size / 4, -element.size / 4)
            ctx.lineTo(element.size / 4, -element.size / 4)
            ctx.lineTo(element.size / 4, element.size / 4)
            ctx.lineTo(element.size / 2, element.size / 4)
            ctx.stroke()
            // Add nodes
            ctx.beginPath()
            ctx.arc(-element.size / 4, -element.size / 4, 3, 0, Math.PI * 2)
            ctx.arc(element.size / 4, element.size / 4, 3, 0, Math.PI * 2)
            ctx.fill()
            break

          case 3: // Brackets
            ctx.beginPath()
            const bracketSize = element.size / 2
            // Left bracket
            ctx.moveTo(-bracketSize, -bracketSize)
            ctx.lineTo(-bracketSize * 0.7, -bracketSize)
            ctx.lineTo(-bracketSize * 0.7, bracketSize)
            ctx.lineTo(-bracketSize, bracketSize)
            // Right bracket
            ctx.moveTo(bracketSize, -bracketSize)
            ctx.lineTo(bracketSize * 0.7, -bracketSize)
            ctx.lineTo(bracketSize * 0.7, bracketSize)
            ctx.lineTo(bracketSize, bracketSize)
            ctx.stroke()
            break
        }

        ctx.restore()
      })

      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-30"
      style={{ background: "transparent" }}
    />
  )
}
