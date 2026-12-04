// Send a runtime message, tolerating an invalidated extension context (a stale content
// script after the extension was reloaded) - chrome.runtime is undefined there, and
// chrome.runtime.lastError (e.g. a closed message port) folds into resp.error.
export function ask(message: unknown, cb: (resp: { error?: string; [k: string]: unknown }) => void): void {
  if (!chrome.runtime?.id) return cb({ error: "Extension was reloaded - refresh this page." });
  chrome.runtime.sendMessage(message, (resp) => {
    const err = chrome.runtime?.lastError;
    if (err) return cb({ error: err.message });
    cb(resp);
  });
}
