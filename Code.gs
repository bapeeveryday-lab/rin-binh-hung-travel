// Script Properties cần có: CRM_SECRET, NOTIFY_EMAIL. Gắn script vào Google Sheet của CRM.
function doPost(e) {
  const props = PropertiesService.getScriptProperties();
  const lock = LockService.getScriptLock();
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.secret !== props.getProperty('CRM_SECRET')) return out({ error: 'unauthorized' });
    lock.waitLock(10000);
    const sh = sheet('WebBooking', ['Mã', 'Thời điểm', 'Trạng thái', 'Họ tên', 'SĐT', 'Tour', 'Ngày đi', 'Người lớn', 'Trẻ em', 'Em bé', 'Tổng', 'Điểm đón', 'Ghi chú', 'RequestId', 'Khoá trùng']);
    const key = [d.phone, d.tour, d.date, d.adults, d.children, d.infants].join('|');
    const old = sh.getDataRange().getValues().slice(1).find(function (r) {
      return r[13] === d.requestId || (r[14] === key && r[2] !== 'Đã huỷ');
    });
    if (old) return out({ code: old[0] });
    const hourAgo = Date.now() - 3600000;
    const recent = sh.getDataRange().getValues().slice(1).filter(function (r) { return String(r[4]) === d.phone && r[1] > hourAgo; });
    if (recent.length >= 3) return out({ error: 'rate_limit' });
    const code = 'RIN-' + Utilities.getUuid().slice(0, 8).toUpperCase();
    const safe = function (v) { return typeof v === 'string' && /^[=+\-@0]/.test(v) ? "'" + v : v; };
    sh.appendRow([code, new Date(), 'Mới gửi yêu cầu', d.name, d.phone, d.tour, d.date, d.adults, d.children, d.infants, d.total, d.pickup, d.note, d.requestId, key].map(safe));
    // Cột ngày giữ dạng chữ để so trùng chính xác
    try {
      MailApp.sendEmail(props.getProperty('NOTIFY_EMAIL'), 'Yêu cầu đặt tour ' + code, d.name + ' - ' + d.phone + '\n' + d.tour + ' - ' + d.date + ' - ' + d.total + ' khách');
    } catch (mailError) { log(mailError); }
    return out({ code: code });
  } catch (err) {
    log(err);
    return out({ error: 'server' });
  } finally {
    lock.releaseLock();
  }
}
function sheet(name, header) {
  const ss = SpreadsheetApp.getActive();
  let s = ss.getSheetByName(name);
  if (!s) { s = ss.insertSheet(name); s.appendRow(header); }
  return s;
}
function log(err) { sheet('WebErrors', ['Thời điểm', 'Lỗi']).appendRow([new Date(), String(err)]); }
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
