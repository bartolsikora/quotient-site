# quo/tient website

Next.js App Router site for engineering admissions guides, ESAT practice, interview questions and tutoring. See [ARCHITECTURE.md](./ARCHITECTURE.md) and [DECISIONS.md](./DECISIONS.md).

## Running locally

```bash
npm install
cp .env.example .env.local   # then set GOOGLE_SHEETS_WEBHOOK_URL
npm run dev
```

Checks: `npm run build`, `npx tsc --noEmit`, `npm run lint`.

## Writing guides

Each guide is an MDX file in `content/guides/`, with frontmatter:

```mdx
---
title: Guide title
summary: One sentence shown on the guides list.
order: 1
---

## A heading

Text, lists, and maths with `<Math tex="\frac{a}{b}" />`.
```

The file name becomes the URL: `content/guides/oxford-application.mdx` is served at `/guides/oxford-application`. Use lowercase letters, digits and hyphens only. Mark any unfinished guide clearly as a draft in its summary, or leave it out of the folder until it is ready.

## Tutoring inquiries: Google Sheet setup

The tutoring form posts to a Google Apps Script web app, which appends each inquiry as a row in a Google Sheet. No paid email service is needed.

ESAT results sign-ups post to the same URL with `source: "esat-results"` (fields: `email`, `paper`, `submittedAt`). Update the script to write those to a separate tab, so they stay apart from tutoring leads.

1. Create a Google Sheet. Name it, for example, "quo/tient tutoring inquiries".
2. In the sheet, choose **Extensions → Apps Script**.
3. Delete the default code and paste in the script below.
4. Optional: set `NOTIFY_EMAIL` to your address to get an email for each inquiry. Leave it as `""` to turn email off.
5. Click **Deploy → New deployment**. Choose type **Web app**, set **Execute as: Me** and **Who has access: Anyone**, then click **Deploy**.
6. Authorise the script when Google asks. It needs access to this sheet and, if email is on, to send mail as you.
7. Copy the **Web app URL**. Put it in `.env.local` (locally) and in the Vercel project's environment variables as `GOOGLE_SHEETS_WEBHOOK_URL`, then redeploy.

Apps Script web apps can only be redeployed as a new version. After you change the script, use **Deploy → Manage deployments → Edit → New version** so the URL stays the same.

### Apps Script code

```javascript
// Receives tutoring inquiries from the quo/tient website and appends them to this sheet.
const SHEET_NAME = 'Inquiries';
// Set to your email address to receive a notification per inquiry, or leave "" to turn email off.
const NOTIFY_EMAIL = '';

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Received', 'Name', 'Email', 'Target university and course', 'Area of help', 'Status']);
    sheet.setFrozenRows(1);
  }

  sheet.appendRow([
    new Date(data.submittedAt || new Date()),
    data.name || '',
    data.email || '',
    data.target || '',
    data.area || '',
    'New',
  ]);

  if (NOTIFY_EMAIL) {
    MailApp.sendEmail(
      NOTIFY_EMAIL,
      'New tutoring inquiry: ' + (data.name || 'unnamed'),
      'Name: ' + data.name + '\n' +
      'Email: ' + data.email + '\n' +
      'Target: ' + data.target + '\n' +
      'Area: ' + data.area + '\n\n' +
      'Reply to ' + data.email + ' to arrange a time.'
    );
  }

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

// Lets you open the URL in a browser to confirm the deployment is live.
function doGet() {
  return ContentService.createTextOutput('quo/tient inquiry endpoint is live.');
}
```

## Deploying

Vercel, connected to this GitHub repository. Set `GOOGLE_SHEETS_WEBHOOK_URL` in the Vercel project settings for Production and Preview.
