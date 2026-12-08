import type { Metadata } from 'next';
import MinimalNav from '@/components/free-trial/MinimalNav';
import Hero from '@/components/free-trial/Hero';
import LogoTicker from '@/components/free-trial/LogoTicker';
import ApplyNothing from '@/components/free-trial/ApplyNothing';
import ValueProp from '@/components/free-trial/ValueProp';
import HowItWorks from '@/components/free-trial/HowItWorks';
import Features from '@/components/free-trial/Features';
import Testimonials from '@/components/free-trial/Testimonials';
import FAQ from '@/components/free-trial/FAQ';
import CTA from '@/components/free-trial/CTA';
import MinimalFooter from '@/components/free-trial/MinimalFooter';

import TrialClickTracker from '@/components/TrialClickTracker';

/* A paid-ads lander, reached through the ads that link to it rather than through search: it is
   left out of the sitemap and kept out of the index. It shares most of its copy with /try-free
   and the homepage, so indexing it would only compete with those pages, and organic visitors
   would muddy the ad test. */
export const metadata: Metadata = {
  title: 'Start your 14-day free trial · Reslink',
  description:
    'Add a 60-second video to every application, and find out who actually watched. Try Reslink free for 14 days.',
  robots: { index: false, follow: false },
};

export default function FreeTrial() {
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
