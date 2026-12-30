import { useMemo } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Html } from '@react-three/drei'
import * as THREE from 'three'

function Blade() {
  const geometry = useMemo(() => {
    const shape = new THREE.Shape()

    shape.moveTo(-0.45, 0)
    shape.bezierCurveTo(-0.45, 0.28, -0.1, 0.38, 0.25, 0.22)
    shape.bezierCurveTo(0.55, 0.1, 0.75, 0.02, 0.9, 0)
    shape.bezierCurveTo(0.55, -0.08, 0.1, -0.16, -0.2, -0.14)
    shape.bezierCurveTo(-0.38, -0.12, -0.45, -0.06, -0.45, 0)

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 2.8,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 3,
      steps: 40,
    })

    geo.center()
    geo.rotateX(Math.PI / 2)

    const position = geo.attributes.position
    const colors = []
    const color = new THREE.Color()

    for (let i = 0; i < position.count; i++) {
      let x = position.getX(i)
      const y = position.getY(i)
      let z = position.getZ(i)

      const t = THREE.MathUtils.clamp((y + 1.4) / 2.8, 0, 1)

      // Taper: bottom thick, top thin
      const scale = 1.2 - t * 0.55
      x = x * scale
      z = z * scale

      // Twist: top rotates more than bottom
      const angle = (t - 0.5) * 1.0
      const cos = Math.cos(angle)
      const sin = Math.sin(angle)
      const twistedX = x * cos - z * sin
      const twistedZ = x * sin + z * cos

      position.setXYZ(i, twistedX, y, twistedZ)

      // Temperature color
      if (t < 0.5) {
        color.setRGB(0, t * 2, 1 - t)
      } else {
        color.setRGB(1, 1 - (t - 0.5) * 1.6, 0)
      }
      colors.push(color.r, color.g, color.b)
    }

    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
    geo.computeVertexNormals()
    return geo
  }, [])

  return (
    <group rotation={[0, 0.4, 0]}>
      <mesh geometry={geometry}>
        <meshStandardMaterial vertexColors roughness={0.35} metalness={0.15} />
      </mesh>

      <Html position={[-0.8, 1.5, 0]}>
        <div style={{ color: 'white', fontSize: '12px', whiteSpace: 'nowrap' }}>
          Leading Edge: 1482 K
        </div>
      </Html>

      <Html position={[0.8, -1.5, 0]}>
        <div style={{ color: 'white', fontSize: '12px', whiteSpace: 'nowrap' }}>
          Trailing Edge
        </div>
      </Html>
    </group>
  )
}

function TurbineBlade() {
  return (
    <div style={{ height: '450px', background: '#111' }}>
      <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }}>
        <ambientLight intensity={0.8} />
        <pointLight position={[5, 5, 5]} intensity={80} />
        <pointLight position={[-5, -3, 3]} intensity={30} />
        <Blade />
        <OrbitControls enableDamping />
      </Canvas>
    </div>
  )
}

export default TurbineBlade
