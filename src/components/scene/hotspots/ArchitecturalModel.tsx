import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getWoodTexture } from '@/src/utils/proceduralTextures';
import { HotspotLabel } from './HotspotLabel';

interface ArchitecturalModelProps {
  isOverview: boolean;
  isActive: boolean;
  onSelect: () => void;
}

export function ArchitecturalModel({
  isOverview,
  isActive,
  onSelect,
}: ArchitecturalModelProps) {
  const [hovered, setHovered] = useState(false);
  const turntableRef = useRef<THREE.Group>(null);
  const ringMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const oakTex = getWoodTexture('oak', 1, 1);

  useFrame((_, delta) => {
    if (turntableRef.current) {
      const speed = isActive ? 0.32 : hovered ? 0.28 : 0.16;
      turntableRef.current.rotation.y += delta * speed;
    }

    if (ringMatRef.current) {
      ringMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
        ringMatRef.current.emissiveIntensity,
        hovered && isOverview ? 0.85 : 0.12,
        6,
        delta
      );
    }
  });

  const handleOver = (e: { stopPropagation: () => void }) => {
    if (!isOverview) return;
    e.stopPropagation();
    setHovered(true);
    document.body.style.cursor = 'pointer';
  };

  const handleOut = () => {
    setHovered(false);
    document.body.style.cursor = 'auto';
  };

  const handleClick = (e: { stopPropagation: () => void }) => {
    if (!isOverview) return;
    e.stopPropagation();
    setHovered(false);
    document.body.style.cursor = 'auto';
    onSelect();
  };

  return (
    <group position={[-0.9, 0, -2.2]}>
      {/* Architectural Display Plinth Table (grounded flush at y=0) */}
      <mesh position={[0, 0.39, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.82, 0.78, 0.82]} />
        <meshStandardMaterial color="#CEC8BE" roughness={0.68} />
      </mesh>
      <mesh position={[0, 0.8, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.92, 0.045, 0.92]} />
        <meshStandardMaterial map={oakTex} color="#B89066" roughness={0.52} />
      </mesh>
      {/* Blackened steel plinth reveal base */}
      <mesh position={[0, 0.02, 0]}>
        <boxGeometry args={[0.85, 0.04, 0.85]} />
        <meshStandardMaterial color="#23201E" metalness={0.75} roughness={0.35} />
      </mesh>

      {/* Brushed Brass Turntable Ring */}
      <mesh position={[0, 0.832, 0]} receiveShadow>
        <cylinderGeometry args={[0.37, 0.38, 0.018, 40]} />
        <meshStandardMaterial
          ref={ringMatRef}
          color="#C89B6E"
          metalness={0.88}
          roughness={0.24}
          emissive="#D97448"
          emissiveIntensity={0.12}
        />
      </mesh>

      {/* Continuously Rotating Scale Architectural House Model */}
      <group ref={turntableRef} position={[0, 0.842, 0]}>
        {/* Basswood topography site base */}
        <mesh position={[0, 0.014, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.34, 0.34, 0.026, 36]} />
          <meshStandardMaterial color="#DFD3BF" roughness={0.78} />
        </mesh>

        {/* Miniature reflecting pool */}
        <mesh position={[-0.1, 0.029, 0.1]}>
          <boxGeometry args={[0.18, 0.006, 0.14]} />
          <meshStandardMaterial color="#2C4249" roughness={0.12} metalness={0.35} />
        </mesh>

        {/* Miniature ground floor volume */}
        <mesh position={[0.04, 0.078, -0.02]} castShadow receiveShadow>
          <boxGeometry args={[0.34, 0.1, 0.22]} />
          <meshStandardMaterial color="#F4F1EC" roughness={0.65} />
        </mesh>

        {/* Miniature glass glazing band */}
        <mesh position={[0.02, 0.078, 0.092]}>
          <boxGeometry args={[0.24, 0.082, 0.008]} />
          <meshStandardMaterial color="#8AA2AD" metalness={0.5} roughness={0.1} />
        </mesh>

        {/* Miniature cantilevered upper volume */}
        <mesh position={[-0.04, 0.162, 0.03]} castShadow receiveShadow>
          <boxGeometry args={[0.38, 0.088, 0.24]} />
          <meshStandardMaterial color="#EFEBE3" roughness={0.62} />
        </mesh>

        {/* Miniature warm cedar accent fin */}
        <mesh position={[0.17, 0.115, 0.02]} castShadow>
          <boxGeometry args={[0.025, 0.18, 0.16]} />
          <meshStandardMaterial color="#A9744F" roughness={0.6} />
        </mesh>

        {/* Miniature sculptural tree */}
        <group position={[-0.2, 0.028, -0.09]}>
          <mesh position={[0, 0.035, 0]}>
            <cylinderGeometry args={[0.006, 0.008, 0.07, 8]} />
            <meshStandardMaterial color="#5E422E" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.085, 0]} castShadow>
            <dodecahedronGeometry args={[0.042, 1]} />
            <meshStandardMaterial color="#6F7D5E" roughness={0.85} />
          </mesh>
        </group>
      </group>

      {/* Simplified hit collider */}
      <mesh
        position={[0, 0.85, 0]}
        onPointerOver={handleOver}
        onPointerOut={handleOut}
        onClick={handleClick}
      >
        <boxGeometry args={[1.05, 1.3, 1.05]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      <HotspotLabel
        title="Servicios"
        subtitle="Alcance del estudio"
        position={[0, 1.42, 0]}
        visible={isOverview}
        hovered={hovered}
        onClick={onSelect}
      />
    </group>
  );
}
