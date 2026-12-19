import { useMemo } from 'react';
import { SectionId } from '@/src/data/content';
import {
  getConcreteTexture,
  getMicrocementTexture,
  getWoodTexture,
} from '@/src/utils/proceduralTextures';
import { ArchitectDesk } from './hotspots/ArchitectDesk';
import { ArchitecturalModel } from './hotspots/ArchitecturalModel';
import { DesignPhone } from './hotspots/DesignPhone';
import { StudioBookshelf } from './hotspots/StudioBookshelf';

interface InteriorHouseProps {
  activeSection: SectionId;
  isSoftwareGl: boolean;
  onSelectSection: (section: SectionId) => void;
}

export function InteriorHouse({
  activeSection,
  isSoftwareGl,
  onSelectSection,
}: InteriorHouseProps) {
  const isOverview = activeSection === 'overview';

  const microcementTex = getMicrocementTexture(4, 4);
  const concreteLight = getConcreteTexture('light', 3, 2);
  const concreteWarm = getConcreteTexture('warm', 2, 2);
  const oakTex = getWoodTexture('oak', 4, 2);
  const walnutTex = getWoodTexture('walnut', 2, 2);

  const ceilingSlats = useMemo(
    () => Array.from({ length: 18 }, (_, i) => -6.2 + i * 0.74),
    []
  );

  return (
    <group>
      {/* ================= INTERIOR FLOOR & CEILING ================= */}
      {/* Main Microcement Floor */}
      <mesh position={[0, 0, -1.8]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[14.4, 8.9]} />
        <meshStandardMaterial map={microcementTex} color="#D8D2C8" roughness={0.72} />
      </mesh>

      {/* Main Architectural Ceiling Slab */}
      <mesh position={[0, 3.62, -1.8]} receiveShadow>
        <boxGeometry args={[14.5, 0.22, 9.0]} />
        <meshStandardMaterial map={concreteLight} color="#EAE5DC" roughness={0.85} />
      </mesh>

      {/* Warm Oak Acoustic Ceiling Slats */}
      {ceilingSlats.map((xPos, i) => (
        <mesh key={i} position={[xPos, 3.49, -1.8]}>
          <boxGeometry args={[0.06, 0.05, 8.4]} />
          <meshStandardMaterial map={oakTex} color="#B58C61" roughness={0.6} />
        </mesh>
      ))}

      {/* ================= ENCLOSURE WALLS & PANORAMIC GLAZING ================= */}
      {/* East Wall (x = +7.0) - Board-formed concrete */}
      <mesh position={[7.05, 1.8, -1.8]} receiveShadow castShadow>
        <boxGeometry args={[0.3, 3.6, 8.9]} />
        <meshStandardMaterial map={concreteWarm} color="#D5CEC2" roughness={0.78} />
      </mesh>

      {/* West Wall (x = -7.0) with high clerestory light band */}
      <mesh position={[-7.05, 1.15, -1.8]} receiveShadow castShadow>
        <boxGeometry args={[0.3, 2.3, 8.9]} />
        <meshStandardMaterial map={concreteLight} color="#DFDAD1" roughness={0.78} />
      </mesh>
      <mesh position={[-7.05, 3.2, -1.8]}>
        <boxGeometry args={[0.3, 0.8, 8.9]} />
        <meshStandardMaterial map={concreteLight} color="#DFDAD1" roughness={0.78} />
      </mesh>
      {/* West Clerestory Glass */}
      <mesh position={[-7.02, 2.55, -1.8]}>
        <boxGeometry args={[0.05, 0.55, 8.6]} />
        <meshPhysicalMaterial
          color="#F5DFC2"
          roughness={0.08}
          transmission={isSoftwareGl ? 0 : 0.78}
          transparent
          opacity={isSoftwareGl ? 0.35 : 1}
        />
      </mesh>

      {/* North Rear Wall (z = -6.2): Concrete piers framing panoramic garden glass */}
      {/* Center pier behind Bookshelf */}
      <mesh position={[-1.2, 1.8, -6.22]} receiveShadow castShadow>
        <boxGeometry args={[3.2, 3.6, 0.32]} />
        <meshStandardMaterial map={concreteWarm} color="#D3CCC0" roughness={0.78} />
      </mesh>
      {/* Rear Left Panoramic Garden Window (x: -6.8 to -2.8) */}
      <group position={[-4.85, 1.8, -6.2]}>
        <mesh>
          <boxGeometry args={[4.1, 3.45, 0.04]} />
          <meshPhysicalMaterial
            color="#DCE6EB"
            roughness={0.05}
            transmission={isSoftwareGl ? 0 : 0.85}
            transparent
            opacity={isSoftwareGl ? 0.32 : 1}
          />
        </mesh>
        {[-2.02, 0, 2.02].map((mx, i) => (
          <mesh key={i} position={[mx, 0, 0]}>
            <boxGeometry args={[0.06, 3.48, 0.12]} />
            <meshStandardMaterial color="#25221F" metalness={0.7} roughness={0.35} />
          </mesh>
        ))}
      </group>

      {/* Rear Right Panoramic Window beside Kitchen (x: 4.9 to 6.9) */}
      <group position={[5.9, 1.8, -6.2]}>
        <mesh>
          <boxGeometry args={[2.1, 3.45, 0.04]} />
          <meshPhysicalMaterial
            color="#DCE6EB"
            roughness={0.05}
            transmission={isSoftwareGl ? 0 : 0.85}
            transparent
            opacity={isSoftwareGl ? 0.32 : 1}
          />
        </mesh>
      </group>

      {/* Outdoor Rear Garden Backdrop visible through panoramic glass */}
      <group position={[0, 0, -9.8]}>
        <mesh position={[0, -0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[24, 8]} />
          <meshStandardMaterial color="#7C7A68" roughness={0.94} />
        </mesh>
        {[-5.5, -3.2, 5.6].map((tx, i) => (
          <group key={i} position={[tx, 0, -0.6]}>
            <mesh position={[0, 1.2, 0]}>
              <cylinderGeometry args={[0.07, 0.11, 2.4, 8]} />
              <meshStandardMaterial color="#584637" roughness={0.9} />
            </mesh>
            <mesh position={[0, 2.6, 0]}>
              <dodecahedronGeometry args={[1.0, 1]} />
              <meshStandardMaterial color="#6A7858" roughness={0.88} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ================= LIVING ROOM (SALA) ================= */}
      {/* Woven Wool Area Rug (y = 0.015 to avoid Z-fighting) */}
      <mesh position={[-2.9, 0.012, 0.15]} receiveShadow>
        <boxGeometry args={[3.8, 0.02, 2.8]} />
        <meshStandardMaterial color="#CFC8BC" roughness={0.96} />
      </mesh>

      {/* Minimalist Linen L-Sofa (grounded flush on rug) */}
      <group position={[-3.3, 0.022, 0.6]}>
        {/* Walnut plinth base */}
        <mesh position={[0, 0.07, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.7, 0.14, 0.96]} />
          <meshStandardMaterial map={walnutTex} color="#5D422E" roughness={0.62} />
        </mesh>
        {/* Main seat cushions */}
        <mesh position={[0, 0.25, 0.02]} castShadow receiveShadow>
          <boxGeometry args={[2.64, 0.22, 0.92]} />
          <meshStandardMaterial color="#ECE7DE" roughness={0.92} />
        </mesh>
        {/* Chaise extension */}
        <mesh position={[0.88, 0.2, -0.82]} castShadow receiveShadow>
          <boxGeometry args={[0.88, 0.34, 0.96]} />
          <meshStandardMaterial color="#ECE7DE" roughness={0.92} />
        </mesh>
        {/* Backrest */}
        <mesh position={[0, 0.48, 0.38]} castShadow receiveShadow>
          <boxGeometry args={[2.64, 0.38, 0.22]} />
          <meshStandardMaterial color="#E5DFD5" roughness={0.92} />
        </mesh>
        {/* Terracotta & Charcoal accent throw pillows */}
        <mesh position={[-0.95, 0.48, 0.18]} rotation={[0.25, 0.18, 0.08]} castShadow>
          <boxGeometry args={[0.42, 0.32, 0.14]} />
          <meshStandardMaterial color="#B85A3A" roughness={0.88} />
        </mesh>
        <mesh position={[0.92, 0.48, 0.18]} rotation={[0.22, -0.22, -0.06]} castShadow>
          <boxGeometry args={[0.42, 0.32, 0.14]} />
          <meshStandardMaterial color="#4A453F" roughness={0.88} />
        </mesh>
      </group>

      {/* Sculptural Travertine Coffee Table */}
      <group position={[-2.9, 0.022, -0.58]}>
        <mesh position={[-0.35, 0.15, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.16, 0.18, 0.3, 24]} />
          <meshStandardMaterial color="#DCD5C9" roughness={0.65} />
        </mesh>
        <mesh position={[0.35, 0.15, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.16, 0.18, 0.3, 24]} />
          <meshStandardMaterial color="#DCD5C9" roughness={0.65} />
        </mesh>
        <mesh position={[0, 0.32, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.28, 0.055, 0.68]} />
          <meshStandardMaterial color="#E6DFD3" roughness={0.58} />
        </mesh>
        {/* Art book & ceramic vessel */}
        <mesh position={[-0.26, 0.365, 0.05]} rotation={[0, 0.12, 0]} castShadow>
          <boxGeometry args={[0.32, 0.032, 0.24]} />
          <meshStandardMaterial color="#2C2824" roughness={0.75} />
        </mesh>
        <mesh position={[0.25, 0.42, -0.06]} castShadow>
          <cylinderGeometry args={[0.07, 0.095, 0.14, 20]} />
          <meshStandardMaterial color="#8F553D" roughness={0.7} />
        </mesh>
      </group>

      {/* ================= MINIMALIST KITCHEN & ISLAND (BACKGROUND RIGHT) ================= */}
      <group position={[2.8, 0, -4.65]}>
        {/* Rear Walnut Cabinetry Wall */}
        <mesh position={[0, 1.72, -1.3]} castShadow receiveShadow>
          <boxGeometry args={[4.2, 3.44, 0.64]} />
          <meshStandardMaterial map={walnutTex} color="#5F432F" roughness={0.62} />
        </mesh>
        {/* Recessed Warm LED Backsplash Niche */}
        <mesh position={[0, 1.32, -0.96]}>
          <boxGeometry args={[2.8, 0.72, 0.04]} />
          <meshStandardMaterial
            color="#E5DDD0"
            emissive="#FFBA72"
            emissiveIntensity={0.28}
            roughness={0.55}
          />
        </mesh>

        {/* Monolithic Travertine Waterfall Island */}
        <group position={[0, 0, 0.45]}>
          <mesh position={[0, 0.46, 0]} castShadow receiveShadow>
            <boxGeometry args={[3.35, 0.92, 1.05]} />
            <meshStandardMaterial map={concreteLight} color="#DFD9CE" roughness={0.55} />
          </mesh>
          {/* Matte black recessed induction surface */}
          <mesh position={[-0.7, 0.926, 0]}>
            <boxGeometry args={[0.78, 0.01, 0.52]} />
            <meshStandardMaterial color="#191817" roughness={0.22} metalness={0.35} />
          </mesh>
          {/* Brushed brass gooseneck kitchen faucet */}
          <group position={[0.72, 0.92, -0.18]}>
            <mesh position={[0, 0.16, 0]} castShadow>
              <cylinderGeometry args={[0.014, 0.018, 0.32, 12]} />
              <meshStandardMaterial color="#C89B6E" metalness={0.9} roughness={0.22} />
            </mesh>
            <mesh position={[0, 0.31, 0.09]} rotation={[Math.PI / 2, 0, 0]} castShadow>
              <cylinderGeometry args={[0.012, 0.012, 0.18, 12]} />
              <meshStandardMaterial color="#C89B6E" metalness={0.9} roughness={0.22} />
            </mesh>
          </group>

          {/* 3 Minimalist Oak & Steel Barstools */}
          {[-0.95, 0, 0.95].map((sx, idx) => (
            <group key={idx} position={[sx, 0, 0.72]}>
              <mesh position={[0, 0.65, 0]} castShadow>
                <cylinderGeometry args={[0.17, 0.16, 0.04, 24]} />
                <meshStandardMaterial map={oakTex} color="#B89066" roughness={0.58} />
              </mesh>
              {[
                [-0.1, -0.1],
                [0.1, -0.1],
                [-0.1, 0.1],
                [0.1, 0.1],
              ].map(([lx, lz], li) => (
                <mesh key={li} position={[lx, 0.32, lz]} castShadow>
                  <cylinderGeometry args={[0.012, 0.01, 0.64, 10]} />
                  <meshStandardMaterial color="#23201E" metalness={0.75} roughness={0.35} />
                </mesh>
              ))}
            </group>
          ))}
        </group>

        {/* Minimalist Linear Pendant Light over Kitchen Island */}
        <group position={[0, 2.55, 0.45]}>
          <mesh castShadow>
            <boxGeometry args={[2.5, 0.045, 0.055]} />
            <meshStandardMaterial
              color="#25221F"
              emissive="#FFBE76"
              emissiveIntensity={0.45}
              metalness={0.6}
              roughness={0.3}
            />
          </mesh>
          <mesh position={[-0.95, 0.48, 0]}>
            <cylinderGeometry args={[0.005, 0.005, 0.96, 8]} />
            <meshStandardMaterial color="#25221F" />
          </mesh>
          <mesh position={[0.95, 0.48, 0]}>
            <cylinderGeometry args={[0.005, 0.005, 0.96, 8]} />
            <meshStandardMaterial color="#25221F" />
          </mesh>
        </group>
      </group>

      {/* ================= ARCHITECTURAL INDOOR PLANTS ================= */}
      {[
        { pos: [-6.15, 0, -5.45] as [number, number, number], scale: 1.0 },
        { pos: [5.95, 0, -1.6] as [number, number, number], scale: 0.9 },
      ].map((plant, idx) => (
        <group key={idx} position={plant.pos} scale={plant.scale}>
          {/* Travertine planter pot */}
          <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.24, 0.19, 0.48, 24]} />
            <meshStandardMaterial color="#CEC7BA" roughness={0.78} />
          </mesh>
          {/* Trunk & branching foliage */}
          <mesh position={[0, 0.85, 0]} castShadow>
            <cylinderGeometry args={[0.025, 0.04, 0.95, 10]} />
            <meshStandardMaterial color="#5E493A" roughness={0.9} />
          </mesh>
          <mesh position={[0, 1.48, 0]} castShadow>
            <dodecahedronGeometry args={[0.38, 1]} />
            <meshStandardMaterial color="#5F6D51" roughness={0.85} />
          </mesh>
          <mesh position={[0.22, 1.32, 0.14]} castShadow>
            <dodecahedronGeometry args={[0.26, 1]} />
            <meshStandardMaterial color="#6D7C5D" roughness={0.85} />
          </mesh>
          <mesh position={[-0.2, 1.28, -0.1]} castShadow>
            <dodecahedronGeometry args={[0.24, 1]} />
            <meshStandardMaterial color="#536146" roughness={0.85} />
          </mesh>
        </group>
      ))}

      {/* ================= 4 INTERACTIVE SECTION HOTSPOTS ================= */}
      {/* 1. Escritorio con planos -> Proyectos */}
      <ArchitectDesk
        isOverview={isOverview}
        isActive={activeSection === 'proyectos'}
        onSelect={() => onSelectSection('proyectos')}
      />

      {/* 2. Teléfono fijo de diseño -> Contacto */}
      <DesignPhone
        isOverview={isOverview}
        isActive={activeSection === 'contacto'}
        onSelect={() => onSelectSection('contacto')}
      />

      {/* 3. Estantería / biblioteca -> Nosotros */}
      <StudioBookshelf
        isOverview={isOverview}
        onSelect={() => onSelectSection('nosotros')}
      />

      {/* 4. Maqueta arquitectónica giratoria -> Servicios */}
      <ArchitecturalModel
        isOverview={isOverview}
        isActive={activeSection === 'servicios'}
        onSelect={() => onSelectSection('servicios')}
      />
    </group>
  );
}
