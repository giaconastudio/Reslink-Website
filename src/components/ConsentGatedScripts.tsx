'use client';

import { useState } from 'react';
import Script from 'next/script';
import { GoogleAnalytics } from '@next/third-parties/google';
import MetaPixelPageView from '@/components/MetaPixelPageView';
import { syncTermlyConsent } from '@/lib/adConsent';

/* Termly is the consent banner, and its resource blocker (autoBlock) holds third-party trackers
   back until the visitor consents. It also sets the Google Consent Mode defaults GA4 reads.

   It loads after hydration, not before: Termly puts its banner container at the top of <body>
   as soon as it runs, and if that happens before React hydrates, React finds a node it did not
   render, discards the server HTML, re-renders the page and deletes the banner with it. So
   instead of relying on load order, the trackers are not rendered at all until Termly has
   loaded: the blocker is always in place before any of them can inject a script. If Termly
   fails to load (an ad blocker, say), they never load, which is the safe way to fail.

   GA4 and the Meta Pixel are never rendered without Termly: an id set without the Termly UUID
   would track visitors who were never asked. FirstPromoter only records affiliate clicks, so it
   runs without Termly too, but still waits for it when Termly is configured. */
export default function ConsentGatedScripts({
  termlyUuid,
  gaMeasurementId,
  metaPixelId,
  firstPromoterCid,
}: {
  termlyUuid?: string;
  gaMeasurementId?: string;
  metaPixelId?: string;
  firstPromoterCid?: string;
}) {
  // onReady (not onLoad) sets this, since it also fires when this component remounts after the
  // script has already loaded, which onLoad does not.
  const [termlyReady, setTermlyReady] = useState(false);
  const trackersAllowed = !termlyUuid || termlyReady;

  return (
    <>
      {termlyUuid && (
        <Script
          id="termly"
          src={`https://app.termly.io/resource-blocker/${encodeURIComponent(termlyUuid)}?autoBlock=on`}
          strategy="afterInteractive"
          onLoad={() => {
            // Mirrors the visitor's advertising choice into the cookie the app reads. Termly may
            // already have initialised by the time its script's load event fires, so the state
            // is also read once now; a default state only ever fills a gap, so a repeat is harmless.
            window.Termly?.on?.('initialized', () => syncTermlyConsent(false));
            window.Termly?.on?.('consent', () => syncTermlyConsent(true));
            syncTermlyConsent(false);
          }}
          onReady={() => setTermlyReady(true)}
        />
      )}
      {trackersAllowed && termlyUuid && metaPixelId && (
        <>
          {/* Meta's base code, minus the initial PageView: MetaPixelPageView sends that, and one
              more on every client-side navigation. */}
          <Script id="meta-pixel" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',${JSON.stringify(metaPixelId)});`}
          </Script>
          <MetaPixelPageView />
        </>
      )}
      {trackersAllowed && termlyUuid && gaMeasurementId && (
        <GoogleAnalytics gaId={gaMeasurementId} />
      )}
      {trackersAllowed && firstPromoterCid && (
        <>
          <Script id="firstpromoter-queue" strategy="afterInteractive">
            {`(function(w){w.fpr=w.fpr||function(){w.fpr.q = w.fpr.q||[];w.fpr.q[arguments[0]=='set'?'unshift':'push'](arguments);};})(window);fpr("init", {cid:${JSON.stringify(firstPromoterCid)}});fpr("click");`}
          </Script>
          <Script id="firstpromoter" src="https://cdn.firstpromoter.com/fpr.js" strategy="afterInteractive" />
        </>
      )}
    </>
  );
}
