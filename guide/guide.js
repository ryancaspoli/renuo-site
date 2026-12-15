// Tap-through phone: shows each step's screenshot with a glowing spot on what to tap.
// Tapping the spot (or Next) moves on. Steps come from the page's <script type="application/json" id="steps">.
(function () {
  var root = document.querySelector(".tapthrough");
  var data = document.getElementById("steps");
  if (!root || !data) return;
  var steps = JSON.parse(data.textContent);
  var img = root.querySelector(".tt-screen img");
  var spot = root.querySelector(".tt-spot");
  var caption = root.querySelector(".tt-caption");
  var count = root.querySelector(".tt-count");
  var prev = root.querySelector(".tt-prev");
  var next = root.querySelector(".tt-next");
  var list = document.querySelectorAll(".tt-steps li");
  var live = root.querySelector(".tt-live");
  var i = 0;

  // Preload, so each tap shows the next screen at once.
  steps.forEach(function (s) { var p = new Image(); p.src = s.src; });

  function show(n, announce) {
    i = Math.max(0, Math.min(steps.length - 1, n));
    var s = steps[i];
    img.src = s.src;
    img.alt = s.alt;
    caption.textContent = s.caption;
    count.textContent = "Step " + (i + 1) + " of " + steps.length;
    if (s.hotspot) {
      spot.hidden = false;
      spot.style.left = (s.hotspot.x * 100) + "%";
      spot.style.top = (s.hotspot.y * 100) + "%";
      spot.style.width = (s.hotspot.w * 100) + "%";
      spot.style.height = (s.hotspot.h * 100) + "%";
      spot.setAttribute("aria-label", "Tap " + (s.label || "here") + " to go to step " + (i + 2));
    } else {
      spot.hidden = true;
    }
    prev.disabled = i === 0;
    next.textContent = i === steps.length - 1 ? "Start over" : "Next";
    list.forEach(function (li, k) {
      if (k === i) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
    });
    if (announce) live.textContent = count.textContent + ". " + s.caption;
  }

  spot.addEventListener("click", function () { show(i + 1, true); });
  prev.addEventListener("click", function () { show(i - 1, true); });
  next.addEventListener("click", function () { show(i === steps.length - 1 ? 0 : i + 1, true); });
  list.forEach(function (li, k) {
    li.tabIndex = 0;
    li.addEventListener("click", function () { show(k, true); });
    li.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(k, true); } });
  });
  root.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") show(i + 1, true);
    if (e.key === "ArrowLeft") show(i - 1, true);
  });
  show(0, false);
})();

// Videos stay still for people who ask for less motion.
if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll("video[autoplay]").forEach(function (v) { v.removeAttribute("autoplay"); v.pause(); v.controls = true; });
}
