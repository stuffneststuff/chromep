// Upload custom HTML
document.getElementById('saveHtmlBtn').onclick = () => {
  const file = document.getElementById('htmlUpload').files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    chrome.storage.local.set({ customNewTabHtml: e.target.result }, () => alert('Background updated!'));
  };
  reader.readAsText(file);
};

document.getElementById('clearHtmlBtn').onclick = () => {
  chrome.storage.local.remove('customNewTabHtml', () => alert('Reset to default.'));
};

// Custom Cursor
document.getElementById('saveCursorBtn').onclick = () => {
  const url = document.getElementById('cursorUrl').value;
  chrome.storage.local.set({ customCursor: url }, () => alert('Cursor applied globally!'));
};

// Tab Organizer
document.getElementById('organizeTabsBtn').onclick = () => {
  chrome.runtime.sendMessage({ action: "organizeTabs" });
};
