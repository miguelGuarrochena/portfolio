'use client';

import { useEffect, useRef, useState } from 'react';
import { chooseLocale, prefersReducedMotion, useT, useUi, type Locale } from '@/lib/ui';
import { Icon } from './Icon';

const SECTIONS = ['projects', 'experience', 'about', 'contact'] as const;
const LOCALES: { id: Locale; name: string }[] = [
  { id: 'en', name: 'English' },
  { id: 'es', name: 'Español' },
];

export function ThemeToggle() {
  const t = useT();
  const [dark, setDark] = useState(false);

  useEffect(() => setDark(document.documentElement.dataset.theme === 'dark'), []);

  const toggle = () => {
    const next = !dark;
    const apply = () => {
      document.documentElement.dataset.theme = next ? 'dark' : 'light';
    };
    localStorage.setItem('theme', next ? 'dark' : 'light');
    setDark(next);
    const doc = document as Document & { startViewTransition?: (update: () => void) => unknown };
    if (doc.startViewTransition && !prefersReducedMotion()) doc.startViewTransition(apply);
    else apply();
  };

  return (
    <button type="button" className="icon-button" onClick={toggle} aria-label={dark ? t.a11y.themeToLight : t.a11y.themeToDark}>
      <Icon name={dark ? 'sun' : 'moon'} size={20} />
    </button>
  );
}

export function Header() {
  const t = useT();
  const locale = useUi((state) => state.locale);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="header"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="wrap header-bar">
        <a className="brand" href="#top">Miguel Guarrochena</a>
        <nav id="main-nav" className="nav" data-open={open} aria-label={t.a11y.mainNav}>
          {SECTIONS.map((id) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{t.nav[id]}</a>
          ))}
        </nav>
        <div className="tools">
          <div className="langs" role="group" aria-label={t.a11y.language}>
            {LOCALES.map(({ id, name }) => (
              <button key={id} type="button" lang={id} aria-pressed={locale === id} onClick={() => chooseLocale(id)}>
                <span aria-hidden="true">{id.toUpperCase()}</span>
                <span className="sr-only">{name}</span>
              </button>
            ))}
          </div>
          <ThemeToggle />
          <button ref={menuButton} type="button" className="menu-button" aria-expanded={open} aria-controls="main-nav" aria-label={open ? t.nav.close : t.nav.menu} onClick={() => setOpen(!open)}>
            <Icon name={open ? 'close' : 'menu'} size={24} />
          </button>
        </div>
      </div>
    </header>
  );
}
