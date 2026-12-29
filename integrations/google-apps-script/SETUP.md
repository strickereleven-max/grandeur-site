# Enquiries to Google Sheets and email — setup

The website form sends each enquiry to a small Google Apps Script. The script adds it to a Google Sheet
and emails you. Free; takes about 10 minutes once.

## 1. Create the Sheet
1. Go to sheets.google.com (signed in to the Google account that should own the enquiries) and create a blank sheet.
2. Name it **Grandeur enquiries**.

## 2. Add the script
1. In the Sheet: **Extensions → Apps Script**.
2. Delete everything in the editor, paste the whole of `Code.gs` from this folder, and click **Save** (disk icon).
3. In the toolbar, choose the function **setup** and click **Run**.
4. Google asks for permission: **Review permissions** → choose your account → **Advanced** → **Go to (project name)** → **Allow**.
   It needs to edit this Sheet and send email as you. Nothing else.
5. Back in the Sheet you now have two tabs: **Enquiries** and **Settings**. Settings B2 holds the email address that receives enquiries.

## 3. Publish it as a web app
1. In the Apps Script editor: **Deploy → New deployment**.
2. Click the gear next to "Select type" → **Web app**.
3. Description: `Grandeur website form`. **Execute as: Me**. **Who has access: Anyone**.
4. **Deploy**, then copy the **Web app URL** (it ends in `/exec`).
5. Open that URL in a browser. You should see `{"ok":true,"message":"Grandeur enquiry receiver is running."}`.

## 4. Connect the website
Paste the URL into `formEndpoint` in `content/site.js`:

```js
formEndpoint: 'https://script.google.com/macros/s/XXXXXXXX/exec',
```

Upload the website again, then send yourself a test enquiry from the live site.

## Everyday use
- **Change who gets emails:** edit **Settings → B2** in the Sheet. Several addresses: separate with commas.
- **Track enquiries:** the last column, **Status**, starts as "New". Change it to Called, Quoted, Booked, etc.
- **Edit the script later:** after changing `Code.gs`, use **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**.
  This keeps the same URL, so the website needs no change.
- **Move to another Google account:** make a copy of the Sheet in that account (the script copies with it),
  repeat steps 2.3–3, and put the new URL in `content/site.js`.

## Limits
- A personal Gmail account can send about 100 script emails a day — far more than enquiries you will get.
- Enquiries are always saved to the Sheet, even if an email fails.
- Spam: a hidden honeypot field silently drops most bots, and exact repeats within two minutes are ignored.
