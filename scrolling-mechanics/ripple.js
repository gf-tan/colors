// ============================================================
// CLICK RIPPLE — a small ring spreads out from the fingertip
// whenever the reader clicks or taps. Colour and size: see
// "Click ripple" in styling/style.css.
// ============================================================

document.addEventListener("pointerdown", (event) => {
  const ring = document.createElement("span");
  ring.className = "ripple";
  ring.style.left = event.clientX + "px";
  ring.style.top  = event.clientY + "px";
  document.body.appendChild(ring);
  ring.addEventListener("animationend", () => ring.remove());
});
