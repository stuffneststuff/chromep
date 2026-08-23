chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "organizeTabs") {
    chrome.tabs.query({ currentWindow: true }, (tabs) => {
      const domains = {};
      tabs.forEach(tab => {
        if (!tab.url || tab.url.startsWith('chrome://')) return;
        const domain = new URL(tab.url).hostname;
        if (!domains[domain]) domains[domain] = [];
        domains[domain].push(tab.id);
      });

      for (const [domain, tabIds] of Object.entries(domains)) {
        if (tabIds.length > 1) chrome.tabs.group({ tabIds: tabIds });
      }
    });
  }
});
