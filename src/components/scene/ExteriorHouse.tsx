import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getConcreteTexture, getWoodTexture } from '@/src/utils/proceduralTextures';
import { PivotDoor } from './PivotDoor';

interface ExteriorHouseProps {
  pivotGroupRef: React.RefObject<THREE.Group | null>;
  canInteractDoor: boolean;
  isSoftwareGl: boolean;
  onEnterHouse: () => void;
}

export function ExteriorHouse({
  pivotGroupRef,
  canInteractDoor,
  isSoftwareGl,
  onEnterHouse,
}: ExteriorHouseProps) {
  const waterMatRef = useRef<THREE.MeshPhysicalMaterial>(null);

  const concreteLight = getConcreteTexture('light', 3, 2);
  const concreteWarm = getConcreteTexture('warm', 2, 2);
  const concreteDark = getConcreteTexture('dark', 4, 4);
  const cedarTex = getWoodTexture('cedar', 1, 2);
  const oakTex = getWoodTexture('oak', 3, 2);

  // Subtle animated shimmer on the reflecting pool
  useFrame((state) => {
    if (waterMatRef.current) {
      waterMatRef.current.roughness = 0.06 + Math.sin(state.clock.elapsedTime * 1.4) * 0.018;
    }
  });

  // Cedar vertical facade louvers beside entrance
  const facadeSlats = useMemo(() => {
    return Array.from({ length: 14 }, (_, i) => 1.05 + i * 0.19);
  }, []);

  // Upper terrace glass balustrade posts
  const steppingStones = useMemo(
    () => [3.4, 4.45, 5.5, 6.55, 7.6, 8.65, 9.7, 10.75],
    []
  );

  // Ornamental architectural trees in background / side garden to ground the exterior perimeter
  const gardenTrees = useMemo(
    () => [
      { pos: [-8.6, 0, 4.2] as [number, number, number], scale: 1.15 },
      { pos: [-10.2, 0, -1.5] as [number, number, number], scale: 1.45 },
      { pos: [8.8, 0, 3.6] as [number, number, number], scale: 1.05 },
      { pos: [9.8, 0, -2.2] as [number, number, number], scale: 1.35 },
      { pos: [4.8, 0, 7.2] as [number, number, number], scale: 0.75 },
    ],
    []
  );

  return (
    <group>
      {/* Extended natural ground landscape (horizon-matched so house never floats in void) */}
      <mesh position={[0, -0.05, 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[140, 140]} />
        <meshStandardMaterial color="#8F887A" roughness={0.95} />
      </mesh>

      {/* Architectural gravel court apron */}
      <mesh position={[0, -0.015, 7.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[26, 15]} />
        <meshStandardMaterial color="#B7AFA3" roughness={0.92} />
      </mesh>

      {/* Main House Concrete Plinth Terrace */}
      <mesh position={[0, -0.01, -1.4]} receiveShadow>
        <boxGeometry args={[15.2, 0.06, 9.2]} />
        <meshStandardMaterial map={concreteWarm} color="#D5CEC2" roughness={0.78} />
      </mesh>

      {/* Entry Porch Threshold Slab */}
      <mesh position={[0, 0.005, 3.05]} receiveShadow>
        <boxGeometry args={[3.2, 0.04, 1.3]} />
        <meshStandardMaterial map={concreteDark} color="#58534B" roughness={0.72} />
      </mesh>

      {/* Stepping Stone Pathway to Pivot Door */}
      {steppingStones.map((zPos, idx) => (
        <mesh
          key={idx}
          position={[idx % 2 === 0 ? -0.06 : 0.06, 0.015, zPos]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[1.45, 0.05, 0.72]} />
          <meshStandardMaterial map={concreteWarm} color="#C9C2B6" roughness={0.82} />
        </mesh>
      ))}

      {/* Left Reflecting Pool (Espejo de Agua) */}
      <group position={[-4.2, 0, 6.75]}>
        {/* Dark basalt basin */}
        <mesh position={[0, 0.01, 0]} receiveShadow>
          <boxGeometry args={[6.1, 0.06, 6.9]} />
          <meshStandardMaterial color="#272624" roughness={0.8} />
        </mesh>
        {/* Basalt perimeter coping rim */}
        <mesh position={[0, 0.045, 3.4]} castShadow receiveShadow>
          <boxGeometry args={[6.2, 0.08, 0.16]} />
          <meshStandardMaterial color="#423F3B" roughness={0.72} />
        </mesh>
        <mesh position={[-3.02, 0.045, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.16, 0.08, 6.9]} />
          <meshStandardMaterial color="#423F3B" roughness={0.72} />
        </mesh>
        <mesh position={[3.02, 0.045, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.16, 0.08, 6.9]} />
          <meshStandardMaterial color="#423F3B" roughness={0.72} />
        </mesh>
        {/* Reflective water surface */}
        <mesh position={[0, 0.052, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[5.88, 6.65]} />
          <meshPhysicalMaterial
            ref={waterMatRef}
            color="#29393E"
            roughness={0.07}
            metalness={0.28}
            clearcoat={1}
            clearcoatRoughness={0.05}
            reflectivity={0.95}
          />
        </mesh>
      </group>

      {/* Right Ornamental Dry Garden Bed */}
      <group position={[4.5, 0, 6.4]}>
        <mesh position={[0, 0.02, 0]} receiveShadow>
          <boxGeometry args={[5.8, 0.08, 6.0]} />
          <meshStandardMaterial color="#7B7366" roughness={0.95} />
        </mesh>
        {/* Architectural boulders */}
        {[
          [-1.5, 0.22, -0.8, 0.45],
          [-0.9, 0.16, -0.4, 0.3],
          [1.2, 0.24, 0.9, 0.52],
          [0.6, 0.14, 1.4, 0.26],
        ].map(([bx, by, bz, r], i) => (
          <mesh key={i} position={[bx, by, bz]} castShadow receiveShadow>
            <dodecahedronGeometry args={[r, 1]} />
            <meshStandardMaterial color="#8F887D" roughness={0.88} />
          </mesh>
        ))}
      </group>

      {/* Grounded Architectural Trees */}
      {gardenTrees.map((tree, idx) => (
        <group key={idx} position={tree.pos} scale={tree.scale}>
          <mesh position={[0, 1.15, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.13, 2.3, 10]} />
            <meshStandardMaterial color="#5E4B3C" roughness={0.9} />
          </mesh>
          <mesh position={[0, 2.65, 0]} castShadow>
            <dodecahedronGeometry args={[1.05, 1]} />
            <meshStandardMaterial color="#677356" roughness={0.88} />
          </mesh>
          <mesh position={[0.55, 2.35, 0.35]} castShadow>
            <dodecahedronGeometry args={[0.72, 1]} />
            <meshStandardMaterial color="#738061" roughness={0.88} />
          </mesh>
          <mesh position={[-0.5, 2.45, -0.25]} castShadow>
            <dodecahedronGeometry args={[0.68, 1]} />
            <meshStandardMaterial color="#5E6A4E" roughness={0.88} />
          </mesh>
        </group>
      ))}

      {/* ================= GROUND FLOOR FACADE (z = 2.6) ================= */}
      {/* Protagonist Pivot Door */}
      <PivotDoor
        pivotGroupRef={pivotGroupRef}
        canInteract={canInteractDoor}
        onEnter={onEnterHouse}
      />

      {/* Left Concrete Shear Pier */}
      <mesh position={[-6.7, 1.8, 2.6]} castShadow receiveShadow>
        <boxGeometry args={[0.8, 3.6, 0.42]} />
        <meshStandardMaterial map={concreteLight} color="#DFDAD1" roughness={0.78} />
      </mesh>

      {/* Left Ground Panoramic Glass Window (lets warm interior light shine out!) */}
      <group position={[-3.6, 1.75, 2.6]}>
        <mesh>
          <boxGeometry args={[5.4, 3.4, 0.04]} />
          <meshPhysicalMaterial
            color="#D4E2E8"
            roughness={0.05}
            metalness={0.05}
            transmission={isSoftwareGl ? 0 : 0.86}
            transparent
            opacity={isSoftwareGl ? 0.32 : 1}
            ior={1.5}
            thickness={0.1}
          />
        </mesh>
        {/* Anodized bronze vertical mullions */}
        {[-2.68, -0.9, 0.9, 2.68].map((mx, i) => (
          <mesh key={i} position={[mx, 0, 0]} castShadow>
            <boxGeometry args={[0.07, 3.46, 0.14]} />
            <meshStandardMaterial color="#25221F" metalness={0.7} roughness={0.35} />
          </mesh>
        ))}
        {/* Top & bottom frame */}
        <mesh position={[0, 1.72, 0]}>
          <boxGeometry args={[5.44, 0.08, 0.14]} />
          <meshStandardMaterial color="#25221F" metalness={0.7} roughness={0.35} />
        </mesh>
        <mesh position={[0, -1.72, 0]}>
          <boxGeometry args={[5.44, 0.08, 0.14]} />
          <meshStandardMaterial color="#25221F" metalness={0.7} roughness={0.35} />
        </mesh>
      </group>

      {/* Right Concrete Wing Wall behind cedar slats */}
      <mesh position={[4.15, 1.8, 2.52]} castShadow receiveShadow>
        <boxGeometry args={[6.5, 3.6, 0.34]} />
        <meshStandardMaterial map={concreteWarm} color="#D4CDC1" roughness={0.78} />
      </mesh>

      {/* Vertical Cedar Wood Slat Screen (Listones de madera) */}
      {facadeSlats.map((xPos, idx) => (
        <mesh key={idx} position={[xPos, 1.8, 2.76]} castShadow receiveShadow>
          <boxGeometry args={[0.075, 3.56, 0.11]} />
          <meshStandardMaterial map={cedarTex} color="#A6704A" roughness={0.62} />
        </mesh>
      ))}

      {/* Right Side Architectural Window Slot */}
      <mesh position={[5.3, 1.8, 2.66]}>
        <boxGeometry args={[2.1, 2.8, 0.06]} />
        <meshPhysicalMaterial
          color="#C5D3D9"
          roughness={0.08}
          metalness={0.1}
          transmission={isSoftwareGl ? 0 : 0.78}
          transparent
          opacity={isSoftwareGl ? 0.38 : 1}
          ior={1.5}
        />
      </mesh>

      {/* ================= UPPER CANTILEVERED VOLUME (VOLADIZO) ================= */}
      {/* Main cantilevered concrete slab + box */}
      <group position={[-1.95, 4.95, 1.1]}>
        {/* Concrete upper hull */}
        <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
          <boxGeometry args={[10.4, 2.65, 6.8]} />
          <meshStandardMaterial map={concreteLight} color="#E3DED5" roughness={0.76} />
        </mesh>

        {/* Flat overhanging roof fascia cornice */}
        <mesh position={[0.45, 1.56, 0.25]} castShadow receiveShadow>
          <boxGeometry args={[11.6, 0.24, 7.6]} />
          <meshStandardMaterial map={concreteWarm} color="#D4CDC2" roughness={0.74} />
        </mesh>

        {/* Warm oak soffit underside of the cantilever (seen from approach!) */}
        <mesh position={[0, -1.16, 0.1]}>
          <boxGeometry args={[10.2, 0.06, 6.7]} />
          <meshStandardMaterial map={oakTex} color="#B88E62" roughness={0.58} />
        </mesh>

        {/* Recessed architectural soffit downlights */}
        {[-3.4, -1.4, 0.6, 2.6].map((lx, idx) => (
          <mesh key={idx} position={[lx, -1.195, 2.75]} rotation={[Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.075, 16]} />
            <meshStandardMaterial
              color="#FFF0D4"
              emissive="#FFBA6A"
              emissiveIntensity={1.6}
            />
          </mesh>
        ))}

        {/* Upper panoramic glass window band facing front */}
        <mesh position={[-1.2, 0.1, 3.41]}>
          <boxGeometry args={[6.8, 1.85, 0.05]} />
          <meshPhysicalMaterial
            color="#D2DFE6"
            roughness={0.06}
            metalness={0.1}
            transmission={isSoftwareGl ? 0 : 0.75}
            transparent
            opacity={isSoftwareGl ? 0.38 : 1}
          />
        </mesh>
        {/* Warm interior glow box visible through upper glass */}
        <mesh position={[-1.2, 0.1, 3.15]}>
          <planeGeometry args={[6.4, 1.7]} />
          <meshBasicMaterial color="#FFB974" transparent opacity={0.22} />
        </mesh>

        {/* Dark bronze upper mullions */}
        {[-4.55, -2.3, 0, 2.18].map((mx, i) => (
          <mesh key={i} position={[mx, 0.1, 3.43]} castShadow>
            <boxGeometry args={[0.065, 1.9, 0.08]} />
            <meshStandardMaterial color="#25221F" metalness={0.7} roughness={0.35} />
          </mesh>
        ))}
      </group>

      {/* Right Secondary Terrace Roof Deck & Minimalist Pergola Beams */}
      <group position={[5.15, 3.68, 0.6]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[4.4, 0.28, 4.6]} />
          <meshStandardMaterial map={concreteWarm} color="#D4CDC2" roughness={0.76} />
        </mesh>
        {/* Subtle glass terrace railing */}
        <mesh position={[0, 0.55, 2.22]}>
          <boxGeometry args={[4.2, 0.9, 0.03]} />
          <meshPhysicalMaterial
            color="#DCE7EC"
            roughness={0.05}
            transparent
            opacity={0.35}
          />
        </mesh>
      </group>

      {/* Exterior Courtyard Side Fin Wall for architectural framing */}
      <mesh position={[-7.25, 2.2, 0.4]} castShadow receiveShadow>
        <boxGeometry args={[0.45, 4.4, 8.2]} />
        <meshStandardMaterial map={concreteLight} color="#DFDAD1" roughness={0.78} />
      </mesh>
    </group>
  );
}
