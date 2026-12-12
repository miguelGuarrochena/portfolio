'use client';

import Link from 'next/link';
import { useLocaleSync, useT } from '@/lib/ui';

export default function NotFound() {
  useLocaleSync();
  const t = useT();
  return (
    <main className="not-found">
      <div className="wrap">
        <p className="not-found-code">404</p>
        <h1>{t.notFound.title}</h1>
        <p>{t.notFound.body}</p>
        <Link className="button" href="/">{t.notFound.home}</Link>
      </div>
    </main>
  );
}
