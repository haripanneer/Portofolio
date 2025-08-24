"use client"

import { useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float, Sphere, Box, Torus, Octahedron, Environment } from "@react-three/drei"
import type * as THREE from "three"

function FloatingShape({
  position,
  color,
  shape = "sphere",
  size = 1,
}: {
  position: [number, number, number]
  color: string
  shape?: "sphere" | "box" | "torus" | "octahedron"
  size?: number
}) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.2
      meshRef.current.rotation.y = Math.cos(state.clock.elapsedTime * 0.3) * 0.3
    }
  })

  const ShapeComponent = {
    sphere: Sphere,
    box: Box,
    torus: Torus,
    octahedron: Octahedron,
  }[shape]

  const shapeProps = {
    sphere: { args: [size] },
    box: { args: [size, size, size] },
    torus: { args: [size, size * 0.4] },
    octahedron: { args: [size] },
  }[shape]

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <ShapeComponent ref={meshRef} position={position} {...shapeProps}>
        <meshStandardMaterial color={color} transparent opacity={0.7} emissive={color} emissiveIntensity={0.2} />
      </ShapeComponent>
    </Float>
  )
}

export default function FloatingElements3D() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
        <Environment preset="city" />
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={0.8} />
        <pointLight position={[-10, -10, -10]} intensity={0.4} color="#8b5cf6" />

        <FloatingShape position={[4, 3, -2]} color="#3b82f6" shape="sphere" size={0.8} />
        <FloatingShape position={[-4, 2, -1]} color="#8b5cf6" shape="box" size={0.6} />
        <FloatingShape position={[3, -2, 1]} color="#10b981" shape="torus" size={0.7} />
        <FloatingShape position={[-3, -1, 2]} color="#f59e0b" shape="octahedron" size={0.5} />
        <FloatingShape position={[2, 4, -3]} color="#ef4444" shape="sphere" size={0.4} />
        <FloatingShape position={[-2, -3, 0]} color="#06b6d4" shape="box" size={0.5} />
      </Canvas>
    </div>
  )
}
