import { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import gsap from 'gsap';
import * as THREE from 'three';
import { getBlueprintTexture, getWoodTexture } from '@/src/utils/proceduralTextures';
import { HotspotLabel } from './HotspotLabel';

interface ArchitectDeskProps {
  isOverview: boolean;
  isActive: boolean;
  onSelect: () => void;
}

export function ArchitectDesk({ isOverview, isActive, onSelect }: ArchitectDeskProps) {
  const [hovered, setHovered] = useState(false);

  const sheet1Ref = useRef<THREE.Mesh>(null);
  const sheet2Ref = useRef<THREE.Mesh>(null);
  const sheet3Ref = useRef<THREE.Mesh>(null);
  const topMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const lampShadeMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const oakTex = getWoodTexture('oak', 2, 1);
  const planTex = getBlueprintTexture('plan');
  const elevTex = getBlueprintTexture('elevation');
  const detailTex = getBlueprintTexture('detail');

  // Unfold / fan out the architectural blueprints when active
  useEffect(() => {
    const s1 = sheet1Ref.current;
    const s2 = sheet2Ref.current;
    const s3 = sheet3Ref.current;
    if (!s1 || !s2 || !s3) return;

    if (isActive) {
      gsap.to(s1.position, { x: -0.28, y: 0.785, z: -0.05, duration: 1.4, ease: 'power3.out' });
      gsap.to(s1.rotation, { y: 0.22, duration: 1.4, ease: 'power3.out' });

      gsap.to(s2.position, { x: 0.04, y: 0.79, z: 0.03, duration: 1.5, ease: 'power3.out', delay: 0.08 });
      gsap.to(s2.rotation, { y: -0.04, duration: 1.5, ease: 'power3.out', delay: 0.08 });

      gsap.to(s3.position, { x: 0.34, y: 0.795, z: -0.02, duration: 1.55, ease: 'power3.out', delay: 0.14 });
      gsap.to(s3.rotation, { y: -0.26, duration: 1.55, ease: 'power3.out', delay: 0.14 });
    } else {
      gsap.to(s1.position, { x: -0.05, y: 0.778, z: 0.02, duration: 1.1, ease: 'power3.inOut' });
      gsap.to(s1.rotation, { y: 0.06, duration: 1.1, ease: 'power3.inOut' });

      gsap.to(s2.position, { x: 0.0, y: 0.781, z: 0.0, duration: 1.1, ease: 'power3.inOut' });
      gsap.to(s2.rotation, { y: -0.08, duration: 1.1, ease: 'power3.inOut' });

      gsap.to(s3.position, { x: 0.04, y: 0.784, z: -0.02, duration: 1.1, ease: 'power3.inOut' });
      gsap.to(s3.rotation, { y: 0.02, duration: 1.1, ease: 'power3.inOut' });
    }
  }, [isActive]);

  useFrame((_, delta) => {
    const glow = hovered && isOverview ? 0.16 : 0;
    if (topMatRef.current) {
      topMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
        topMatRef.current.emissiveIntensity,
        glow,
        7,
        delta
      );
    }
    if (lampShadeMatRef.current) {
      lampShadeMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
        lampShadeMatRef.current.emissiveIntensity,
        hovered && isOverview ? 0.9 : 0.35,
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
    <group position={[-4.45, 0, -2.4]}>
      {/* Oak architectural tabletop */}
      <mesh
        position={[0, 0.75, 0]}
        castShadow
        receiveShadow
        onPointerOver={handleOver}
        onPointerOut={handleOut}
        onClick={handleClick}
      >
        <boxGeometry args={[1.85, 0.048, 0.96]} />
        <meshStandardMaterial
          ref={topMatRef}
          map={oakTex}
          color="#C29A70"
          roughness={0.55}
          metalness={0.04}
          emissive="#D4744A"
          emissiveIntensity={0}
        />
      </mesh>

      {/* Blackened steel architectural trestle frames */}
      {[-0.74, 0.74].map((xPos, idx) => (
        <group key={idx} position={[xPos, 0, 0]}>
          <mesh position={[0, 0.365, -0.36]} castShadow>
            <boxGeometry args={[0.04, 0.73, 0.04]} />
            <meshStandardMaterial color="#23201E" metalness={0.75} roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.365, 0.36]} castShadow>
            <boxGeometry args={[0.04, 0.73, 0.04]} />
            <meshStandardMaterial color="#23201E" metalness={0.75} roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.02, 0]} castShadow>
            <boxGeometry args={[0.04, 0.04, 0.76]} />
            <meshStandardMaterial color="#23201E" metalness={0.75} roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.71, 0]}>
            <boxGeometry args={[0.04, 0.04, 0.76]} />
            <meshStandardMaterial color="#23201E" metalness={0.75} roughness={0.35} />
          </mesh>
        </group>
      ))}
      {/* Crossbar */}
      <mesh position={[0, 0.22, -0.36]} castShadow>
        <boxGeometry args={[1.48, 0.03, 0.03]} />
        <meshStandardMaterial color="#23201E" metalness={0.75} roughness={0.35} />
      </mesh>

      {/* Architect Chair tucked beside the desk */}
      <group position={[0.05, 0, 0.74]} rotation={[0, Math.PI, 0]}>
        <mesh position={[0, 0.44, 0]} castShadow>
          <boxGeometry args={[0.48, 0.045, 0.44]} />
          <meshStandardMaterial color="#3B3530" roughness={0.75} />
        </mesh>
        <mesh position={[0, 0.68, -0.2]} castShadow>
          <boxGeometry args={[0.46, 0.32, 0.04]} />
          <meshStandardMaterial color="#3B3530" roughness={0.75} />
        </mesh>
        {[
          [-0.2, -0.18],
          [0.2, -0.18],
          [-0.2, 0.18],
          [0.2, 0.18],
        ].map(([lx, lz], i) => (
          <mesh key={i} position={[lx, 0.22, lz]} castShadow>
            <cylinderGeometry args={[0.015, 0.012, 0.44, 10]} />
            <meshStandardMaterial color="#23201E" metalness={0.7} roughness={0.35} />
          </mesh>
        ))}
      </group>

      {/* Architectural Blueprint Sheets (animated on click) */}
      <mesh
        ref={sheet1Ref}
        position={[-0.05, 0.778, 0.02]}
        rotation={[-Math.PI / 2, 0, 0.06]}
        receiveShadow
        onClick={handleClick}
      >
        <planeGeometry args={[0.56, 0.42]} />
        <meshStandardMaterial map={elevTex} roughness={0.85} />
      </mesh>
      <mesh
        ref={sheet2Ref}
        position={[0.0, 0.781, 0.0]}
        rotation={[-Math.PI / 2, 0, -0.08]}
        receiveShadow
        onClick={handleClick}
      >
        <planeGeometry args={[0.58, 0.44]} />
        <meshStandardMaterial map={planTex} roughness={0.85} />
      </mesh>
      <mesh
        ref={sheet3Ref}
        position={[0.04, 0.784, -0.02]}
        rotation={[-Math.PI / 2, 0, 0.02]}
        receiveShadow
        onClick={handleClick}
      >
        <planeGeometry args={[0.52, 0.39]} />
        <meshStandardMaterial map={detailTex} roughness={0.85} />
      </mesh>

      {/* Rolled architectural blueprint tubes */}
      <group position={[-0.65, 0.805, -0.22]} rotation={[0, 0.32, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.028, 0.028, 0.48, 16]} />
          <meshStandardMaterial color="#EFECE6" roughness={0.82} />
        </mesh>
        <mesh position={[0.03, 0.04, 0.04]} rotation={[0, 0.08, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.024, 0.024, 0.44, 16]} />
          <meshStandardMaterial color="#E6E0D5" roughness={0.82} />
        </mesh>
      </group>

      {/* Brass architect scale ruler */}
      <mesh position={[0.55, 0.782, 0.24]} rotation={[0, -0.45, 0]} castShadow>
        <boxGeometry args={[0.32, 0.012, 0.028]} />
        <meshStandardMaterial color="#C89B6E" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Brushed Brass Architect Task Lamp */}
      <group position={[-0.68, 0.774, -0.25]}>
        <mesh position={[0, 0.015, 0]} castShadow>
          <cylinderGeometry args={[0.09, 0.095, 0.03, 24]} />
          <meshStandardMaterial color="#25221F" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[0.06, 0.22, 0.05]} rotation={[0.18, 0, -0.26]} castShadow>
          <cylinderGeometry args={[0.01, 0.01, 0.44, 12]} />
          <meshStandardMaterial color="#C89B6E" metalness={0.88} roughness={0.22} />
        </mesh>
        <mesh position={[0.16, 0.42, 0.08]} rotation={[0.32, 0, -0.45]} castShadow>
          <coneGeometry args={[0.085, 0.14, 24]} />
          <meshStandardMaterial
            ref={lampShadeMatRef}
            color="#25221F"
            metalness={0.6}
            roughness={0.3}
            emissive="#FFB86B"
            emissiveIntensity={0.35}
          />
        </mesh>
      </group>

      {/* Invisible simplified hit collider */}
      <mesh
        position={[0, 0.65, 0]}
        onPointerOver={handleOver}
        onPointerOut={handleOut}
        onClick={handleClick}
      >
        <boxGeometry args={[2.0, 1.3, 1.2]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      <HotspotLabel
        title="Proyectos"
        subtitle="Ver portafolio"
        position={[0, 1.42, 0]}
        visible={isOverview}
        hovered={hovered}
        onClick={onSelect}
      />
    </group>
  );
}
