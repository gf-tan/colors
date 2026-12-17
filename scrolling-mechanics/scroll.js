// ============================================================
// SCROLLING MECHANICS
// 1. Loads the essay (markdown) from the text/ folder.
// 2. Turns each image line into a captioned figure.
// 3. Turns [^1] markers into numbered footnotes, listed under "Notes".
// 4. Fades paragraphs and figures in as the reader scrolls to them.
// ============================================================

const essay = document.getElementById("essay");
const notesList = document.getElementById("notes-list");

async function loadEssay() {
  const file = essay.dataset.text;
  let markdown;
  try {
    const response = await fetch(file, { cache: "no-cache" });   // always check for the newest essay text
    if (!response.ok) throw new Error(response.status);
    markdown = await response.text();
  } catch (error) {
    essay.innerHTML = "<p>Could not load " + file + ". Open the page through a local server — see README.</p>";
    return;
  }
  essay.innerHTML = marked.parse(makeFootnotes(markdown));
  makeFigures();
  fadeInOnScroll();
}

// --- 3. Footnotes ---
// In the essay:   ...dated August 2, 1941.[^1]
// At the bottom:  [^1]: Source text and link
// Footnotes are numbered in the order they first appear in the text.
function makeFootnotes(markdown) {
  const notes = {};
  markdown = markdown.replace(/^\[\^(\w+)\]:\s*(.+)$/gm, (line, id, text) => {
    notes[id] = text;
    return "";
  });

  const order = [];
  markdown = markdown.replace(/\[\^(\w+)\]/g, (marker, id) => {
    if (!order.includes(id)) order.push(id);
    const n = order.indexOf(id) + 1;
    return `<sup class="fn-ref"><a href="#note-${n}" id="ref-${n}">${n}</a></sup>`;
  });

  notesList.innerHTML = order
    .map((id, i) =>
      `<li id="note-${i + 1}">${marked.parseInline(notes[id] || "")} <a href="#ref-${i + 1}" class="back" aria-label="Back to text">↩</a></li>`)
    .join("");
  document.getElementById("notes").hidden = order.length === 0;
  return markdown;
}

// --- 2. ![Caption](image) → <figure> with the full-size image and a caption ---
// Several images on one line (same paragraph) sit side by side.
function makeFigures() {
  essay.querySelectorAll("p").forEach((p) => {
    const imgs = [...p.querySelectorAll(":scope > img")];
    if (imgs.length === 0) return;
    const figures = imgs.map(makeFigure);
    if (figures.length === 1) {
      p.replaceWith(figures[0]);
    } else {
      const row = document.createElement("div");
      row.className = "figure-row";
      row.append(...figures);
      p.replaceWith(row);
    }
  });
}

function makeFigure(img) {
    const figure = document.createElement("figure");
    const caption = document.createElement("figcaption");
    caption.textContent = img.alt;

    // Images marked "nozoom" in the text file are shown plainly: no pop-up, no magnifier
    if (img.title === "nozoom") {
      const plain = img.cloneNode();
      plain.removeAttribute("title");
      figure.append(plain, caption);
      return figure;
    }

    const link = document.createElement("a");    // click to open full resolution
    link.href = img.src;
    link.target = "_blank";
    link.appendChild(img.cloneNode());

    // Images marked "reveal" in the essay file start blurred.
    // The first click reveals them.
    if (img.title === "reveal") {
      link.querySelector("img").removeAttribute("title");
      figure.classList.add("veiled");
      const hint = document.createElement("span");
      hint.className = "veil-hint";
      hint.textContent = "Carving... Click to reveal!";
      link.appendChild(hint);
    }

    // Clicking a (revealed) figure opens the pop-up viewer with the magnifying glass
    link.addEventListener("click", (event) => {
      event.preventDefault();
      if (figure.classList.contains("veiled")) {
        figure.classList.remove("veiled");
      } else {
        openViewer(img.src, img.alt);
      }
    });

    figure.append(link, caption);
    return figure;
}

// --- 4. Fade things in when they come into view ---
function fadeInOnScroll() {
  const items = essay.querySelectorAll("p, figure:not(.figure-row figure), .figure-row, h2, h3");
  const watcher = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          watcher.unobserve(entry.target); // only fade in once
        }
      });
    },
    { rootMargin: "0px 0px -10% 0px" }
  );
  items.forEach((item) => {
    item.classList.add("fade");
    watcher.observe(item);
  });
}

loadEssay();
