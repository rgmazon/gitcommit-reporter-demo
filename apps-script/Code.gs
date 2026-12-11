/**
 * GitCommit Reporter: read-only JSON endpoint for the commit report spreadsheet.
 *
 * Bind this script to the spreadsheet (Extensions → Apps Script) and deploy it as a Web App.
 * It only handles GET and only reads values; there is no doPost, so the web app cannot change the sheet.
 */

// Name of the tab Zapier writes to. If it doesn't exist, the first tab is used.
const SHEET_NAME = 'Sheet1';

function doGet() {
  try {
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = spreadsheet.getSheetByName(SHEET_NAME) || spreadsheet.getSheets()[0];
    const [headers = [], ...rows] = sheet.getDataRange().getValues();

    const records = rows
      .filter((row) => row.some((cell) => cell !== ''))
      .map((row) =>
        Object.fromEntries(
          headers.map((header, i) => {
            const cell = row[i];
            return [String(header).trim(), cell instanceof Date ? cell.toISOString() : cell];
          }),
        ),
      );

    return json({ records, updatedAt: new Date().toISOString() });
  } catch (err) {
    return json({ error: String(err) });
  }
}

function json(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
