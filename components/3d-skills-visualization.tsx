"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, Float, Text, Environment, Cylinder, Sphere } from "@react-three/drei"
import { useRef, useState } from "react"
import { useFrame } from "@react-three/fiber"
import type * as THREE from "three"

interface Skill {
  name: string
  level: number
  position: [number, number, number]
  color: string
}

const skills: Skill[] = [
  { name: "React.js", level: 80, position: [0, 0, 0], color: "#61dafb" },
  { name: "JavaScript", level: 85, position: [3, 1, -1], color: "#f7df1e" },
  { name: "HTML/CSS", level: 90, position: [-3, 0.5, 1], color: "#e34f26" },
  { name: "TypeScript", level: 75, position: [1.5, -1.5, 2], color: "#3178c6" },
  { name: "MySQL", level: 70, position: [-2, -1, -2], color: "#4479a1" },
  { name: "Spring Boot", level: 65, position: [2.5, 2, 0.5], color: "#6db33f" },
]

function SkillOrb({
  skill,
  isHovered,
  onHover,
}: {
  skill: Skill
  isHovered: boolean
  onHover: (name: string | null) => void
}) {
  const meshRef = useRef<THREE.Mesh>(null)
  const scale = (skill.level / 100) * 2 + 0.5

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01
      if (isHovered) {
        meshRef.current.scale.setScalar(scale * 1.2)
      } else {
        meshRef.current.scale.setScalar(scale)
      }
    }
  })

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={0.5}>
      <group position={skill.position}>
        <Sphere
          ref={meshRef}
          args={[1, 32, 32]}
          onPointerEnter={() => onHover(skill.name)}
          onPointerLeave={() => onHover(null)}
        >
          <meshStandardMaterial
            color={skill.color}
            transparent
            opacity={0.8}
            emissive={skill.color}
            emissiveIntensity={isHovered ? 0.3 : 0.1}
          />
        </Sphere>

        {isHovered && (
          <Text position={[0, 2, 0]} fontSize={0.5} color="white" anchorX="center" anchorY="middle">
            {skill.name}
            {"\n"}
            {skill.level}%
          </Text>
        )}

        <Cylinder position={[0, -1.5, 0]} args={[0.1, 0.1, (skill.level / 100) * 3]} rotation={[0, 0, 0]}>
          <meshStandardMaterial color={skill.color} />
        </Cylinder>
      </group>
    </Float>
  )
}

export default function Skills3DVisualization() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)

  return (
    <div className="w-full h-[600px]">
      <Canvas camera={{ position: [8, 5, 8], fov: 60 }}>
        <Environment preset="city" />
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, 10, -10]} intensity={0.5} color="#3b82f6" />

        {skills.map((skill) => (
          <SkillOrb key={skill.name} skill={skill} isHovered={hoveredSkill === skill.name} onHover={setHoveredSkill} />
        ))}

        <OrbitControls enableZoom={true} enablePan={false} />
      </Canvas>
    </div>
  )
}
