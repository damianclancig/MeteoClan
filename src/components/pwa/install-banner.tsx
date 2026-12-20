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

import { useState, useEffect, useSyncExternalStore } from 'react';
import { useTranslation } from '@/hooks/use-translation';
import { X, Download, Share, RefreshCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

interface NavigatorWithStandalone extends Navigator {
  standalone?: boolean;
}

interface WindowWithMSStream extends Window {
  MSStream?: unknown;
}

const emptySubscribe = () => () => {};

function getClientPwaFlags(): string {
  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as NavigatorWithStandalone).standalone === true;

  const ua = window.navigator.userAgent;
  const isIOS = /iPad|iPhone|iPod/.test(ua) && !(window as WindowWithMSStream).MSStream;

  let recentlyDismissed = false;
  try {
    const dismissedTime = localStorage.getItem('pwa_banner_dismissed');
    if (dismissedTime) {
      recentlyDismissed = Date.now() - parseInt(dismissedTime, 10) < 24 * 60 * 60 * 1000;
    }
  } catch {
    // localStorage no disponible
  }

  return `${isStandalone ? '1' : '0'}:${isIOS ? '1' : '0'}:${recentlyDismissed ? '1' : '0'}`;
}

export function InstallBanner() {
  const { t } = useTranslation();
  const [dismissedInSession, setDismissedInSession] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isUpdateAvailable, setIsUpdateAvailable] = useState(false);
  const [waitingWorker, setWaitingWorker] = useState<ServiceWorker | null>(null);

  const clientFlags = useSyncExternalStore(emptySubscribe, getClientPwaFlags, () => '0:0:1');
  const [standaloneFlag, iosFlag, dismissedFlag] = clientFlags.split(':');
  const isStandalone = standaloneFlag === '1';
  const isIOS = iosFlag === '1';
  const recentlyDismissed = dismissedFlag === '1';

  useEffect(() => {
    // === REGISTRO DEL SERVICE WORKER Y DETECCIÓN DE ACTUALIZACIÓN ===
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/sw.js')
        .then((registration) => {
          if (registration.waiting) {
            setWaitingWorker(registration.waiting);
            setIsUpdateAvailable(true);
            setDismissedInSession(false);
          }

          registration.addEventListener('updatefound', () => {
            const newWorker = registration.installing;
            if (newWorker) {
              newWorker.addEventListener('statechange', () => {
                if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                  setWaitingWorker(newWorker);
                  setIsUpdateAvailable(true);
                  setDismissedInSession(false);
                }
              });
            }
          });
        })
        .catch((err) => console.log('Worker registration failed', err));

      let refreshing = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!refreshing) {
          refreshing = true;
          window.location.reload();
        }
      });
    }

    if (isStandalone || recentlyDismissed || isUpdateAvailable) {
      return;
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, [isStandalone, recentlyDismissed, isUpdateAvailable]);

  const handleDismiss = () => {
    if (!isUpdateAvailable) {
      try {
        localStorage.setItem('pwa_banner_dismissed', Date.now().toString());
      } catch {
        // Ignorar si localStorage no está disponible
      }
    }
    setDismissedInSession(true);
  };

  const handleInstall = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setDismissedInSession(true);
      }
      setDeferredPrompt(null);
    }
  };

  const handleUpdate = () => {
    if (waitingWorker) {
      waitingWorker.postMessage({ type: 'SKIP_WAITING' });
    }
  };

  const shouldShowInstall = !isStandalone && !recentlyDismissed && (isIOS || deferredPrompt !== null);
  const showBanner = !dismissedInSession && (isUpdateAvailable || shouldShowInstall);

  if (!showBanner) return null;

  // Render for Update
  if (isUpdateAvailable) {
    return (
      <div className="relative z-50 w-full px-4 py-3 bg-card/90 backdrop-blur-md border-b border-border/50 shadow-sm animate-in slide-in-from-top flex items-center justify-between pointer-events-auto">
        <div className="flex items-center flex-1 min-w-0 pr-4">
          <div className="w-10 h-10 shrink-0 bg-blue-500/20 rounded-xl flex items-center justify-center mr-3">
            <RefreshCcw className="w-5 h-5 text-blue-500" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-semibold text-foreground">{t('pwa.updateTitle') || 'Nueva versión'}</h3>
            <p className="text-xs text-muted-foreground mt-0.5">{t('pwa.updateDesc')}</p>
          </div>
        </div>

        <div className="flex items-center shrink-0 space-x-2">
          <Button size="sm" onClick={handleUpdate} className="rounded-full px-4 font-semibold shrink-0 bg-blue-600 hover:bg-blue-700 text-white">
            {t('pwa.updateButton') || 'Actualizar'}
          </Button>
          <Button size="icon" variant="ghost" onClick={handleDismiss} className="w-8 h-8 rounded-full text-muted-foreground shrink-0" aria-label={t('pwa.dismiss')}>
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>
    );
  }

  // Render for Install
  return (
    <div className="relative z-50 w-full px-4 py-3 bg-card/80 backdrop-blur-md border-b border-border/50 shadow-sm animate-in slide-in-from-top flex items-center justify-between pointer-events-auto">
      <div className="flex items-center flex-1 min-w-0 pr-4">
        <div className="w-10 h-10 shrink-0 bg-primary/20 rounded-xl flex items-center justify-center mr-3">
          <Download className="w-5 h-5 text-primary" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-semibold text-foreground">{t('pwa.installTitle')}</h3>
          {isIOS && !deferredPrompt ? (
            <div className="text-xs text-muted-foreground mt-0.5 leading-snug flex items-start">
              <Share className="w-3 h-3 inline mr-1 shrink-0 mt-0.5" />
              <span>{t('pwa.iosInstructions')}</span>
            </div>
          ) : (
            <p className="text-xs text-muted-foreground mt-0.5">{t('pwa.installDesc')}</p>
          )}
        </div>
      </div>

      <div className="flex items-center shrink-0 space-x-2">
        {(!isIOS || deferredPrompt) && (
          <Button size="sm" onClick={handleInstall} className="rounded-full px-4 font-semibold shrink-0">
            {t('pwa.installButton')}
          </Button>
        )}
        <Button size="icon" variant="ghost" onClick={handleDismiss} className="w-8 h-8 rounded-full text-muted-foreground shrink-0" aria-label={t('pwa.dismiss')}>
          <X className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
