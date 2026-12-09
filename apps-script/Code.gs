/**
 * OTTUNAR — Google Apps Script Web App (one endpoint, three tabs)
 *
 * HOW TO (RE)DEPLOY  — do this again whenever this file changes
 * 1. Open your spreadsheet → menu: Extensions → Apps Script
 * 2. Delete the old code, paste this whole file, Ctrl+S
 * 3. Deploy → Manage deployments → ✏ (edit) → Version: New version
 *      - Execute as: Me
 *      - Who has access: Anyone
 *    (If you have no deployment yet: Deploy → New deployment → Web app)
 * 4. Authorise when asked — this version needs **Google Drive** access
 *    (it stores the uploaded driving licence and writes its link to the sheet).
 * 5. Keep using the SAME /exec URL you already have.
 *
 * Tabs used:  "Booking"  |  "Feedback"  |  "Driver"
 * The Driver tab's "licence" column contains a clickable Google Drive link.
 */

var SPREADSHEET_ID = '11GtOR2ebTptR9SvmLCvDF3AzjiOKgTVvZ3sSMoKx98E';
var DRIVER_SHEET_GID = 625481757;

var TABS = {
  Booking: 'Booking',
  Feedback: 'Feedback',
  Driver: 'Driver'
};

var LICENCE_FOLDER = 'Ottunar Driver Licences';

/**
 * Columns each tab must have. Missing ones are appended automatically
 * (at the end, so existing rows keep their alignment).
 */
var REQUIRED_HEADERS = {
  Booking: [
    'submittedAt', 'date', 'status', 'fullName', 'mobile', 'whatsapp', 'email',
    'pickup', 'drop', 'pickupDate', 'pickupTime', 'tripType', 'subTripType',
    'vehicleType', 'vehicleModel', 'transmission', 'driverRequired',
    'otherDuration', 'returnDate', 'returnTime', 'notes'
  ],
  Feedback: ['submittedAt', 'date', 'name', 'phone', 'message'],
  Driver: [
    'FULL NAME', 'MOBILE NUMBER', 'CITY', 'YEARS OF EXPERIENCE',
    'SERVICES YOU CAN OFFER', 'EMAIL ADDRESS', 'ABOUT YOURSELF',
    'DATE', 'STATUS', 'SUBMITTED AT'
  ]
};

var KEY_ALIASES = {
  mobilenumber: 'mobile',
  emailaddress: 'email',
  yearsofexperience: 'experience',
  servicesyoucanoffer: 'services',
  aboutyourself: 'about'
};

function normalizeKey_(k) {
  var clean = String(k).toLowerCase().replace(/[^a-z0-9]/g, '');
  return KEY_ALIASES[clean] || clean;
}

function formatSheet_(sheet, colCount) {
  var lastRow = sheet.getLastRow();
  if (lastRow < 1 || colCount < 1) return;

  sheet.getRange(1, 1, 1, colCount)
    .setFontWeight('bold')
    .setHorizontalAlignment('center')
    .setVerticalAlignment('middle');

  if (lastRow > 1) {
    sheet.getRange(2, 1, lastRow - 1, colCount)
      .setHorizontalAlignment('center')
      .setVerticalAlignment('middle')
      .setWrap(true);
  }

  for (var c = 1; c <= colCount; c++) {
    sheet.autoResizeColumn(c);
    var width = sheet.getColumnWidth(c);
    if (width > 260) {
      sheet.setColumnWidth(c, 260);
    } else if (width < 120) {
      sheet.setColumnWidth(c, 120);
    }
  }
}

/**
 * Optional: run once from Apps Script editor to format existing Driver rows immediately.
 */
function formatDriverSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss || (SPREADSHEET_ID && ss.getId() !== SPREADSHEET_ID)) {
    ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  }
  var sheet = findSheet_(ss, TABS.Driver, 'Driver');
  formatSheet_(sheet, sheet.getLastColumn());
}

