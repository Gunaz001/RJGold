import { useEffect, useMemo } from 'react'
import * as THREE from 'three'

/**
 * Classic luxury royal-crimson velvet jewellery necklace display bust,
 * featuring a plush physical-sheen velvet material, cushioned oval neck crown,
 * gently reclined teardrop/shield chest form, and matching velvet pedestal base.
 */
export function NeckMannequin() {
  const { bustGeometry, baseGeometry, materials } = useMemo(() => {
    // Authentic plush crimson-burgundy velvet using Three.js physical sheen
    const crimsonVelvet = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#5A0B1B'),
      roughness: 0.92,
      metalness: 0.0,
      sheen: 1.0,
      sheenRoughness: 0.52,
      sheenColor: new THREE.Color('#D6455D'),
      envMapIntensity: 0.65,
    })

    // Slightly deeper velvet for the recessed base & back easel support
    const deepVelvet = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#3D0611'),
      roughness: 0.95,
      metalness: 0.0,
      sheen: 0.85,
      sheenRoughness: 0.6,
      sheenColor: new THREE.Color('#A82D44'),
      envMapIntensity: 0.5,
    })

    // Subtle champagne-gold accent trim on the base rim
    const goldTrim = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#C5A15A'),
      metalness: 0.96,
      roughness: 0.22,
      envMapIntensity: 1.5,
    })

    // Parametric classic jewellery display bust:
    // Top: cushioned oval neck crown -> curved neck -> wide rounded upper chest -> tapering softly to a rounded V-point at the bottom
    const radialSegments = 64
    const heightSegments = 52
    const bustGeo = new THREE.BufferGeometry()

    const positions: number[] = []
    const uvs: number[] = []
    const indices: number[] = []

    // Profile: [y, halfWidthX, frontDepthZ, backDepthZ, zCenter]
    // Reclines gently backward as y rises (classic boutique bust angle)
    const profile: [number, number, number, number, number][] = [
      [-1.98, 0.02, 0.02, 0.02, 0.14], // smooth rounded bottom apex
      [-1.88, 0.34, 0.20, 0.16, 0.14], // lower teardrop tip
      [-1.62, 0.78, 0.32, 0.22, 0.12], // lower shield curve
      [-1.24, 1.18, 0.42, 0.25, 0.08], // mid chest
      [-0.80, 1.48, 0.46, 0.26, 0.02], // widest chest / shoulders
      [-0.42, 1.56, 0.44, 0.26, -0.05], // upper rounded shoulder flare
      [-0.12, 1.38, 0.40, 0.25, -0.13], // shoulder taper into neck
      [0.14, 0.96, 0.38, 0.26, -0.22], // neck base curve
      [0.44, 0.78, 0.39, 0.28, -0.30], // mid neck column
      [0.72, 0.76, 0.40, 0.30, -0.36], // upper neck rim
      [0.82, 0.72, 0.38, 0.28, -0.38], // cushioned bevel edge
      [0.88, 0.48, 0.26, 0.20, -0.40], // flat-domed velvet crown top
      [0.91, 0.01, 0.01, 0.01, -0.41], // closed center cap
    ]

    const sampleProfile = (v: number): [number, number, number, number, number] => {
      const scaled = v * (profile.length - 1)
      const i0 = Math.min(Math.floor(scaled), profile.length - 2)
      const i1 = i0 + 1
      const t = scaled - i0
      const s = t * t * (3 - 2 * t)
      return [
        THREE.MathUtils.lerp(profile[i0][0], profile[i1][0], s),
        THREE.MathUtils.lerp(profile[i0][1], profile[i1][1], s),
        THREE.MathUtils.lerp(profile[i0][2], profile[i1][2], s),
        THREE.MathUtils.lerp(profile[i0][3], profile[i1][3], s),
        THREE.MathUtils.lerp(profile[i0][4], profile[i1][4], s),
      ]
    }

    for (let iy = 0; iy <= heightSegments; iy++) {
      const v = iy / heightSegments
      const [y, rx, fz, bz, zc] = sampleProfile(v)

      for (let ix = 0; ix <= radialSegments; ix++) {
        const u = ix / radialSegments
        const theta = u * Math.PI * 2
        const sinT = Math.sin(theta)
        const cosT = Math.cos(theta)

        const x = sinT * rx
        // Rounded pillowed front, slightly flatter back
        const zDepth = cosT >= 0 ? fz : bz
        const z = zc + cosT * zDepth

        // Subtle forward slant on the top velvet crown cap (like the reference stand)
        let yAdj = y
        if (v > 0.72) {
          const topWeight = THREE.MathUtils.smoothstep(v, 0.72, 0.96)
          yAdj -= cosT * 0.14 * topWeight
        }

        // Gentle velvet piping ridge right around the top crown rim
        const rimBand = Math.exp(-Math.pow((v - 0.84) / 0.028, 2))
        const rimScale = 1 + rimBand * 0.035

        positions.push(x * rimScale, yAdj, z)
        uvs.push(u, v)
      }
    }

    const row = radialSegments + 1
    for (let iy = 0; iy < heightSegments; iy++) {
      for (let ix = 0; ix < radialSegments; ix++) {
        const a = iy * row + ix
        const b = a + 1
        const c = (iy + 1) * row + ix
        const d = c + 1
        indices.push(a, b, d)
        indices.push(a, d, c)
      }
    }

    bustGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    bustGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
    bustGeo.setIndex(indices)
    bustGeo.computeVertexNormals()

    // Plush oval velvet base cushion beneath the bust
    const baseGeo = new THREE.CylinderGeometry(1.05, 1.15, 0.16, 48)

    return {
      bustGeometry: bustGeo,
      baseGeometry: baseGeo,
      materials: { crimsonVelvet, deepVelvet, goldTrim },
    }
  }, [])

  useEffect(() => {
    return () => {
      bustGeometry.dispose()
      baseGeometry.dispose()
      Object.values(materials).forEach((m) => m.dispose())
    }
  }, [bustGeometry, baseGeometry, materials])

  return (
    <group position={[0, 0.05, -0.02]}>
      {/* Main plush crimson velvet jewellery bust */}
      <mesh geometry={bustGeometry} material={materials.crimsonVelvet} castShadow receiveShadow />

      {/* Rear velvet easel support stem connecting bust to base */}
      <mesh
        position={[0, -1.68, -0.34]}
        rotation={[0.32, 0, 0]}
        scale={[0.55, 1, 0.45]}
        material={materials.deepVelvet}
        castShadow
      >
        <cylinderGeometry args={[0.34, 0.46, 0.95, 24]} />
      </mesh>

      {/* Oval plush crimson velvet pedestal base */}
      <mesh
        geometry={baseGeometry}
        position={[0, -2.14, -0.14]}
        scale={[1, 1, 0.72]}
        material={materials.deepVelvet}
        receiveShadow
      />

      {/* Subtle hairline champagne-gold pedestal trim */}
      <mesh
        position={[0, -2.19, -0.14]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[1, 0.72, 1]}
        material={materials.goldTrim}
      >
        <torusGeometry args={[1.13, 0.012, 12, 64]} />
      </mesh>
    </group>
  )
}
