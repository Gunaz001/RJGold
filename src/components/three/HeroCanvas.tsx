import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer } from '@react-three/drei'
import { GoldNecklaceModel, type ScrollState } from './GoldNecklaceModel'

interface HeroCanvasProps {
  scrollState: React.MutableRefObject<ScrollState>
  reducedMotion: boolean
}

export default function HeroCanvas({ scrollState, reducedMotion }: HeroCanvasProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0, 0.1, 5.4], fov: 36 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      className="h-full w-full"
    >
      <Suspense fallback={null}>
        {/* Warm luxury studio lighting rig */}
        <ambientLight intensity={0.55} color="#FFF6E0" />
        <spotLight
          position={[4, 6, 5]}
          angle={0.45}
          penumbra={0.85}
          intensity={3.6}
          color="#FFE7B3"
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <spotLight
          position={[-4, 3, 5]}
          angle={0.55}
          penumbra={1}
          intensity={2.4}
          color="#E5C97B"
        />
        {/* Crisp rim light to sculpt the obsidian mannequin silhouette & collarbone */}
        <spotLight
          position={[0.5, 5.5, -4.5]}
          angle={0.65}
          penumbra={0.9}
          intensity={4.2}
          color="#FFF3D6"
        />
        <pointLight position={[1.5, -2.5, 3.5]} intensity={1.5} color="#D4AF37" />

        {/* Procedural Studio Environment Map for liquid-gold reflections (zero external HDRI dependency) */}
        <Environment resolution={256} frames={1}>
          <Lightformer
            form="rect"
            intensity={3.8}
            color="#FFF4D6"
            position={[0, 5, 4]}
            rotation={[Math.PI / 3, 0, 0]}
            scale={[9, 4, 1]}
          />
          <Lightformer
            form="rect"
            intensity={3.0}
            color="#F5DFAA"
            position={[2, 1, 6]}
            rotation={[0, 0, 0]}
            scale={[6, 4, 1]}
          />
          <Lightformer
            form="rect"
            intensity={2.8}
            color="#E8C67A"
            position={[-6, 1, 3]}
            rotation={[0, Math.PI / 2.5, 0]}
            scale={[5, 6, 1]}
          />
          <Lightformer
            form="rect"
            intensity={3.0}
            color="#FFFDF7"
            position={[6, 2, 3]}
            rotation={[0, -Math.PI / 2.5, 0]}
            scale={[4, 7, 1]}
          />
          <Lightformer
            form="ring"
            intensity={1.8}
            color="#D4AF37"
            position={[1, -4, 2]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={6}
          />
        </Environment>

        <GoldNecklaceModel scrollState={scrollState} reducedMotion={reducedMotion} />

        <ContactShadows
          position={[1.3, -1.85, 0]}
          opacity={0.42}
          scale={7}
          blur={2.8}
          far={4.5}
          color="#0A0704"
        />
      </Suspense>
    </Canvas>
  )
}
