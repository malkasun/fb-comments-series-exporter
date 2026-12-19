// Tab Switching
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
    document.getElementById('status').textContent = '';
  });
});

// ========================
// TAB 1: COMMENTS MODE
// ========================
document.getElementById('autoScrollBtn').addEventListener('click', async () => {
  const statusEl = document.getElementById('status');
  const scrollBtn = document.getElementById('autoScrollBtn');

  scrollBtn.disabled = true;
  statusEl.style.color = '#1877f2';
  statusEl.textContent = "Comments load වෙමින් පවතී... (රැඳී සිටින්න)";

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: autoScrollAndExpandComments
  }, (results) => {
    scrollBtn.disabled = false;
    if (chrome.runtime.lastError || !results || !results[0]?.result) {
      statusEl.style.color = '#d93025';
      statusEl.textContent = "Facebook post එකක් open කර නැවත උත්සාහ කරන්න.";
      return;
    }
    const res = results[0].result;
    statusEl.style.color = '#2e7d32';
    statusEl.textContent = `සාර්ථකයි! (Buttons ${res.clicked}ක් click කළා). දැන් 2 වන button එක ඔබන්න.`;
  });
});

document.getElementById('extractBtn').addEventListener('click', async () => {
  const statusEl = document.getElementById('status');
  const customAuthor = document.getElementById('authorName').value.trim();
  statusEl.style.color = '#1877f2';
  statusEl.textContent = "Comments සොයමින් පවතී...";

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: extractCommentsFromPage,
    args: [customAuthor]
  }, async (results) => {
    if (chrome.runtime.lastError || !results || !results[0]?.result) {
      statusEl.style.color = '#d93025';
      statusEl.textContent = "Facebook post එකක් open කර නැවත උත්සාහ කරන්න.";
      return;
    }

    const data = results[0].result;
    if (!data.comments || data.comments.length === 0) {
      statusEl.style.color = '#d93025';
      statusEl.textContent = "Author comments හමු වුණේ නැහැ!";
      return;
    }

    await chrome.storage.local.set({ fbExportData: data });
    chrome.tabs.create({ url: chrome.runtime.getURL('print.html') });
  });
});

// ========================
// TAB 2: POST SERIES MODE
// ========================
document.getElementById('extractSeriesBtn').addEventListener('click', async () => {
  const statusEl = document.getElementById('status');
  const btn = document.getElementById('extractSeriesBtn');
  const keyword = document.getElementById('seriesKeyword').value.trim();
  const maxScrolls = parseInt(document.getElementById('maxScrolls').value, 10) || 15;
  const reverseOrder = document.getElementById('reverseOrder').checked;

  btn.disabled = true;
  statusEl.style.color = '#1877f2';
  statusEl.textContent = "Profile එක scroll කර posts load කරමින් පවතී... (popup එක close නොකරන්න)";

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: extractPostSeries,
    args: [keyword, maxScrolls, reverseOrder]
  }, async (results) => {
    btn.disabled = false;
    if (chrome.runtime.lastError || !results || !results[0]?.result) {
      statusEl.style.color = '#d93025';
      statusEl.textContent = "Facebook Profile/Page එකක් open කර නැවත උත්සාහ කරන්න.";
      return;
    }

    const data = results[0].result;
    if (!data.comments || data.comments.length === 0) {
      statusEl.style.color = '#d93025';
      statusEl.textContent = "ගැළපෙන posts හමු වුණේ නැහැ! Keyword එක හෝ Scroll ගණන වෙනස් කර බලන්න.";
      return;
    }

    await chrome.storage.local.set({ fbExportData: data });
    chrome.tabs.create({ url: chrome.runtime.getURL('print.html') });
  });
});

// ---- Page Functions ----

async function autoScrollAndExpandComments() {
  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
  const dialogs = Array.from(document.querySelectorAll('[role="dialog"]'));
  const root = dialogs.length > 0 ? dialogs[dialogs.length - 1] : document.body;

  const findScrollableContainer = (el) => {
    const candidates = Array.from(el.querySelectorAll('div')).filter(div => {
      const style = window.getComputedStyle(div);
      return (style.overflowY === 'auto' || style.overflowY === 'scroll') && div.scrollHeight > div.clientHeight + 50;
    });
    if (candidates.length === 0) return document.scrollingElement || document.documentElement;
    return candidates.sort((a, b) => b.scrollHeight - a.scrollHeight)[0];
  };

  const expandRegex = /^(view more comments|view previous comments|view \d+ more comment|view \d+ more repl|view all \d+ repl|see more)$/i;
  let clicked = 0;

  const clickExpandButtons = () => {
    let found = 0;
    const buttons = Array.from(root.querySelectorAll('[role="button"], span[dir="auto"], a'));
    for (const btn of buttons) {
      const txt = (btn.innerText || "").trim();
      if (!txt || txt.length > 45) continue;
      if (expandRegex.test(txt) || /view .* more (comment|repl)/i.test(txt)) {
        (btn.closest('[role="button"]') || btn).click();
        found++;
        clicked++;
      }
    }
    return found;
  };

  const scroller = findScrollableContainer(root);
  let lastHeight = 0;
  let stableRounds = 0;

  for (let i = 0; i < 40; i++) {
    const newlyClicked = clickExpandButtons();
    scroller.scrollTop = scroller.scrollHeight;
    await sleep(1200);
    const newHeight = scroller.scrollHeight;
    if (newHeight === lastHeight && newlyClicked === 0) {
      stableRounds++;
      if (stableRounds >= 3) break;
    } else {
      stableRounds = 0;
    }
    lastHeight = newHeight;
  }

  clickExpandButtons();
  await sleep(600);
  return { clicked };
}

