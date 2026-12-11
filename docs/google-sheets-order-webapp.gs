function doPost(e) {
  try {
    var body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var properties = PropertiesService.getScriptProperties();
    var expectedSecret = properties.getProperty('ORDER_SHARED_SECRET');
    var sheetId = properties.getProperty('ORDER_SHEET_ID');

    if (!expectedSecret || !sheetId || body.secret !== expectedSecret) {
      return json_({ ok: false });
    }

    var order = body.order || {};
    if (!order.reference || !order.productSlug || !order.offerId || !order.fullName ||
        !order.phone || !order.whatsapp || !order.state || !order.deliveryAddress ||
        order.readyToReceive !== true || order.contactConsent !== true ||
        typeof order.totalNaira !== 'number') {
      return json_({ ok: false });
    }

    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      var spreadsheet = SpreadsheetApp.openById(sheetId);
      var sheet = spreadsheet.getSheetByName('Orders') || spreadsheet.insertSheet('Orders');
      var headers = [
        'Reference', 'Submitted At', 'Product', 'Product Slug', 'Offer', 'Offer ID',
        'Pack Count', 'Total (NGN)', 'Full Name', 'Phone', 'WhatsApp', 'Email',
        'State', 'Delivery Address', 'Ready to Receive', 'Contact Consent'
      ];
      if (sheet.getLastRow() === 0) sheet.appendRow(headers);

      var row = [
        order.reference, order.submittedAt, order.productName, order.productSlug,
        order.offer, order.offerId, order.packCount, order.totalNaira,
        order.fullName, order.phone, order.whatsapp, order.email || '',
        order.state, order.deliveryAddress, order.readyToReceive, order.contactConsent
      ].map(literalCell_);
      sheet.appendRow(row);
    } finally {
      lock.releaseLock();
    }

    return json_({ ok: true, appended: true, reference: order.reference });
  } catch (error) {
    console.error('Order append failed:', error && error.message ? error.message : 'unknown error');
    return json_({ ok: false });
  }
}

function literalCell_(value) {
  if (typeof value !== 'string') return value;
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function json_(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
