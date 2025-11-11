# Google Apps Script Setup for Free Trial Form

This document provides step-by-step instructions to set up the Google Apps Script that will:
1. Receive form submissions from your website
2. Save data to Google Sheets
3. Send email notifications to rania.t@d10.sa

---

## Step 1: Create a New Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Click **"+ Blank"** to create a new spreadsheet
3. Name it: **"Sondos AI - Free Trial Requests"**
4. In the first row, add these headers:
   - Column A: **Timestamp**
   - Column B: **Name**
   - Column C: **Phone**

---

## Step 2: Get Your Google Sheet ID

1. Look at the URL of your Google Sheet
2. It will look like: `https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID_HERE/edit`
3. Copy the **YOUR_SHEET_ID_HERE** part (it's a long string between `/d/` and `/edit`)
4. Save this ID - you'll need it in the next step

---

## Step 3: Open Apps Script Editor

1. In your Google Sheet, click **Extensions** → **Apps Script**
2. Delete any existing code in the editor
3. Copy and paste the following code:

```javascript
// Replace this with your actual Google Sheet ID
const SHEET_ID = 'YOUR_SHEET_ID_HERE';
const SHEET_NAME = 'Sheet1';
const EMAIL_RECIPIENT = 'rania.t@d10.sa';

function doPost(e) {
  try {
    // Parse incoming JSON data
    const data = JSON.parse(e.postData.contents);
    
    // Open the spreadsheet
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
    
    // Get current timestamp
    const timestamp = new Date();
    
    // Append row to sheet
    sheet.appendRow([
      timestamp,
      data.name || '',
      data.phone || ''
    ]);
    
    // Send email notification
    MailApp.sendEmail({
      to: EMAIL_RECIPIENT,
      subject: 'New Free Trial Request',
      body: `A new free trial request has been submitted.

Name: ${data.name || 'N/A'}
Phone: ${data.phone || 'N/A'}
Timestamp: ${timestamp}

---
This is an automated message from Sondos AI website.`
    });
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({ 
        status: 'success',
        message: 'Data saved and email sent'
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Log error for debugging
    Logger.log('Error: ' + error.toString());
    
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({ 
        status: 'error',
        message: error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Test function (optional - for testing only)
function testDoPost() {
  const testData = {
    postData: {
      contents: JSON.stringify({
        name: 'Test User',
        phone: '+966501234567',
        timestamp: new Date().toISOString()
      })
    }
  };
  
  const result = doPost(testData);
  Logger.log(result.getContent());
}
```

4. **IMPORTANT**: Replace `'YOUR_SHEET_ID_HERE'` with the actual Sheet ID you copied in Step 2

---

## Step 4: Deploy as Web App

1. In the Apps Script editor, click **Deploy** → **New deployment**
2. Click the gear icon ⚙️ next to "Select type"
3. Choose **"Web app"**
4. Configure the deployment:
   - **Description**: "Free Trial Form Handler"
   - **Execute as**: **Me** (your@gmail.com)
   - **Who has access**: **Anyone**
5. Click **Deploy**
6. You may be asked to authorize the script:
   - Click **Review permissions**
   - Choose your Google account
   - Click **Advanced** → **Go to [project name] (unsafe)**
   - Click **Allow**
7. **Copy the Web App URL** - it will look like:
   ```
   https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
   ```
8. **SAVE THIS URL** - you'll need it in the next step

---

## Step 5: Update Your Website Code

1. Open your Replit project
2. Navigate to: `client/src/pages/FreeTrial.tsx`
3. Find line 16 that says:
   ```typescript
   const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE'
   ```
4. Replace `'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE'` with the Web App URL you copied in Step 4
5. Example:
   ```typescript
   const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbx.../exec'
   ```
6. Save the file

---

## Step 6: Test the Integration

1. Restart your Replit server
2. Visit your website: `https://[your-replit-domain]/free-trial`
3. Fill out the form with test data
4. Click **Submit Request**
5. Check:
   - ✅ Form shows success message
   - ✅ Data appears in your Google Sheet
   - ✅ Email arrives at rania.t@d10.sa

---

## Troubleshooting

### If the form doesn't submit:
1. Check browser console for errors (Press F12)
2. Make sure the Google Apps Script URL is correct
3. Verify the script is deployed with "Anyone" access

### If data doesn't appear in Google Sheet:
1. Check the Sheet ID in your Apps Script code
2. Make sure the sheet name is "Sheet1" (or update SHEET_NAME variable)
3. Check Apps Script logs: Apps Script editor → **Executions** tab

### If email doesn't send:
1. Verify EMAIL_RECIPIENT is correct: `rania.t@d10.sa`
2. Check spam folder
3. Make sure you authorized the script to send emails

### To view error logs:
1. Go to Apps Script editor
2. Click **Executions** in left sidebar
3. Click on any failed execution to see error details

---

## Email Quota Limits

- **Free Gmail Account**: 100 emails per day
- **Google Workspace Account**: 1,500 emails per day

If you expect more than 100 submissions per day, consider using a Google Workspace account.

---

## Security Notes

- The Web App runs with YOUR permissions
- Data is stored in YOUR Google Sheet
- Emails are sent from YOUR Gmail account
- Only you can see the data in the Google Sheet (unless you share it)

---

## Need Help?

If you encounter any issues:
1. Check the Apps Script execution logs
2. Verify all URLs and IDs are correct
3. Make sure the script has proper permissions
4. Test with the `testDoPost()` function in Apps Script

---

**Done!** Your Free Trial form is now fully integrated with Google Sheets and email notifications.
