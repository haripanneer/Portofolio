"use client"

import { useEffect, useRef } from "react"

export default function Experience3DBackground() {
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

    // Professional-themed 3D elements
    const elements = Array.from({ length: 12 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      z: Math.random() * 100,
      rotationX: Math.random() * 360,
      rotationY: Math.random() * 360,
      rotationZ: Math.random() * 360,
      speedX: (Math.random() - 0.5) * 0.3,
      speedY: (Math.random() - 0.5) * 0.3,
      speedZ: (Math.random() - 0.5) * 0.2,
      rotSpeedX: (Math.random() - 0.5) * 1,
      rotSpeedY: (Math.random() - 0.5) * 1,
      rotSpeedZ: (Math.random() - 0.5) * 1,
      type: i % 3, // 0: briefcase, 1: document, 2: timeline node
      size: 25 + Math.random() * 35,
      opacity: 0.15 + Math.random() * 0.25,
    }))

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      elements.forEach((element) => {
        // Update position and rotation
        element.x += element.speedX
        element.y += element.speedY
        element.z += element.speedZ
        element.rotationX += element.rotSpeedX
        element.rotationY += element.rotSpeedY
        element.rotationZ += element.rotSpeedZ

        // Wrap around screen
        if (element.x > canvas.width + 50) element.x = -50
        if (element.x < -50) element.x = canvas.width + 50
        if (element.y > canvas.height + 50) element.y = -50
        if (element.y < -50) element.y = canvas.height + 50

        // 3D perspective
        const scale = 1 + element.z / 100
        const perspective = 1000 / (1000 + element.z)

        ctx.save()
        ctx.translate(element.x, element.y)
        ctx.scale(scale * perspective, scale * perspective)
        ctx.rotate((element.rotationZ * Math.PI) / 180)
        ctx.globalAlpha = element.opacity * perspective

        ctx.strokeStyle = `hsl(${280 + element.type * 20}, 60%, 65%)`
        ctx.fillStyle = `hsla(${280 + element.type * 20}, 60%, 65%, 0.1)`
        ctx.lineWidth = 2

        switch (element.type) {
          case 0: // Briefcase
            const briefcaseWidth = element.size
            const briefcaseHeight = element.size * 0.7
            ctx.strokeRect(-briefcaseWidth / 2, -briefcaseHeight / 2, briefcaseWidth, briefcaseHeight)
            ctx.fillRect(-briefcaseWidth / 2, -briefcaseHeight / 2, briefcaseWidth, briefcaseHeight)
            // Handle
            ctx.beginPath()
            ctx.arc(0, -briefcaseHeight / 2 - 5, 8, 0, Math.PI, true)
            ctx.stroke()
            // Lock
            ctx.beginPath()
            ctx.arc(0, 0, 3, 0, Math.PI * 2)
            ctx.fill()
            break

          case 1: // Document
            const docWidth = element.size * 0.8
            const docHeight = element.size
            ctx.strokeRect(-docWidth / 2, -docHeight / 2, docWidth, docHeight)
            ctx.fillRect(-docWidth / 2, -docHeight / 2, docWidth, docHeight)
            // Document lines
            ctx.beginPath()
            for (let i = 0; i < 4; i++) {
              const y = -docHeight / 3 + (i * docHeight) / 6
              ctx.moveTo(-docWidth / 3, y)
              ctx.lineTo(docWidth / 3, y)
            }
            ctx.stroke()
            // Folded corner
            ctx.beginPath()
            ctx.moveTo(docWidth / 2 - 10, -docHeight / 2)
            ctx.lineTo(docWidth / 2, -docHeight / 2 + 10)
            ctx.lineTo(docWidth / 2, -docHeight / 2)
            ctx.closePath()
            ctx.stroke()
            break

          case 2: // Timeline node
            ctx.beginPath()
            ctx.arc(0, 0, element.size / 3, 0, Math.PI * 2)
            ctx.stroke()
            ctx.fill()
            // Connected lines
            ctx.beginPath()
            ctx.moveTo(-element.size / 2, 0)
            ctx.lineTo(-element.size / 3, 0)
            ctx.moveTo(element.size / 3, 0)
            ctx.lineTo(element.size / 2, 0)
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
      className="absolute inset-0 w-full h-full pointer-events-none opacity-25"
      style={{ background: "transparent" }}
    />
  )
}
