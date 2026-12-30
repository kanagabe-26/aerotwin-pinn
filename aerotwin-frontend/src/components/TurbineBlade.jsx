import { useMemo, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Html } from '@react-three/drei'
import * as THREE from 'three'

function Blade({ time }) {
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

      const scale = 1.2 - t * 0.55
      x = x * scale
      z = z * scale

      const angle = (t - 0.5) * 1.0
      const cos = Math.cos(angle)
      const sin = Math.sin(angle)
      position.setXYZ(i, x * cos - z * sin, y, x * sin + z * cos)

      const heat = THREE.MathUtils.clamp(t * (0.25 + (time / 10) * 0.95), 0, 1)
      color.setHSL(0.66 - heat * 0.66, 1, 0.5)
      colors.push(color.r, color.g, color.b)
    }

    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
    geo.computeVertexNormals()
    return geo
  }, [time])

  const maxTemp = Math.round(650 + time * 83)

  return (
    <group rotation={[0, 0.4, 0]}>
      <mesh geometry={geometry}>
        <meshStandardMaterial vertexColors roughness={0.35} metalness={0.15} />
      </mesh>
      <Html position={[-0.8, 1.5, 0]}>
        <div style={{ color: 'white', fontSize: '12px', whiteSpace: 'nowrap' }}>
          Leading Edge: {maxTemp} K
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
  const [time, setTime] = useState(10)

  return (
    <div style={{ background: '#111', paddingBottom: '15px' }}>
      <div style={{ height: '450px' }}>
        <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }}>
          <ambientLight intensity={0.8} />
          <pointLight position={[5, 5, 5]} intensity={80} />
          <pointLight position={[-5, -3, 3]} intensity={30} />
          <Blade time={time} />
          <OrbitControls enableDamping />
        </Canvas>
      </div>

      <div style={{ color: 'white', padding: '0 25px', fontSize: '14px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Time: {time.toFixed(1)} s</span>
          <span>Heat Propagation</span>
        </div>
        <input
          type="range"
          min="0"
          max="10"
          step="0.1"
          value={time}
          onChange={(e) => setTime(Number(e.target.value))}
          style={{ width: '100%' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', color: '#aaa' }}>
          <span>0s</span>
          <span>5s</span>
          <span>10s</span>
        </div>
      </div>
    </div>
  )
}

export default TurbineBlade
