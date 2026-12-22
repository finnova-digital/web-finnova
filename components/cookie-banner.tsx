"use client";

import { useEffect, useState } from "react";

type Consent = { necessary: true; analytics: boolean; marketing: boolean };

const COOKIE_NAME = "cookie_consent";
const COOKIE_DAYS = 365;

function readConsent(): Consent | null {
  if (typeof document === "undefined") return null;
  const m = document.cookie.split("; ").find((r) => r.startsWith(`${COOKIE_NAME}=`));
  if (!m) return null;
  try { return JSON.parse(decodeURIComponent(m.split("=")[1])); } catch { return null; }
}

function writeConsent(c: Consent) {
  const exp = new Date(Date.now() + COOKIE_DAYS * 864e5).toUTCString();
  document.cookie = `${COOKIE_NAME}=${encodeURIComponent(JSON.stringify(c))}; expires=${exp}; path=/; SameSite=Lax`;
  window.dispatchEvent(new Event('finnova:consent-resolved'));
}

function pushConsent(c: Consent) {
  // @ts-expect-error gtag global
  window.dataLayer = window.dataLayer || [];
  // @ts-expect-error gtag global
  window.dataLayer.push({
    event: "consent_update",
    ad_storage: c.marketing ? "granted" : "denied",
    ad_user_data: c.marketing ? "granted" : "denied",
    ad_personalization: c.marketing ? "granted" : "denied",
    analytics_storage: c.analytics ? "granted" : "denied",
  });
  function gtag(...args: unknown[]) {
    // @ts-expect-error gtag global
    window.dataLayer.push(args);
  }
  gtag("consent", "update", {
    ad_storage: c.marketing ? "granted" : "denied",
    ad_user_data: c.marketing ? "granted" : "denied",
    ad_personalization: c.marketing ? "granted" : "denied",
    analytics_storage: c.analytics ? "granted" : "denied",
  });
}

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const c = readConsent();
    if (!c) setVisible(true);
    else { setAnalytics(c.analytics); setMarketing(c.marketing); }
  }, []);

  const save = (c: Consent) => { writeConsent(c); pushConsent(c); setVisible(false); };
  const acceptAll = () => save({ necessary: true, analytics: true, marketing: true });
  const rejectAll = () => save({ necessary: true, analytics: false, marketing: false });
  const savePrefs = () => save({ necessary: true, analytics, marketing });

  if (!visible) return null;

  return (
    <div style={{position:"fixed",bottom:0,left:0,right:0,zIndex:9999,padding:"1rem",pointerEvents:"none"}}>
      <div style={{maxWidth:"56rem",margin:"0 auto",borderRadius:"1rem",border:"1px solid rgba(0,0,0,0.1)",background:"#ffffff",boxShadow:"0 25px 50px -12px rgba(0,0,0,0.25)",pointerEvents:"auto",overflow:"hidden",fontFamily:"system-ui,-apple-system,sans-serif",color:"#0f172a"}}>
        {!showSettings ? (
          <div style={{padding:"1.5rem"}}>
            <h2 style={{fontSize:"1.1rem",fontWeight:700,margin:0}}>We use cookies</h2>
            <p style={{marginTop:"0.5rem",fontSize:"0.875rem",color:"#475569",lineHeight:1.6}}>
              We use necessary cookies to make our site work. With your consent, we also set analytics cookies (Google Analytics) and marketing cookies to improve your experience.{" "}
              <a href="/cookies" style={{color:"#2563eb",textDecoration:"underline"}}>Cookie Policy</a>.
            </p>
            <div style={{marginTop:"1.25rem",display:"flex",flexWrap:"wrap",gap:"0.625rem"}}>
              <button onClick={acceptAll} style={{borderRadius:"9999px",background:"#0f172a",color:"#ffffff",border:"none",padding:"0.625rem 1.25rem",fontSize:"0.875rem",fontWeight:600,cursor:"pointer"}}>Accept all</button>
              <button onClick={rejectAll} style={{borderRadius:"9999px",background:"#ffffff",color:"#0f172a",border:"2px solid rgba(15,23,42,0.15)",padding:"0.625rem 1.25rem",fontSize:"0.875rem",fontWeight:600,cursor:"pointer"}}>Reject all</button>
              <button onClick={() => setShowSettings(true)} style={{borderRadius:"9999px",background:"transparent",color:"#2563eb",border:"none",padding:"0.625rem 1rem",fontSize:"0.875rem",fontWeight:600,cursor:"pointer"}}>Configure</button>
            </div>
          </div>
        ) : (
          <div style={{padding:"1.5rem"}}>
            <h2 style={{fontSize:"1.1rem",fontWeight:700,margin:0}}>Cookie preferences</h2>
            <div style={{marginTop:"1rem",display:"flex",flexDirection:"column",gap:"0.75rem"}}>
              {[
                {key:"necessary",label:"Strictly necessary",desc:"Required for the site to work. Always active.",disabled:true,checked:true},
                {key:"analytics",label:"Analytics",desc:"Help us understand how visitors use the site (Google Analytics 4).",disabled:false,checked:analytics,onChange:setAnalytics},
                {key:"marketing",label:"Marketing",desc:"Used to track conversions and personalise ads (Google Ads).",disabled:false,checked:marketing,onChange:setMarketing},
              ].map((row) => (
                <label key={row.key} style={{display:"flex",alignItems:"flex-start",gap:"0.75rem",padding:"0.75rem",borderRadius:"0.75rem",border:"1px solid rgba(0,0,0,0.1)",cursor:row.disabled?"default":"pointer"}}>
                  <input type="checkbox" checked={row.checked} disabled={row.disabled} onChange={(e) => row.onChange?.(e.target.checked)} style={{marginTop:"0.25rem"}} />
                  <div>
                    <p style={{fontSize:"0.875rem",fontWeight:600,margin:0}}>{row.label}</p>
                    <p style={{fontSize:"0.75rem",color:"#64748b",margin:"0.125rem 0 0 0"}}>{row.desc}</p>
                  </div>
                </label>
              ))}
            </div>
            <div style={{marginTop:"1.25rem",display:"flex",flexWrap:"wrap",gap:"0.625rem"}}>
              <button onClick={savePrefs} style={{borderRadius:"9999px",background:"#0f172a",color:"#ffffff",border:"none",padding:"0.625rem 1.25rem",fontSize:"0.875rem",fontWeight:600,cursor:"pointer"}}>Save preferences</button>
              <button onClick={acceptAll} style={{borderRadius:"9999px",background:"#ffffff",color:"#0f172a",border:"2px solid rgba(15,23,42,0.15)",padding:"0.625rem 1.25rem",fontSize:"0.875rem",fontWeight:600,cursor:"pointer"}}>Accept all</button>
              <button onClick={() => setShowSettings(false)} style={{borderRadius:"9999px",background:"transparent",color:"#2563eb",border:"none",padding:"0.625rem 1rem",fontSize:"0.875rem",fontWeight:600,cursor:"pointer"}}>Back</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
