"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, Float, Text3D, Environment, Sphere, Box } from "@react-three/drei"
import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import type * as THREE from "three"

function FloatingGeometry({ position, color }: { position: [number, number, number]; color: string }) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime) * 0.3
      meshRef.current.rotation.y = Math.cos(state.clock.elapsedTime) * 0.2
    }
  })

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Box ref={meshRef} position={position} args={[0.5, 0.5, 0.5]}>
        <meshStandardMaterial color={color} transparent opacity={0.7} />
      </Box>
    </Float>
  )
}

function AnimatedText() {
  const textRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (textRef.current) {
      textRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
    }
  })

  return (
    <group ref={textRef}>
      <Text3D
        font="/fonts/Geist_Bold.json"
        size={1.2}
        height={0.2}
        curveSegments={12}
        bevelEnabled
        bevelThickness={0.02}
        bevelSize={0.02}
        bevelOffset={0}
        bevelSegments={5}
        position={[-2.5, 0, 0]}
      >
        HARI P
        <meshStandardMaterial color="#3b82f6" />
      </Text3D>
    </group>
  )
}

export default function Hero3DScene() {
  return (
    <div className="w-full h-screen">
      <Canvas camera={{ position: [0, 0, 8], fov: 75 }}>
        <Environment preset="night" />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#3b82f6" />

        <AnimatedText />

        <FloatingGeometry position={[3, 2, -2]} color="#3b82f6" />
        <FloatingGeometry position={[-3, -1, -1]} color="#8b5cf6" />
        <FloatingGeometry position={[2, -2, 1]} color="#06b6d4" />
        <FloatingGeometry position={[-2, 1, 2]} color="#10b981" />

        <Float speed={1} rotationIntensity={0.5} floatIntensity={1}>
          <Sphere position={[0, -3, -3]} args={[0.3]}>
            <meshStandardMaterial color="#f59e0b" transparent opacity={0.6} />
          </Sphere>
        </Float>

        <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2} />
      </Canvas>
    </div>
  )
}