function findSheet_(ss, tabName, key) {
  var exact = ss.getSheetByName(tabName);
  if (exact) return exact;

  var cleanTarget = String(tabName).trim().toLowerCase();
  var sheets = ss.getSheets();
  for (var i = 0; i < sheets.length; i++) {
    if (sheets[i].getName().trim().toLowerCase() === cleanTarget) {
      return sheets[i];
    }
  }

  if (key === 'Driver' && DRIVER_SHEET_GID) {
    for (var j = 0; j < sheets.length; j++) {
      if (sheets[j].getSheetId() === DRIVER_SHEET_GID) {
        return sheets[j];
      }
    }
  }

  return ss.insertSheet(tabName);
}

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);

    // Honeypot check: silently filter automated spam bots
    if (data.hp_field) {
      return json({ ok: true, filtered: true });
    }

    // 1) Upload the driving licence to Drive → replace with a viewable link.
    //    Must happen BEFORE the header row is built, so the base64 never
    //    ends up as a column in your sheet.
    if (data.licenceBase64) {
      data.licence = saveLicence_(
        data.licenceBase64,
        data.licenceName || 'licence',
        data.licenceMime || ''
      );
      delete data.licenceBase64;
      delete data.licenceMime;
    }

    var key = String(data.sheet || '').trim();
    var tabName = TABS[key];

    if (!tabName) {
      return json({ ok: false, error: 'Unknown sheet: ' + key });
    }

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    if (!ss || (SPREADSHEET_ID && ss.getId() !== SPREADSHEET_ID)) {
      ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    }

    var sheet = findSheet_(ss, tabName, key);

    var incomingKeys = Object.keys(data).filter(function (k) {
      return k !== 'sheet' && k !== 'hp_field';
    });

    // First row of a new tab becomes the header.
    if (sheet.getLastRow() === 0) {
      var initialHeaders = (REQUIRED_HEADERS[tabName] && REQUIRED_HEADERS[tabName].length)
        ? REQUIRED_HEADERS[tabName]
        : incomingKeys;
      sheet.appendRow(initialHeaders.map(String));
    }

    var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];

    // Ensure all required and incoming keys exist in headers.
    // Any missing column is appended at the end without altering existing columns.
    var expected = (REQUIRED_HEADERS[tabName] || []).concat(incomingKeys);
    var missing = [];

    expected.forEach(function (k) {
      var cleanK = normalizeKey_(k);
      var exists = headers.some(function (h) {
        return normalizeKey_(h) === cleanK;
      });
      if (!exists && missing.indexOf(k) === -1) {
        missing.push(k);
      }
    });

    if (missing.length) {
      sheet
        .getRange(1, sheet.getLastColumn() + 1, 1, missing.length)
        .setValues([missing]);
      headers = headers.concat(missing);
    }

    // Smart lookup: matches exact key or case/format-insensitive key
    function getVal(key) {
      var cleanKey = normalizeKey_(key);
      if (!cleanKey || cleanKey === 'sheet' || cleanKey === 'hpfield') return '';
      if (data[key] !== undefined && data[key] !== null) return data[key];
      for (var d in data) {
        if (normalizeKey_(d) === cleanKey) {
          return data[d];
        }
      }
      return '';
    }

    var values = headers.map(function (h) {
      return toCell(getVal(h));
    });

    sheet.appendRow(values);
    formatSheet_(sheet, headers.length);
    SpreadsheetApp.flush();

    return json({ ok: true, tab: tabName, licence: data.licence || '' });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

function doGet() {
  return json({ ok: true, version: 2, message: 'Ottunar sheets endpoint is running (v2: Drive uploads).' });
}

/**
 * RUN THIS ONCE from the editor (select it ▷ Run) to grant Google Drive access.
 * Without it, uploaded licences cannot be saved and the Driver row will fail.
 */
function authorizeDrive() {
  DriveApp.getFoldersByName(LICENCE_FOLDER);
}

var ALLOWED_LICENCE_MIMES = [
  'image/jpeg', 'image/png', 'image/webp', 'image/jpg', 'application/pdf'
];
var MAX_LICENCE_BYTES = 5 * 1024 * 1024;

/** Saves the uploaded file to Google Drive and returns its link. */
function saveLicence_(base64, name, mime) {
  var cleanMime = String(mime || '').toLowerCase().trim();
  if (ALLOWED_LICENCE_MIMES.indexOf(cleanMime) === -1) {
    throw new Error('Unsupported or disallowed file type: ' + cleanMime);
  }

  var bytes = Utilities.base64Decode(base64);
  if (bytes.length > MAX_LICENCE_BYTES) {
    throw new Error('Licence file exceeds the 5 MB size limit');
  }

  var folder = getFolder_(LICENCE_FOLDER);
  var blob = Utilities.newBlob(bytes, cleanMime, safeName_(name));
  var file = folder.createFile(blob);
  return file.getUrl();
}

function getFolder_(name) {
  var folders = DriveApp.getFoldersByName(name);
  return folders.hasNext() ? folders.next() : DriveApp.createFolder(name);
}

function safeName_(name) {
  var clean = String(name).replace(/[\\/:*?"<>|]/g, '_').trim();
  return clean || 'licence';
}

function toCell(value) {
  if (value === undefined || value === null) return '';
  if (Array.isArray(value)) value = value.join(', ');
  if (typeof value === 'object') value = JSON.stringify(value);

  var str = String(value);
  // Protect against Spreadsheet Formula Injection (=, +, -, @)
  if (/^[=\+\-@]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function json(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
