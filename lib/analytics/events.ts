export type AnalyticsEvent =
  | { name: 'catalog_view'; timestamp: string }
  | { name: 'product_view'; timestamp: string; productSlug: string }
  | { name: 'order_intent'; timestamp: string; productSlug: string }
  | { name: 'order_complete'; timestamp: string; orderReference: string }

export interface AnalyticsProvider {
  track(event: AnalyticsEvent): void
}
