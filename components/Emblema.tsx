"use client";
import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Center, Environment, Float, Lightformer, PresentationControls, useGLTF } from "@react-three/drei";

function Modelo({ alCargar }: { alCargar: () => void }) {
  const { scene } = useGLTF("/emblema.glb", false);
  return <primitive object={scene} scale={1.45} onUpdate={alCargar} />;
}

/** El emblema en 3D: se da vuelta con el mouse. Las luces son propias, no baja nada de otro servidor. */
export default function Emblema({ alCargar }: { alCargar: () => void }) {
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 5], fov: 40 }} gl={{ antialias: true, alpha: true }}>
      <Environment resolution={512}>
        <color attach="background" args={["#2b2a28"]} />
        <Lightformer intensity={9} position={[0, 5, 2]} rotation-x={Math.PI / 2} scale={[10, 4, 1]} />
        <Lightformer intensity={6} position={[-5, 1, 3]} rotation-y={Math.PI / 2} scale={[5, 6, 1]} />
        <Lightformer intensity={3} position={[5, 0, 3]} rotation-y={-Math.PI / 2} scale={[3, 6, 1]} />
        <Lightformer form="ring" intensity={4} position={[0, 1, 6]} scale={3} />
      </Environment>
      <Suspense fallback={null}>
        <PresentationControls global cursor polar={[-0.5, 0.5]} azimuth={[-1.2, 1.2]}>
          <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.3}>
            <Center><Modelo alCargar={alCargar} /></Center>
          </Float>
        </PresentationControls>
      </Suspense>
    </Canvas>
  );
}
