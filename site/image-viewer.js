const viewer = document.querySelector(".image-viewer");

if (viewer && typeof viewer.showModal === "function") {
  const image = viewer.querySelector("[data-viewed-image]");
  const original = viewer.querySelector("[data-original]");
  const close = viewer.querySelector(".close-viewer");
  let trigger;

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-view-image]");
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    trigger = link;
    image.alt = link.querySelector("img").alt;
    image.src = link.href;
    original.href = link.href;
    viewer.showModal();
    close.focus();
  });

  close.addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener("close", () => {
    image.removeAttribute("src");
    trigger?.focus();
  });
}
