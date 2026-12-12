'use client';

import { useState } from 'react';
import { contact } from '@/content/contact';
import { useT, useUi } from '@/lib/ui';
import { Logo } from './Icon';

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
