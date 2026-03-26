# Google Sheets Apps Script Webhook

Paste this into a new Google Apps Script project and deploy it as a Web App:

```javascript
const SPREADSHEET_ID = "YOUR_SPREADSHEET_ID";
const SHEET_NAME = "Leads";

function doPost(e) {
  try {
    var rawBody = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    var payload = JSON.parse(rawBody);
    var scriptSecret = PropertiesService.getScriptProperties().getProperty("WEBHOOK_SECRET");

    if (scriptSecret && payload.secret !== scriptSecret) {
      return jsonResponse({ ok: false, error: "Unauthorized" });
    }

    var lead = payload.lead || {};
    var sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);

    if (!sheet) {
      return jsonResponse({ ok: false, error: "Sheet not found" });
    }

    sheet.appendRow([
      lead.lead_id || "",
      lead.created_at || "",
      lead.name || "",
      lead.phone || "",
      lead.email || "",
      lead.enquiry_type || "",
      lead.message || "",
      lead.utm_source || "",
      lead.utm_medium || "",
      lead.utm_campaign || "",
      lead.utm_content || "",
      lead.utm_term || "",
      lead.click_id || "",
      lead.landing_page_url || "",
      lead.referrer || "",
      lead.user_agent || "",
      true
    ]);

    return jsonResponse({ ok: true });
  } catch (error) {
    var errorMessage = error && error.message ? error.message : "Unexpected error";
    return jsonResponse({
      ok: false,
      error: errorMessage
    });
  }
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
```
