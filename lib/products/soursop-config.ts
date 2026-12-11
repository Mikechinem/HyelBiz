export type OrderFieldName =
  | 'fullName'
  | 'phone'
  | 'whatsapp'
  | 'email'
  | 'state'
  | 'deliveryAddress'

export type OrderFieldConfig = {
  name: OrderFieldName
  label: string
  required: boolean
  autocomplete?: string
  inputMode?: 'text' | 'tel' | 'email'
}

export type ProductOffer = {
  id: string
  label: string
  packCount: number
  price: number
  note?: string
}

export type ProductOrderConfig = {
  productSlug: string
  productName: string
  currency: 'NGN'
  submitEndpoint: string
  whatsappBusinessNumber: string
  offers: ProductOffer[]
  fields: OrderFieldConfig[]
  formCopy: {
    chooseOffer: string
    readinessCheckboxLabel: string
    contactConsentLabel: string
    detailsNote: string
    submitLabel: string
    submittingLabel: string
  }
  confirmation: {
    title: string
    message: string
    whatsappButtonLabel: string
    whatsappNotConfiguredMessage: string
    whatsappReviewNote: string
  }
}

export const nigerianStates = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue',
  'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'FCT',
  'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi',
  'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo',
  'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara',
] as const

export const soursopOrderConfig: ProductOrderConfig = {
  productSlug: 'soursop',
  productName: 'HYELBIZ Soursop Tea',
  currency: 'NGN',
  submitEndpoint: '/api/orders',
  // Set this to the HYELBIZ WhatsApp Business number in international format,
  // without a leading plus sign, spaces, or punctuation.
  whatsappBusinessNumber: '',
  offers: [
    { id: 'one-pack', label: '1 pack', packCount: 1, price: 25_000 },
    { id: 'two-packs', label: '2 packs', packCount: 2, price: 48_000 },
    { id: 'three-packs', label: '3 packs', packCount: 3, price: 70_000 },
  ],
  fields: [
    { name: 'fullName', label: 'Full name', required: true, autocomplete: 'name' },
    { name: 'phone', label: 'Phone number', required: true, inputMode: 'tel', autocomplete: 'tel' },
    { name: 'whatsapp', label: 'WhatsApp number', required: true, inputMode: 'tel', autocomplete: 'tel' },
    { name: 'email', label: 'Email address (optional)', required: false, inputMode: 'email', autocomplete: 'email' },
    { name: 'state', label: 'State', required: true },
    { name: 'deliveryAddress', label: 'Delivery address', required: true, autocomplete: 'street-address' },
  ],
  formCopy: {
    chooseOffer: 'Select your pack quantity',
    readinessCheckboxLabel: 'I am ready to receive this order and can be contacted to confirm my details.',
    contactConsentLabel: 'I agree that HYELBIZ may record my details and contact me about this order.',
    detailsNote: 'Enter a phone number you can answer. Email is optional.',
    submitLabel: 'Submit order',
    submittingLabel: 'Recording your order…',
  },
  confirmation: {
    title: 'Your order has been recorded',
    message: 'Your selected pack and contact details are listed below. You can also open WhatsApp to review a prepared message for HYELBIZ.',
    whatsappButtonLabel: 'Review your order in WhatsApp',
    whatsappNotConfiguredMessage: 'The HYELBIZ WhatsApp contact has not been added yet.',
    whatsappReviewNote: 'WhatsApp will open with your order details. Check the message and choose whether to send it.',
  },
}

export const productOrderConfigs: Record<string, ProductOrderConfig> = {
  [soursopOrderConfig.productSlug]: soursopOrderConfig,
}

export function formatNaira(amount: number) {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(amount)
}
