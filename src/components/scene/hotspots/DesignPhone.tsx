import { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import gsap from 'gsap';
import * as THREE from 'three';
import { getWoodTexture } from '@/src/utils/proceduralTextures';
import { HotspotLabel } from './HotspotLabel';

interface DesignPhoneProps {
  isOverview: boolean;
  isActive: boolean;
  onSelect: () => void;
}

export function DesignPhone({ isOverview, isActive, onSelect }: DesignPhoneProps) {
  const [hovered, setHovered] = useState(false);

  const handsetRef = useRef<THREE.Group>(null);
  const phoneBodyMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const accentMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const walnutTex = getWoodTexture('walnut', 2, 1);

  // Lift and tilt the handset smoothly when "Contacto" is opened
  useEffect(() => {
    const handset = handsetRef.current;
    if (!handset) return;

    if (isActive) {
      gsap.to(handset.position, {
        x: -0.08,
        y: 0.24,
        z: 0.04,
        duration: 1.3,
        ease: 'power3.out',
      });
      gsap.to(handset.rotation, {
        x: -0.22,
        y: 0.18,
        z: 0.28,
        duration: 1.3,
        ease: 'power3.out',
      });
    } else {
      gsap.to(handset.position, {
        x: -0.06,
        y: 0.075,
        z: 0,
        duration: 1.0,
        ease: 'power3.inOut',
      });
      gsap.to(handset.rotation, {
        x: 0,
        y: 0,
        z: 0,
        duration: 1.0,
        ease: 'power3.inOut',
      });
    }
  }, [isActive]);

  useFrame((_, delta) => {
    if (phoneBodyMatRef.current) {
      phoneBodyMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
        phoneBodyMatRef.current.emissiveIntensity,
        hovered && isOverview ? 0.25 : 0,
        7,
        delta
      );
    }
    if (accentMatRef.current) {
      accentMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
        accentMatRef.current.emissiveIntensity,
        hovered && isOverview ? 0.75 : 0.15,
        7,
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
    <group position={[1.62, 0, -0.22]} rotation={[0, -0.28, 0]}>
      {/* Walnut & Travertine Console Credenza (grounded flush at y=0) */}
      <mesh position={[0, 0.72, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.38, 0.04, 0.46]} />
        <meshStandardMaterial color="#DFD8CC" roughness={0.62} metalness={0.04} />
      </mesh>
      <mesh position={[0, 0.56, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.32, 0.28, 0.42]} />
        <meshStandardMaterial map={walnutTex} color="#6E4E37" roughness={0.58} />
      </mesh>
      {[
        [-0.6, -0.17],
        [0.6, -0.17],
        [-0.6, 0.17],
        [0.6, 0.17],
      ].map(([lx, lz], i) => (
        <mesh key={i} position={[lx, 0.21, lz]} castShadow>
          <cylinderGeometry args={[0.016, 0.014, 0.42, 12]} />
          <meshStandardMaterial color="#23201E" metalness={0.75} roughness={0.35} />
        </mesh>
      ))}

      {/* Sculptural Ceramic Tray & Notebook beside the phone */}
      <mesh position={[-0.38, 0.748, 0.02]} castShadow>
        <cylinderGeometry args={[0.11, 0.09, 0.016, 24]} />
        <meshStandardMaterial color="#C9C2B6" roughness={0.75} />
      </mesh>
      <mesh position={[0.38, 0.748, 0.03]} rotation={[0, 0.15, 0]} castShadow>
        <boxGeometry args={[0.21, 0.018, 0.28]} />
        <meshStandardMaterial color="#2D2A27" roughness={0.8} />
      </mesh>

      {/* Bauhaus-inspired Fixed Design Landline Telephone */}
      <group position={[0.02, 0.74, 0.02]}>
        {/* Main wedge base */}
        <mesh
          position={[0, 0.032, 0]}
          castShadow
          receiveShadow
          onPointerOver={handleOver}
          onPointerOut={handleOut}
          onClick={handleClick}
        >
          <boxGeometry args={[0.24, 0.055, 0.21]} />
          <meshStandardMaterial
            ref={phoneBodyMatRef}
            color="#23201E"
            roughness={0.38}
            metalness={0.45}
            emissive="#D4744A"
            emissiveIntensity={0}
          />
        </mesh>

        {/* Angled dial plate */}
        <mesh position={[0.045, 0.062, 0.015]} rotation={[0.22, 0, 0]} castShadow>
          <boxGeometry args={[0.12, 0.014, 0.14]} />
          <meshStandardMaterial color="#36322E" roughness={0.42} metalness={0.35} />
        </mesh>

        {/* Tactile terracotta rotary / indicator ring */}
        <mesh position={[0.045, 0.072, 0.015]} rotation={[0.22, 0, 0]}>
          <cylinderGeometry args={[0.036, 0.036, 0.008, 24]} />
          <meshStandardMaterial
            ref={accentMatRef}
            color="#B85A3A"
            roughness={0.32}
            metalness={0.2}
            emissive="#B85A3A"
            emissiveIntensity={0.15}
          />
        </mesh>

        {/* Articulated Handset (Auricular) */}
        <group ref={handsetRef} position={[-0.06, 0.075, 0]}>
          {/* Handset bridge */}
          <mesh castShadow>
            <boxGeometry args={[0.048, 0.028, 0.22]} />
            <meshStandardMaterial color="#1C1A18" roughness={0.32} metalness={0.4} />
          </mesh>
          {/* Earpiece & mouthpiece caps */}
          <mesh position={[0, -0.01, -0.088]} castShadow>
            <cylinderGeometry args={[0.026, 0.028, 0.026, 20]} />
            <meshStandardMaterial color="#1C1A18" roughness={0.35} metalness={0.45} />
          </mesh>
          <mesh position={[0, -0.01, 0.088]} castShadow>
            <cylinderGeometry args={[0.026, 0.028, 0.026, 20]} />
            <meshStandardMaterial color="#1C1A18" roughness={0.35} metalness={0.45} />
          </mesh>
        </group>
      </group>

      {/* Invisible simplified hit collider */}
      <mesh
        position={[0, 0.85, 0]}
        onPointerOver={handleOver}
        onPointerOut={handleOut}
        onClick={handleClick}
      >
        <boxGeometry args={[0.9, 0.55, 0.65]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      <HotspotLabel
        title="Contacto"
        subtitle="Agendar llamada"
        position={[0.02, 1.22, 0]}
        visible={isOverview}
        hovered={hovered}
        onClick={onSelect}
      />
    </group>
  );
}
