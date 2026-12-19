import { ArrowRight, X } from 'lucide-react';
import { SERVICES_CONTENT } from '@/src/data/content';

interface ServicesOverlayProps {
  onClose: () => void;
  onGoToContact: () => void;
}

export function ServicesOverlay({ onClose, onGoToContact }: ServicesOverlayProps) {
  return (
    <aside
      aria-label="Servicios del estudio"
      className="fixed inset-0 z-20 flex justify-end pt-16 sm:pt-20 md:p-6 md:pt-22 pointer-events-none"
    >
      <div className="animate-overlay-enter pointer-events-auto flex h-full w-full flex-col overflow-hidden border border-[#1B1917]/12 bg-[#F4F1EC]/96 text-[#1B1917] shadow-2xl md:w-[600px] md:rounded-sm">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1B1917]/10 px-5 py-4 sm:px-8 sm:py-5">
          <div>
            <span className="text-xs tracking-[0.14em] uppercase text-[#7C756C]">
              Metodología y alcance
            </span>
            <h2 className="font-serif-display mt-0.5 text-2xl font-medium sm:text-3xl">
              Servicios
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

        {/* Scrollable Service List */}
        <div className="arch-scroll flex-1 space-y-6 overflow-y-auto px-5 py-6 sm:px-8">
          <div className="space-y-2 border-b border-[#1B1917]/10 pb-5">
            <h3 className="font-serif-display text-xl font-medium leading-snug text-[#1B1917]">
              {SERVICES_CONTENT.headline}
            </h3>
            <p className="text-xs leading-relaxed text-[#5C564F]">
              {SERVICES_CONTENT.intro}
            </p>
          </div>

          <div className="divide-y divide-[#1B1917]/10">
            {SERVICES_CONTENT.services.map((service) => (
              <article key={service.number} className="py-5 first:pt-1">
                <div className="flex items-baseline gap-3">
                  <span className="text-xs font-medium tabular-nums text-[#B85A3A]">
                    {service.number}.
                  </span>
                  <div>
                    <h4 className="font-serif-display text-xl font-medium text-[#1B1917]">
                      {service.title}
                    </h4>
                    <p className="text-xs text-[#7C756C]">{service.subtitle}</p>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#3A3530]">
                  {service.description}
                </p>

                <ul className="mt-3 space-y-1.5 border-t border-[#1B1917]/8 pt-3 text-xs text-[#5C564F]">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-baseline gap-2">
                      <span className="text-[#B85A3A]" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* Direct CTA transitioning camera to the Design Phone */}
          <div className="border-t border-[#1B1917]/10 pt-5">
            <button
              type="button"
              onClick={onGoToContact}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm bg-[#1B1917] px-5 py-2.5 text-xs font-medium tracking-wide text-[#F4F1EC] transition-colors hover:bg-[#B85A3A] cursor-pointer"
            >
              <span>Iniciar consulta de proyecto</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
