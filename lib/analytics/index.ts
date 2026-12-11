import type { AnalyticsEvent, AnalyticsProvider } from './events'

// No-op placeholder until consent, identifiers, providers, and event semantics are approved.
export const analytics: AnalyticsProvider = {
  track(_event: AnalyticsEvent): void {},
}
