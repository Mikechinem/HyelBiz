# HYELBIZ order sheet setup

The order form calls the HYELBIZ server route. The server forwards a validated order to a Google Apps Script web app, which appends it to the configured spreadsheet. The browser never receives the shared secret. An order is shown as recorded only when the web app responds with `ok`, `appended`, and the matching order reference.

## Configure the receiver

1. Create or select the Google Sheet that should receive orders. The Apps Script creates an `Orders` tab and a header row if needed.
2. In that Sheet, open **Extensions → Apps Script** and add the contents of `google-sheets-order-webapp.gs`.
3. In Apps Script **Project Settings → Script Properties**, add:
   - `ORDER_SHEET_ID`: the ID from the Google Sheet URL.
   - `ORDER_SHARED_SECRET`: a long, random secret. Use the exact same value only in the server environment.
4. Deploy the script as a web app that executes as the Sheet owner. The deployment must allow the server to call it; the script checks the shared secret before writing.
5. Copy the deployed `/exec` URL into `HYELBIZ_ORDER_SHEET_WEB_APP_URL` and set the same random secret in `HYELBIZ_ORDER_SHEET_SHARED_SECRET` in the hosting provider's server-side environment and local `.env.local`.
6. Do not commit `.env.local`, put either value in a `NEXT_PUBLIC_` variable, or add the secret to client code.

If these server variables are missing or the Sheet cannot confirm a write, the order form shows an error and does not claim success.

## WhatsApp

Set `whatsappBusinessNumber` in the relevant product order configuration to the HYELBIZ business number in international format, digits only (for example, a Nigerian number begins with `234`). The confirmation screen will then offer a link that opens a prefilled message for the customer to review and send. It never sends a WhatsApp message automatically.

## Order columns

The receiver writes one row with reference, timestamp, product, offer, pack count, total, customer name, phone, WhatsApp number, optional email, state, delivery address, readiness confirmation, and contact consent. Customer-submitted text is written as literal text to prevent spreadsheet formula execution.
