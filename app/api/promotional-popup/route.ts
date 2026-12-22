import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(request: NextRequest) {
  const raw = request.nextUrl.searchParams.get('locale') || 'es';
  const locale = ['es', 'en', 'fr', 'it'].includes(raw) ? raw : 'es';
  const base = (process.env.CMS_BASE_URL || 'https://api.raicesproject.eu').replace(/\/api\/?$/, '').replace(/\/$/, '');
  try {
    const response = await fetch(`${base}/api/settings/promotional-popup/active?locale=${locale}`, {
      headers: { 'X-Site-Key': process.env.CMS_SITE_KEY || 'finnova_foundation' },
      cache: 'no-store', signal: AbortSignal.timeout(5000)
    });
    if (!response.ok) throw new Error('Promoción no disponible');
    const body = await response.json();
    return NextResponse.json(body, { headers: { 'Cache-Control': 'no-store, max-age=0' } });
  } catch {
    // A promotional service failure must never prevent the website from loading.
    return NextResponse.json({ success: false, serverNow: Date.now(), data: null }, { headers: { 'Cache-Control': 'no-store, max-age=0' } });
  }
}
