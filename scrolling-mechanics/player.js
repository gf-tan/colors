// ============================================================
// MOOD PLAYER — the bar at the top of the page.
// Play/pause, a slider to move to any point in the recording,
// the time, and a speaker icon that opens a volume slider.
// ============================================================

const track     = document.getElementById("track");
const bar       = document.getElementById("soundtrack");
const play      = document.getElementById("play");
const seek      = document.getElementById("seek");
const time      = document.getElementById("time");
const volButton = document.getElementById("volume-button");
const volPop    = document.getElementById("volume-pop");
const volume    = document.getElementById("volume");

// 0:00 format
function clock(seconds) {
  if (!isFinite(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60).toString().padStart(2, "0");
  return m + ":" + s;
}

// Colour the part of a slider that's "filled in"
function fill(slider) {
  const percent = ((slider.value - slider.min) / (slider.max - slider.min)) * 100;
  slider.style.setProperty("--filled", percent + "%");
}

// --- Play / pause ---
play.addEventListener("click", () => (track.paused ? track.play() : track.pause()));
track.addEventListener("play",  () => { bar.classList.add("playing");    play.setAttribute("aria-label", "Pause"); });
track.addEventListener("pause", () => { bar.classList.remove("playing"); play.setAttribute("aria-label", "Play"); });

// --- Slider: drag to any point in the recording ---
let dragging = false;
function showTime() {
  time.textContent = clock(track.currentTime) + " / " + clock(track.duration);
  if (track.duration && !dragging) {
    seek.value = (track.currentTime / track.duration) * seek.max;
    fill(seek);
  }
}
seek.addEventListener("input", () => {
  dragging = true;
  fill(seek);
  if (track.duration) {
    const target = (seek.value / seek.max) * track.duration;
    time.textContent = clock(target) + " / " + clock(track.duration);
  }
});
seek.addEventListener("change", () => {
  if (track.duration) track.currentTime = (seek.value / seek.max) * track.duration;
  dragging = false;
});
track.addEventListener("loadedmetadata", showTime);
track.addEventListener("timeupdate", showTime);
showTime(); // in case the recording loaded before this script ran

// --- Volume: hidden behind the speaker icon ---
// Ears hear loudness on a curve, not a straight line, so the slider is curved too:
// the bottom of the slider = silent, the top = the recording's original volume,
// and the lower half gets quiet quickly. A bigger CURVE makes the bottom quieter.
// (The page starts with the slider at 0.91, which is 75% loudness — set in index.html.)
const CURVE = 3;
function setVolume() {
  track.volume = Math.pow(volume.value, CURVE);
  track.muted = volume.value == 0;
}
setVolume();
fill(volume);

volButton.addEventListener("click", (event) => {
  event.stopPropagation();
  volPop.hidden = !volPop.hidden;
  volButton.setAttribute("aria-expanded", !volPop.hidden);
});
volume.addEventListener("input", () => {
  setVolume();
  fill(volume);
  bar.classList.toggle("muted", volume.value == 0);
});
// Click anywhere else to close the volume slider
document.addEventListener("click", (event) => {
  if (!volPop.hidden && !volPop.contains(event.target)) {
    volPop.hidden = true;
    volButton.setAttribute("aria-expanded", "false");
  }
});
