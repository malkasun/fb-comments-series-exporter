document.addEventListener('DOMContentLoaded', async () => {
  const { fbExportData } = await chrome.storage.local.get('fbExportData');
  if (!fbExportData) return;

  const docTitle = fbExportData.title || "Facebook Author Comments";
  const safeFileName = docTitle.replace(/[\\/:*?"<>|]/g, '').trim() || "fb_export";

  document.title = docTitle;
  document.getElementById('docTitle').textContent = docTitle;

  const ssContainer = document.getElementById('ssContainer');
  let currentImageSrc = fbExportData.postImage || null;

  const renderHeaderImage = (src) => {
    ssContainer.innerHTML = '';
    if (!src) return;
    const img = document.createElement('img');
    img.src = src;
    ssContainer.appendChild(img);
  };
  renderHeaderImage(currentImageSrc);

  // Comments (strings) සහ Series (objects) දෙකම එකම format එකකට ගැනීම
  const normalizedItems = (fbExportData.comments || []).map(item =>
    typeof item === 'string' ? { text: item, image: null } : item
  );

  const commentsContainer = document.getElementById('commentsContainer');
  normalizedItems.forEach(item => {
    const div = document.createElement('div');
    div.className = 'comment-box';

    if (item.image) {
      const imgWrap = document.createElement('div');
      imgWrap.style.textAlign = 'center';
      imgWrap.style.marginBottom = '12px';

      const img = document.createElement('img');
      img.src = item.image;
      img.style.maxWidth = '100%';
      img.style.borderRadius = '8px';
      img.style.border = '1px solid #ddd';
      imgWrap.appendChild(img);
      div.appendChild(imgWrap);
    }

    const textEl = document.createElement('div');
    textEl.textContent = item.text || '';
    div.appendChild(textEl);

    commentsContainer.appendChild(div);
  });

  // Upload Screenshot button (Header image)
  document.getElementById('ssUpload').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      currentImageSrc = ev.target.result;
      renderHeaderImage(currentImageSrc);
    };
    reader.readAsDataURL(file);
  });

  // 1. Print / Save as PDF
  document.getElementById('printBtn').addEventListener('click', () => {
    window.print();
  });

  // 2. Export as Word (.doc)
  document.getElementById('wordBtn').addEventListener('click', () => {
    const escapeHtml = (str) =>
      (str || '').replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br>");

    const headerImgHtml = currentImageSrc
      ? `<p style="text-align:center;"><img src="${currentImageSrc}" style="max-width:100%; height:auto;" /></p>`
      : '';

    const bodyHtml = normalizedItems.map(item => {
      const imgPart = item.image
        ? `<p style="text-align:center;"><img src="${item.image}" style="max-width:100%; height:auto;" /></p>`
        : '';
      return `<div style="border-bottom:1px solid #ccc; padding:12px 0; margin-bottom:12px;">${imgPart}${escapeHtml(item.text)}</div>`;
    }).join('');

    const wordContent = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office"
            xmlns:w="urn:schemas-microsoft-com:office:word"
            xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8">
        <title>${escapeHtml(docTitle)}</title>
        <style>
          body { font-family: "Noto Sans Sinhala", "Iskoola Pota", Arial, sans-serif; line-height: 1.6; color: #111; }
          h1 { text-align: center; border-bottom: 2px solid #333; padding-bottom: 8px; font-size: 18pt; }
        </style>
      </head>
      <body>
        <h1>${escapeHtml(docTitle)}</h1>
        ${headerImgHtml}
        ${bodyHtml}
      </body>
      </html>
    `;

    const blob = new Blob(['\ufeff', wordContent], { type: 'application/msword;charset=utf-8' });
    downloadBlob(blob, `${safeFileName}.doc`);
  });

  // 3. Export as Markdown (.md)
  document.getElementById('mdBtn').addEventListener('click', () => {
    const parts = [`# ${docTitle}`, ''];
    normalizedItems.forEach((item, idx) => {
      if (item.image) {
        parts.push(`![Post Image](${item.image})\n`);
      }
      parts.push((item.text || '').trim());
      if (idx < normalizedItems.length - 1) {
        parts.push('\n---\n');
      }
    });
    const blob = new Blob([parts.join('\n')], { type: 'text/markdown;charset=utf-8' });
    downloadBlob(blob, `${safeFileName}.md`);
  });

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
});