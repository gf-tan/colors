// ============================================================
// POP-UP VIEWER + MAGNIFYING GLASS + MINI GALLERIES
// Clicking a figure opens it large on the same page.
// Moving the pointer over it shows a magnified circle.
// If the figure has a gallery (below), readers can flip through
// it with the arrows, the thumbnails, or the ← → keys.
// Click outside the picture, the ×, or press Esc to close.
// ============================================================

const ZOOM = 3;   // how much the magnifying glass enlarges

// --- GALLERIES ---
// Each figure in the essay (by its image file) can open a gallery.
// The first entry is what readers see first. Add, remove or reorder lines freely.
const GALLERIES = {
  "images/fig1-milk-for-light.jpg": [
    ["images/fig1-milk-for-light.jpg",               "Final print"],
    ["images/fig1-milk-for-light-2-carving.jpg",     "Linoleum carving"],
    ["images/fig1-milk-for-light-3-sketch.jpg",      "Sketch"],
  ],
  "images/fig4-asbestos-in-service.jpg": [
    ["images/fig4-asbestos-in-service.jpg",                    "Final print"],
    ["images/fig4-asbestos-in-service-2-carving.jpg",          "Linoleum carving"],
    ["images/fig4-asbestos-in-service-3-sketch-hand.jpg",      "Sketch: Color and Composition"],
    ["images/fig4-asbestos-in-service-4-sketch-storyboard.jpg","Sketch: Storyboard"],
  ],
  "images/fig5-purple-pleasure-purple-pain.jpg": [
    ["images/fig5-purple-pleasure-purple-pain.jpg",           "Final print"],
    ["images/fig5-purple-pleasure-purple-pain-2-carving.jpg", "Linoleum carving"],
    ["images/fig5-purple-pleasure-purple-pain-3-sketch.jpg",  "Sketch"],
  ],
};

const viewer  = document.getElementById("viewer");
const vFrame  = document.getElementById("viewer-frame");
const vImg    = document.getElementById("viewer-img");
const vCap    = document.getElementById("viewer-caption");
const vThumbs = document.getElementById("viewer-thumbs");
const vPrev   = document.getElementById("viewer-prev");
const vNext   = document.getElementById("viewer-next");
const lens    = document.getElementById("lens");

let items = [];        // the pictures in the open gallery: [file, label]
let current = 0;       // which one is showing
let figureCaption = "";

// Find the gallery for an image (or make a one-picture "gallery")
function galleryFor(src) {
  const path = decodeURI(src);
  const key = Object.keys(GALLERIES).find((file) => path.endsWith(file));
  return key ? GALLERIES[key] : [[src, ""]];
}

function openViewer(src, caption) {
  items = galleryFor(src);
  figureCaption = caption;
  const several = items.length > 1;
  viewer.classList.toggle("gallery", several);

  // Thumbnails along the bottom
  vThumbs.innerHTML = "";
  if (several) {
    items.forEach(([file, label], i) => {
      const thumb = document.createElement("button");
      thumb.className = "thumb";
      thumb.setAttribute("aria-label", label);
      thumb.innerHTML = `<img src="${file}" alt="">`;
      thumb.addEventListener("click", () => show(i));
      vThumbs.appendChild(thumb);
    });
  }

  show(0);
  viewer.hidden = false;
  requestAnimationFrame(() => viewer.classList.add("open"));
  document.body.style.overflow = "hidden";   // stop the page scrolling behind
}

// Show picture number i (wraps around at either end)
function show(i) {
  current = (i + items.length) % items.length;
  const [file, label] = items[current];
  vImg.src = file;
  vImg.alt = figureCaption;
  lens.style.backgroundImage = `url("${file}")`;
  lens.classList.remove("on");
  // Caption: the figure's caption, then "Linoleum carving (2 of 3)" on the line below
  vCap.textContent = figureCaption;
  if (items.length > 1) {
    const step = document.createElement("span");
    step.className = "step";
    step.textContent = `${label} (${current + 1} of ${items.length})`;
    vCap.appendChild(step);
  }
  [...vThumbs.children].forEach((t, n) => t.classList.toggle("active", n === current));
}

function closeViewer() {
  viewer.classList.remove("open");
  lens.classList.remove("on");
  document.body.style.overflow = "";
  setTimeout(() => (viewer.hidden = true), 250);  // wait for the fade-out
}

// Flip back and forth
vPrev.addEventListener("click", () => show(current - 1));
vNext.addEventListener("click", () => show(current + 1));

// Close: the × button, a click on the dark background, or Esc. Arrow keys flip.
document.getElementById("viewer-close").addEventListener("click", closeViewer);
viewer.addEventListener("click", (event) => {
  if (event.target === viewer) closeViewer();
});
document.addEventListener("keydown", (event) => {
  if (viewer.hidden) return;
  if (event.key === "Escape") closeViewer();
  if (event.key === "ArrowLeft"  && items.length > 1) show(current - 1);
  if (event.key === "ArrowRight" && items.length > 1) show(current + 1);
});

// Magnifying glass follows the pointer (mouse, pen or finger)
function moveLens(event) {
  const box = vImg.getBoundingClientRect();
  const x = event.clientX - box.left;
  const y = event.clientY - box.top;
  if (x < 0 || y < 0 || x > box.width || y > box.height) {
    lens.classList.remove("on");
    return;
  }
  const r = lens.offsetWidth / 2;
  lens.classList.add("on");
  lens.style.left = (vImg.offsetLeft + x - r) + "px";
  lens.style.top  = (vImg.offsetTop  + y - r) + "px";
  lens.style.backgroundSize = `${box.width * ZOOM}px ${box.height * ZOOM}px`;
  lens.style.backgroundPosition = `${-(x * ZOOM - r)}px ${-(y * ZOOM - r)}px`;
}
vFrame.addEventListener("pointermove", moveLens);
vFrame.addEventListener("pointerdown", moveLens);
vFrame.addEventListener("pointerleave", () => lens.classList.remove("on"));
