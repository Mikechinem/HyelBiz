'use client'

import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import type { OrderFieldName, ProductOrderConfig } from '@/lib/products/soursop-config'
import { formatNaira, nigerianStates } from '@/lib/products/soursop-config'

type CustomerDetails = Record<OrderFieldName, string>

const emptyCustomer: CustomerDetails = {
  fullName: '',
  phone: '',
  whatsapp: '',
  email: '',
  state: '',
  deliveryAddress: '',
}

type Props = { config: ProductOrderConfig }

export default function ProductOrderForm({ config }: Props) {
  const [offerId, setOfferId] = useState(config.offers[0]?.id ?? '')
  const [customer, setCustomer] = useState<CustomerDetails>(emptyCustomer)
  const [readyToReceive, setReadyToReceive] = useState(false)
  const [contactConsent, setContactConsent] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<OrderFieldName, string>>>({})
  const [confirmedOrder, setConfirmedOrder] = useState<{
    reference: string
    offerLabel: string
    amount: number
    details: CustomerDetails
  } | null>(null)
  const confirmationRef = useRef<HTMLElement | null>(null)

  const selectedOffer = config.offers.find((offer) => offer.id === offerId) ?? config.offers[0]
  const total = selectedOffer?.price ?? 0
  const configuredWhatsApp = /^\d{8,15}$/.test(config.whatsappBusinessNumber)

  const whatsappUrl = useMemo(() => {
    if (!confirmedOrder || !configuredWhatsApp) return ''
    const { details } = confirmedOrder
    const message = [
      `Hello HYELBIZ, my ${config.productName} order was recorded.`,
      `Reference: ${confirmedOrder.reference}`,
      `Offer: ${confirmedOrder.offerLabel}`,
      `Total: ${formatNaira(confirmedOrder.amount)}`,
      `Name: ${details.fullName}`,
      `Phone: ${details.phone}`,
      `WhatsApp: ${details.whatsapp}`,
      ...(details.email ? [`Email: ${details.email}`] : []),
      `State: ${details.state}`,
      `Delivery address: ${details.deliveryAddress}`,
    ].join('\n')
    return `https://wa.me/${config.whatsappBusinessNumber}?text=${encodeURIComponent(message)}`
  }, [confirmedOrder, config.productName, config.whatsappBusinessNumber, configuredWhatsApp])

  useEffect(() => {
    if (confirmedOrder) confirmationRef.current?.focus()
  }, [confirmedOrder])

  function updateField(name: OrderFieldName, value: string) {
    setCustomer((current) => ({ ...current, [name]: value }))
    setFieldErrors((current) => ({ ...current, [name]: undefined }))
    setError('')
  }

  function validate() {
    const nextErrors: Partial<Record<OrderFieldName, string>> = {}
    for (const field of config.fields) {
      const value = customer[field.name].trim()
      if (field.required && !value) nextErrors[field.name] = `${field.label} is required.`
      if (field.name === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        nextErrors.email = 'Enter a valid email address or leave it blank.'
      }
    }
    if (!readyToReceive) setError('Please confirm that you are ready to receive this order.')
    else if (!contactConsent) setError('Please agree to the order follow-up notice before continuing.')
    setFieldErrors(nextErrors)
    return Object.keys(nextErrors).length === 0 && readyToReceive && contactConsent
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    if (!selectedOffer || !validate()) return

    setSubmitting(true)
    try {
      const response = await fetch(config.submitEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productSlug: config.productSlug,
          offerId: selectedOffer.id,
          customer,
          readyToReceive,
          contactConsent,
        }),
      })
      const result = await response.json().catch(() => null)
      if (!response.ok || result?.ok !== true || typeof result.reference !== 'string') {
        setError(result?.message || 'We could not record your order. Please check your details and try again.')
        return
      }
      setConfirmedOrder({
        reference: result.reference,
        offerLabel: selectedOffer.label,
        amount: selectedOffer.price,
        details: { ...customer, fullName: customer.fullName.trim(), email: customer.email.trim() },
      })
    } catch {
      setError('We could not connect to the order service. Your order was not confirmed. Please try again later.')
    } finally {
      setSubmitting(false)
    }
  }

  if (confirmedOrder) {
    return (
      <section ref={confirmationRef} className="order-confirmation" id="order-confirmation" tabIndex={-1} aria-labelledby="confirmation-title">
        <p className="letter-kicker">Thank you</p>
        <h3 id="confirmation-title">{config.confirmation.title}</h3>
        <p>{config.confirmation.message}</p>
        <dl className="confirmation-summary">
          <div><dt>Reference</dt><dd>{confirmedOrder.reference}</dd></div>
          <div><dt>Offer</dt><dd>{confirmedOrder.offerLabel}</dd></div>
          <div><dt>Total</dt><dd>{formatNaira(confirmedOrder.amount)}</dd></div>
          <div><dt>Name</dt><dd>{confirmedOrder.details.fullName}</dd></div>
          <div><dt>Phone</dt><dd>{confirmedOrder.details.phone}</dd></div>
          <div><dt>State</dt><dd>{confirmedOrder.details.state}</dd></div>
          <div><dt>Delivery address</dt><dd>{confirmedOrder.details.deliveryAddress}</dd></div>
        </dl>
        {whatsappUrl ? (
          <a className="order-submit whatsapp-submit" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            {config.confirmation.whatsappButtonLabel} <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <p className="form-note">{config.confirmation.whatsappNotConfiguredMessage}</p>
        )}
        <p className="form-note">{config.confirmation.whatsappReviewNote}</p>
      </section>
    )
  }

  return (
    <form className="product-order-form" id="soursop-order-form" onSubmit={handleSubmit} noValidate>
      <fieldset className="offer-options">
        <legend>{config.formCopy.chooseOffer}</legend>
        {config.offers.map((offer) => (
          <label className={`offer-option${offer.id === offerId ? ' is-selected' : ''}`} key={offer.id}>
            <input
              type="radio"
              name={`${config.productSlug}-offer`}
              value={offer.id}
              checked={offer.id === offerId}
              onChange={() => setOfferId(offer.id)}
            />
            <span className="offer-name">{offer.label}</span>
            <span className="offer-price">{formatNaira(offer.price)}</span>
            {offer.note ? <span className="offer-note">{offer.note}</span> : null}
          </label>
        ))}
      </fieldset>

      <div className="form-grid">
        {config.fields.map((field) => (
          <div className={`form-field${field.name === 'deliveryAddress' ? ' field-wide' : ''}`} key={field.name}>
            <label htmlFor={`${config.productSlug}-${field.name}`}>{field.label}{field.required ? ' *' : ''}</label>
            {field.name === 'state' ? (
              <select
                id={`${config.productSlug}-${field.name}`}
                value={customer.state}
                onChange={(event) => updateField('state', event.target.value)}
                aria-invalid={Boolean(fieldErrors.state)}
                aria-describedby={fieldErrors.state ? `${config.productSlug}-state-error` : undefined}
              >
                <option value="">Select a state</option>
                {nigerianStates.map((state) => <option key={state} value={state}>{state}</option>)}
              </select>
            ) : field.name === 'deliveryAddress' ? (
              <textarea
                id={`${config.productSlug}-${field.name}`}
                value={customer[field.name]}
                onChange={(event) => updateField(field.name, event.target.value)}
                autoComplete={field.autocomplete}
                rows={3}
                aria-invalid={Boolean(fieldErrors[field.name])}
                aria-describedby={fieldErrors[field.name] ? `${config.productSlug}-${field.name}-error` : undefined}
              />
            ) : (
              <input
                id={`${config.productSlug}-${field.name}`}
                type={field.name === 'email' ? 'email' : 'text'}
                inputMode={field.inputMode}
                autoComplete={field.autocomplete}
                value={customer[field.name]}
                onChange={(event) => updateField(field.name, event.target.value)}
                aria-invalid={Boolean(fieldErrors[field.name])}
                aria-describedby={fieldErrors[field.name] ? `${config.productSlug}-${field.name}-error` : undefined}
              />
            )}
            {fieldErrors[field.name] ? (
              <span className="field-error" id={`${config.productSlug}-${field.name}-error`}>{fieldErrors[field.name]}</span>
            ) : null}
          </div>
        ))}
      </div>

      <label className="consent-row">
        <input type="checkbox" checked={readyToReceive} onChange={(event) => setReadyToReceive(event.target.checked)} />
        <span>{config.formCopy.readinessCheckboxLabel}</span>
      </label>
      <label className="consent-row">
        <input type="checkbox" checked={contactConsent} onChange={(event) => setContactConsent(event.target.checked)} />
        <span>{config.formCopy.contactConsentLabel}</span>
      </label>

      <p className="form-note">{config.formCopy.detailsNote}</p>
      {error ? <p className="form-error" role="alert">{error}</p> : null}

      <div className="order-total" aria-live="polite">
        <span>Order total</span>
        <strong>{formatNaira(total)}</strong>
      </div>
      <button className="order-submit" type="submit" disabled={submitting || !selectedOffer}>
        {submitting ? config.formCopy.submittingLabel : `${config.formCopy.submitLabel} · ${formatNaira(total)}`}
      </button>
      <p className="form-note form-note-center">Your order is confirmed only after it is recorded successfully.</p>
    </form>
  )
}
