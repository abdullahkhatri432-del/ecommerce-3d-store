import { useRef, useEffect } from "react"
import { Canvas } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import { useGLTF } from "@react-three/drei"

export const ThreeViewer = ({ modelUrl }: { modelUrl?: string }) => {
  if (!modelUrl) return null

  const { scene } = useGLTF(modelUrl)

  return (
    <Canvas
      camera={{ position: [0, 0, 2], fov: 60 }}
      style={{ width: "100%", height: "250px" }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 10, 5]} intensity={1} />
      <OrbitControls
        enableZoom
        enablePan
        enableRotate
        className="pointer-events-none"
      />
      {scene}
    </Canvas>
  )
}