document.addEventListener("DOMContentLoaded", () => {
  const lbl = document.querySelector("[data-cursor-label]");
  if (!lbl) return;

  document.addEventListener("mousemove", (e) => {
    lbl.style.left = e.clientX + "px";
    lbl.style.top = e.clientY + "px";
  });

  document.querySelectorAll("[data-title]").forEach((card) => {
    card.addEventListener("mouseenter", () => {
      lbl.textContent = card.dataset.title;
      lbl.style.opacity = 1;
    });
    card.addEventListener("mouseleave", () => {
      lbl.style.opacity = 0;
    });
  });
});

if ("scrollRestoration" in history) history.scrollRestoration = "manual";

window.addEventListener("load", () => {
  if (!location.hash) return;
  const target = document.querySelector(location.hash);
  if (!target) return;
  window.scrollTo(0, 0);
  setTimeout(() => {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 300);
});
