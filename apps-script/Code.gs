// Receives one submitted column (JSON) from the Adressbuch app and stores it as a file in a Google Drive folder.
// Only needed later, for automatic upload (see README). Put your folder ID and the ?ra= codes below.
const FOLDER_ID = 'PUT-THE-DRIVE-FOLDER-ID-HERE';
const CODES = ['koautor1', 'koautor2'];

function doPost(e) {
  try {
    const text = e.postData.contents;
    const data = JSON.parse(text);
    if (CODES.indexOf(data.ra_id) < 0) return reply({ok: false, error: 'unknown code'});
    const stamp = Utilities.formatDate(new Date(), 'Europe/Berlin', 'yyyyMMdd-HHmmss');
    const name = data.ra_id + '_' + data.task.task_id + '_' + stamp + '.json';
    DriveApp.getFolderById(FOLDER_ID).createFile(name, text, 'application/json');
    return reply({ok: true, file: name});
  } catch (err) {
    return reply({ok: false, error: String(err)});
  }
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
