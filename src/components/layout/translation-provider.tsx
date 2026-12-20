/*
 * Copyright 2026 Clancig FullstackWeb
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

'use client';

import React, { createContext, useContext, useCallback, useSyncExternalStore, ReactNode } from 'react';
import { dictionaries, Locale, defaultLocale } from '@/lib/i18n';

interface TranslationContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

const LOCALE_STORAGE_KEY = 'meteoclan-locale';
const localeListeners = new Set<() => void>();
let manualLocaleOverride: Locale | null = null;

function subscribeLocale(callback: () => void) {
  localeListeners.add(callback);
  const handleStorage = (e: StorageEvent) => {
    if (e.key === LOCALE_STORAGE_KEY) callback();
  };
  window.addEventListener('storage', handleStorage);
  return () => {
    localeListeners.delete(callback);
    window.removeEventListener('storage', handleStorage);
  };
}

function getClientLocale(fallback: Locale): Locale {
  if (manualLocaleOverride && manualLocaleOverride in dictionaries) {
    return manualLocaleOverride;
  }

  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang') as Locale | null;
  if (urlLang && urlLang in dictionaries) {
    return urlLang;
  }

  try {
    const savedLocale = localStorage.getItem(LOCALE_STORAGE_KEY) as Locale | null;
    if (savedLocale && savedLocale in dictionaries) {
      return savedLocale;
    }
  } catch {
    // localStorage puede estar deshabilitado en modo privado
  }

  if (navigator.language) {
    const browserLang = navigator.language.split('-')[0] as Locale;
    if (browserLang in dictionaries) {
      return browserLang;
    }
  }

  return fallback;
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

export function TranslationProvider({ children, initialLocale }: { children: ReactNode; initialLocale?: Locale }) {
  const serverLocale = initialLocale || defaultLocale;

  const locale = useSyncExternalStore(
    subscribeLocale,
    () => getClientLocale(serverLocale),
    () => serverLocale
  );

  const setLocale = useCallback((newLocale: Locale) => {
    manualLocaleOverride = newLocale;
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, newLocale);
    } catch {
      // Ignorar si localStorage no está disponible
    }
    localeListeners.forEach(listener => listener());
  }, []);

  return (
    <TranslationContext.Provider value={{ locale, setLocale }}>
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslationContext() {
  const context = useContext(TranslationContext);
  if (context === undefined) {
    throw new Error('useTranslationContext must be used within a TranslationProvider');
  }
  return context;
}
