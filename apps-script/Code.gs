/**
 * Orzi Order Handler — Google Apps Script
 *
 * Receives order submissions from /order-bracelets, saves them to the
 * linked Google Sheet, and immediately emails the customer an Arabic
 * order confirmation.
 *
 * Setup:
 * 1. Open your orders Google Sheet > Extensions > Apps Script.
 * 2. Replace the existing code with this file's contents.
 * 3. Deploy > Manage deployments > edit > New version > Deploy.
 * 4. Re-authorize when prompted (the mail permission is new).
 */

// Optional: set your own address to also receive a copy of each order.
// Leave empty ('') to disable the owner notification.
var ADMIN_EMAIL = '';

var SHIPPING_FREE_LABEL = 'مجاناً';

var PRODUCT_LABELS = {
  auraQty: 'Aura',
  harmoniaQty: 'Harmonia',
  sophiaQty: 'Sophia',
  kairoQty: 'Kaïro',
  aureliaQty: 'Aurelia',
  soleaQty: 'Soléa',
  rubraQty: 'Rubra',
  veraQty: 'Vera'
};

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    sheet.appendRow([
      data.name,
      data.phone,
      data.email || '',
      data.altPhone || '',
      data.governorate,
      data.area,
      data.address,
      data.auraQty || 0,
      data.harmoniaQty || 0,
      data.sophiaQty || 0,
      data.kairoQty || 0,
      data.aureliaQty || 0,
      data.soleaQty || 0,
      data.rubraQty || 0,
      data.veraQty || 0,
      data.totalPrice,
      data.notes || '',
      data.paymentMethod || '',
      data.marketing_opt_in === true ? 'نعم' : 'لا',
      new Date()
    ]);

    if (data.email) {
      sendCustomerConfirmation(data);
    }

    if (ADMIN_EMAIL) {
      notifyOwner(data);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function buildOrderLines(data) {
  var lines = [];
  Object.keys(PRODUCT_LABELS).forEach(function (key) {
    var qty = Number(data[key] || 0);
    if (qty > 0) {
      lines.push(PRODUCT_LABELS[key] + ' × ' + qty);
    }
  });
  return lines;
}

function sendCustomerConfirmation(data) {
  var items = buildOrderLines(data);
  var itemsHtml = items.length
    ? items.map(function (line) {
        return '<tr><td style="padding:6px 0;color:#243247;font-size:14px;">' + line + '</td></tr>';
      }).join('')
    : '<tr><td style="padding:6px 0;color:#243247;font-size:14px;">—</td></tr>';

  var subject = 'تأكيد طلبك من ORZI 1998 — شكراً لثقتك';

  var html =
    '<div dir="rtl" style="font-family:Georgia,serif;background:#f5f0e8;padding:32px 16px;">' +
      '<div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid rgba(36,50,71,0.12);border-radius:12px;padding:36px 32px;">' +
        '<p style="text-align:center;letter-spacing:0.25em;color:#c9a94f;font-size:12px;margin:0 0 8px;">ORZI 1998</p>' +
        '<h1 style="text-align:center;color:#243247;font-size:22px;margin:0 0 6px;">تم استلام طلبك</h1>' +
        '<div style="width:48px;height:2px;background:#c9a94f;margin:16px auto 24px;"></div>' +
        '<p style="color:#243247;font-size:15px;line-height:1.8;margin:0 0 20px;">' +
          'عزيزنا ' + escapeHtml_(data.name || 'عميلنا العزيز') + '،<br>' +
          'شكراً لطلبك من أورزي. سيتواصل معك فريقنا خلال ٢٤ ساعة لتأكيد تفاصيل التوصيل.' +
        '</p>' +
        '<table style="width:100%;border-collapse:collapse;margin:0 0 16px;">' + itemsHtml + '</table>' +
        '<table style="width:100%;border-collapse:collapse;background:rgba(36,50,71,0.04);border-radius:8px;">' +
          '<tr><td style="padding:8px 12px;color:#243247;font-size:14px;">الشحن</td>' +
              '<td style="padding:8px 12px;color:#243247;font-size:14px;text-align:left;">' + escapeHtml_(data.paymentMethod || '') + '</td></tr>' +
          '<tr><td style="padding:8px 12px;color:#243247;font-size:14px;">الإجمالي</td>' +
              '<td style="padding:8px 12px;color:#243247;font-size:16px;font-weight:bold;text-align:left;">' +
                Number(data.totalPrice || 0).toLocaleString('en-US') + ' جنيه</td></tr>' +
        '</table>' +
        '<p style="color:#243247;font-size:13px;line-height:1.8;opacity:0.75;margin:24px 0 0;">' +
          'العنوان: ' + escapeHtml_([data.governorate, data.area, data.address].filter(Boolean).join('، ')) +
        '</p>' +
        '<p style="text-align:center;color:#243247;font-size:12px;letter-spacing:0.15em;opacity:0.5;margin:28px 0 0;">خالد. راقٍ. أصيل.</p>' +
      '</div>' +
    '</div>';

  MailApp.sendEmail({
    to: data.email,
    subject: subject,
    body: plainTextBody(data, items),
    htmlBody: html,
    name: 'ORZI 1998'
  });
}

function plainTextBody(data, items) {
  return [
    'تم استلام طلبك من ORZI 1998،',
    '',
    'شكراً لطلبك من أورزي. سيتواصل معك فريقنا خلال ٢٤ ساعة لتأكيد تفاصيل التوصيل.',
    '',
    'المنتجات: ' + (items.join('، ') || '—'),
    'طريقة الدفع: ' + (data.paymentMethod || ''),
    'الإجمالي: ' + Number(data.totalPrice || 0).toLocaleString('en-US') + ' جنيه',
    'العنوان: ' + [data.governorate, data.area, data.address].filter(Boolean).join('، '),
    '',
    'ORZI 1998'
  ].join('\n');
}

function notifyOwner(data) {
  var items = buildOrderLines(data);
  MailApp.sendEmail({
    to: ADMIN_EMAIL,
    subject: 'طلب جديد من موقع أورزي — ' + (data.name || ''),
    body: [
      'تم استلام طلب جديد:',
      '',
      'الاسم: ' + (data.name || ''),
      'الهاتف: ' + (data.phone || ''),
      'البريد: ' + (data.email || ''),
      'المحافظة: ' + (data.governorate || ''),
      'المنطقة: ' + (data.area || ''),
      'العنوان: ' + (data.address || ''),
      'المنتجات: ' + (items.join('، ') || '—'),
      'الإجمالي: ' + (data.totalPrice || 0) + ' جنيه',
      'طريقة الدفع: ' + (data.paymentMethod || ''),
      'الموافقة على التسويق: ' + (data.marketing_opt_in === true ? 'نعم' : 'لا')
    ].join('\n')
  });
}

function escapeHtml_(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
