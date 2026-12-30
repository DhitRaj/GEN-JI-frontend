'use client';

import { Analytics, track } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

export function trackEvent(
  name: string,
  properties?: Record<string, string | number | boolean>
) {
  try {
    track(name, properties);
  } catch {
    // Ignore telemetry errors when blocked by client content blockers
  }
}

export default function VercelTelemetry() {
  return (
    <>
      <Analytics
        beforeSend={(event) => {
          if (
            event.url.includes('/admin') ||
            event.url.includes('/test-env')
          ) {
            return null;
          }
          return event;
        }}
      />
      <SpeedInsights />
    </>
  );
}
