import type { Metadata } from 'next';
import MinimalNav from '@/components/try-free/MinimalNav';
import Hero from '@/components/try-free/Hero';
import LogoTicker from '@/components/try-free/LogoTicker';
import ApplyNothing from '@/components/try-free/ApplyNothing';
import ValueProp from '@/components/try-free/ValueProp';
import HowItWorks from '@/components/try-free/HowItWorks';
import Features from '@/components/try-free/Features';
import Testimonials from '@/components/try-free/Testimonials';
import FAQ from '@/components/try-free/FAQ';
import CTA from '@/components/try-free/CTA';
import MinimalFooter from '@/components/try-free/MinimalFooter';

import TrialClickTracker from '@/components/TrialClickTracker';

/* A paid-ads lander, reached through the ads that link to it rather than through search: it is
   left out of the sitemap and kept out of the index. It shares most of its copy with /free-trial
   and the homepage, so indexing it would only compete with those pages, and organic visitors
   would muddy the ad test. */
export const metadata: Metadata = {
  title: 'Create your free Reslink · Reslink',
  description:
    'Add a 60-second video to every application, and find out who actually watched. Free to start, under 5 minutes, no card needed.',
  robots: { index: false, follow: false },
};

export default function TryFree() {
  return (
    <>
      <TrialClickTracker />
      <MinimalNav />
      <main style={{ paddingTop: '68px' }}>
        <Hero />
        <LogoTicker />
        <ApplyNothing />
        <ValueProp />
        <HowItWorks />
        <Features />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <MinimalFooter />
    </>
  );
}
