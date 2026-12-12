'use client';

import { useState } from 'react';
import { contact } from '@/content/contact';
import { useT, useUi } from '@/lib/ui';
import { Logo } from './Icon';

/** Ondas que salen del borde, como una voz. Decorativas: se mueven al acercarse a un acceso. */
function Waves() {
  return (
    <svg className="waves" viewBox="0 0 800 800" aria-hidden="true">
      <circle cx="400" cy="400" r="34" className="waves-core" />
      {Array.from({ length: 7 }, (_, i) => (
        <circle key={i} cx="400" cy="400" r={82 + i * 50} style={{ '--i': i } as React.CSSProperties} />
      ))}
    </svg>
  );
}

export function Contact() {
  const t = useT();
  const locale = useUi((state) => state.locale);
  const [status, setStatus] = useState<'idle' | 'copied' | 'copyError'>('idle');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setStatus('copied');
    } catch {
      setStatus('copyError');
    }
  };

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <Waves />
      <div className="wrap">
        <div>
          <h2 id="contact-title">{t.contact.title}</h2>
          <p>{t.contact.body}</p>
          <a className="email" href={`mailto:${contact.email}`}>{contact.email}</a>
          <div className="actions">
            <button type="button" className="button" onClick={copy}>{t.contact.copy}</button>
            <a className="button button-quiet" href={contact.cv[locale]} download>{t.contact.cv}</a>
          </div>
          <p className="status" role="status">{status === 'idle' ? '' : t.contact[status]}</p>
          <ul className="social">
            {(['LinkedIn', 'GitHub'] as const).map((name) => (
              <li key={name}>
                <a href={name === 'LinkedIn' ? contact.linkedin : contact.github} target="_blank" rel="noopener noreferrer">
                  <Logo name={name} /> {name}<span className="sr-only"> ({t.a11y.newTab})</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
