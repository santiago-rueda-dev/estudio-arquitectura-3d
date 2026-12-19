import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { getWoodTexture } from '@/src/utils/proceduralTextures';

interface PivotDoorProps {
  pivotGroupRef: React.RefObject<THREE.Group | null>;
  canInteract: boolean;
  onEnter: () => void;
}

export function PivotDoor({ pivotGroupRef, canInteract, onEnter }: PivotDoorProps) {
  const [hovered, setHovered] = useState(false);
  const handleMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const doorMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const haloMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const cedarTexture = getWoodTexture('cedar', 1, 2);

  useFrame((state, delta) => {
    const pulse = hovered && canInteract ? 0.55 + Math.sin(state.clock.elapsedTime * 3.2) * 0.25 : 0;

    if (handleMatRef.current) {
      handleMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
        handleMatRef.current.emissiveIntensity,
        hovered && canInteract ? 0.85 + pulse * 0.4 : 0.08,
        6,
        delta
      );
    }

    if (doorMatRef.current) {
      doorMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
        doorMatRef.current.emissiveIntensity,
        hovered && canInteract ? 0.14 + pulse * 0.08 : 0.0,
        6,
        delta
      );
    }

    if (haloMatRef.current) {
      haloMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
        haloMatRef.current.emissiveIntensity,
        hovered && canInteract ? 1.4 + pulse * 0.6 : 0.25,
        6,
        delta
      );
    }
  });

  const handlePointerOver = (e: { stopPropagation: () => void }) => {
    if (!canInteract) return;
    e.stopPropagation();
    setHovered(true);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = () => {
    setHovered(false);
    document.body.style.cursor = 'auto';
  };

  const handleClick = (e: { stopPropagation: () => void }) => {
    if (!canInteract) return;
    e.stopPropagation();
    setHovered(false);
    document.body.style.cursor = 'auto';
    onEnter();
  };

  return (
    <group position={[0, 0, 2.6]}>
      {/* Monumental dark-bronze perimeter portal frame */}
      <mesh position={[-0.81, 1.72, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.1, 3.44, 0.26]} />
        <meshStandardMaterial color="#25221F" metalness={0.65} roughness={0.35} />
      </mesh>
      <mesh position={[0.81, 1.72, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.1, 3.44, 0.26]} />
        <meshStandardMaterial color="#25221F" metalness={0.65} roughness={0.35} />
      </mesh>
      <mesh position={[0, 3.42, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.72, 0.1, 0.26]} />
        <meshStandardMaterial color="#25221F" metalness={0.65} roughness={0.35} />
      </mesh>

      {/* Subtle warm architectural threshold light strip */}
      <mesh position={[0, 3.35, 0.05]}>
        <boxGeometry args={[1.46, 0.02, 0.04]} />
        <meshStandardMaterial
          ref={haloMatRef}
          color="#FFD8A8"
          emissive="#FFAD5C"
          emissiveIntensity={0.25}
          roughness={0.2}
        />
      </mesh>

      {/* Pivot Hinge Group offset at x = -0.58 so door swings architecturally */}
      <group ref={pivotGroupRef} position={[-0.58, 0, 0]}>
        {/* Main cedar pivot leaf (centered at +0.58 relative to pivot) */}
        <mesh
          position={[0.58, 1.68, 0]}
          castShadow
          receiveShadow
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
          onClick={handleClick}
        >
          <boxGeometry args={[1.48, 3.32, 0.09]} />
          <meshStandardMaterial
            ref={doorMatRef}
            map={cedarTexture}
            color="#A9744F"
            roughness={0.58}
            metalness={0.05}
            emissive="#D98245"
            emissiveIntensity={0}
          />
        </mesh>

        {/* Architectural vertical reveal trim strips */}
        {[-0.25, 0.25, 0.75, 1.15].map((xPos, idx) => (
          <mesh key={idx} position={[xPos, 1.68, 0.048]} castShadow>
            <boxGeometry args={[0.014, 3.24, 0.012]} />
            <meshStandardMaterial color="#3A281C" roughness={0.7} />
          </mesh>
        ))}

        {/* Bottom bronze kickplate */}
        <mesh position={[0.58, 0.1, 0]}>
          <boxGeometry args={[1.48, 0.18, 0.096]} />
          <meshStandardMaterial color="#302B26" metalness={0.75} roughness={0.35} />
        </mesh>

        {/* Exterior sculptural brushed-bronze pull bar */}
        <group position={[1.15, 1.48, 0.095]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.018, 0.018, 1.45, 16]} />
            <meshStandardMaterial
              ref={handleMatRef}
              color="#C89B6E"
              metalness={0.9}
              roughness={0.22}
              emissive="#E88D4F"
              emissiveIntensity={0.08}
            />
          </mesh>
          {/* Top & bottom handle standoffs */}
          <mesh position={[0, 0.55, -0.035]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.07, 12]} />
            <meshStandardMaterial color="#C89B6E" metalness={0.9} roughness={0.25} />
          </mesh>
          <mesh position={[0, -0.55, -0.035]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.07, 12]} />
            <meshStandardMaterial color="#C89B6E" metalness={0.9} roughness={0.25} />
          </mesh>
        </group>

        {/* Interior pull bar */}
        <mesh position={[1.15, 1.48, -0.095]}>
          <cylinderGeometry args={[0.016, 0.016, 1.45, 16]} />
          <meshStandardMaterial color="#C89B6E" metalness={0.9} roughness={0.25} />
        </mesh>

        {/* Expanded invisible click collider for effortless touch & pointer hit */}
        <mesh
          position={[0.58, 1.68, 0.05]}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
          onClick={handleClick}
        >
          <boxGeometry args={[1.7, 3.45, 0.32]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      </group>

      {/* Floating architectural tooltip when hovering door */}
      {canInteract && hovered && (
        <Html position={[0.45, 2.25, 0.28]} center distanceFactor={10} zIndexRange={[20, 0]}>
          <div className="pointer-events-none select-none whitespace-nowrap rounded-sm border border-[#F4F1EC]/30 bg-[#1B1917]/92 px-3.5 py-2 text-xs tracking-[0.14em] uppercase text-[#F4F1EC] shadow-lg">
            Entrar al estudio
          </div>
        </Html>
      )}
    </group>
  );
}
