import { X } from 'lucide-react';
import { ABOUT_CONTENT } from '@/src/data/content';

interface AboutOverlayProps {
  onClose: () => void;
}

export function AboutOverlay({ onClose }: AboutOverlayProps) {
  return (
    <aside
      aria-label="Sobre el estudio"
      className="fixed inset-0 z-20 flex justify-end pt-16 sm:pt-20 md:p-6 md:pt-22 pointer-events-none"
    >
      <div className="animate-overlay-enter pointer-events-auto flex h-full w-full flex-col overflow-hidden border border-[#1B1917]/12 bg-[#F4F1EC]/96 text-[#1B1917] shadow-2xl md:w-[620px] md:rounded-sm">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1B1917]/10 px-5 py-4 sm:px-8 sm:py-5">
          <div>
            <span className="text-xs tracking-[0.14em] uppercase text-[#7C756C]">
              Filosofía y equipo
            </span>
            <h2 className="font-serif-display mt-0.5 text-2xl font-medium sm:text-3xl">
              Nosotros
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Volver a la sala"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#1B1917]/12 text-[#1B1917] transition-colors hover:border-[#B85A3A] hover:text-[#B85A3A] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content */}
        <div className="arch-scroll flex-1 space-y-8 overflow-y-auto px-5 py-6 sm:px-8">
          {/* Philosophy Lead */}
          <section className="space-y-4">
            <h3 className="font-serif-display text-2xl font-medium leading-snug text-[#1B1917]">
              {ABOUT_CONTENT.headline}
            </h3>
            <p className="text-sm font-medium leading-relaxed text-[#3A3530]">
              {ABOUT_CONTENT.lead}
            </p>
            <div className="space-y-3 text-sm leading-relaxed text-[#5C564F]">
              {ABOUT_CONTENT.philosophy.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </section>

          {/* Quantitative Studio Metrics */}
          <section className="grid grid-cols-2 gap-4 border-y border-[#1B1917]/10 py-5 sm:grid-cols-4">
            {ABOUT_CONTENT.metrics.map((m) => (
              <div key={m.label}>
                <div className="font-serif-display text-2xl font-medium tabular-nums text-[#1B1917]">
                  {m.value}
                </div>
                <div className="mt-0.5 text-xs text-[#7C756C]">{m.label}</div>
              </div>
            ))}
          </section>

          {/* Leadership & Team */}
          <section className="space-y-4">
            <h3 className="font-serif-display text-xl font-medium text-[#1B1917]">
              Equipo directivo
            </h3>
            <div className="divide-y divide-[#1B1917]/10">
              {ABOUT_CONTENT.team.map((member) => (
                <div key={member.name} className="py-4 first:pt-1 last:pb-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-serif-display text-lg font-medium text-[#1B1917]">
                      {member.name}
                    </h4>
                    <span className="text-xs font-medium text-[#B85A3A]">
                      {member.role}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#7C756C]">{member.credentials}</p>
                  <p className="mt-2 text-xs leading-relaxed text-[#5C564F]">
                    {member.bio}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Trajectory Milestones */}
          <section className="space-y-4 border-t border-[#1B1917]/10 pt-6">
            <h3 className="font-serif-display text-xl font-medium text-[#1B1917]">
              Trayectoria
            </h3>
            <div className="space-y-4">
              {ABOUT_CONTENT.milestones.map((item) => (
                <div key={item.year} className="grid grid-cols-12 gap-3 text-xs">
                  <div className="col-span-2 font-medium tabular-nums text-[#B85A3A]">
                    {item.year}
                  </div>
                  <div className="col-span-10">
                    <div className="font-medium text-[#1B1917]">{item.title}</div>
                    <p className="mt-0.5 leading-relaxed text-[#5C564F]">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </aside>
  );
}
