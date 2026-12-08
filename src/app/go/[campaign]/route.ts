import { NextResponse, type NextRequest } from 'next/server';
import { ATTRIBUTION_COOKIE, readAttribution } from '@/lib/attribution';
import { APP_SIGNUP_URL } from '@/lib/links';

/* Where each paid-ads lander hands off in the app. The two landers test different offers:
   - /free-trial sells the 14-day trial, which asks for a card before it starts. The app's
     /join/<campaign> tags the visitor with that cohort, and the API puts a new job seeker behind
     the card step only if the cohort is listed in its SIGNUP_TRIAL_COHORTS env (Reslink-Infra).
   - /try-free sells a free account, so it skips /join and goes straight to the ordinary signup:
     no cohort, no card step. Its signups are told apart by the attribution cookie's
     landing_path instead. */
const CAMPAIGN_DESTINATIONS: Record<string, string> = {
  'free-trial': 'https://app.reslink.io/join/free-trial',
  'try-free': APP_SIGNUP_URL,
};

/* Names the lander on every handoff, paid click or not. The ad's own UTMs describe the ad, not
   the page it pointed at, so without this Mixpanel cannot split try-free from free-trial
   signups. utm_marketing_tactic is one of the UTM keys Mixpanel captures on its own (saved as
   a super property and as initial_utm_marketing_tactic on the profile), and the app's /join
   redirect forwards every utm_* param, so neither the app nor Mixpanel needs any setup. The
   saved attribution never holds this key, so nothing from the ad is overwritten. */
const LANDER_PARAM = 'utm_marketing_tactic';

/**
 * Sends a lander button to that campaign's signup in the app, carrying the visitor's saved UTMs
 * along (the app is another origin and cannot read the cookie's values from the page), plus the
 * lander's name. An unknown campaign falls back to the ordinary signup rather than a 404.
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ campaign: string }> },
) {
  const { campaign } = await params;
  const destination = Object.hasOwn(CAMPAIGN_DESTINATIONS, campaign)
    ? CAMPAIGN_DESTINATIONS[campaign]
    : null;
  if (!destination) return NextResponse.redirect(APP_SIGNUP_URL, 302);

  const target = new URL(destination);
  const attribution = readAttribution(request.cookies.get(ATTRIBUTION_COOKIE)?.value);
  for (const [key, value] of Object.entries(attribution ?? {})) {
    if (key.startsWith('utm_') && typeof value === 'string') target.searchParams.set(key, value);
  }
  target.searchParams.set(LANDER_PARAM, campaign);
  return NextResponse.redirect(target, 302);
}
