/**
 * RD Industries newsletter signups -> this Google Sheet.
 * Runs inside the sheet and can only touch this one sheet.
 * Deploy > New deployment > Web app. Execute as: Me. Access: Anyone.
 * The web app address goes in config.js on the website.
 * @OnlyCurrentDoc
 */
function doPost(e) {
  var p = (e && e.parameter) || {};
  if (p.website) return out({ ok: true });
  var name = clean(p.name, 80), email = clean(p.email, 160).toLowerCase();
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return out({ ok: false });
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName("Subscribers") || ss.insertSheet("Subscribers", 0);
    if (sh.getLastRow() === 0) sh.appendRow(["Name", "Email", "Joined"]);
    var n = sh.getLastRow() - 1;
    var have = n > 0 ? sh.getRange(2, 2, n, 1).getValues().map(function (r) { return String(r[0]).toLowerCase(); }) : [];
    if (have.indexOf(email) < 0) sh.appendRow([safe(name), safe(email), new Date()]);
  } finally { lock.releaseLock(); }
  return out({ ok: true });
}
function clean(v, max) { return String(v || "").replace(/[\r\n\t]+/g, " ").trim().slice(0, max); }
function safe(v) { return /^[=+\-@]/.test(v) ? "'" + v : v; }
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
