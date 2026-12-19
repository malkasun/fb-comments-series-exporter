# FB Author Comments & Post Series Exporter 🚀

A lightweight Chrome Extension (Manifest V3) to extract:
1. **Only the Post Author's comments** from any Facebook post (with auto-scroll & expand).
2. **Full Post Series** from a Facebook Profile or Page (with keyword filtering, image extraction, and chronological sorting).

Export cleanly to **PDF**, **Microsoft Word (.doc)**, or **Markdown (.md)** — with full **Sinhala & Unicode** font support.

## ✨ Features
- **Auto-Scroll & Expand:** Automatically clicks "View more comments", "View more replies", and "See more".
- **Author-Only Filter:** Strips out clutter, timestamps, and other users' comments so you only get the author's content.
- **Post Series Mode:** Collect multiple posts from a Profile/Page using a keyword filter, automatically pulling post images and reversing order (oldest → newest).
- **Multiple Export Formats:**
  - 🖨️ Print / Save as PDF
  - 📘 Word Document (`.doc`)
  - 📝 Markdown (`.md`)
- **Custom Header Screenshot:** Upload any screenshot to display at the top of your export.

## 📦 Installation (Developer Mode)
1. Download or clone this repository.
2. Open Chrome and go to `chrome://extensions/`.
3. Enable **Developer mode** (top-right toggle).
4. Click **Load unpacked** and select this folder.

## 🛠️ Usage
### Comments Mode
1. Open a Facebook post and click the extension icon.
2. Click **1. Comments ඔක්කොම Load කරන්න** to auto-scroll and load all comments.
3. Click **2. Comments වෙන් කරන්න** to open the clean export view.

### Post Series Mode
1. Open a Facebook Profile or Page and switch to the **Post Series** tab.
2. Enter a keyword filter (optional) and set the scroll count.
3. Click **Series එක Load කර Export කරන්න**.

## 📁 Project Structure
- `manifest.json` – Extension configuration (Manifest V3)
- `popup.html` / `popup.js` – Popup UI & Facebook DOM extraction scripts
- `print.html` / `print.js` – Clean preview & PDF/Word/Markdown exporter
- `icon.png` – Extension icon

## ⚠️ Note
This tool is intended for personal archiving and reading of publicly accessible content. Facebook periodically updates its UI structure, so selectors may require occasional updates.