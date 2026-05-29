// ==UserScript==
// @name binki-atlassian-home-ai-chat-fab-hide
// @version 1.0.0
// @homepageURL https://github.com/binki/binki-atlassian-home-ai-chat-fab-hide
// @match https://home.atlassian.com/*
// @require https://github.com/binki/binki-userscript-when-element-query-selector-async/raw/0a9c204bdc304a9e82f1c31d090fdfdf7b554930/binki-userscript-when-element-query-selector-async.js
// ==/UserScript==

(async () => {
  const fabElement = await whenElementQuerySelectorAsync(document.body, '[data-sentry-component=RovoButtonInner]');
  fabElement.remove();
})();
