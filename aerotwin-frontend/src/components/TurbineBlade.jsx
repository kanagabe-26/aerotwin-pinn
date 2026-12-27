import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

function Blade() {
  return (
    <mesh rotation={[0, 0.4, 0.0]}>
      <boxGeometry args={[0.7, 3, 0.18]} />
      <meshStandardMaterial color="orange" />
    </mesh>
  )
}

function TurbineBlade() {
  return (
    <div style={{ height: '400px', background: '#111' }}>
      <Canvas camera={{ position: [0, 0, 4] }}>
        <ambientLight intensity={0.8} />
        <pointLight position={[5, 5, 5]} />
        <Blade />
        <OrbitControls />
      </Canvas>
    </div>
  )
}

export default TurbineBlade
