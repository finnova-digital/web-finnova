"use client";

import { usePathname } from 'next/navigation';

export default function CanonicalTag({ baseUrl }: { baseUrl: string }) {
  const pathname = usePathname();
  if (!pathname || pathname.includes('/noticias/')) return null;
  
  // Strip trailing slash except for root path
  const cleanPathname = pathname.endsWith('/') && pathname !== '/' 
    ? pathname.slice(0, -1) 
    : pathname;
    
  const canonicalUrl = `${baseUrl}${cleanPathname}`;

  return (
    <link rel="canonical" href={canonicalUrl} />
  );
}
