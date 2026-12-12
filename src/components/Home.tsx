'use client';

import { useLocaleSync, useT } from '@/lib/ui';
import { About } from './About';
import { Contact } from './Contact';
import { Experience } from './Experience';
import { Header } from './Header';
import { Icon } from './Icon';
import { Intro } from './Intro';
import { Projects } from './Projects';

export function Home() {
  useLocaleSync();
  const t = useT();

  return (
    <>
      <a className="skip" href="#main">{t.a11y.skip}</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Intro />
        <Projects />
        <Experience />
        <About />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap footer-row">
          <p>© {new Date().getFullYear()} Miguel Guarrochena</p>
          <a href="#top">{t.contact.top} <Icon name="up" /></a>
        </div>
      </footer>
    </>
  );
}
