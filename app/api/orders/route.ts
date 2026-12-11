import { randomUUID } from 'node:crypto'
import { orderRouter } from '@/lib/orders'
import { nigerianStates, productOrderConfigs } from '@/lib/products/soursop-config'

export const runtime = 'nodejs'

type CustomerPayload = {
  fullName?: unknown
  phone?: unknown
  whatsapp?: unknown
  email?: unknown
  state?: unknown
  deliveryAddress?: unknown
}

function cleanText(value: unknown, maxLength: number) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : ''
}

function jsonError(message: string, status: number) {
  return Response.json({ ok: false, message }, { status })
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin')
  if (!origin || origin !== new URL(request.url).origin) {
    return jsonError('This order request could not be verified. Refresh the page and try again.', 403)
  }

  let body: Record<string, unknown>
  try {
    const raw = await request.text()
    if (raw.length > 12_000) return jsonError('The order form is too large.', 413)
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return jsonError('Please review the form and try again.', 400)
    }
    body = parsed as Record<string, unknown>
  } catch {
    return jsonError('Please review the form and try again.', 400)
  }

  const productSlug = cleanText(body.productSlug, 60)
  const config = productOrderConfigs[productSlug]
  if (!config) return jsonError('This product is not available for ordering.', 400)

  const offerId = cleanText(body.offerId, 60)
  const offer = config.offers.find((candidate) => candidate.id === offerId)
  if (!offer) return jsonError('Choose one of the listed offers and try again.', 400)

  const source = (body.customer && typeof body.customer === 'object' ? body.customer : {}) as CustomerPayload
  const customer = {
    fullName: cleanText(source.fullName, 120),
    phone: cleanText(source.phone, 30),
    whatsapp: cleanText(source.whatsapp, 30),
    email: cleanText(source.email, 254),
    state: cleanText(source.state, 40),
    deliveryAddress: cleanText(source.deliveryAddress, 500),
  }

  if (!customer.fullName || !customer.phone || !customer.whatsapp || !customer.state || !customer.deliveryAddress) {
    return jsonError('Fill in your name, phone numbers, state, and delivery address.', 400)
  }
  if (!nigerianStates.includes(customer.state as (typeof nigerianStates)[number])) {
    return jsonError('Choose a valid Nigerian state.', 400)
  }
  if (!/^[+\d\s().-]{7,30}$/.test(customer.phone) || !/^[+\d\s().-]{7,30}$/.test(customer.whatsapp)) {
    return jsonError('Enter valid phone and WhatsApp numbers.', 400)
  }
  if (customer.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) {
    return jsonError('Enter a valid email address or leave it blank.', 400)
  }
  if (body.readyToReceive !== true || body.contactConsent !== true) {
    return jsonError('Confirm the order readiness and follow-up notice to continue.', 400)
  }

  const reference = `HY-${randomUUID().slice(0, 8).toUpperCase()}`
  const result = await orderRouter.submit({
    reference,
    productSlug: config.productSlug,
    productName: config.productName,
    offerId: offer.id,
    offer: offer.label,
    packCount: offer.packCount,
    totalNaira: offer.price,
    ...customer,
    readyToReceive: true,
    contactConsent: true,
    submittedAt: new Date().toISOString(),
  })

  if (!result.ok) {
    const status = result.reason === 'not_configured' ? 503 : 502
    const message = result.reason === 'not_configured'
      ? 'Online order recording is not configured yet. Please contact HYELBIZ for ordering help.'
      : 'We could not confirm that your order was recorded. Please try again later.'
    return jsonError(message, status)
  }
  return Response.json({ ok: true, reference: result.reference })
}
