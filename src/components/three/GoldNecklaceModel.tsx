import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'

export interface ScrollState {
  progress: number
}

interface GoldNecklaceModelProps {
  scrollState: React.MutableRefObject<ScrollState>
  reducedMotion: boolean
}

export function GoldNecklaceModel({ scrollState, reducedMotion }: GoldNecklaceModelProps) {
  const rootRef = useRef<THREE.Group>(null)
  const pendantRef = useRef<THREE.Group>(null)
  const pointerTarget = useRef({ x: 0, y: 0 })
  const { size } = useThree()
  const isMobile = size.width < 768
  const isTablet = size.width >= 768 && size.width < 1100

  // Shared physically-based luxury materials
  const materials = useMemo(() => {
    const polishedGold = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#D8B44B'),
      metalness: 1.0,
      roughness: 0.16,
      clearcoat: 0.35,
      clearcoatRoughness: 0.14,
      reflectivity: 1.0,
      envMapIntensity: 1.9,
    })

    const antiqueGold = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#A67C30'),
      metalness: 0.96,
      roughness: 0.34,
      clearcoat: 0.15,
      envMapIntensity: 1.4,
    })

    const champagneGold = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#E5C97B'),
      metalness: 1.0,
      roughness: 0.12,
      clearcoat: 0.45,
      clearcoatRoughness: 0.1,
      envMapIntensity: 2.1,
    })

    const rubyGem = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#7C0E1B'),
      emissive: new THREE.Color('#2B0308'),
      emissiveIntensity: 0.35,
      metalness: 0.05,
      roughness: 0.06,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      ior: 1.77,
      reflectivity: 0.95,
      envMapIntensity: 2.2,
    })

    const diamondAccent = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#FFFDF7'),
      metalness: 0.1,
      roughness: 0.02,
      clearcoat: 1.0,
      ior: 2.4,
      envMapIntensity: 3.0,
    })

    return { polishedGold, antiqueGold, champagneGold, rubyGem, diamondAccent }
  }, [])

  // Dispose materials on unmount
  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose())
    }
  }, [materials])

  // Graceful 3D catenary necklace curve
  const {
    outerTubeGeo,
    innerTubeGeo,
    chainLinks,
    granulationBeads,
    pendantPetals,
    haloDiamonds,
    hangingDrops,
  } = useMemo(() => {
    const outerPoints: THREE.Vector3[] = []
    const innerPoints: THREE.Vector3[] = []
    const segments = 64

    for (let i = 0; i <= segments; i++) {
      const t = i / segments // 0 to 1
      const angle = Math.PI * 0.12 + t * Math.PI * 0.76 // graceful U-drape
      const x = Math.cos(angle) * 2.05
      const y = -Math.sin(angle) * 2.25 + 1.05
      // Subtle 3D collar curvature (wraps gently backward at the top)
      const z = Math.sin(angle) * 0.55 - 0.35

      outerPoints.push(new THREE.Vector3(x, y, z))
      innerPoints.push(new THREE.Vector3(x * 0.91, y + 0.16, z + 0.04))
    }

    const outerCurve = new THREE.CatmullRomCurve3(outerPoints)
    const innerCurve = new THREE.CatmullRomCurve3(innerPoints)

    const outerTube = new THREE.TubeGeometry(outerCurve, 120, 0.042, 16, false)
    const innerTube = new THREE.TubeGeometry(innerCurve, 100, 0.028, 12, false)

    // Interlocking gold collar links along the curve
    const links: { pos: [number, number, number]; rot: [number, number, number]; scale: number }[] = []
    const linkCount = 46
    for (let i = 2; i < linkCount - 2; i++) {
      const u = i / (linkCount - 1)
      const pt = outerCurve.getPointAt(u)
      const tangent = outerCurve.getTangentAt(u)
      const angleZ = Math.atan2(tangent.y, tangent.x)
      // Taper slightly toward the clasp
      const centerWeight = Math.sin(u * Math.PI)
      links.push({
        pos: [pt.x, pt.y, pt.z],
        rot: [Math.PI * 0.15, 0, angleZ],
        scale: 0.65 + centerWeight * 0.55,
      })
    }

    // Gold granulation beads (rava) along the lower arc
    const beads: { pos: [number, number, number]; radius: number }[] = []
    const beadCount = 34
    for (let i = 4; i <= beadCount - 4; i++) {
      const u = i / beadCount
      const pt = outerCurve.getPointAt(u)
      const centerWeight = Math.sin(u * Math.PI)
      beads.push({
        pos: [pt.x * 1.045, pt.y - 0.08 * centerWeight, pt.z + 0.05],
        radius: 0.032 + centerWeight * 0.028,
      })
    }

    // Ornate lotus pendant petals (12 sculpted petals around the central medallion)
    const petals: { angle: number; dist: number; scale: [number, number, number] }[] = []
    const petalCount = 12
    for (let i = 0; i < petalCount; i++) {
      const angle = (i / petalCount) * Math.PI * 2
      petals.push({
        angle,
        dist: 0.34,
        scale: [0.11, 0.22, 0.06],
      })
    }

    // Micro diamond-cut halo accents
    const diamonds: { pos: [number, number, number] }[] = []
    const diamondCount = 16
    for (let i = 0; i < diamondCount; i++) {
      const angle = (i / diamondCount) * Math.PI * 2
      diamonds.push({
        pos: [Math.cos(angle) * 0.23, Math.sin(angle) * 0.23, 0.095],
      })
    }

    // 5 delicate suspended gold drops at the bottom of the pendant
    const drops: { pos: [number, number, number]; length: number }[] = [
      { pos: [-0.28, -0.44, 0.02], length: 0.14 },
      { pos: [-0.15, -0.52, 0.03], length: 0.19 },
      { pos: [0, -0.57, 0.04], length: 0.24 },
      { pos: [0.15, -0.52, 0.03], length: 0.19 },
      { pos: [0.28, -0.44, 0.02], length: 0.14 },
    ]

    return {
      outerTubeGeo: outerTube,
      innerTubeGeo: innerTube,
      chainLinks: links,
      granulationBeads: beads,
      pendantPetals: petals,
      haloDiamonds: diamonds,
      hangingDrops: drops,
    }
  }, [])

  // Dispose procedural geometries on unmount
  useEffect(() => {
    return () => {
      outerTubeGeo.dispose()
      innerTubeGeo.dispose()
    }
  }, [outerTubeGeo, innerTubeGeo])

  useFrame((state, delta) => {
    if (!rootRef.current) return
    const t = state.clock.getElapsedTime()
    const p = scrollState.current.progress // 0..1 across the 5-scene scroll journey

    // Smooth pointer parallax
    pointerTarget.current.x = THREE.MathUtils.lerp(
      pointerTarget.current.x,
      reducedMotion ? 0 : state.pointer.x * 0.18,
      Math.min(delta * 4, 1),
    )
    pointerTarget.current.y = THREE.MathUtils.lerp(
      pointerTarget.current.y,
      reducedMotion ? 0 : state.pointer.y * 0.12,
      Math.min(delta * 4, 1),
    )

    // Responsive 5-scene scroll choreography:
    // Mobile: centered gracefully in the lower half beneath hero copy/CTAs with zero clipping
    // Tablet: balanced right-offset framing
    // Desktop: framed cleanly on the right margin
    let targetRotY = pointerTarget.current.x
    let targetRotX = -pointerTarget.current.y * 0.6
    let targetPosX = isMobile ? 0 : isTablet ? 0.95 : 1.48
    let targetPosY = isMobile ? -0.06 : isTablet ? 0.2 : 0.34
    let targetPosZ = 0
    let targetScale = isMobile ? 0.41 : isTablet ? 0.56 : 0.68

    if (isMobile) {
      if (p < 0.22) {
        const local = p / 0.22
        targetPosX = 0
        targetPosY = THREE.MathUtils.lerp(-0.06, 0.0, local)
        targetScale = THREE.MathUtils.lerp(0.41, 0.46, local)
        targetRotY += THREE.MathUtils.lerp(-0.14, 0.12, local)
      } else if (p < 0.48) {
        const local = (p - 0.22) / 0.26
        targetPosX = 0
        targetPosY = THREE.MathUtils.lerp(0.0, 0.08, local)
        targetScale = THREE.MathUtils.lerp(0.46, 0.52, local)
        targetRotY += THREE.MathUtils.lerp(0.12, 0.58, local)
        targetRotX += THREE.MathUtils.lerp(0.0, 0.08, local)
      } else if (p < 0.74) {
        const local = (p - 0.48) / 0.26
        const smooth = Math.sin(local * Math.PI * 0.5)
        targetPosX = 0
        targetPosY = THREE.MathUtils.lerp(0.08, 0.52, smooth)
        targetPosZ = THREE.MathUtils.lerp(0.0, 1.15, smooth)
        targetScale = THREE.MathUtils.lerp(0.52, 0.56, smooth)
        targetRotY += THREE.MathUtils.lerp(0.58, 0.06, smooth)
        targetRotX += THREE.MathUtils.lerp(0.08, -0.05, smooth)
      } else if (p < 0.88) {
        const local = (p - 0.74) / 0.14
        targetPosX = 0
        targetPosY = THREE.MathUtils.lerp(0.52, 0.02, local)
        targetPosZ = THREE.MathUtils.lerp(1.15, 0.15, local)
        targetScale = THREE.MathUtils.lerp(0.56, 0.46, local)
        targetRotY += THREE.MathUtils.lerp(0.06, -0.45, local)
      } else {
        const local = (p - 0.88) / 0.12
        targetPosX = 0
        targetPosY = THREE.MathUtils.lerp(0.02, 1.45, local)
        targetPosZ = THREE.MathUtils.lerp(0.15, -1.0, local)
        targetScale = THREE.MathUtils.lerp(0.46, 0.32, local)
        targetRotY += THREE.MathUtils.lerp(-0.45, -0.7, local)
      }
    } else {
      const startX = isTablet ? 0.95 : 1.48
      const baseScale = isTablet ? 0.56 : 0.68
      if (p < 0.22) {
        const local = p / 0.22
        targetPosX = THREE.MathUtils.lerp(startX, startX * 0.78, local)
        targetPosY = THREE.MathUtils.lerp(0.34, 0.28, local)
        targetScale = THREE.MathUtils.lerp(baseScale, baseScale + 0.06, local)
        targetRotY += THREE.MathUtils.lerp(-0.22, 0.08, local)
      } else if (p < 0.46) {
        const local = (p - 0.22) / 0.24
        targetPosX = THREE.MathUtils.lerp(startX * 0.78, startX * 0.5, local)
        targetPosY = THREE.MathUtils.lerp(0.28, 0.32, local)
        targetScale = THREE.MathUtils.lerp(baseScale + 0.06, baseScale + 0.12, local)
        targetRotY += THREE.MathUtils.lerp(0.08, 0.62, local)
        targetRotX += THREE.MathUtils.lerp(0.0, 0.1, local)
      } else if (p < 0.72) {
        const local = (p - 0.46) / 0.26
        const smooth = Math.sin(local * Math.PI * 0.5)
        targetPosX = THREE.MathUtils.lerp(startX * 0.5, startX * 0.38, smooth)
        targetPosY = THREE.MathUtils.lerp(0.32, 1.02, smooth)
        targetPosZ = THREE.MathUtils.lerp(0.0, 1.55, smooth)
        targetScale = THREE.MathUtils.lerp(baseScale + 0.12, baseScale + 0.16, smooth)
        targetRotY += THREE.MathUtils.lerp(0.62, 0.08, smooth)
        targetRotX += THREE.MathUtils.lerp(0.1, -0.06, smooth)
      } else if (p < 0.88) {
        const local = (p - 0.72) / 0.16
        targetPosX = THREE.MathUtils.lerp(startX * 0.38, startX * 0.65, local)
        targetPosY = THREE.MathUtils.lerp(1.02, 0.34, local)
        targetPosZ = THREE.MathUtils.lerp(1.55, 0.25, local)
        targetScale = THREE.MathUtils.lerp(baseScale + 0.16, baseScale + 0.06, local)
        targetRotY += THREE.MathUtils.lerp(0.08, -0.52, local)
        targetRotX += THREE.MathUtils.lerp(-0.06, 0.05, local)
      } else {
        const local = (p - 0.88) / 0.12
        targetPosX = THREE.MathUtils.lerp(startX * 0.65, startX * 0.72, local)
        targetPosY = THREE.MathUtils.lerp(0.34, 1.75, local)
        targetPosZ = THREE.MathUtils.lerp(0.25, -1.2, local)
        targetRotY += THREE.MathUtils.lerp(-0.52, -0.78, local)
        targetScale = THREE.MathUtils.lerp(baseScale + 0.06, baseScale * 0.75, local)
      }
    }

    // Gentle floating breath when motion is allowed
    const floatY = reducedMotion ? 0 : Math.sin(t * 0.9) * 0.045
    const floatRotZ = reducedMotion ? 0 : Math.sin(t * 0.55) * 0.018

    const damp = Math.min(delta * 5, 1)
    rootRef.current.position.x = THREE.MathUtils.lerp(rootRef.current.position.x, targetPosX, damp)
    rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, targetPosY + floatY, damp)
    rootRef.current.position.z = THREE.MathUtils.lerp(rootRef.current.position.z, targetPosZ, damp)
    rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetRotX, damp)
    rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, damp)
    rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, floatRotZ, damp)
    rootRef.current.scale.setScalar(THREE.MathUtils.lerp(rootRef.current.scale.x, targetScale, damp))
  })

  return (
    <group
      ref={rootRef}
      position={[isMobile ? 0 : isTablet ? 0.95 : 1.48, isMobile ? -0.06 : 0.34, 0]}
      scale={isMobile ? 0.41 : isTablet ? 0.56 : 0.68}
    >
      {/* Main braided gold collar tubes */}
      <mesh geometry={outerTubeGeo} material={materials.polishedGold} castShadow receiveShadow />
      <mesh geometry={innerTubeGeo} material={materials.champagneGold} castShadow receiveShadow />

      {/* Articulated gold links */}
      {chainLinks.map((link, idx) => (
        <mesh
          key={`link-${idx}`}
          position={link.pos}
          rotation={link.rot}
          scale={[link.scale, link.scale * 0.7, link.scale]}
          material={idx % 2 === 0 ? materials.polishedGold : materials.antiqueGold}
          castShadow
        >
          <torusGeometry args={[0.075, 0.022, 10, 20]} />
        </mesh>
      ))}

      {/* Gold granulation beads (rava detailing) */}
      {granulationBeads.map((bead, idx) => (
        <mesh
          key={`bead-${idx}`}
          position={bead.pos}
          material={idx % 3 === 0 ? materials.champagneGold : materials.polishedGold}
          castShadow
        >
          <sphereGeometry args={[bead.radius, 14, 14]} />
        </mesh>
      ))}

      {/* Central Ornate Heritage Pendant */}
      <group ref={pendantRef} position={[0, -1.26, 0.22]}>
        {/* Bail connecting pendant to necklace */}
        <mesh position={[0, 0.44, -0.02]} material={materials.polishedGold} castShadow>
          <torusGeometry args={[0.11, 0.032, 12, 24]} />
        </mesh>

        {/* Outer filigree medallion ring */}
        <mesh material={materials.antiqueGold} castShadow receiveShadow>
          <torusGeometry args={[0.42, 0.042, 16, 48]} />
        </mesh>

        {/* Inner polished bezel frame */}
        <mesh position={[0, 0, 0.03]} material={materials.polishedGold} castShadow>
          <torusGeometry args={[0.28, 0.035, 16, 40]} />
        </mesh>

        {/* Backplate medallion disc */}
        <mesh position={[0, 0, -0.02]} rotation={[Math.PI / 2, 0, 0]} material={materials.antiqueGold} castShadow>
          <cylinderGeometry args={[0.38, 0.36, 0.045, 36]} />
        </mesh>

        {/* Sculpted lotus petals */}
        {pendantPetals.map((petal, idx) => (
          <mesh
            key={`petal-${idx}`}
            position={[Math.cos(petal.angle) * petal.dist, Math.sin(petal.angle) * petal.dist, 0.035]}
            rotation={[0, 0, petal.angle - Math.PI / 2]}
            scale={petal.scale}
            material={idx % 2 === 0 ? materials.polishedGold : materials.champagneGold}
            castShadow
          >
            <sphereGeometry args={[1, 14, 14]} />
          </mesh>
        ))}

        {/* Micro diamond-cut halo */}
        {haloDiamonds.map((d, idx) => (
          <mesh key={`dia-${idx}`} position={d.pos} material={materials.diamondAccent}>
            <octahedronGeometry args={[0.026, 0]} />
          </mesh>
        ))}

        {/* Central Bezel-Set Cabochon Ruby */}
        <mesh position={[0, 0, 0.06]} scale={[1, 1.12, 0.55]} material={materials.rubyGem} castShadow>
          <sphereGeometry args={[0.175, 28, 28]} />
        </mesh>

        {/* Gold bezel collar around ruby */}
        <mesh position={[0, 0, 0.055]} scale={[1, 1.12, 1]} material={materials.champagneGold}>
          <torusGeometry args={[0.178, 0.022, 14, 36]} />
        </mesh>

        {/* Suspended gold teardrop jhumka drops */}
        {hangingDrops.map((drop, idx) => (
          <group key={`drop-${idx}`} position={drop.pos}>
            <mesh position={[0, drop.length * 0.45, 0]} material={materials.antiqueGold}>
              <cylinderGeometry args={[0.012, 0.012, drop.length, 8]} />
            </mesh>
            <mesh position={[0, -0.02, 0]} scale={[0.75, 1.2, 0.75]} material={materials.champagneGold} castShadow>
              <sphereGeometry args={[0.055, 16, 16]} />
            </mesh>
            <mesh position={[0, -0.09, 0]} material={materials.polishedGold}>
              <sphereGeometry args={[0.022, 12, 12]} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  )
}
