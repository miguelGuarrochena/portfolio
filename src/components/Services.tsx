'use client';

import { useEffect } from 'react';
import { projects } from '@/content/projects';
import { services } from '@/content/services';
import { useUi } from '@/lib/ui';
import { ChatDemo } from './ChatDemo';
import { ThemeToggle } from './Header';
import { Icon } from './Icon';

/** Servicios: página en español para compartir con clientes de Workana. */
export function Services() {
  const { intro, list, steps, closing } = services;

  useEffect(() => {
    useUi.getState().setLocale('es');
    document.documentElement.lang = 'es';
  }, []);

  return (
    <div lang="es">
      <a className="skip" href="#main">Saltar al contenido</a>
      <header className="header">
        <div className="wrap header-bar">
          <a className="brand" href="#top">Miguel Guarrochena</a>
          <nav className="nav" aria-label="Principal">
            <a href="#servicios">Servicios</a>
            <a href="#demo">Demo</a>
            <a href="#proceso">Cómo trabajo</a>
            <a href="#contacto">Empezar</a>
          </nav>
          <ThemeToggle />
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <section id="top" className="intro" aria-labelledby="intro-title">
          <div className="wrap">
            <div className="intro-person">
              <img src="/images/miguel.webp" alt="" width={320} height={320} />
              <p><strong>Hola, soy Miguel.</strong> {intro.role}</p>
            </div>
            <h1 id="intro-title">{intro.title}</h1>
            <div className="intro-row">
              <p>{intro.text}</p>
              <div className="actions">
                <a className="button" href="#servicios">Ver servicios</a>
                <a className="button button-quiet" href="#demo">Probar un bot</a>
              </div>
            </div>
          </div>
        </section>

        <section id="servicios" className="band band-tint" aria-labelledby="services-title">
          <div className="wrap">
            <h2 id="services-title">Qué hago</h2>
            {list.map(({ title, text, includes, project: id, proof }) => {
              const project = projects.find((item) => item.id === id)!;
              if (project.kind !== 'web') return null;
              return (
                <article key={title} className="service">
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                    <ul>{includes.map((item) => <li key={item}>{item}</li>)}</ul>
                  </div>
                  <div>
                    <div className="screen-media">
                      <a className="cover" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Visitar el sitio: ${project.name} (se abre en una pestaña nueva)`}>
                        <img src={project.image} alt="" loading="lazy" />
                        <span className="cover-badge"><Icon name="external" size={24} /></span>
                      </a>
                    </div>
                    <p className="service-proof"><strong>{project.name}.</strong> {proof}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section id="demo" className="band" aria-labelledby="demo-title">
          <div className="wrap demo-grid">
            <div>
              <h2 id="demo-title">Probá un bot de WhatsApp</h2>
              <p>Responde consultas, toma turnos y, cuando hace falta, le pasa la conversación a una persona.</p>
              <p className="demo-note">Es una demostración: el negocio y los precios son inventados, y no se envía ningún mensaje.</p>
            </div>
            <ChatDemo />
          </div>
        </section>

        <section id="proceso" className="band band-tint" aria-labelledby="process-title">
          <div className="wrap">
            <h2 id="process-title">Cómo trabajo</h2>
            <ol className="steps">
              {steps.map(({ title, text }) => (
                <li key={title}><h3>{title}</h3><p>{text}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contacto" className="band contact" aria-labelledby="closing-title">
          <div className="wrap">
            <h2 id="closing-title">{closing.title}</h2>
            <p>{closing.text}</p>
            <ul className="closing-points">{closing.points.map((point) => <li key={point}>{point}</li>)}</ul>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap footer-row">
          <p>© {new Date().getFullYear()} Miguel Guarrochena</p>
          <a href="#top">Volver arriba <Icon name="up" /></a>
        </div>
      </footer>
    </div>
  );
}
