import type { OrderDraft, OrderResult, OrderRouter } from './types'

async function readJson(response: Response) {
  return response.json().catch(() => null) as Promise<unknown>
}

function isGoogleContentRedirect(response: Response) {
  if (![301, 302, 303].includes(response.status)) return false
  const location = response.headers.get('location')
  if (!location) return false
  try {
    const target = new URL(location, response.url)
    return target.protocol === 'https:' && target.hostname === 'script.googleusercontent.com'
  } catch {
    return false
  }
}

export const googleSheetsWebAppRouter: OrderRouter = {
  async submit(order: OrderDraft): Promise<OrderResult> {
    const endpoint = process.env.HYELBIZ_ORDER_SHEET_WEB_APP_URL
    const sharedSecret = process.env.HYELBIZ_ORDER_SHEET_SHARED_SECRET
    if (!endpoint || !sharedSecret) return { ok: false, reason: 'not_configured' }

    let webAppUrl: URL
    try {
      webAppUrl = new URL(endpoint)
      if (
        webAppUrl.protocol !== 'https:' ||
        webAppUrl.hostname !== 'script.google.com' ||
        !webAppUrl.pathname.startsWith('/macros/s/')
      ) return { ok: false, reason: 'not_configured' }
    } catch {
      return { ok: false, reason: 'not_configured' }
    }

    try {
      const initial = await fetch(webAppUrl, {
        method: 'POST',
        redirect: 'manual',
        cache: 'no-store',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ secret: sharedSecret, order }),
      })

      // Apps Script serves ContentService output from a one-time
      // script.googleusercontent.com URL. Follow only that known redirect,
      // without forwarding the order body or shared secret to it.
      let response = initial
      if (isGoogleContentRedirect(initial)) {
        const location = initial.headers.get('location')
        if (!location) return { ok: false, reason: 'provider_error' }
        response = await fetch(new URL(location, initial.url), {
          method: 'GET',
          redirect: 'error',
          cache: 'no-store',
        })
      } else if (initial.status >= 300 && initial.status < 400) {
        return { ok: false, reason: 'provider_error' }
      }

      const result = await readJson(response)
      if (
        response.ok &&
        typeof result === 'object' && result !== null &&
        'ok' in result && result.ok === true &&
        'appended' in result && result.appended === true &&
        'reference' in result && result.reference === order.reference
      ) {
        return { ok: true, reference: order.reference }
      }
      return { ok: false, reason: 'provider_error' }
    } catch {
      return { ok: false, reason: 'provider_error' }
    }
  },
}
