/**
 * Grandeur Events & Experiences - website enquiry receiver (Google Apps Script)
 *
 * What it does
 *   - Receives enquiries from the website form
 *   - Adds each one as a row in the "Enquiries" tab of this Google Sheet
 *   - Emails the addresses listed in the "Settings" tab (Reply goes straight to the visitor)
 *
 * Setup (once): see integrations/google-apps-script/SETUP.md in the website folder.
 * Change who gets the emails any time: edit cell B2 in the "Settings" tab (comma-separate several addresses).
 */

const ENQUIRY_SHEET = 'Enquiries';
const SETTINGS_SHEET = 'Settings';
const TIMEZONE = 'Asia/Kolkata';

const FIELDS = [
  ['event_type', 'Event type'],
  ['name', 'Name'],
  ['phone', 'Phone'],
  ['email', 'Email'],
  ['date', 'Event date'],
  ['city', 'City / venue'],
  ['budget', 'Budget'],
  ['guests', 'Guests'],
  ['message', 'Message'],
  ['page', 'Sent from page'],
];

/** Run this once from the Apps Script editor (choose setup, then Run) to create the tabs. */
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  let sheet = ss.getSheetByName(ENQUIRY_SHEET);
  if (!sheet) sheet = ss.insertSheet(ENQUIRY_SHEET, 0);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Received', ...FIELDS.map((f) => f[1]), 'Status']);
    sheet.getRange(1, 1, 1, FIELDS.length + 2).setFontWeight('bold').setBackground('#0b2a2f').setFontColor('#f2e6d0');
    sheet.setFrozenRows(1);
  }

  let settings = ss.getSheetByName(SETTINGS_SHEET);
  if (!settings) settings = ss.insertSheet(SETTINGS_SHEET);
  if (settings.getLastRow() === 0) {
    settings.getRange('A1:B1').setValues([['Setting', 'Value']]).setFontWeight('bold');
    settings.getRange('A2:B2').setValues([['Send enquiry emails to (comma-separate several)', Session.getEffectiveUser().getEmail()]]);
    settings.getRange('A3:B3').setValues([['Email subject prefix', 'New enquiry']]);
    settings.autoResizeColumn(1);
  }

  const blank = ss.getSheetByName('Sheet1');
  if (blank && blank.getLastRow() === 0 && ss.getSheets().length > 2) ss.deleteSheet(blank);
}

/** Opening the web app link in a browser shows this, so you can check it is live. */
function doGet() {
  return json({ ok: true, message: 'Grandeur enquiry receiver is running.' });
}

/** The website form posts here. */
function doPost(e) {
  try {
    const p = (e && e.parameter) || {};

    // Honeypot: real visitors never fill this hidden field; bots do. Pretend success, save nothing.
    if (p.website) return json({ ok: true });

    const data = {};
    FIELDS.forEach(([key]) => { data[key] = clean(p[key], key === 'message' ? 3000 : 200); });

    if (!data.name || !data.phone) return json({ ok: false, error: 'Name and phone are required.' });

    // Ignore exact repeats sent within two minutes (double clicks, retries).
    const cache = CacheService.getScriptCache();
    const fingerprint = Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, data.name + '|' + data.phone + '|' + data.message));
    if (cache.get(fingerprint)) return json({ ok: true, duplicate: true });
    cache.put(fingerprint, '1', 120);

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const sheet = getOrSetupSheet();
      const received = Utilities.formatDate(new Date(), TIMEZONE, 'yyyy-MM-dd HH:mm');
      sheet.appendRow([received, ...FIELDS.map(([key]) => safeForSheet(data[key])), 'New']);
    } finally {
      lock.releaseLock();
    }

    notify(data);
    return json({ ok: true });
  } catch (err) {
    console.error(err);
    return json({ ok: false, error: 'Server error' });
  }
}

function notify(data) {
  const settings = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SETTINGS_SHEET);
  const to = (settings ? String(settings.getRange('B2').getValue()) : '') || Session.getEffectiveUser().getEmail();
  const prefix = (settings ? String(settings.getRange('B3').getValue()) : '') || 'New enquiry';
  const recipients = to.split(',').map((s) => s.trim()).filter(Boolean).join(',');
  if (!recipients) return;

  let subject = prefix + ': ' + (data.event_type || 'Event') + ' - ' + data.name;
  if (data.guests) subject += ', ' + data.guests + ' guests';

  const rows = FIELDS.filter(function (f) { return data[f[0]]; })
    .map(function (f) {
      const value = escapeHtml(data[f[0]]).split('\n').join('<br>');
      return '<tr><td style="padding:6px 14px 6px 0;color:#6b7b78;vertical-align:top;white-space:nowrap">' + f[1] +
        '</td><td style="padding:6px 0;color:#0b2a2f">' + value + '</td></tr>';
    })
    .join('');
  const htmlBody =
    '<div style="font-family:Arial,sans-serif;font-size:14px">' +
    '<p style="font-size:16px;margin:0 0 12px"><b>New enquiry from the Grandeur website</b></p>' +
    '<table style="border-collapse:collapse">' + rows + '</table>' +
    '<p style="margin-top:16px;color:#6b7b78">Reply to this email to answer ' + escapeHtml(data.name) +
    ' directly. All enquiries are saved in your Google Sheet.</p></div>';

  const body = FIELDS.filter(function (f) { return data[f[0]]; })
    .map(function (f) { return f[1] + ': ' + data[f[0]]; })
    .join('\n');

  const options = { to: recipients, subject: subject, htmlBody: htmlBody, body: body, name: 'Grandeur website' };
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) options.replyTo = data.email;
  MailApp.sendEmail(options);
}

function getOrSetupSheet() {
  let sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(ENQUIRY_SHEET);
  if (!sheet) { setup(); sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(ENQUIRY_SHEET); }
  return sheet;
}

/** Trim and cap length. */
function clean(value, max) {
  return String(value == null ? '' : value).replace(/\r/g, '').trim().slice(0, max);
}

/** Stop values like "=HYPERLINK(...)" being treated as spreadsheet formulas. */
function safeForSheet(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
