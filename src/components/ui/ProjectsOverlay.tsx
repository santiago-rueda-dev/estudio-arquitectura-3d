import { useState } from 'react';
import { ArrowLeft, ArrowRight, Building2, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '@/src/data/content';

interface ProjectsOverlayProps {
  onClose: () => void;
}

type CategoryFilter = 'Todos' | ProjectItem['type'];

const CATEGORIES: CategoryFilter[] = ['Todos', 'Residencial', 'Cultural', 'Corporativo', 'Uso Mixto'];

function ResilientImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#DED8CE] to-[#C8C0B4] p-4 text-[#5C564F] ${className || ''}`}
      >
        <Building2 className="h-7 w-7 opacity-50" aria-hidden="true" />
        <span className="mt-2 text-center text-xs">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
    />
  );
}

export function ProjectsOverlay({ onClose }: ProjectsOverlayProps) {
  const [filter, setFilter] = useState<CategoryFilter>('Todos');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const filteredProjects =
    filter === 'Todos' ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  const openProject = (project: ProjectItem) => {
    setSelectedProject(project);
    setActiveImageIndex(0);
  };

  const navigateDetail = (direction: -1 | 1) => {
    if (!selectedProject) return;
    const idx = PROJECTS.findIndex((p) => p.id === selectedProject.id);
    const nextIdx = (idx + direction + PROJECTS.length) % PROJECTS.length;
    openProject(PROJECTS[nextIdx]);
  };

  return (
    <aside
      aria-label="Portafolio de proyectos"
      className="fixed inset-0 z-20 flex justify-end pt-16 sm:pt-20 md:p-6 md:pt-22 pointer-events-none"
    >
      <div className="animate-overlay-enter pointer-events-auto flex h-full w-full flex-col overflow-hidden border border-[#1B1917]/12 bg-[#F4F1EC]/96 text-[#1B1917] shadow-2xl md:w-[680px] lg:w-[780px] md:rounded-sm">
        {/* Overlay Header */}
        <div className="flex items-center justify-between border-b border-[#1B1917]/10 px-5 py-4 sm:px-8 sm:py-5">
          <div>
            {selectedProject ? (
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7C756C] transition-colors hover:text-[#B85A3A] cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Todos los proyectos</span>
              </button>
            ) : (
              <span className="text-xs tracking-[0.14em] uppercase text-[#7C756C]">
                Archivo de obra
              </span>
            )}
            <h2 className="font-serif-display mt-0.5 text-2xl font-medium sm:text-3xl">
              {selectedProject ? selectedProject.title : 'Proyectos seleccionados'}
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

        {/* Scrollable Content */}
        <div className="arch-scroll flex-1 overflow-y-auto px-5 py-5 sm:px-8 sm:py-6">
          {!selectedProject ? (
            <>
              {/* Filter Tabs */}
              <div
                className="flex flex-wrap items-center gap-1.5 border-b border-[#1B1917]/10 pb-4"
                role="tablist"
                aria-label="Filtrar proyectos por tipología"
              >
                {CATEGORIES.map((category) => {
                  const active = filter === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setFilter(category)}
                      className={`min-h-[34px] rounded-sm px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#1B1917] text-[#F4F1EC]'
                          : 'text-[#5C564F] hover:bg-[#1B1917]/6 hover:text-[#1B1917]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              {/* 2-Column Editorial Project Grid */}
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {filteredProjects.map((project) => (
                  <article
                    key={project.id}
                    className="group flex flex-col border-b border-[#1B1917]/10 pb-5"
                  >
                    <button
                      type="button"
                      onClick={() => openProject(project)}
                      className="text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B85A3A] cursor-pointer"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#E4DFD6]">
                        <ResilientImage
                          src={project.coverImage}
                          alt={`${project.title} en ${project.location}`}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>

                      <div className="mt-3.5 flex items-center gap-2 text-xs text-[#7C756C] tabular-nums">
                        <span>{project.type}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.location}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.year}</span>
                      </div>

                      <h3 className="font-serif-display mt-1 text-xl font-medium text-[#1B1917] transition-colors group-hover:text-[#B85A3A]">
                        {project.title}
                      </h3>

                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#5C564F]">
                        {project.summary}
                      </p>
                    </button>
                  </article>
                ))}
              </div>
            </>
          ) : (
            /* PROJECT DETAIL VIEW */
            <div className="space-y-6">
              {/* Main Gallery Stage */}
              <div>
                <div className="aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#E4DFD6]">
                  <ResilientImage
                    src={
                      selectedProject.gallery[activeImageIndex]?.url ||
                      selectedProject.coverImage
                    }
                    alt={
                      selectedProject.gallery[activeImageIndex]?.caption ||
                      selectedProject.title
                    }
                    className="h-full w-full object-cover"
                  />
                </div>
                {selectedProject.gallery[activeImageIndex]?.caption && (
                  <p className="mt-2 text-xs text-[#7C756C]">
                    {selectedProject.gallery[activeImageIndex].caption}
                  </p>
                )}

                {/* Gallery Thumbnails */}
                {selectedProject.gallery.length > 1 && (
                  <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
                    {selectedProject.gallery.map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveImageIndex(idx)}
                        className={`h-14 w-20 shrink-0 overflow-hidden rounded-sm border transition-all cursor-pointer ${
                          activeImageIndex === idx
                            ? 'border-[#B85A3A] opacity-100'
                            : 'border-transparent opacity-60 hover:opacity-90'
                        }`}
                      >
                        <ResilientImage
                          src={item.url}
                          alt={item.caption}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Technical Spec Sheet + Narrative */}
              <div className="grid grid-cols-1 gap-6 border-t border-[#1B1917]/10 pt-5 md:grid-cols-12">
                <dl className="space-y-3 text-xs md:col-span-5">
                  <div className="border-b border-[#1B1917]/8 pb-2">
                    <dt className="text-[#7C756C]">Ubicación</dt>
                    <dd className="mt-0.5 font-medium text-[#1B1917]">
                      {selectedProject.location}
                    </dd>
                  </div>
                  <div className="grid grid-cols-2 gap-3 border-b border-[#1B1917]/8 pb-2">
                    <div>
                      <dt className="text-[#7C756C]">Año</dt>
                      <dd className="mt-0.5 font-medium tabular-nums">
                        {selectedProject.year}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#7C756C]">Superficie</dt>
                      <dd className="mt-0.5 font-medium tabular-nums">
                        {selectedProject.area}
                      </dd>
                    </div>
                  </div>
                  <div className="border-b border-[#1B1917]/8 pb-2">
                    <dt className="text-[#7C756C]">Tipología · Estado</dt>
                    <dd className="mt-0.5 font-medium">
                      {selectedProject.type} · {selectedProject.status}
                    </dd>
                  </div>
                  <div className="border-b border-[#1B1917]/8 pb-2">
                    <dt className="text-[#7C756C]">Dirección de proyecto</dt>
                    <dd className="mt-0.5 font-medium">{selectedProject.leadArchitect}</dd>
                  </div>
                  <div>
                    <dt className="text-[#7C756C]">Materialidad</dt>
                    <dd className="mt-1 space-y-1 text-[#1B1917]">
                      {selectedProject.materials.map((mat) => (
                        <div key={mat}>{mat}</div>
                      ))}
                    </dd>
                  </div>
                </dl>

                <div className="space-y-3.5 text-sm leading-relaxed text-[#3A3530] md:col-span-7">
                  <p className="font-serif-display text-lg font-medium leading-snug text-[#1B1917]">
                    {selectedProject.summary}
                  </p>
                  {selectedProject.description.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Project Prev / Next Navigation */}
              <div className="flex items-center justify-between border-t border-[#1B1917]/10 pt-4">
                <button
                  type="button"
                  onClick={() => navigateDetail(-1)}
                  className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium text-[#1B1917] transition-colors hover:text-[#B85A3A] cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Proyecto anterior</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateDetail(1)}
                  className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium text-[#1B1917] transition-colors hover:text-[#B85A3A] cursor-pointer"
                >
                  <span>Siguiente proyecto</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
