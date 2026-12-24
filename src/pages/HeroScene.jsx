import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { MathUtils } from 'three';

const ACCENT = '#8AA9C9';
const ACCENT_DARK = '#6F8AA8';

// Thin ring with a small node travelling around it
const Orbit = ({ radius, tilt, speed }) => {
  const ref = useRef(null);

  useFrame((_, delta) => {
    ref.current.rotation.z += delta * speed;
  });

  return (
    <group rotation={tilt}>
      <group ref={ref}>
        <mesh>
          <torusGeometry args={[radius, 0.006, 8, 128]} />
          <meshBasicMaterial color={ACCENT} transparent opacity={0.3} />
        </mesh>
        <mesh position={[radius, 0, 0]}>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshBasicMaterial color={ACCENT} />
        </mesh>
      </group>
    </group>
  );
};

const Core = ({ pointer }) => {
  const tiltRef = useRef(null);
  const spinRef = useRef(null);

  useFrame((_, delta) => {
    spinRef.current.rotation.y += delta * 0.09;
    spinRef.current.rotation.x += delta * 0.03;

    // Ease the whole scene towards the mouse position
    const { x, y } = pointer.current;
    tiltRef.current.rotation.y = MathUtils.damp(tiltRef.current.rotation.y, x * 0.35, 3, delta);
    tiltRef.current.rotation.x = MathUtils.damp(tiltRef.current.rotation.x, y * 0.25, 3, delta);
  });

  return (
    <group ref={tiltRef}>
      <Float speed={1.2} floatIntensity={0.5} rotationIntensity={0.2}>
        <group ref={spinRef}>
          {/* Network lines */}
          <mesh>
            <icosahedronGeometry args={[2.3, 2]} />
            <meshBasicMaterial color={ACCENT} wireframe transparent opacity={0.1} />
          </mesh>
          {/* Network nodes */}
          <points>
            <icosahedronGeometry args={[2.3, 2]} />
            <pointsMaterial color={ACCENT} size={0.045} transparent opacity={0.65} />
          </points>
          {/* Inner core */}
          <mesh>
            <icosahedronGeometry args={[1.5, 0]} />
            <meshBasicMaterial color={ACCENT_DARK} wireframe transparent opacity={0.14} />
          </mesh>
        </group>

        <Orbit radius={2.7} tilt={[1.25, 0.25, 0]} speed={0.35} />
        <Orbit radius={2.95} tilt={[1.05, -0.55, 0]} speed={-0.22} />
      </Float>
    </group>
  );
};

// Rendering pauses while the scene is off screen
const HeroScene = () => {
  const boxRef = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(boxRef.current);

    const handlePointer = (event) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', handlePointer, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('pointermove', handlePointer);
    };
  }, []);

  return (
    <div ref={boxRef} aria-hidden="true" className="h-full w-full">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 7.6], fov: 50 }}
        frameloop={visible ? 'always' : 'never'}
      >
        <Core pointer={pointer} />
      </Canvas>
    </div>
  );
};

export default HeroScene;
