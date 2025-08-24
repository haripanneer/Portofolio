"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, Float, Text, Environment, Box } from "@react-three/drei"
import { useRef, useState } from "react"
import { useFrame } from "@react-three/fiber"
import type * as THREE from "three"

interface Project {
  title: string
  description: string
  position: [number, number, number]
  color: string
}

const projects: Project[] = [
  {
    title: "Student Data\nManagement",
    description: "React.js + Firebase",
    position: [0, 0, 0],
    color: "#3b82f6",
  },
  {
    title: "QR Code\nGenerator",
    description: "React.js + REST API",
    position: [4, 1, -2],
    color: "#8b5cf6",
  },
  {
    title: "Validation\nLogin Page",
    description: "HTML + CSS + JS",
    position: [-4, -1, 1],
    color: "#10b981",
  },
]

function ProjectCard({
  project,
  isHovered,
  onHover,
}: {
  project: Project
  isHovered: boolean
  onHover: (title: string | null) => void
}) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
      if (isHovered) {
        groupRef.current.scale.setScalar(1.1)
      } else {
        groupRef.current.scale.setScalar(1)
      }
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
      <group
        ref={groupRef}
        position={project.position}
        onPointerEnter={() => onHover(project.title)}
        onPointerLeave={() => onHover(null)}
      >
        <Box args={[3, 2, 0.2]}>
          <meshStandardMaterial
            color={project.color}
            transparent
            opacity={0.8}
            emissive={project.color}
            emissiveIntensity={isHovered ? 0.2 : 0.05}
          />
        </Box>

        <Text position={[0, 0.3, 0.11]} fontSize={0.3} color="white" anchorX="center" anchorY="middle" maxWidth={2.5}>
          {project.title}
        </Text>

        <Text
          position={[0, -0.3, 0.11]}
          fontSize={0.2}
          color="#e5e7eb"
          anchorX="center"
          anchorY="middle"
          maxWidth={2.5}
        >
          {project.description}
        </Text>
      </group>
    </Float>
  )
}

export default function Projects3D() {
  const [hoveredProject, setHoveredProject] = useState<string | null>(null)

  return (
    <div className="w-full h-[500px]">
      <Canvas camera={{ position: [6, 3, 6], fov: 60 }}>
        <Environment preset="warehouse" />
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, 5, -10]} intensity={0.5} color="#8b5cf6" />

        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
            isHovered={hoveredProject === project.title}
            onHover={setHoveredProject}
          />
        ))}

        <OrbitControls enableZoom={true} enablePan={false} />
      </Canvas>
    </div>
  )
}
