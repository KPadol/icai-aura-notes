/**
 * ICAI AURA Study Guide — Module 05 (5.4) Google Apps Script Starter
 *
 * Expected Google Sheet columns (Row 1 = Headers):
 *   Col A: Client Name
 *   Col B: Email
 *   Col C: Period (e.g., "Jan 2026")
 *   Col D: Agreed Date (e.g., "10 Feb 2026")
 *   Col E: Status (script writes "SENT - <timestamp>" after real send)
 *
 * Safety controls:
 *   1. Keep PREVIEW_ONLY = true first and inspect Execution Log.
 *   2. Skips blank/invalid emails, duplicate emails in the same batch,
 *      and rows already marked as SENT.
 *   3. Checks remaining daily quota before sending.
 */

const PREVIEW_ONLY = true;

function sendGstr1Reminders() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = sheet.getDataRange().getValues();
  if (data.length <= 1) {
    Logger.log('No data rows found.');
    return;
  }

  const remainingQuota = MailApp.getRemainingDailyQuota();
  Logger.log('Mode: %s | Remaining MailApp daily quota: %s',
    PREVIEW_ONLY ? 'DRY-RUN PREVIEW' : 'LIVE SEND', remainingQuota);

  const seenEmails = new Set();
  let queuedCount = 0;

  for (let i = 1; i < data.length; i++) {
    const rowNumber = i + 1;
    const name = String(data[i][0] || '').trim();
    const email = String(data[i][1] || '').trim().toLowerCase();
    const period = String(data[i][2] || '[period]').trim();
    const agreedDate = String(data[i][3] || '[agreed date]').trim();
    const status = String(data[i][4] || '').trim();

    if (status.startsWith('SENT')) {
      Logger.log('Row %s skipped: already processed (%s).', rowNumber, status);
      continue;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      Logger.log('Row %s skipped: blank or invalid email ("%s").', rowNumber, email);
      continue;
    }
    if (seenEmails.has(email)) {
      Logger.log('Row %s skipped: duplicate recipient in sheet (%s).', rowNumber, email);
      continue;
    }
    seenEmails.add(email);

    const subject = `Sales register request for GSTR-1 (${period})`;
    const body =
      `Dear ${name || 'Client'},\n\n` +
      `Please send the sales register for ${period} by ${agreedDate} so we can prepare the GSTR-1 filing.\n\n` +
      `Thank you.`;

    if (PREVIEW_ONLY) {
      Logger.log('[PREVIEW] Row %s -> To: %s | Subject: %s', rowNumber, email, subject);
      queuedCount++;
    } else {
      if (queuedCount >= remainingQuota) {
        Logger.log('Stopped at row %s: daily email quota reached.', rowNumber);
        break;
      }
      MailApp.sendEmail(email, subject, body);
      sheet.getRange(rowNumber, 5).setValue(`SENT - ${new Date().toISOString()}`);
      queuedCount++;
    }
  }

  Logger.log('Completed. %s messages %s.', queuedCount, PREVIEW_ONLY ? 'previewed' : 'sent');
}
