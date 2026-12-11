import { googleSheetsWebAppRouter } from './google-sheets-web-app'

// Keep the destination behind the OrderRouter contract so product UI and routes
// do not depend on a spreadsheet vendor's request or response shape.
export const orderRouter = googleSheetsWebAppRouter
export type { OrderDraft, OrderResult, OrderRouter } from './types'
