import type { Metadata } from 'next';
import { Inter, Phudu } from 'next/font/google';
import './globals.css';
import ScrollToTop from '@/components/ScrollToTop';
import VideoAutoplay from '@/components/VideoAutoplay';
import TermlyRouteSync from '@/components/TermlyRouteSync';
import ConsentGatedScripts from '@/components/ConsentGatedScripts';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const phudu = Phudu({
  subsets: ['latin'],
  variable: '--font-phudu',
  display: 'swap',
  weight: ['600', '700', '800', '900'],
});

export const metadata: Metadata = {
  title: 'Reslink. Free Video Resume Builder for Job Seekers',
  description: 'Stand out and land more interviews with a personalized video resume. Reslink helps you build human connections with recruiters. Free forever.',
  openGraph: {
    title: 'Reslink. Your Resume, But Better',
    description: 'Create a free video resume that gets you noticed by recruiters at top companies.',
    type: 'website',
    url: 'https://reslink.io',
  },
};

/* FirstPromoter records the affiliate click (?fpr= and friends) and drops a
   `_fprom_tid` cookie on .reslink.io, which the app's API reads at signup to
   credit the affiliate. Only rendered where the account id is set, so local and
   preview builds never record clicks against the live programme. */
const firstPromoterCid = process.env.NEXT_PUBLIC_FIRSTPROMOTER_CID;

/* Termly and the trackers it gates load from ConsentGatedScripts, which explains the order. */
const termlyUuid = process.env.NEXT_PUBLIC_TERMLY_WEBSITE_UUID;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${phudu.variable} antialiased`}>
      <body>
        {termlyUuid && <TermlyRouteSync />}
        <ScrollToTop />
        <VideoAutoplay />
        {children}
        <ConsentGatedScripts
          termlyUuid={termlyUuid}
          gaMeasurementId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}
          metaPixelId={process.env.NEXT_PUBLIC_META_PIXEL_ID}
          firstPromoterCid={firstPromoterCid}
        />
      </body>
    </html>
  );
}
