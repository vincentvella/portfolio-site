"use client";

import { useReportWebVitals } from "next/web-vitals";
import posthog from "posthog-js";

export function WebVitalsReporter() {
  useReportWebVitals((metric) => {
    if (!posthog.__loaded) return; // instrumentation-client.ts starts it on the real site only
    posthog.capture("web-vital", {
      name: metric.name,
      value: Math.round(
        metric.name === "CLS" ? metric.value * 1000 : metric.value,
      ),
      id: metric.id,
      rating: metric.rating ?? "unknown",
    });
  });
  return null;
}
