"use client"

import { useEffect, useRef } from "react"

export default function Projects3DBackground() {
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

    // Creative development-themed 3D elements
    const elements = Array.from({ length: 18 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      z: Math.random() * 100,
      rotationX: Math.random() * 360,
      rotationY: Math.random() * 360,
      rotationZ: Math.random() * 360,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: (Math.random() - 0.5) * 0.4,
      speedZ: (Math.random() - 0.5) * 0.3,
      rotSpeedX: (Math.random() - 0.5) * 2,
      rotSpeedY: (Math.random() - 0.5) * 2,
      rotSpeedZ: (Math.random() - 0.5) * 2,
      type: i % 4, // 0: cube, 1: sphere, 2: pyramid, 3: wireframe
      size: 15 + Math.random() * 25,
      opacity: 0.1 + Math.random() * 0.3,
      color: Math.random() * 360,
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

        ctx.strokeStyle = `hsl(${element.color}, 70%, 60%)`
        ctx.fillStyle = `hsla(${element.color}, 70%, 60%, 0.1)`
        ctx.lineWidth = 2

        switch (element.type) {
          case 0: // 3D Cube
            const cubeSize = element.size
            // Front face
            ctx.strokeRect(-cubeSize / 2, -cubeSize / 2, cubeSize, cubeSize)
            ctx.fillRect(-cubeSize / 2, -cubeSize / 2, cubeSize, cubeSize)
            // 3D effect lines
            ctx.beginPath()
            const offset = cubeSize * 0.3
            ctx.moveTo(-cubeSize / 2, -cubeSize / 2)
            ctx.lineTo(-cubeSize / 2 + offset, -cubeSize / 2 - offset)
            ctx.moveTo(cubeSize / 2, -cubeSize / 2)
            ctx.lineTo(cubeSize / 2 + offset, -cubeSize / 2 - offset)
            ctx.moveTo(cubeSize / 2, cubeSize / 2)
            ctx.lineTo(cubeSize / 2 + offset, cubeSize / 2 - offset)
            ctx.stroke()
            break

          case 1: // Sphere (wireframe)
            ctx.beginPath()
            ctx.arc(0, 0, element.size / 2, 0, Math.PI * 2)
            ctx.stroke()
            // Latitude lines
            for (let i = 1; i < 3; i++) {
              ctx.beginPath()
              ctx.ellipse(0, 0, element.size / 2, (element.size / 2) * Math.sin((i * Math.PI) / 3), 0, 0, Math.PI * 2)
              ctx.stroke()
            }
            // Longitude lines
            ctx.beginPath()
            ctx.ellipse(0, 0, element.size / 4, element.size / 2, 0, 0, Math.PI * 2)
            ctx.stroke()
            break

          case 2: // Pyramid
            const pyramidSize = element.size
            ctx.beginPath()
            // Base
            ctx.moveTo(-pyramidSize / 2, pyramidSize / 3)
            ctx.lineTo(pyramidSize / 2, pyramidSize / 3)
            ctx.lineTo(pyramidSize / 3, pyramidSize / 2)
            ctx.lineTo(-pyramidSize / 3, pyramidSize / 2)
            ctx.closePath()
            ctx.stroke()
            ctx.fill()
            // Edges to apex
            ctx.beginPath()
            ctx.moveTo(-pyramidSize / 2, pyramidSize / 3)
            ctx.lineTo(0, -pyramidSize / 2)
            ctx.moveTo(pyramidSize / 2, pyramidSize / 3)
            ctx.lineTo(0, -pyramidSize / 2)
            ctx.moveTo(0, pyramidSize / 2)
            ctx.lineTo(0, -pyramidSize / 2)
            ctx.stroke()
            break

          case 3: // Wireframe polyhedron
            const polySize = element.size / 2
            ctx.beginPath()
            // Draw interconnected lines forming a complex shape
            const points = 6
            for (let i = 0; i < points; i++) {
              const angle1 = (i * Math.PI * 2) / points
              const angle2 = ((i + 2) * Math.PI * 2) / points
              const x1 = Math.cos(angle1) * polySize
              const y1 = Math.sin(angle1) * polySize
              const x2 = Math.cos(angle2) * polySize * 0.6
              const y2 = Math.sin(angle2) * polySize * 0.6
              ctx.moveTo(x1, y1)
              ctx.lineTo(x2, y2)
              ctx.lineTo(0, 0)
            }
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
      className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
      style={{ background: "transparent" }}
    />
  )
}
