import { Html } from '@react-three/drei';

interface HotspotLabelProps {
  title: string;
  subtitle?: string;
  position: [number, number, number];
  visible: boolean;
  hovered: boolean;
  onClick?: () => void;
}

export function HotspotLabel({
  title,
  subtitle,
  position,
  visible,
  hovered,
  onClick,
}: HotspotLabelProps) {
  if (!visible) return null;

  return (
    <Html position={position} center distanceFactor={8.5} zIndexRange={[15, 0]}>
      <button
        type="button"
        onClick={onClick}
        className={`group flex flex-col items-center transition-all duration-200 cursor-pointer focus:outline-none ${
          hovered ? 'scale-105 opacity-100' : 'opacity-90 hover:opacity-100'
        }`}
      >
        <div
          className={`flex items-center gap-2 rounded-sm border px-3 py-1.5 shadow-md transition-colors duration-200 whitespace-nowrap ${
            hovered
              ? 'border-[#B85A3A] bg-[#1B1917] text-[#F4F1EC]'
              : 'border-[#1B1917]/15 bg-[#F4F1EC]/92 text-[#1B1917] hover:border-[#B85A3A]'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full transition-colors ${
              hovered ? 'bg-[#B85A3A]' : 'bg-[#1B1917]/40 group-hover:bg-[#B85A3A]'
            }`}
          />
          <span className="font-serif-display text-sm font-semibold tracking-wide">{title}</span>
          {hovered && subtitle && (
            <span className="text-[11px] font-sans-body text-[#F4F1EC]/75 pl-1 border-l border-[#F4F1EC]/20">
              {subtitle}
            </span>
          )}
        </div>
      </button>
    </Html>
  );
}
