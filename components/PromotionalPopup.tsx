'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

type Popup = {
  id: string; revision: string; locale: string; title: string; alt: string;
  imageUrl: string; href: string; buttonText: string; expiresAt: string; scope: 'home' | 'all';
};
const words: Record<string, { title: string; close: string }> = {
  es: { title: 'Te puede interesar', close: 'Cerrar promoción' },
  en: { title: 'You may be interested', close: 'Close promotion' },
  fr: { title: 'Cela peut vous intéresser', close: 'Fermer la promotion' },
  it: { title: 'Potrebbe interessarti', close: 'Chiudi promozione' }
};

export default function PromotionalPopup() {
  const pathname = usePathname();
  const candidate = pathname.split('/')[1];
  const locale = Object.hasOwn(words, candidate) ? candidate : 'es';
  const [popup, setPopup] = useState<Popup | null>(null);
  const [consentResolved, setConsentResolved] = useState(false);
  const [failedImage, setFailedImage] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  const clock = useRef({ serverNow: 0, receivedAt: 0 });
  const previousFocus = useRef<HTMLElement | null>(null);
  const previousOverflow = useRef<string | null>(null);
  const key = popup ? `finnova:promotion:${popup.id}:${popup.revision}` : '';
  const home = /^\/(?:es|en|fr|it)?\/?$/.test(pathname);
  const allowed = Boolean(popup && (popup.scope === 'all' || home));

  const hide = useCallback(() => {
    if (dialog.current?.open) dialog.current.close();
    if (previousOverflow.current !== null) {
      document.body.style.overflow = previousOverflow.current;
      previousOverflow.current = null;
    }
    if (previousFocus.current?.isConnected) previousFocus.current.focus({ preventScroll: true });
    previousFocus.current = null;
  }, []);
  const dismiss = useCallback(() => {
    try { if (key) sessionStorage.setItem(key, 'dismissed'); } catch { /* Storage can be disabled. */ }
    hide();
  }, [key, hide]);

  useEffect(() => {
    const check = () => setConsentResolved(document.cookie.split(';').some(c => c.trim().startsWith('cookie_consent=')));
    check();
    window.addEventListener('finnova:consent-resolved', check);
    return () => window.removeEventListener('finnova:consent-resolved', check);
  }, []);

  useEffect(() => {
    let alive = true;
    let controller: AbortController | undefined;
    const load = async () => {
      controller?.abort();
      controller = new AbortController();
      const started = performance.now();
      try {
        const response = await fetch(`/api/promotional-popup?locale=${locale}`, { cache: 'no-store', signal: controller.signal });
        if (!response.ok) throw new Error('Unavailable');
        const body = await response.json();
        if (!alive) return;
        // Use server time and a monotonic browser clock, independent of local timezone.
        clock.current = { serverNow: Number(body.serverNow), receivedAt: started };
        setPopup(body.success && body.data ? body.data : null);
      } catch (error) {
        if (alive && !(error instanceof DOMException && error.name === 'AbortError')) setPopup(null);
      }
    };
    const visible = () => { if (!document.hidden) void load(); };
    void load();
    const interval = window.setInterval(visible, 60000);
    document.addEventListener('visibilitychange', visible);
    return () => { alive = false; controller?.abort(); window.clearInterval(interval); document.removeEventListener('visibilitychange', visible); };
  }, [locale]);

  useEffect(() => {
    if (!popup || !allowed || !consentResolved || failedImage === key) { hide(); return; }
    try { if (sessionStorage.getItem(key)) return; } catch { /* Display still works without storage. */ }
    let expiryTimer = 0;
    const remaining = () => Date.parse(popup.expiresAt) - (clock.current.serverNow + performance.now() - clock.current.receivedAt);
    const checkExpiry = () => {
      const left = remaining();
      if (!Number.isFinite(left) || left <= 0) { hide(); return; }
      expiryTimer = window.setTimeout(checkExpiry, Math.min(left, 2147483647));
    };
    checkExpiry();
    const showTimer = window.setTimeout(() => {
      const element = dialog.current;
      const left = remaining();
      if (!element?.isConnected || element.open || !Number.isFinite(left) || left <= 0) return;
      previousFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      previousOverflow.current = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      element.showModal();
    }, 3000);
    return () => { window.clearTimeout(showTimer); window.clearTimeout(expiryTimer); hide(); };
    // Re-fetching an unchanged promotion must not close and reopen the dialog.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [popup?.id, popup?.revision, popup?.locale, popup?.expiresAt, allowed, consentResolved, key, failedImage, hide]);

  if (!popup || !allowed || failedImage === key) return null;
  const copy = words[locale];
  return <dialog ref={dialog} aria-labelledby="finnova-promotion-title" className="fixed inset-0 m-auto max-w-3xl overflow-y-auto rounded-2xl border-0 bg-white p-0 text-foreground shadow-2xl backdrop:bg-black/60"
    style={{ width: 'min(48rem, calc(100vw - 2rem))', maxHeight: '90dvh' }}
    onCancel={event => { event.preventDefault(); dismiss(); }}
    onClick={event => {
      if (event.target !== event.currentTarget) return;
      const rect = event.currentTarget.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dismiss();
    }}>
    <header className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-border bg-white px-5 py-3">
      <h2 id="finnova-promotion-title" className="text-base font-semibold">{popup.title || copy.title}</h2>
      <button type="button" aria-label={copy.close} onClick={dismiss} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-2xl hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">×</button>
    </header>
    <img key={popup.imageUrl} src={popup.imageUrl} alt={popup.alt} className="block w-full object-contain" style={{ maxHeight: '60dvh' }}
      onError={() => { hide(); setFailedImage(key); }} />
    <div className="flex justify-center p-5 sm:p-6">
      <a href={popup.href} target="_blank" rel="noopener noreferrer" onClick={dismiss} className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-accent px-8 py-3 text-base font-bold text-white hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
        {popup.buttonText}<span aria-hidden="true">↗</span>
      </a>
    </div>
  </dialog>;
}
