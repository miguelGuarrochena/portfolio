'use client';

import { useEffect, useRef, useState } from 'react';
import { projects, type Project } from '@/content/projects';
import { prefersReducedMotion, useT, useUi } from '@/lib/ui';
import { Icon } from './Icon';

const cover = (project: Project) =>
  project.kind === 'web'
    ? project.image
    : `https://img.youtube.com/vi/${project.youtubeId}/maxresdefault.jpg`;

/** La imagen entera es el acceso: abre el sitio en otra pestaña o reproduce la demo. */
function CoverAction({ project, onPlay, children }: { project: Project; onPlay: () => void; children: React.ReactNode }) {
  const t = useT();
  if (project.kind === 'video') {
    return (
      <button type="button" className="cover" aria-label={`${t.projects.play}: ${project.name}`} onClick={onPlay}>
        {children}
        <span className="cover-badge cover-play"><Icon name="play" size={34} /></span>
      </button>
    );
  }
  return (
    <a className="cover" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`${t.projects.visit}: ${project.name} (${t.a11y.newTab})`}>
      {children}
      <span className="cover-badge"><Icon name="external" size={24} /></span>
    </a>
  );
}

function ProjectScreen({ project }: { project: Project }) {
  const t = useT();
  const [playing, setPlaying] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  const { context, description } = t.projects.items[project.id];

  useEffect(() => {
    if (playing) frame.current?.focus();
  }, [playing]);

  return (
    <>
      <div className="screen-media">
        {project.kind === 'video' && playing ? (
          <iframe
            ref={frame}
            src={`https://www.youtube-nocookie.com/embed/${project.youtubeId}?start=${project.startSeconds}&autoplay=1&rel=0`}
            title={`${t.projects.play}: ${project.name}`}
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <CoverAction project={project} onPlay={() => setPlaying(true)}>
            <img src={cover(project)} alt="" />
          </CoverAction>
        )}
      </div>
      <div className="screen-body">
        <div>
          <h3>{project.name}</h3>
          <p>{context}</p>
        </div>
        <div>
          <p className="screen-description">{description}</p>
          <p>{t.projects.stack} {project.stack.join(', ')}</p>
        {project.kind === 'web' ? (
          <a className="button" href={project.url} target="_blank" rel="noopener noreferrer">
            {t.projects.visit} <Icon name="external" />
            <span className="sr-only">({t.a11y.newTab})</span>
          </a>
        ) : (
          !playing && (
            <button type="button" className="button" onClick={() => setPlaying(true)}>
              <Icon name="play" /> {t.projects.play}
            </button>
          )
        )}
        </div>
      </div>
    </>
  );
}

/** Pestañas accesibles (flechas, Inicio y Fin). */
export function Projects() {
  const t = useT();
  const { projectId, selectProject } = useUi();
  const list = useRef<HTMLDivElement>(null);
  const selected = projects.find((project) => project.id === projectId)!;

  // En celular la lista es una tira: mantiene a la vista el proyecto elegido.
  useEffect(() => {
    const strip = list.current;
    const tab = document.getElementById(`tab-${projectId}`);
    if (!strip || !tab) return;
    strip.scrollTo({
      left: tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  }, [projectId]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    const index = projects.indexOf(selected);
    const last = projects.length - 1;
    const target = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowDown: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowUp: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    selectProject(projects[target].id);
    document.getElementById(`tab-${projects[target].id}`)?.focus({ preventScroll: true });
  };

  return (
    <section
      id="projects"
      className="projects"
      aria-labelledby="projects-title"
    >
      <div className="wrap projects-grid">
        <div className="projects-side">
          <h2 id="projects-title">{t.projects.title}</h2>
          <div className="project-tabs" ref={list} role="tablist" aria-labelledby="projects-title" onKeyDown={onKeyDown}>
            {projects.map((project) => (
              <button
                key={project.id}
                id={`tab-${project.id}`}
                type="button"
                role="tab"
                aria-selected={project.id === projectId}
                aria-controls="project-screen"
                tabIndex={project.id === projectId ? 0 : -1}
                onClick={() => selectProject(project.id)}
              >
                {project.name}
              </button>
            ))}
          </div>
        </div>
        <div id="project-screen" className="screen" role="tabpanel" aria-labelledby={`tab-${projectId}`} key={projectId}>
          <ProjectScreen project={selected} />
        </div>
      </div>
    </section>
  );
}
