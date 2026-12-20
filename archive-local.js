document.addEventListener("click", (event) => {
  const a = event.target instanceof Element && event.target.closest("a[href]");
  if (!a || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const u = new URL(a.href);
  if (u.origin === location.origin && (u.pathname === "/contact" || u.pathname === "/contact/")) {
    event.preventDefault(); event.stopImmediatePropagation(); location.assign("/contact/");
  }
}, {capture:true});
