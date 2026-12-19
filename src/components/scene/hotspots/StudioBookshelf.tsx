import { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getWoodTexture } from '@/src/utils/proceduralTextures';
import { HotspotLabel } from './HotspotLabel';

interface StudioBookshelfProps {
  isOverview: boolean;
  onSelect: () => void;
}

const BOOK_COLORS = [
  '#F4F1EC',
  '#D6CFC4',
  '#3A3530',
  '#B85A3A',
  '#8C7E70',
  '#23201E',
  '#C9BFA9',
  '#7D4E38',
];

export function StudioBookshelf({ isOverview, onSelect }: StudioBookshelfProps) {
  const [hovered, setHovered] = useState(false);
  const shelfLedMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const frameMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const oakTex = getWoodTexture('oak', 2, 1);

  const shelvesY = [0.45, 1.08, 1.72, 2.36, 2.98];

  const bookRows = useMemo(() => {
    const rows: {
      shelfY: number;
      books: { x: number; w: number; h: number; d: number; color: string; tilt: number }[];
    }[] = [];

    shelvesY.slice(0, 4).forEach((sy, rIdx) => {
      const books: { x: number; w: number; h: number; d: number; color: string; tilt: number }[] = [];
      let cursor = -1.18 + (rIdx % 2) * 0.22;
      const maxCursor = rIdx === 1 ? 0.5 : 1.08;
      let idx = 0;
      while (cursor < maxCursor) {
        const w = 0.032 + ((idx * 17 + rIdx * 7) % 5) * 0.008;
        const h = 0.24 + ((idx * 13 + rIdx * 11) % 7) * 0.024;
        const d = 0.22 + ((idx * 5) % 3) * 0.025;
        const color = BOOK_COLORS[(idx + rIdx * 3) % BOOK_COLORS.length];
        const gap = idx % 6 === 5 ? 0.24 : 0.006;
        const tilt = idx % 6 === 4 ? -0.14 : 0;
        books.push({ x: cursor + w / 2, w, h, d, color, tilt });
        cursor += w + gap;
        idx++;
      }
      rows.push({ shelfY: sy, books });
    });

    return rows;
  }, []);

  useFrame((_, delta) => {
    if (shelfLedMatRef.current) {
      shelfLedMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
        shelfLedMatRef.current.emissiveIntensity,
        hovered && isOverview ? 1.5 : 0.65,
        6,
        delta
      );
    }
    if (frameMatRef.current) {
      frameMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
        frameMatRef.current.emissiveIntensity,
        hovered && isOverview ? 0.14 : 0,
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
    <group position={[-1.2, 0, -5.78]}>
      {/* Warm architectural oak backing panel */}
      <mesh position={[0, 1.72, -0.19]} receiveShadow castShadow>
        <boxGeometry args={[2.86, 3.44, 0.04]} />
        <meshStandardMaterial
          ref={frameMatRef}
          map={oakTex}
          color="#9A7654"
          roughness={0.62}
          emissive="#D4744A"
          emissiveIntensity={0}
        />
      </mesh>

      {/* Blackened steel vertical uprights */}
      {[-1.4, -0.47, 0.47, 1.4].map((xPos, idx) => (
        <group key={idx} position={[xPos, 1.72, 0]}>
          <mesh position={[0, 0, -0.16]} castShadow>
            <boxGeometry args={[0.035, 3.44, 0.035]} />
            <meshStandardMaterial color="#23201E" metalness={0.75} roughness={0.35} />
          </mesh>
          <mesh position={[0, 0, 0.17]} castShadow>
            <boxGeometry args={[0.035, 3.44, 0.035]} />
            <meshStandardMaterial color="#23201E" metalness={0.75} roughness={0.35} />
          </mesh>
        </group>
      ))}

      {/* Lower credenza base */}
      <mesh position={[0, 0.21, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.82, 0.42, 0.42]} />
        <meshStandardMaterial color="#302C28" roughness={0.65} />
      </mesh>

      {/* Horizontal oak shelves + integrated warm LED strip */}
      {shelvesY.map((yPos, idx) => (
        <group key={idx} position={[0, yPos, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[2.8, 0.034, 0.36]} />
            <meshStandardMaterial map={oakTex} color="#B89066" roughness={0.55} />
          </mesh>
          <mesh position={[0, -0.019, -0.11]}>
            <boxGeometry args={[2.72, 0.008, 0.02]} />
            <meshStandardMaterial
              ref={idx === 2 ? shelfLedMatRef : undefined}
              color="#FFE2BA"
              emissive="#FFB266"
              emissiveIntensity={0.65}
            />
          </mesh>
        </group>
      ))}

      {/* Architectural Monographs & Books */}
      {bookRows.map((row, rIdx) =>
        row.books.map((b, bIdx) => (
          <mesh
            key={`${rIdx}-${bIdx}`}
            position={[b.x, row.shelfY + 0.017 + b.h / 2, -0.02]}
            rotation={[0, 0, b.tilt]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[b.w, b.h, b.d]} />
            <meshStandardMaterial color={b.color} roughness={0.82} />
          </mesh>
        ))
      )}

      {/* Curated sculptural ceramic vessels & travertine objects */}
      <group position={[0.92, 1.097, 0.02]}>
        <mesh position={[0, 0.11, 0]} castShadow>
          <cylinderGeometry args={[0.075, 0.1, 0.22, 20]} />
          <meshStandardMaterial color="#E6E0D4" roughness={0.78} />
        </mesh>
        <mesh position={[-0.22, 0.075, 0.02]} castShadow>
          <sphereGeometry args={[0.075, 20, 20]} />
          <meshStandardMaterial color="#B85A3A" roughness={0.65} />
        </mesh>
      </group>

      {/* Framed architectural print leaning on shelf 3 */}
      <group position={[-0.92, 2.54, -0.06]} rotation={[-0.1, 0.05, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.38, 0.48, 0.024]} />
          <meshStandardMaterial color="#23201E" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0, 0.014]}>
          <planeGeometry args={[0.32, 0.42]} />
          <meshStandardMaterial color="#EFECE6" roughness={0.9} />
        </mesh>
      </group>

      {/* Simplified hit collider */}
      <mesh
        position={[0, 1.65, 0.08]}
        onPointerOver={handleOver}
        onPointerOut={handleOut}
        onClick={handleClick}
      >
        <boxGeometry args={[2.95, 3.3, 0.6]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      <HotspotLabel
        title="Nosotros"
        subtitle="El estudio"
        position={[0, 2.25, 0.35]}
        visible={isOverview}
        hovered={hovered}
        onClick={onSelect}
      />
    </group>
  );
}
