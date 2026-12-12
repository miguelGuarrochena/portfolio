'use client';

import { useT } from '@/lib/ui';

export function About() {
  const t = useT();
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <div>
          <h2 id="about-title">{t.about.title}</h2>
          {t.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <div>
          <h3>{t.about.stackTitle}</h3>
          <dl>
            {t.about.stack.map(({ area, tools }) => (
              <div key={area}><dt>{area}</dt><dd>{tools}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
