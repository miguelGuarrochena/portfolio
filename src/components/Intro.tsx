'use client';

import { useT } from '@/lib/ui';

export function Intro() {
  const t = useT();
  return (
    <section id="top" className="intro" aria-labelledby="intro-title">
      <div className="wrap">
        <div className="intro-person">
          <img src="/images/miguel.webp" alt="" width={320} height={320} />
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
