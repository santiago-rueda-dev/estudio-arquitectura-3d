import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import * as THREE from 'three';
import {
  CAMERA_POSES,
  DOOR_TRANSITION_WAYPOINTS,
  getResponsivePose,
} from '@/src/data/cameraConfig';
import { SectionId } from '@/src/data/content';

interface CameraRigProps {
  activeSection: SectionId;
  pivotGroupRef: React.RefObject<THREE.Group | null>;
  isMobile: boolean;
  onTransitionChange: (transitioning: boolean) => void;
  onLightVeilChange: (opacity: number, duration?: number) => void;
}

const _lookTarget = new THREE.Vector3();

export function CameraRig({
  activeSection,
  pivotGroupRef,
  isMobile,
  onTransitionChange,
  onLightVeilChange,
}: CameraRigProps) {
  const { camera } = useThree();
  const perspCam = camera as THREE.PerspectiveCamera;

  const initialPose = getResponsivePose(CAMERA_POSES.exterior, isMobile);
  const camStateRef = useRef({
    px: initialPose.position[0],
    py: initialPose.position[1],
    pz: initialPose.position[2],
    tx: initialPose.target[0],
    ty: initialPose.target[1],
    tz: initialPose.target[2],
    fov: initialPose.fov,
  });

  const prevSectionRef = useRef<SectionId>('exterior');
  const isTransitioningRef = useRef(false);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const mouseRef = useRef({ x: 0, y: 0 });
  const parallaxRef = useRef({ x: 0, y: 0 });

  // Track pointer position for subtle architectural parallax
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  // Re-adjust responsive FOV/position smoothly if viewport flips between desktop & mobile
  useEffect(() => {
    if (isTransitioningRef.current) return;
    const pose = getResponsivePose(CAMERA_POSES[activeSection], isMobile);
    gsap.to(camStateRef.current, {
      px: pose.position[0],
      py: pose.position[1],
      pz: pose.position[2],
      tx: pose.target[0],
      ty: pose.target[1],
      tz: pose.target[2],
      fov: pose.fov,
      duration: 0.8,
      ease: 'power2.out',
    });
  }, [isMobile]);

  // Orchestrate cinematic GSAP camera choreography on section transitions
  useEffect(() => {
    const prevSection = prevSectionRef.current;
    if (prevSection === activeSection) return;
    prevSectionRef.current = activeSection;

    timelineRef.current?.kill();
    const s = camStateRef.current;
    const doorPivot = pivotGroupRef.current;
    const targetPose = getResponsivePose(CAMERA_POSES[activeSection], isMobile);

    const finishTransition = () => {
      isTransitioningRef.current = false;
      onTransitionChange(false);
    };

    isTransitioningRef.current = true;
    onTransitionChange(true);

    // 1. CINEMATIC ENTRY: Exterior -> Pivot Door Opens -> Walkthrough -> Interior Overview
    if (prevSection === 'exterior' && activeSection === 'overview') {
      const tl = gsap.timeline({ onComplete: finishTransition });
      timelineRef.current = tl;

      // Open the architectural pivot door
      if (doorPivot) {
        tl.to(
          doorPivot.rotation,
          {
            y: -Math.PI * 0.54,
            duration: 1.25,
            ease: 'power3.inOut',
          },
          0
        );
      }

      // Glide smoothly along stone path toward the open doorway
      tl.to(
        s,
        {
          px: DOOR_TRANSITION_WAYPOINTS.approach.position[0],
          py: DOOR_TRANSITION_WAYPOINTS.approach.position[1],
          pz: DOOR_TRANSITION_WAYPOINTS.approach.position[2],
          tx: DOOR_TRANSITION_WAYPOINTS.approach.target[0],
          ty: DOOR_TRANSITION_WAYPOINTS.approach.target[1],
          tz: DOOR_TRANSITION_WAYPOINTS.approach.target[2],
          fov: isMobile ? 52 : 44,
          duration: 1.15,
          ease: 'power2.inOut',
        },
        0.12
      );

      // Pass through the doorway threshold
      tl.to(
        s,
        {
          px: DOOR_TRANSITION_WAYPOINTS.threshold.position[0],
          py: DOOR_TRANSITION_WAYPOINTS.threshold.position[1],
          pz: DOOR_TRANSITION_WAYPOINTS.threshold.position[2],
          tx: DOOR_TRANSITION_WAYPOINTS.threshold.target[0],
          ty: DOOR_TRANSITION_WAYPOINTS.threshold.target[1],
          tz: DOOR_TRANSITION_WAYPOINTS.threshold.target[2],
          duration: 0.72,
          ease: 'sine.inOut',
        },
        1.22
      );

      // Subtle warm golden light dissolve right at the doorway threshold
      tl.call(() => onLightVeilChange(0.88, 0.42), [], 1.25);
      tl.call(() => onLightVeilChange(0, 0.75), [], 1.72);

      // Sweep into the wide interior living-dining-kitchen overview
      tl.to(
        s,
        {
          px: targetPose.position[0],
          py: targetPose.position[1],
          pz: targetPose.position[2],
          tx: targetPose.target[0],
          ty: targetPose.target[1],
          tz: targetPose.target[2],
          fov: targetPose.fov,
          duration: 1.35,
          ease: 'power3.out',
        },
        1.82
      );

      // Close the pivot door quietly behind the visitor
      if (doorPivot) {
        tl.to(
          doorPivot.rotation,
          {
            y: 0,
            duration: 1.0,
            ease: 'power2.inOut',
          },
          2.35
        );
      }

      return;
    }

    // 2. EXITING TO EXTERIOR: Interior -> Doorway -> Exterior Golden Hour
    if (prevSection !== 'exterior' && activeSection === 'exterior') {
      const tl = gsap.timeline({ onComplete: finishTransition });
      timelineRef.current = tl;

      if (doorPivot) {
        tl.to(
          doorPivot.rotation,
          {
            y: -Math.PI * 0.5,
            duration: 0.9,
            ease: 'power2.inOut',
          },
          0
        );
      }

      tl.call(() => onLightVeilChange(0.82, 0.45), [], 0.2);

      tl.to(
        s,
        {
          px: DOOR_TRANSITION_WAYPOINTS.threshold.position[0],
          py: DOOR_TRANSITION_WAYPOINTS.threshold.position[1],
          pz: DOOR_TRANSITION_WAYPOINTS.threshold.position[2],
          tx: 0,
          ty: 1.85,
          tz: 6.0,
          duration: 0.85,
          ease: 'power2.inOut',
        },
        0
      );

      tl.call(() => onLightVeilChange(0, 0.75), [], 0.88);

      tl.to(
        s,
        {
          px: targetPose.position[0],
          py: targetPose.position[1],
          pz: targetPose.position[2],
          tx: targetPose.target[0],
          ty: targetPose.target[1],
          tz: targetPose.target[2],
          fov: targetPose.fov,
          duration: 1.45,
          ease: 'power3.inOut',
        },
        0.78
      );

      if (doorPivot) {
        tl.to(
          doorPivot.rotation,
          {
            y: 0,
            duration: 0.95,
            ease: 'power2.inOut',
          },
          1.4
        );
      }

      return;
    }

    // 3. INTERIOR NAVIGATION (Overview <-> Hotspots, or Hotspot <-> Hotspot)
    const tl = gsap.timeline({ onComplete: finishTransition });
    timelineRef.current = tl;
    tl.to(s, {
      px: targetPose.position[0],
      py: targetPose.position[1],
      pz: targetPose.position[2],
      tx: targetPose.target[0],
      ty: targetPose.target[1],
      tz: targetPose.target[2],
      fov: targetPose.fov,
      duration: 1.7,
      ease: 'power3.inOut',
    });
  }, [activeSection, isMobile, onLightVeilChange, onTransitionChange, pivotGroupRef]);

  useFrame((_, delta) => {
    const s = camStateRef.current;

    const isWideMode = activeSection === 'exterior' || activeSection === 'overview';
    const strengthX = isTransitioningRef.current ? 0 : isWideMode ? (isMobile ? 0.14 : 0.42) : 0.05;
    const strengthY = isTransitioningRef.current ? 0 : isWideMode ? (isMobile ? 0.08 : 0.2) : 0.03;

    const targetOffX = mouseRef.current.x * strengthX;
    const targetOffY = mouseRef.current.y * strengthY;

    parallaxRef.current.x = THREE.MathUtils.damp(parallaxRef.current.x, targetOffX, 4.2, delta);
    parallaxRef.current.y = THREE.MathUtils.damp(parallaxRef.current.y, targetOffY, 4.2, delta);

    camera.position.set(
      s.px + parallaxRef.current.x,
      s.py + parallaxRef.current.y,
      s.pz
    );

    _lookTarget.set(
      s.tx + parallaxRef.current.x * 0.28,
      s.ty + parallaxRef.current.y * 0.22,
      s.tz
    );
    camera.lookAt(_lookTarget);

    if (Math.abs(perspCam.fov - s.fov) > 0.05) {
      perspCam.fov = s.fov;
      perspCam.updateProjectionMatrix();
    }
  });

  return null;
}
