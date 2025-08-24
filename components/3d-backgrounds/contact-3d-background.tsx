"use client"

import { useEffect, useRef } from "react"

export default function Contact3DBackground() {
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

    // Communication-themed 3D elements
    const elements = Array.from({ length: 10 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      z: Math.random() * 100,
      rotationX: Math.random() * 360,
      rotationY: Math.random() * 360,
      rotationZ: Math.random() * 360,
      speedX: (Math.random() - 0.5) * 0.2,
      speedY: (Math.random() - 0.5) * 0.2,
      speedZ: (Math.random() - 0.5) * 0.1,
      rotSpeedX: (Math.random() - 0.5) * 1,
      rotSpeedY: (Math.random() - 0.5) * 1,
      rotSpeedZ: (Math.random() - 0.5) * 1,
      type: i % 3, // 0: envelope, 1: phone, 2: network node
      size: 30 + Math.random() * 40,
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

        ctx.strokeStyle = `hsl(${160 + element.type * 40}, 60%, 65%)`
        ctx.fillStyle = `hsla(${160 + element.type * 40}, 60%, 65%, 0.1)`
        ctx.lineWidth = 2

        switch (element.type) {
          case 0: // Envelope
            const envWidth = element.size
            const envHeight = element.size * 0.7
            ctx.strokeRect(-envWidth / 2, -envHeight / 2, envWidth, envHeight)
            ctx.fillRect(-envWidth / 2, -envHeight / 2, envWidth, envHeight)
            // Envelope flap
            ctx.beginPath()
            ctx.moveTo(-envWidth / 2, -envHeight / 2)
            ctx.lineTo(0, 0)
            ctx.lineTo(envWidth / 2, -envHeight / 2)
            ctx.stroke()
            break

          case 1: // Phone
            const phoneWidth = element.size * 0.6
            const phoneHeight = element.size
            ctx.strokeRect(-phoneWidth / 2, -phoneHeight / 2, phoneWidth, phoneHeight)
            ctx.fillRect(-phoneWidth / 2, -phoneHeight / 2, phoneWidth, phoneHeight)
            // Screen
            ctx.strokeRect(-phoneWidth / 3, -phoneHeight / 3, (phoneWidth * 2) / 3, (phoneHeight * 2) / 3)
            // Home button
            ctx.beginPath()
            ctx.arc(0, phoneHeight / 3, 3, 0, Math.PI * 2)
            ctx.stroke()
            break

          case 2: // Network node
            ctx.beginPath()
            ctx.arc(0, 0, element.size / 4, 0, Math.PI * 2)
            ctx.stroke()
            ctx.fill()
            // Connection lines
            const connections = 6
            for (let i = 0; i < connections; i++) {
              const angle = (i * Math.PI * 2) / connections
              const x = Math.cos(angle) * (element.size / 2)
              const y = Math.sin(angle) * (element.size / 2)
              ctx.beginPath()
              ctx.moveTo(0, 0)
              ctx.lineTo(x, y)
              ctx.stroke()
              // End nodes
              ctx.beginPath()
              ctx.arc(x, y, 2, 0, Math.PI * 2)
              ctx.fill()
            }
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
      className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
      style={{ background: "transparent" }}
    />
  )
}
