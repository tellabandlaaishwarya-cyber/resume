import { ContactResponse } from '../types';

const STORAGE_KEY = 'portfolio_contact_responses';
const GOOGLE_SHEETS_URL_KEY = 'portfolio_google_sheets_url';
const ADMIN_AUTH_KEY = 'portfolio_admin_authenticated';

// Initial sample responses to showcase the dashboard immediately
const INITIAL_SAMPLE_RESPONSES: ContactResponse[] = [
  {
    id: 'resp-1',
    name: 'Suresh Kumar',
    email: 'suresh.kumar@techcorp.in',
    phone: '+91 98450 12345',
    subject: 'Internship Opportunity - AI & Frontend Team',
    message: 'Hello Aishwarya, we reviewed your impressive CodeChef track record (1000+ problems) and your Netflix clone project. We would love to discuss a 6-month Software Engineering Internship role at our Bangalore tech hub.',
    timestamp: Date.now() - 3600 * 1000 * 4, // 4 hours ago
    dateString: new Date(Date.now() - 3600 * 1000 * 4).toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }),
    read: false,
    syncedToGoogleSheets: true
  },
  {
    id: 'resp-2',
    name: 'Priya Sharma',
    email: 'priya.sharma@innovatelabs.io',
    phone: '+91 91234 56789',
    subject: 'Collaboration on Open Source AI Project',
    message: 'Hi Tellabandla! Great to see your work in Artificial Intelligence & Data Science at Ashoka College. I am leading an open-source project in NLP and would love to collaborate with you.',
    timestamp: Date.now() - 3600 * 1000 * 28, // 1 day ago
    dateString: new Date(Date.now() - 3600 * 1000 * 28).toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }),
    read: true,
    syncedToGoogleSheets: true
  }
];

export function getStoredResponses(): ContactResponse[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // Seed default sample responses
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_SAMPLE_RESPONSES));
      return INITIAL_SAMPLE_RESPONSES;
    }
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading responses from localStorage:', err);
    return INITIAL_SAMPLE_RESPONSES;
  }
}

export function saveNewResponse(
  name: string,
  email: string,
  subject: string,
  message: string,
  phone?: string
): ContactResponse {
  const current = getStoredResponses();
  const timestamp = Date.now();
  const dateString = new Date(timestamp).toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  const newResponse: ContactResponse = {
    id: 'resp-' + timestamp + '-' + Math.random().toString(36).substring(2, 7),
    name: name.trim(),
    email: email.trim(),
    phone: phone ? phone.trim() : undefined,
    subject: subject.trim(),
    message: message.trim(),
    timestamp,
    dateString,
    read: false,
    syncedToGoogleSheets: false
  };

  const updated = [newResponse, ...current];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

  // Trigger Google Sheets sync if configured
  syncToGoogleSheets(newResponse).then((synced) => {
    if (synced) {
      markAsSynced(newResponse.id);
    }
  });

  return newResponse;
}

export function markAsSynced(id: string): void {
  const list = getStoredResponses();
  const updated = list.map((r) => (r.id === id ? { ...r, syncedToGoogleSheets: true } : r));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}

export function toggleResponseRead(id: string): ContactResponse[] {
  const list = getStoredResponses();
  const updated = list.map((r) => (r.id === id ? { ...r, read: !r.read } : r));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function deleteResponse(id: string): ContactResponse[] {
  const list = getStoredResponses();
  const updated = list.filter((r) => r.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function clearAllResponses(): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
}

export function resetToSampleResponses(): ContactResponse[] {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_SAMPLE_RESPONSES));
  return INITIAL_SAMPLE_RESPONSES;
}

// Google Sheets configuration
export function getGoogleSheetsUrl(): string {
  return localStorage.getItem(GOOGLE_SHEETS_URL_KEY) || '';
}

export function setGoogleSheetsUrl(url: string): void {
  localStorage.setItem(GOOGLE_SHEETS_URL_KEY, url.trim());
}

export async function syncToGoogleSheets(response: ContactResponse): Promise<boolean> {
  const url = getGoogleSheetsUrl();
  if (!url) return false;

  try {
    const payload = {
      id: response.id,
      timestamp: response.dateString,
      name: response.name,
      email: response.email,
      phone: response.phone || 'N/A',
      subject: response.subject,
      message: response.message
    };

    // Google Apps Script requires no-cors for simple webhooks
    await fetch(url, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });
    return true;
  } catch (err) {
    console.warn('Google Sheets sync notice (may require CORS setting or webhook setup):', err);
    return false;
  }
}

// Admin Authentication storage
export function isAdminAuthenticated(): boolean {
  return localStorage.getItem(ADMIN_AUTH_KEY) === 'true';
}

export function setAdminAuthenticated(auth: boolean): void {
  if (auth) {
    localStorage.setItem(ADMIN_AUTH_KEY, 'true');
  } else {
    localStorage.removeItem(ADMIN_AUTH_KEY);
  }
}

// Exporting helpers
export function exportResponsesToJSON(responses: ContactResponse[]): void {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(responses, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", `portfolio_responses_${new Date().toISOString().slice(0,10)}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

export function exportResponsesToCSV(responses: ContactResponse[]): void {
  const headers = ['ID', 'Timestamp', 'Name', 'Email', 'Phone', 'Subject', 'Message', 'Read Status'];
  const rows = responses.map(r => [
    `"${r.id}"`,
    `"${r.dateString}"`,
    `"${r.name.replace(/"/g, '""')}"`,
    `"${r.email.replace(/"/g, '""')}"`,
    `"${(r.phone || '').replace(/"/g, '""')}"`,
    `"${r.subject.replace(/"/g, '""')}"`,
    `"${r.message.replace(/"/g, '""')}"`,
    `"${r.read ? 'Read' : 'Unread'}"`
  ]);

  const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
  const encodedUri = encodeURI(csvContent);
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", encodedUri);
  downloadAnchor.setAttribute("download", `portfolio_responses_${new Date().toISOString().slice(0,10)}.csv`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

export const SAMPLE_APPS_SCRIPT_CODE = `/*
  Google Apps Script for Google Sheets as a Database
  --------------------------------------------------
  1. Open Google Sheets (sheets.new)
  2. In Row 1, add headers: ID | Timestamp | Name | Email | Phone | Subject | Message
  3. Go to Extensions > Apps Script
  4. Paste this code into Code.gs
  5. Click Deploy > New Deployment
  6. Select Type: Web App
  7. Set "Execute as: Me" and "Who has access: Anyone"
  8. Click Deploy and copy the Web App URL!
*/

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);
    
    sheet.appendRow([
      data.id || Utilities.getUuid(),
      data.timestamp || new Date().toISOString(),
      data.name || "",
      data.email || "",
      data.phone || "",
      data.subject || "",
      data.message || ""
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({ "result": "success", "row": sheet.getLastRow() }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ "result": "error", "error": error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var rows = sheet.getDataRange().getValues();
  var headers = rows[0];
  var results = [];
  
  for (var i = 1; i < rows.length; i++) {
    var obj = {};
    for (var j = 0; j < headers.length; j++) {
      obj[headers[j]] = rows[i][j];
    }
    results.push(obj);
  }
  
  return ContentService.createTextOutput(JSON.stringify(results))
    .setMimeType(ContentService.MimeType.JSON);
}
`;
