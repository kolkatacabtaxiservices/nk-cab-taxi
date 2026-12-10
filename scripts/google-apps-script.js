/**
 * Google Apps Script — NK Cab & Taxi Booking Sheet
 * VERSION 3.0 — Quote request workflow
 *
 * SETUP INSTRUCTIONS:
 * 1. Go to https://sheets.google.com → Create new sheet → Name it "NK Cab Bookings"
 * 2. Go to Extensions → Apps Script
 * 3. Delete all existing code in Code.gs
 * 4. Paste this entire file
 * 5. Save (Ctrl+S)
 * 6. Click "Deploy" → "New deployment"
 * 7. Type: Web app
 * 8. Execute as: Me
 * 9. Who has access: Anyone
 * 10. Click Deploy → Authorize → Copy the Web App URL
 * 11. Add to Cloudflare: wrangler secret put GOOGLE_SCRIPT_URL
 * 12. Add the admin token: Project Settings → Script Properties →
 *    ADMIN_API_TOKEN = <a long random string>
 * 13. Add to Cloudflare: wrangler secret put ADMIN_API_TOKEN (same value)
 *
 * COLUMN ORDER IN SHEET:
 * A: Timestamp          | B: Booking ID        | C: Status
 * D: Name               | E: Mobile No         | F: Pickup
 * G: Drop               | H: Travel Date       | I: Pickup Time
 * J: Trip Type          | K: Preferred Vehicle | L: Passengers
 * M: Special Requirements | N: Quotation       | O: Admin Notes
 * P: Source
 */

var NOTIFICATION_EMAIL = "nkcabtaxi@gmail.com";
var SHEET_NAME = "Bookings";

var HEADERS = [
  'Timestamp', 'Booking ID', 'Status', 'Name', 'Mobile No',
  'Pickup', 'Drop', 'Travel Date', 'Pickup Time', 'Trip Type',
  'Preferred Vehicle', 'Passengers', 'Special Requirements',
  'Quotation', 'Admin Notes', 'Source'
];

var STATUSES = [
  'New Request', 'Contacted', 'Quotation Sent',
  'Negotiation', 'Confirmed', 'Cancelled', 'Completed'
];

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    var headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#1A237E');
    headerRange.setFontColor('#FFFFFF');
    sheet.setFrozenRows(1);
    sheet.autoResizeColumns(1, HEADERS.length);
  }
  return sheet;
}

function findRowByBookingId_(sheet, bookingId) {
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return -1;
  var ids = sheet.getRange(2, 2, lastRow - 1, 1).getValues();
  for (var i = 0; i < ids.length; i++) {
    if (String(ids[i][0]) === String(bookingId)) {
      return i + 2;
    }
  }
  return -1;
}

function readAllBookings_() {
  var sheet = getSheet_();
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return [];

  var values = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
  return values.map(function (row) {
    var item = {};
    for (var i = 0; i < HEADERS.length; i++) {
      item[HEADERS[i]] = row[i];
    }
    return item;
  });
}

function adminToken_() {
  return PropertiesService.getScriptProperties().getProperty('ADMIN_API_TOKEN') || '';
}

// ============================================================
// 1. WEBSITE API — POST from /api/booking
// ============================================================
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var action = data.action || 'create';

    if (action === 'update') {
      var expectedToken = adminToken_();
      if (!expectedToken || data.token !== expectedToken) {
        return jsonOut({ success: false, error: 'Unauthorized' });
      }
      return handleUpdate_(data);
    }
    if (action === 'create' || action === 'booking') {
      return handleCreate_(data);
    }

    return jsonOut({ success: false, error: 'Unknown action: ' + action });
  } catch (error) {
    Logger.log("doPost error: " + error.toString());
    return jsonOut({ success: false, error: error.toString() });
  }
}

