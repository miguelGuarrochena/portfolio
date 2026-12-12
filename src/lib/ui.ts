'use client';

import { useEffect } from 'react';
import { create } from 'zustand';
import { en } from '@/content/en';
import { es } from '@/content/es';
import { projects, type ProjectId } from '@/content/projects';

const dictionaries = { en, es };
export type Locale = keyof typeof dictionaries;

const isLocale = (value: string | null | undefined): value is Locale =>
  value === 'en' || value === 'es';

interface UiState {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  projectId: ProjectId;
  selectProject: (id: ProjectId) => void;
}

export const useUi = create<UiState>((set) => ({
  locale: 'en',
  setLocale: (locale) => set({ locale }),
  projectId: projects[0].id,
  selectProject: (projectId) => set({ projectId }),
}));

export const useT = () => dictionaries[useUi((state) => state.locale)];

/** Elige el idioma al entrar (URL, elección previa, navegador) y mantiene <html lang> al día. */
export function useLocaleSync() {
  const { locale, setLocale } = useUi();

  useEffect(() => {
    const candidates = [
      new URLSearchParams(window.location.search).get('lang'),
      localStorage.getItem('language'),
      navigator.language.slice(0, 2),
    ];
    setLocale(candidates.find(isLocale) ?? 'en');
  }, [setLocale]);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = dictionaries[locale].meta.title;
  }, [locale]);
}

export function chooseLocale(locale: Locale) {
  useUi.getState().setLocale(locale);
  localStorage.setItem('language', locale);
  const url = new URL(window.location.href);
  url.searchParams.set('lang', locale);
  window.history.replaceState(null, '', url);
}

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
