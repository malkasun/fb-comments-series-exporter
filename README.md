# Author Comments & Post Series Exporter for FB 🚀

A lightweight Chrome Extension (Manifest V3) to extract:
1. **Only the Post Author's comments** from any Facebook post (with auto-scroll & expand).
2. **Full Post Series** from a Facebook Profile or Page (with keyword filtering, image extraction, and chronological sorting).

Export cleanly to **PDF**, **Microsoft Word (.doc)**, or **Markdown (.md)** — with full **Sinhala & Unicode** font support and a built-in **English / සිංහල** UI toggle.

## ✨ Features
- **Bilingual UI (EN / සිං):** Switch between English and Sinhala right inside the popup (default: English).
- **Auto-Scroll & Expand:** Automatically clicks "View more comments", "View more replies", and "See more".
- **Author-Only Filter:** Strips out clutter, timestamps, and other users' comments so you only get the author's content.
- **Post Series Mode:** Collect multiple posts from a Profile/Page using a keyword filter, automatically pulling post images and sorting oldest → newest.
- **Multiple Export Formats:**
  - 🖨️ Print / Save as PDF
  - 📘 Word Document (`.doc`)
  - 📝 Markdown (`.md`)
- **Custom Header Screenshot:** Upload any screenshot to display at the top of your export.
- **100% Local & Private:** No external servers, tracking, or data collection. Read our [Privacy Policy](PRIVACY.md).

## 📦 Installation
### Option 1: Chrome Web Store
Install directly from the **[Chrome Web Store](https://chromewebstore.google.com/detail/fb-author-comments-to-pdf/kcaceinjdeehljheabkbheelcahbneee)** with one click!
Once approved, you will be able to install it directly from the Chrome Web Store with one click.

### Option 2: Manual / Developer Mode
1. Download the latest ZIP from the [Releases](https://github.com/malkasun/fb-comments-series-exporter/releases) page (or clone this repository).
2. Extract the ZIP file if downloaded.
3. Open Chrome and go to `chrome://extensions/`.
4. Enable **Developer mode** (top-right toggle).
5. Click **Load unpacked** and select the extracted folder.

## 🛠️ Usage
### Comments Mode
1. Open a Facebook post and click the extension icon.
2. *(Optional)* Enter the author name, or leave it blank to auto-detect.
3. Click **1. Auto-Scroll & Load All Comments** to load all comments and replies.
4. Click **2. Extract Author Comments** to open the clean export view.

### Post Series Mode
1. Open a Facebook Profile or Page and switch to the **Post Series** tab.
2. Enter a keyword filter (optional) and set the **Scroll Rounds**.
3. Click **Load & Export Post Series**.

## 📁 Project Structure
- `manifest.json` – Extension configuration (Manifest V3)
- `popup.html` / `popup.js` – Popup UI (EN/SI toggle) & Facebook DOM extraction scripts
- `print.html` / `print.js` – Clean preview & PDF/Word/Markdown exporter
- `icon.png` – Extension icon
- `PRIVACY.md` – Privacy Policy for Chrome Web Store

## ☕ Support This Project
If this extension saved you time or helped you out, consider supporting future updates:

[![Support me on Ko-fi](https://img.shields.io/badge/Ko--fi-Buy%20me%20a%20coffee-ff5e5b?logo=ko-fi&logoColor=white)](https://ko-fi.com/kasunc)

## ⚠️ Note
This tool is intended for personal archiving and reading of publicly accessible content. Facebook periodically updates its UI structure, so selectors may require occasional updates.