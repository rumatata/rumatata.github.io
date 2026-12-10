gsap.registerPlugin(ScrollTrigger, SplitText);

const t = document.title;
document.addEventListener("visibilitychange", () => {
  document.title = document.hidden ? "Come back… still not hired" : t;
});