function handleCreate_(data) {
  var sheet = getSheet_();

  var bookingId = data.bookingId || '';
  var name = data.name || '';
  var phone = data.phone || '';
  var pickup = data.pickup || data.pickupCity || data.from || '';
  var drop = data.drop || data.dropCity || data.to || 'N/A';
  var travelDate = data.date || data.travelDate || '';
  var pickupTime = data.time || '';
  var tripType = data.tripType || 'One Way';
  var vehicle = data.vehicle || 'Any Available Vehicle';
  var passengers = data.passengers || '1';
  var requirements = data.requirements || '';
  var source = data.source || 'website';
  var timestamp = new Date();

  sheet.appendRow([
    timestamp, bookingId, 'New Request', name, phone,
    pickup, drop, travelDate, pickupTime, tripType,
    vehicle, passengers, requirements, '', '', source
  ]);

  var lastRow = sheet.getLastRow();
  var rowRange = sheet.getRange(lastRow, 1, 1, HEADERS.length);
  rowRange.setBackground(lastRow % 2 === 0 ? '#E8EAF6' : '#FFFFFF');

  try {
    var subject = "New Quote Request - " + bookingId + " | " + pickup + " to " + drop;
    var body = [
      "New booking request from WEBSITE - NK Cab & Taxi",
      "",
      "Booking ID: " + bookingId,
      "Name: " + name,
      "Mobile: " + phone,
      "Trip Type: " + tripType,
      "Pickup: " + pickup,
      "Drop: " + drop,
      "Date: " + travelDate,
      "Time: " + pickupTime,
      "Vehicle: " + vehicle,
      "Passengers: " + passengers,
      "Requirements: " + (requirements || '-'),
      "Submitted: " + timestamp,
      "",
      "View all requests: " + SpreadsheetApp.getActiveSpreadsheet().getUrl(),
      "",
      "- NK Cab & Taxi | nkcabtaxi.com | +919883619471"
    ].join("\n");

    MailApp.sendEmail(NOTIFICATION_EMAIL, subject, body);
  } catch (emailErr) {
    Logger.log("Email failed (non-fatal): " + emailErr.toString());
  }

  return jsonOut({
    success: true,
    bookingId: bookingId,
    message: 'Request saved successfully'
  });
}

function handleUpdate_(data) {
  var sheet = getSheet_();
  var bookingId = data.bookingId || '';

  if (!bookingId) {
    return jsonOut({ success: false, error: 'bookingId is required' });
  }

  var row = findRowByBookingId_(sheet, bookingId);
  if (row === -1) {
    return jsonOut({ success: false, error: 'Booking ID not found' });
  }

  var updates = {};

  if (data.status) {
    if (STATUSES.indexOf(data.status) === -1) {
      return jsonOut({ success: false, error: 'Invalid status' });
    }
    updates[3] = data.status;
  }
  if (typeof data.quotation === 'string') {
    updates[14] = data.quotation;
  }
  if (typeof data.notes === 'string') {
    updates[15] = data.notes;
  }

  var keys = Object.keys(updates);
  if (keys.length > 0) {
    var values = sheet.getRange(row, 1, 1, HEADERS.length).getValues()[0];
    for (var i = 0; i < keys.length; i++) {
      values[keys[i]] = updates[keys[i]];
    }
    sheet.getRange(row, 1, 1, HEADERS.length).setValues([values]);
  }

  return jsonOut({
    success: true,
    bookingId: bookingId,
    message: 'Request updated'
  });
}

// ============================================================
// 2. ADMIN API — GET with token
//    ?token=<ADMIN_API_TOKEN>&action=list
// ============================================================
function doGet(e) {
  var params = (e && e.parameter) || {};

  if (params.action === 'list') {
    var expected = adminToken_();
    if (!expected || params.token !== expected) {
      return jsonOut({ success: false, error: 'Unauthorized' });
    }
    try {
      return jsonOut({ success: true, bookings: readAllBookings_() });
    } catch (err) {
      Logger.log("doGet list error: " + err.toString());
      return jsonOut({ success: false, error: err.toString() });
    }
  }

  return jsonOut({
    status: 'ok',
    message: 'NK Cab & Taxi Booking API running',
    timestamp: new Date().toISOString()
  });
}

// ============================================================
// 3. GOOGLE FORM TRIGGER (optional)
// ============================================================
function onFormSubmit(e) {
  try {
    var sheet = e.range.getSheet();
    var row = e.range.getRow();
    var values = sheet.getRange(row, 1, 1, HEADERS.length).getValues()[0];

    var subject = "New Cab Booking (Form) - NK Cab & Taxi";
    var body = [
      "New booking from GOOGLE FORM",
      "",
      "Booking ID: " + values[1],
      "Status: " + values[2],
      "Name: " + values[3],
      "Mobile: " + values[4],
      "Pickup: " + values[5],
      "Drop: " + values[6],
      "Date: " + values[7],
      "Time: " + values[8],
      "Trip Type: " + values[9],
      "Vehicle: " + values[10],
      "Passengers: " + values[11],
      "Requirements: " + values[12]
    ].join("\n");

    MailApp.sendEmail(NOTIFICATION_EMAIL, subject, body);
  } catch (err) {
    Logger.log("onFormSubmit error: " + err.toString());
  }
}