'use client';

import { useT } from '@/lib/ui';
import { Portrait } from './Portrait';

export function Intro() {
  const t = useT();
  return (
    <section id="top" className="intro" aria-labelledby="intro-title">
      <div className="wrap">
        <div className="intro-person">
          <Portrait />
          <p><strong>{t.intro.greeting}</strong> {t.intro.role}</p>
        </div>
        <h1 id="intro-title">{t.intro.title}</h1>
        <div className="intro-row">
          <p>{t.intro.text}</p>
          <div className="intro-paths">
            <div className="actions">
              <a className="button" href="#projects">{t.intro.seeProjects}</a>
              <a className="button button-quiet" href="#contact">{t.intro.write}</a>
            </div>
            <p>{t.intro.hiring} <a href="#experience">{t.intro.seeExperience}</a></p>
          </div>
        </div>
      </div>
    </section>
  );
}
