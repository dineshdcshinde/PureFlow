/*
 * welcome/welcome.js
 * Picks which version of the page to show. Everything else is plain HTML and CSS.
 *
 *   Inside the extension, ?from=install  -> "You're all set" (first install)
 *   Inside the extension, anything else  -> "What's new" (an update, or opened from the popup)
 *   On the website (docs/index.html)     -> how to install it
 */
(() => {
  const inExtension = /^(chrome|moz)-extension:$/.test(location.protocol);
  const from = new URLSearchParams(location.search).get("from");
  const mode = !inExtension ? "web" : from === "install" ? "install" : "update";
  document.body.classList.remove("mode-web", "mode-install", "mode-update");
  document.body.classList.add(`mode-${mode}`);
  if (mode === "update") document.title = "What's new in PureFlow";
  if (mode === "web") document.title = "PureFlow: watch and browse without ads";
})();
