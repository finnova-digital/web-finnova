'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const API_URL = process.env.NEXT_PUBLIC_CMS_BASE_URL || 'https://ff-1.finnova.eu';
const SITE_KEY = process.env.NEXT_PUBLIC_CMS_SITE_KEY || 'finnova_foundation';

async function trackPageView(path: string) {
  try {
    await fetch(`${API_URL}/api/metrics/track`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-site-key': SITE_KEY,
      },
      body: JSON.stringify({ path, site_key: SITE_KEY }),
      cache: 'no-store',
    });
  } catch {
    // non-critical
  }
}

export default function PageTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname) trackPageView(pathname);
  }, [pathname]);

  return null;
}
