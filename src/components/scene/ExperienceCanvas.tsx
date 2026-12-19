import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { CAMERA_POSES, getResponsivePose } from '@/src/data/cameraConfig';
import { SectionId } from '@/src/data/content';
import { detectWebGLCapabilities } from '@/src/utils/webglDetect';
import { CameraRig } from './CameraRig';
import { ExteriorHouse } from './ExteriorHouse';
import { InteriorHouse } from './InteriorHouse';

interface ExperienceCanvasProps {
  activeSection: SectionId;
  isTransitioning: boolean;
  isMobile: boolean;
  onEnterHouse: () => void;
  onSelectSection: (section: SectionId) => void;
  onTransitionChange: (transitioning: boolean) => void;
  onLightVeilChange: (opacity: number, duration?: number) => void;
  onSceneReady: () => void;
}

export function ExperienceCanvas({
  activeSection,
  isTransitioning,
  isMobile,
  onEnterHouse,
  onSelectSection,
  onTransitionChange,
  onLightVeilChange,
  onSceneReady,
}: ExperienceCanvasProps) {
  const pivotGroupRef = useRef<THREE.Group | null>(null);
  const [contextLost, setContextLost] = useState(false);

  const webglCaps = useMemo(() => detectWebGLCapabilities(), []);
  const initialPose = useMemo(
    () => getResponsivePose(CAMERA_POSES.exterior, isMobile),
    []
  );

  // Trigger ready signal once canvas mounts cleanly
  useEffect(() => {
    const timer = window.setTimeout(() => {
      onSceneReady();
    }, 350);
    return () => window.clearTimeout(timer);
  }, [onSceneReady]);

  if (!webglCaps.supported || contextLost) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-[#1B1917] p-8 text-center text-[#F4F1EC]">
        <div className="max-w-md space-y-3 border border-[#F4F1EC]/15 bg-[#25221F] p-8">
          <h2 className="font-serif-display text-2xl">Vista 3D en pausa</h2>
          <p className="text-sm text-[#F4F1EC]/75">
            Tu navegador no dispone de aceleración WebGL activa en este momento. Puedes
            explorar el portafolio completo desde el menú superior.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 h-full w-full">
      <Canvas
        dpr={webglCaps.isSoftwareGl ? 1 : [1, 2]}
        shadows={!webglCaps.isSoftwareGl}
        camera={{
          position: initialPose.position,
          fov: initialPose.fov,
          near: 0.1,
          far: 180,
        }}
        gl={{
          antialias: !webglCaps.isSoftwareGl,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
          outputColorSpace: THREE.SRGBColorSpace,
        }}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          canvas.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            setContextLost(true);
          });
          canvas.addEventListener('webglcontextrestored', () => {
            setContextLost(false);
          });
        }}
      >
        {/* Golden Hour Horizon Sky & Atmospheric Fog */}
        <color attach="background" args={['#DFC7AC']} />
        <fog attach="fog" args={['#DFC7AC', 22, 82]} />

        {/* Self-contained procedural Studio / Golden Hour Environment Reflections (zero external HDR fetch) */}
        <Environment resolution={256} frames={1}>
          <group rotation={[-Math.PI / 3, 0, 0]}>
            {/* Warm golden sun disc */}
            <Lightformer
              form="circle"
              intensity={4.5}
              color="#FFD39A"
              scale={[10, 10, 1]}
              position={[-12, 8, -14]}
            />
            {/* Soft twilight upper sky */}
            <Lightformer
              form="rect"
              intensity={1.4}
              color="#B8C9D9"
              scale={[40, 18, 1]}
              position={[0, 16, 0]}
              rotation={[Math.PI / 2, 0, 0]}
            />
            {/* Warm horizon bounce */}
            <Lightformer
              form="rect"
              intensity={1.8}
              color="#EAB685"
              scale={[36, 8, 1]}
              position={[10, 2, 12]}
            />
            {/* Ground warm concrete bounce */}
            <Lightformer
              form="rect"
              intensity={0.75}
              color="#B5A695"
              scale={[30, 30, 1]}
              position={[0, -8, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
            />
          </group>
        </Environment>

        {/* Warm/Cool Balanced Architectural Lighting Rig */}
        <hemisphereLight args={['#CBD7E6', '#8D7B68', 0.68]} />

        {/* Golden Hour Key Sun Light */}
        <directionalLight
          position={[-14, 9.5, 11]}
          intensity={2.4}
          color="#FFD19C"
          castShadow={!webglCaps.isSoftwareGl}
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-camera-near={1}
          shadow-camera-far={48}
          shadow-camera-left={-15}
          shadow-camera-right={15}
          shadow-camera-top={12}
          shadow-camera-bottom={-12}
          shadow-bias={-0.0004}
          shadow-normalBias={0.02}
        />

        {/* Soft Cool Skylight Fill from rear/north */}
        <directionalLight position={[10, 8, -12]} intensity={0.65} color="#C7D9EA" />

        {/* Warm Interior Architectural Illumination (visible through front windows from outside too!) */}
        <pointLight position={[-3.2, 2.9, -0.5]} intensity={3.8} distance={10} decay={1.7} color="#FFC78E" />
        <pointLight position={[2.6, 2.8, -3.9]} intensity={3.4} distance={9} decay={1.7} color="#FFD09B" />
        <pointLight position={[-4.4, 1.55, -2.4]} intensity={2.2} distance={5} decay={1.8} color="#FFBE7B" />
        <pointLight position={[-0.9, 2.3, -2.2]} intensity={2.0} distance={5} decay={1.8} color="#FFD4A3" />

        <Suspense fallback={null}>
          {/* Exterior House & Landscape */}
          <ExteriorHouse
            pivotGroupRef={pivotGroupRef}
            canInteractDoor={activeSection === 'exterior' && !isTransitioning}
            isSoftwareGl={webglCaps.isSoftwareGl}
            onEnterHouse={onEnterHouse}
          />

          {/* Open-Plan Interior Living / Studio / Kitchen + 4 Interactive Hotspots */}
          <InteriorHouse
            activeSection={activeSection}
            isSoftwareGl={webglCaps.isSoftwareGl}
            onSelectSection={onSelectSection}
          />

          {!webglCaps.isSoftwareGl && (
            <ContactShadows
              position={[0, 0.004, -1.5]}
              opacity={0.32}
              scale={16}
              blur={2.2}
              far={3.5}
              resolution={256}
              frames={1}
            />
          )}
        </Suspense>

        <CameraRig
          activeSection={activeSection}
          pivotGroupRef={pivotGroupRef}
          isMobile={isMobile}
          onTransitionChange={onTransitionChange}
          onLightVeilChange={onLightVeilChange}
        />
      </Canvas>
    </div>
  );
}
