'use client';

import { contact } from '@/content/contact';
import { useT, useUi } from '@/lib/ui';
import { Icon } from './Icon';

export function Experience() {
  const t = useT();
  const locale = useUi((state) => state.locale);
  return (
    <section id="experience" aria-labelledby="experience-title">
      <div className="wrap">
        <div className="experience-head">
          <h2 id="experience-title">{t.experience.title}</h2>
          <div className="actions">
            <a className="button" href={contact.cv[locale]} download>{t.contact.cv}</a>
            <a className="button button-quiet" href="#contact">{t.experience.hire}</a>
          </div>
        </div>
        <div className="jobs">
          {t.experience.jobs.map((job, index) => (
            <details key={index} open={index === 0}>
              <summary>
                <span className="job-period">{job.period}</span>
                <span className="job-title"><strong>{job.company}</strong> <span>{job.role}</span></span>
                <span className="job-toggle"><Icon name="plus" /></span>
              </summary>
              <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
