# Privacy Policy for Author Comments & Post Series Exporter for FB

**Last updated:** December 19, 2026

## 1. Overview
**Author Comments & Post Series Exporter for FB** ("the Extension") is a browser tool designed to help users extract, organize, and export publicly visible Facebook post author comments and post series into clean PDF, Word (`.doc`), or Markdown (`.md`) documents.

We respect your privacy. This extension operates **100% locally** inside your browser.

## 2. Data Collection & Transmission
- **No Personal Data Collected:** We do not collect, track, sell, or share any personally identifiable information (PII), browsing history, login credentials, or Facebook account details.
- **No External Servers:** The Extension does not communicate with any external servers, APIs, analytics services, or third-party databases.
- **No Advertisements:** The Extension does not contain ads or tracking scripts.

## 3. How the Extension Uses Permissions
- **`activeTab`:** Used only when you click the extension icon to access the currently open Facebook post, profile, or page tab.
- **`scripting`:** Used to perform automated scrolling, expand "See more" / "View more comments" buttons, and extract visible author comments or post series content directly from the active page's DOM.
- **`storage` (`chrome.storage.local`):** Used strictly to temporarily pass the extracted text and image URLs from the active tab to the extension's local export preview page (`print.html`). This data remains on your device and is overwritten on the next export.

## 4. User-Uploaded Files
When you choose to upload a custom header screenshot on the export preview page, the image is processed entirely within your browser using the local `FileReader` API and is never uploaded anywhere.

## 5. Contact
If you have any questions regarding this privacy policy, please open an issue in our GitHub repository:
https://github.com/malkasun/fb-comments-series-exporter/issues