chrome.storage.local.get(['customCursor'], (result) => {
  if (result.customCursor) {
    const style = document.createElement('style');
    style.innerHTML = `
      * { cursor: url('${result.customCursor}'), auto !important; }
      video, img, iframe, canvas { cursor: url('${result.customCursor}'), auto !important; }
    `;
    document.documentElement.appendChild(style);
  }
});
