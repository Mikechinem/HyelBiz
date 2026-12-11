export type OrderDraft = {
  reference: string
  productSlug: string
  productName: string
  offerId: string
  offer: string
  packCount: number
  totalNaira: number
  fullName: string
  phone: string
  whatsapp: string
  email: string
  state: string
  deliveryAddress: string
  readyToReceive: true
  contactConsent: true
  submittedAt: string
}

export type OrderResult =
  | { ok: true; reference: string }
  | { ok: false; reason: 'not_configured' | 'provider_error' }

export interface OrderRouter {
  submit(order: OrderDraft): Promise<OrderResult>
}
