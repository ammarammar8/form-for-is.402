function doPost(e) {
  const keys = ['name', 'phone', 'email', 'birth', 'gender', 'address', 'notes'];
  const p = e.parameter;
  const ok = Boolean(p.name && p.phone);
  if (ok) {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    // علامة ' بتحفظ القيمة كنص (الصفر في الموبايل، ومنع المعادلات)
    sheet.appendRow([new Date()].concat(keys.map(k => p[k] ? "'" + p[k] : '')));
  }
  return ContentService.createTextOutput(JSON.stringify({ ok: ok }))
    .setMimeType(ContentService.MimeType.JSON);
}