function extractCommentsFromPage(customAuthor) {
  const dialogs = Array.from(document.querySelectorAll('[role="dialog"]'));
  const root = dialogs.length > 0 ? dialogs[dialogs.length - 1] : document.body;

  let detectedAuthor = customAuthor;
  if (!detectedAuthor) {
    const header = root.querySelector('h2, h3, strong');
    if (header) detectedAuthor = (header.innerText || "").split('\n')[0].trim();
  }

  const imgs = Array.from(root.querySelectorAll('img')).filter(img => {
    const rect = img.getBoundingClientRect();
    return rect.width > 250 && rect.height > 150 && img.src && !img.src.includes('emoji');
  });
  const postImage = imgs.length > 0 ? imgs[0].src : null;

  const allDivs = Array.from(root.querySelectorAll('div'));
  const commentBlocks = [];
  const seen = new Set();

  for (const div of allDivs) {
    const text = (div.innerText || "").trim();
    if (!text || text.length < 180 || text.length > 15000) continue;

    const hasAuthorBadge = text.includes("Author");
    const hasName = !detectedAuthor || text.includes(detectedAuthor);

    if (hasAuthorBadge && hasName) {
      const hasSmallerFullComment = Array.from(div.querySelectorAll('div')).some(child => {
        const ct = (child.innerText || "").trim();
        return ct.includes("Author") && (!detectedAuthor || ct.includes(detectedAuthor)) && ct.length > 180 && ct.length < text.length;
      });

      if (!hasSmallerFullComment) {
        let cleaned = text.replace(/^[\s\S]*?\bAuthor\b\s*/i, '').trim();
        cleaned = cleaned.replace(/\nReply\n[\s\S]*$/i, '').trim();

        const key = cleaned.slice(0, 120);
        if (cleaned.length > 50 && !seen.has(key)) {
          seen.add(key);
          commentBlocks.push(cleaned);
        }
      }
    }
  }

  return {
    title: detectedAuthor ? `${detectedAuthor} - Comments` : "Facebook Author Comments",
    postImage,
    comments: commentBlocks
  };
}

async function extractPostSeries(keyword, maxScrolls, reverseOrder) {
  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  const expandSeeMore = () => {
    const btns = Array.from(document.querySelectorAll('[role="button"]'));
    btns.forEach(btn => {
      const t = (btn.innerText || "").trim();
      if (/^see more$/i.test(t)) {
        try { btn.click(); } catch (e) {}
      }
    });
  };

  // Profile/Page එක පහළට scroll කරමින් posts load කිරීම
  for (let i = 0; i < maxScrolls; i++) {
    expandSeeMore();
    window.scrollTo(0, document.body.scrollHeight);
    await sleep(1500);
  }
  expandSeeMore();
  await sleep(700);

  const h1 = document.querySelector('h1');
  const pageTitle = h1 ? h1.innerText.trim() : document.title.replace(/\| Facebook/i, '').trim();

  const msgNodes = Array.from(document.querySelectorAll('[data-ad-preview="message"], [data-ad-comet-preview="message"]'));
  const kwLower = keyword.toLowerCase();
  const seen = new Set();
  let items = [];

  for (const node of msgNodes) {
    let text = (node.innerText || "").replace(/\bSee less\b/gi, '').trim();
    if (text.length < 40) continue;

    if (kwLower && !text.toLowerCase().includes(kwLower)) continue;

    const key = text.slice(0, 120);
    if (!seen.has(key)) {
      seen.add(key);

      // මෙම post එකට අදාළ ප්‍රධාන image එක සොයාගැනීම
      let postImg = null;
      const postContainer = node.closest('[role="article"]') || node.parentElement?.parentElement?.parentElement?.parentElement;
      if (postContainer) {
        const imgs = Array.from(postContainer.querySelectorAll('img')).filter(img => {
          const rect = img.getBoundingClientRect();
          return rect.width > 200 && rect.height > 120 && img.src && !img.src.includes('emoji') && !img.src.includes('static.xx.fbcdn');
        });
        if (imgs.length > 0) {
          postImg = imgs[0].src;
        }
      }

      items.push({ text, image: postImg });
    }
  }

  // පරණ post එකේ ඉඳන් අලුත් එකට reverse කිරීම
  if (reverseOrder) {
    items = items.reverse();
  }

  return {
    title: keyword ? `${pageTitle} - ${keyword} (${items.length} Posts)` : `${pageTitle} - Post Series (${items.length} Posts)`,
    postImage: null,
    comments: items // දැන් මෙතන text + image object එකක් යනවා
  };
}