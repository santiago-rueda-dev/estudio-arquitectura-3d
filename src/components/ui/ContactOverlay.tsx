import { FormEvent, useState } from 'react';
import { Check, Copy, Mail, MapPin, MessageCircle, Phone, Send, X } from 'lucide-react';
import { STUDIO_INFO } from '@/src/data/content';

interface ContactOverlayProps {
  onClose: () => void;
}

const PROJECT_TYPES = [
  'Vivienda unifamiliar',
  'Interiorismo y mobiliario',
  'Remodelación integral',
  'Espacio cultural o comercial',
  'Dirección de obra',
];

export function ContactOverlay({ onClose }: ContactOverlayProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Por favor completa nombre, correo electrónico y mensaje.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(STUDIO_INFO.email).catch(() => {});
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <aside
      aria-label="Contacto del estudio"
      className="fixed inset-0 z-20 flex justify-end pt-16 sm:pt-20 md:p-6 md:pt-22 pointer-events-none"
    >
      <div className="animate-overlay-enter pointer-events-auto flex h-full w-full flex-col overflow-hidden border border-[#1B1917]/12 bg-[#F4F1EC]/96 text-[#1B1917] shadow-2xl md:w-[540px] md:rounded-sm">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1B1917]/10 px-5 py-4 sm:px-7 sm:py-5">
          <div>
            <span className="text-xs tracking-[0.14em] uppercase text-[#7C756C]">
              Comunicación directa
            </span>
            <h2 className="font-serif-display mt-0.5 text-2xl font-medium sm:text-3xl">
              Conversemos sobre tu proyecto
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

        <div className="arch-scroll flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
          {/* Inquiry Form */}
          {submitted ? (
            <div className="border border-[#B85A3A]/30 bg-[#EAE4DA] p-6">
              <div className="flex items-center gap-2.5 text-[#B85A3A]">
                <Check className="h-5 w-5" aria-hidden="true" />
                <span className="font-serif-display text-xl font-medium text-[#1B1917]">
                  Consulta recibida
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#3A3530]">
                Gracias, {name}. Nuestro equipo revisará los detalles de tu{' '}
                <span className="font-medium text-[#1B1917]">{projectType.toLowerCase()}</span> y se
                pondrá en contacto contigo en menos de 24 horas hábiles.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setPhone('');
                  setMessage('');
                }}
                className="mt-5 inline-flex min-h-[40px] items-center rounded-sm border border-[#1B1917]/20 px-4 py-2 text-xs font-medium text-[#1B1917] transition-colors hover:border-[#B85A3A] hover:text-[#B85A3A] cursor-pointer"
              >
                Enviar otra consulta
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-[#3A3530]"
                >
                  Nombre completo
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej. Elena Villalobos"
                  required
                  className="mt-1.5 w-full rounded-sm border border-[#1B1917]/15 bg-white/75 px-3.5 py-2.5 text-sm text-[#1B1917] placeholder:text-[#7C756C]/65 focus:border-[#B85A3A] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#3A3530]"
                  >
                    Correo electrónico
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nombre@correo.com"
                    required
                    className="mt-1.5 w-full rounded-sm border border-[#1B1917]/15 bg-white/75 px-3.5 py-2.5 text-sm text-[#1B1917] placeholder:text-[#7C756C]/65 focus:border-[#B85A3A] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-medium text-[#3A3530]"
                  >
                    Teléfono / WhatsApp
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+52 55 0000 0000"
                    className="mt-1.5 w-full rounded-sm border border-[#1B1917]/15 bg-white/75 px-3.5 py-2.5 text-sm text-[#1B1917] placeholder:text-[#7C756C]/65 focus:border-[#B85A3A] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-type"
                  className="block text-xs font-medium text-[#3A3530]"
                >
                  Tipo de proyecto
                </label>
                <select
                  id="contact-type"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="mt-1.5 w-full rounded-sm border border-[#1B1917]/15 bg-white/75 px-3.5 py-2.5 text-sm text-[#1B1917] focus:border-[#B85A3A] focus:outline-none"
                >
                  {PROJECT_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#3A3530]"
                >
                  Detalles del proyecto o ubicación
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Cuéntanos sobre el terreno, programa deseado, superficie aproximada o tiempos estimados..."
                  required
                  className="mt-1.5 w-full resize-none rounded-sm border border-[#1B1917]/15 bg-white/75 px-3.5 py-2.5 text-sm text-[#1B1917] placeholder:text-[#7C756C]/65 focus:border-[#B85A3A] focus:outline-none"
                />
              </div>

              {errorMsg && (
                <p className="text-xs font-medium text-[#B85A3A]" role="alert">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm bg-[#1B1917] px-5 py-2.5 text-xs font-medium tracking-wide text-[#F4F1EC] transition-colors hover:bg-[#B85A3A] cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Enviar mensaje</span>
              </button>
            </form>
          )}

          {/* Direct Studio Channels */}
          <div className="mt-7 space-y-4 border-t border-[#1B1917]/12 pt-6 text-xs">
            <h3 className="font-serif-display text-lg font-medium text-[#1B1917]">
              Contacto directo
            </h3>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={STUDIO_INFO.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 border border-[#1B1917]/12 bg-white/50 p-3 transition-colors hover:border-[#B85A3A]"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#B85A3A]" aria-hidden="true" />
                <div>
                  <span className="block text-[#7C756C]">WhatsApp</span>
                  <span className="font-medium tabular-nums text-[#1B1917]">
                    {STUDIO_INFO.whatsappDisplay}
                  </span>
                </div>
              </a>

              <a
                href={`tel:${STUDIO_INFO.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2.5 border border-[#1B1917]/12 bg-white/50 p-3 transition-colors hover:border-[#B85A3A]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#B85A3A]" aria-hidden="true" />
                <div>
                  <span className="block text-[#7C756C]">Teléfono fijo</span>
                  <span className="font-medium tabular-nums text-[#1B1917]">
                    {STUDIO_INFO.phone}
                  </span>
                </div>
              </a>
            </div>

            <div className="flex items-center justify-between border border-[#1B1917]/12 bg-white/50 p-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <Mail className="h-4 w-4 shrink-0 text-[#B85A3A]" aria-hidden="true" />
                <div className="truncate">
                  <span className="block text-[#7C756C]">Correo del estudio</span>
                  <a
                    href={`mailto:${STUDIO_INFO.email}`}
                    className="font-medium text-[#1B1917] hover:text-[#B85A3A]"
                  >
                    {STUDIO_INFO.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[34px] items-center gap-1 rounded-sm px-2.5 py-1 text-xs font-medium text-[#5C564F] hover:bg-[#1B1917]/5 hover:text-[#1B1917] shrink-0 cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#B85A3A]" aria-hidden="true" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copiar</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-start gap-2.5 border border-[#1B1917]/12 bg-white/50 p-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B85A3A]" aria-hidden="true" />
              <div>
                <span className="block text-[#7C756C]">Estudio físico</span>
                <p className="mt-0.5 font-medium text-[#1B1917]">{STUDIO_INFO.address}</p>
                <p className="mt-1 text-[#7C756C]">{STUDIO_INFO.hours}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2">
              {STUDIO_INFO.socials.map((soc) => (
                <a
                  key={soc.label}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-[#5C564F] underline decoration-[#1B1917]/20 underline-offset-4 transition-colors hover:text-[#B85A3A] hover:decoration-[#B85A3A]"
                >
                  {soc.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
