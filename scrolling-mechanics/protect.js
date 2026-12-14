// ============================================================
// IMAGE PROTECTION — a mild deterrent, not a lock.
// Turns off right-click "Save image" and dragging images out
// of the page. (Anything shown on screen can still be captured;
// the copyright notice at the bottom of the page is what
// protects the work legally.)
// ============================================================

function isPicture(target) {
  return target.tagName === "IMG" || target.closest("#viewer-frame, #essay figure");
}

// No right-click menu on pictures
document.addEventListener("contextmenu", (event) => {
  if (isPicture(event.target)) event.preventDefault();
});

// No dragging pictures to the desktop
document.addEventListener("dragstart", (event) => {
  if (isPicture(event.target)) event.preventDefault();
});
