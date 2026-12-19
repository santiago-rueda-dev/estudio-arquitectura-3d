import { SectionId } from '@/src/data/content';

export interface CameraPose {
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
  mobilePosition: [number, number, number];
  mobileTarget: [number, number, number];
  mobileFov: number;
}

export const CAMERA_POSES: Record<SectionId, CameraPose> = {
  exterior: {
    position: [1.55, 2.35, 13.8],
    target: [0.15, 2.1, 0.5],
    fov: 42,
    mobilePosition: [1.3, 2.55, 16.8],
    mobileTarget: [0.05, 2.1, 0.5],
    mobileFov: 52,
  },
  overview: {
    position: [5.2, 2.35, 2.15],
    target: [-1.0, 1.25, -2.8],
    fov: 45,
    mobilePosition: [5.6, 2.5, 2.35],
    mobileTarget: [-1.1, 1.2, -2.6],
    mobileFov: 56,
  },
  proyectos: {
    // Vista cenital sobre los planos desplegados (encuadre izquierdo para convivir con la galería)
    position: [-3.95, 2.38, -2.08],
    target: [-3.98, 0.78, -2.4],
    fov: 42,
    mobilePosition: [-4.15, 2.65, -2.0],
    mobileTarget: [-4.45, 0.78, -2.4],
    mobileFov: 48,
  },
  contacto: {
    // Primer plano sobre el teléfono fijo (encuadre izquierdo)
    position: [1.32, 1.48, 0.92],
    target: [1.96, 0.88, -0.22],
    fov: 38,
    mobilePosition: [1.05, 1.6, 1.15],
    mobileTarget: [1.62, 0.9, -0.22],
    mobileFov: 46,
  },
  nosotros: {
    // Frente a la estantería arquitectónica (encuadre izquierdo)
    position: [-0.85, 1.68, -2.45],
    target: [-0.45, 1.55, -5.75],
    fov: 42,
    mobilePosition: [-1.2, 1.72, -1.9],
    mobileTarget: [-1.2, 1.55, -5.75],
    mobileFov: 50,
  },
  servicios: {
    // Acercamiento a la maqueta giratoria (encuadre izquierdo)
    position: [-0.22, 1.78, -0.45],
    target: [-0.36, 1.02, -2.2],
    fov: 40,
    mobilePosition: [-0.15, 1.95, -0.1],
    mobileTarget: [-0.9, 1.02, -2.2],
    mobileFov: 48,
  },
};

export const DOOR_TRANSITION_WAYPOINTS = {
  approach: {
    position: [0.05, 1.85, 4.35] as [number, number, number],
    target: [0.0, 1.75, -1.5] as [number, number, number],
  },
  threshold: {
    position: [0.05, 1.78, 1.1] as [number, number, number],
    target: [-0.4, 1.55, -2.8] as [number, number, number],
  },
};

export function getResponsivePose(pose: CameraPose, isMobile: boolean) {
  return {
    position: isMobile ? pose.mobilePosition : pose.position,
    target: isMobile ? pose.mobileTarget : pose.target,
    fov: isMobile ? pose.mobileFov : pose.fov,
  };
}
