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
 * Limits (free Gmail account): about 100 email recipients a day. Enquiries are always saved to the Sheet,
 * even on a day the email limit is reached.
 *
 * Written in plain, classic JavaScript so it works in every Apps Script runtime.
 */

var ENQUIRY_SHEET = 'Enquiries';
var SETTINGS_SHEET = 'Settings';
var TIMEZONE = 'Asia/Kolkata';

var FIELDS = [
  ['event_type', 'Event type'],
  ['name', 'Name'],
  ['phone', 'Phone'],
  ['email', 'Email'],
  ['date', 'Event date'],
  ['city', 'City / venue'],
  ['budget', 'Budget'],
  ['guests', 'Guests'],
  ['message', 'Message'],
  ['page', 'Sent from page']
];

/** Run this once from the Apps Script editor (choose setup, then Run) to create the tabs. */
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  var sheet = ss.getSheetByName(ENQUIRY_SHEET);
  if (!sheet) {
    sheet = ss.insertSheet(ENQUIRY_SHEET, 0);
  }
  if (sheet.getLastRow() === 0) {
    var headers = ['Received'];
    for (var i = 0; i < FIELDS.length; i++) {
      headers.push(FIELDS[i][1]);
    }
    headers.push('Status');
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold').setBackground('#0b2a2f').setFontColor('#f2e6d0');
    sheet.setFrozenRows(1);
  }

  var settings = ss.getSheetByName(SETTINGS_SHEET);
  if (!settings) {
    settings = ss.insertSheet(SETTINGS_SHEET);
  }
  if (settings.getLastRow() === 0) {
    settings.getRange('A1:B1').setValues([['Setting', 'Value']]).setFontWeight('bold');
    settings.getRange('A2:B2').setValues([['Send enquiry emails to (comma-separate several)', Session.getEffectiveUser().getEmail()]]);
    settings.getRange('A3:B3').setValues([['Email subject prefix', 'New enquiry']]);
    settings.autoResizeColumn(1);
  }

  var blank = ss.getSheetByName('Sheet1');
  if (blank && blank.getLastRow() === 0 && ss.getSheets().length > 2) {
    ss.deleteSheet(blank);
  }
}

/** Opening the web app link in a browser shows this, so you can check it is live. */
function doGet() {
  return json({ ok: true, message: 'Grandeur enquiry receiver is running.' });
}

/** The website form posts here. */
function doPost(e) {
  try {
    var p = (e && e.parameter) ? e.parameter : {};

    // Honeypot: real visitors never fill this hidden field; bots do. Pretend success, save nothing.
    if (p.website) {
      return json({ ok: true });
    }

    var data = {};
    for (var i = 0; i < FIELDS.length; i++) {
      var key = FIELDS[i][0];
      data[key] = clean(p[key], key === 'message' ? 3000 : 200);
    }

    if (!data.name || !data.phone) {
      return json({ ok: false, error: 'Name and phone are required.' });
    }

    // Ignore exact repeats sent within two minutes (double clicks, retries).
    var cache = CacheService.getScriptCache();
    var digest = Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, data.name + '|' + data.phone + '|' + data.message);
    var fingerprint = Utilities.base64Encode(digest);
    if (cache.get(fingerprint)) {
      return json({ ok: true, duplicate: true });
    }
    cache.put(fingerprint, '1', 120);

    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      var sheet = getOrSetupSheet();
      var row = [Utilities.formatDate(new Date(), TIMEZONE, 'yyyy-MM-dd HH:mm')];
      for (var j = 0; j < FIELDS.length; j++) {
        row.push(safeForSheet(data[FIELDS[j][0]]));
      }
      row.push('New');
      sheet.appendRow(row);
    } finally {
      lock.releaseLock();
    }

    // The enquiry is saved. An email problem (for example the daily email limit) must not show the visitor an error.
    try {
      notify(data);
    } catch (mailErr) {
      console.error('Email not sent: ' + mailErr);
    }
    return json({ ok: true });
  } catch (err) {
    console.error(err);
    return json({ ok: false, error: 'Server error' });
  }
}

function notify(data) {
  var settings = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SETTINGS_SHEET);
  var to = settings ? String(settings.getRange('B2').getValue()) : '';
  if (!to) {
    to = Session.getEffectiveUser().getEmail();
  }
  var prefix = settings ? String(settings.getRange('B3').getValue()) : '';
  if (!prefix) {
    prefix = 'New enquiry';
  }

  var list = to.split(',');
  var recipients = [];
  for (var i = 0; i < list.length; i++) {
    var address = list[i].replace(/^\s+|\s+$/g, '');
    if (address) {
      recipients.push(address);
    }
  }
  if (recipients.length === 0) {
    return;
  }

  var subject = prefix + ': ' + (data.event_type || 'Event') + ' - ' + data.name;
  if (data.guests) {
    subject += ', ' + data.guests + ' guests';
  }

  var rows = '';
  var text = [];
  for (var j = 0; j < FIELDS.length; j++) {
    var key = FIELDS[j][0];
    var label = FIELDS[j][1];
    if (!data[key]) {
      continue;
    }
    var value = escapeHtml(data[key]).split('\n').join('<br>');
    rows += '<tr><td style="padding:6px 14px 6px 0;color:#6b7b78;vertical-align:top;white-space:nowrap">' + label +
      '</td><td style="padding:6px 0;color:#0b2a2f">' + value + '</td></tr>';
    text.push(label + ': ' + data[key]);
  }

  var htmlBody =
    '<div style="font-family:Arial,sans-serif;font-size:14px">' +
    '<p style="font-size:16px;margin:0 0 12px"><b>New enquiry from the Grandeur website</b></p>' +
    '<table style="border-collapse:collapse">' + rows + '</table>' +
    '<p style="margin-top:16px;color:#6b7b78">Reply to this email to answer ' + escapeHtml(data.name) +
    ' directly. All enquiries are saved in your Google Sheet.</p></div>';

  var options = {
    to: recipients.join(','),
    subject: subject,
    htmlBody: htmlBody,
    body: text.join('\n'),
    name: 'Grandeur website'
  };
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    options.replyTo = data.email;
  }
  MailApp.sendEmail(options);
}

function getOrSetupSheet() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(ENQUIRY_SHEET);
  if (!sheet) {
    setup();
    sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(ENQUIRY_SHEET);
  }
  return sheet;
}

/** Trim and cap length. */
function clean(value, max) {
  var s = (value === null || value === undefined) ? '' : String(value);
  return s.replace(/\r/g, '').replace(/^\s+|\s+$/g, '').slice(0, max);
}

/** Stop values like "=HYPERLINK(...)" being treated as spreadsheet formulas. */
function safeForSheet(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
