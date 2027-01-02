/* Play/pause motion, shared with the homepage through the same saved choice. */
const motion = (() => {
  const root = document.documentElement, button = document.getElementById("motion");
  let saved = null;
  try { saved = localStorage.getItem("motion"); } catch {}
  let paused = (saved || (matchMedia("(prefers-reduced-motion: reduce)").matches ? "off" : "on")) === "off";
  const show = () => {
    root.dataset.motion = paused ? "off" : "on";
    if (button) { button.hidden = false; button.textContent = paused ? "Play motion" : "Pause motion"; }
  };
  button?.addEventListener("click", () => {
    paused = !paused;
    try { localStorage.setItem("motion", paused ? "off" : "on"); } catch {}
    show();
  });
  show();
  return { get on() { return !paused && !document.hidden; } };
})();
