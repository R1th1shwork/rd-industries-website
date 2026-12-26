/* RD Industries newsletter signups -> Google Sheet
   1. Open the Google Sheet you want the names in.
   2. Extensions > Apps Script. Delete what is there, paste all of this, save.
   3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
   4. Copy the web app address into config.js on the website.

   Optional GitHub copy: keeps subscribers.csv in a PRIVATE repo, updated on every signup.
   Project Settings > Script Properties, add:
     GH_REPO   owner/name of a private repo, for example R1th1shwork/rd-industries-newsletter
     GH_TOKEN  a fine-grained token for that one repo, Contents: Read and write
   It refuses to write if the repo is public, so nobody's email can leak. */
function doPost(e) {
  var p = (e && e.parameter) || {};
  if (p.website) return out({ ok: true });               // bots fill the hidden box
  var name = clean(p.name, 80), email = clean(p.email, 160).toLowerCase();
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return out({ ok: false });
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName("Subscribers") || ss.insertSheet("Subscribers");
    if (sh.getLastRow() === 0) sh.appendRow(["Name", "Email", "Joined"]);
    var n = sh.getLastRow() - 1;
    var have = n > 0 ? sh.getRange(2, 2, n, 1).getValues().map(function (r) { return String(r[0]).toLowerCase(); }) : [];
    if (have.indexOf(email) < 0) {
      sh.appendRow([safe(name), safe(email), new Date()]);
      try { toGitHub(sh); } catch (err) { console.error("GitHub copy failed: " + err); }  // the sheet still has it
    }
  } finally { lock.releaseLock(); }
  return out({ ok: true });
}
function toGitHub(sh) {
  var P = PropertiesService.getScriptProperties(), repo = P.getProperty("GH_REPO"), token = P.getProperty("GH_TOKEN");
  if (!repo || !token) return;
  var base = "https://api.github.com/repos/" + repo;
  var call = function (url, opt) {
    opt = opt || {};
    opt.headers = { Authorization: "Bearer " + token, Accept: "application/vnd.github+json" };
    opt.muteHttpExceptions = true;
    var r = UrlFetchApp.fetch(url, opt);
    return { code: r.getResponseCode(), body: JSON.parse(r.getContentText() || "{}") };
  };
  var info = call(base);
  if (info.code !== 200 || info.body.private !== true) throw new Error("repo is missing or not private");
  var csv = sh.getDataRange().getValues().map(function (row) {
    return row.map(function (v) {
      v = v instanceof Date ? v.toISOString() : safe(String(v));
      return '"' + v.replace(/"/g, '""') + '"';
    }).join(",");
  }).join("\n") + "\n";
  var file = base + "/contents/subscribers.csv", old = call(file);
  var body = { message: "Update subscribers", content: Utilities.base64Encode(csv, Utilities.Charset.UTF_8) };
  if (old.code === 200) body.sha = old.body.sha;
  var put = call(file, { method: "put", contentType: "application/json", payload: JSON.stringify(body) });
  if (put.code >= 300) throw new Error("GitHub answered " + put.code);
}
function clean(v, max) { return String(v || "").replace(/[\r\n\t]+/g, " ").trim().slice(0, max); }
function safe(v) { return /^[=+\-@]/.test(v) ? "'" + v : v; }  // stops a name running as a formula
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
