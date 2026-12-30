import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, Float, OrbitControls, ContactShadows } from '@react-three/drei';

function Shape({ detail, color, speed, wire }) {
  const m = useRef();
  useFrame((_, dt) => { m.current.rotation.y += dt * speed; m.current.rotation.x += dt * speed * 0.4; });
  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.8}>
      <mesh ref={m}>
        <icosahedronGeometry args={[1.25, detail]} />
        <meshPhysicalMaterial key={wire} color={color} wireframe={wire} flatShading roughness={0.08} metalness={0.1} attenuationColor="#ff4fd8" attenuationDistance={1.5} ior={1.5}
          clearcoat={1} iridescence={1} iridescenceIOR={1.4} transmission={wire ? 0 : 0.55} thickness={1.2} />
      </mesh>
    </Float>
  );
}

export default function Gem(props) {
  return (
    <Canvas camera={{ position: [0, 0, 5.6], fov: 40 }} dpr={[1, 2]} aria-hidden="true">
      <ambientLight intensity={0.6} />
      <Shape {...props} />
      <ContactShadows position={[0, -1.7, 0]} opacity={0.25} blur={2.5} scale={6} color="#7a3cff" />
      <Environment resolution={256}>
        <Lightformer form="ring" intensity={3} color="#ff4fd8" position={[3, 2, 2]} scale={2} />
        <Lightformer intensity={4} color="#8a5cff" position={[-3, 1, 3]} scale={[4, 2, 1]} />
        <Lightformer intensity={2} color="#ffffff" position={[0, 4, -2]} scale={[6, 1, 1]} />
      </Environment>
      <OrbitControls enableZoom={false} enablePan={false} />
    </Canvas>
  );
}
