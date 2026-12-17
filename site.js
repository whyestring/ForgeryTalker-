const examples = {
  swap: {
    alt: "Reference mask covering most of a swapped face.",
    text: "This woman has a high left eyebrow and a low right eyebrow. The shapes of her eyes are different. Her mouth is not clear, and the skin on her neck is blurry."
  },
  edit: {
    alt: "Reference mask highlighting the teeth and corners of an edited smile.",
    text: "The smile appears unnaturally moderately exaggerated due to AI modification, with a slight over-enhancement of the teeth and a more pronounced curve at the corners of the mouth."
  },
  inpaint: {
    alt: "Reference mask around the brow, eyes, and nose of a manipulated face.",
    text: document.querySelector("#case-text").textContent
  }
};

const caseButtons = document.querySelectorAll("[data-case]");
const caseImage = document.querySelector("#case-image");
const caseText = document.querySelector("#case-text");

for (const button of caseButtons) {
  button.addEventListener("click", () => {
    const example = examples[button.dataset.case];
    caseImage.src = "assets/" + button.dataset.case + ".png";
    caseImage.alt = example.alt;
    caseText.textContent = example.text;
    for (const option of caseButtons) {
      option.setAttribute("aria-pressed", String(option === button));
    }
  });
}

const resultButtons = document.querySelectorAll("[data-result]");

function showResult(selected) {
  for (const button of resultButtons) {
    button.setAttribute("aria-pressed", String(button === selected));
    document.getElementById(button.getAttribute("aria-controls")).hidden = button !== selected;
  }
}

showResult(resultButtons[0]);
document.querySelector(".result-controls").classList.add("active");
for (const button of resultButtons) {
  button.addEventListener("click", () => showResult(button));
}

const figureDialog = document.querySelector("#figure-dialog");
const figureImage = document.querySelector("#figure-image");
const figureFile = document.querySelector("#figure-file");

for (const link of document.querySelectorAll("[data-figure]")) {
  link.addEventListener("click", (event) => {
    if (!figureDialog.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    const figure = link.closest("figure");
    figureImage.src = link.href;
    figureImage.alt = figure.querySelector("img").alt;
    figureFile.href = link.href;
    document.querySelector("#figure-title").textContent = figure.querySelector("figcaption span").textContent;
    figureDialog.showModal();
  });
}

const copyButton = document.querySelector("#copy-citation");
copyButton.hidden = false;
copyButton.addEventListener("click", async () => {
  const bibtex = document.querySelector("#bibtex");
  const status = document.querySelector("#copy-status");
  try {
    await navigator.clipboard.writeText(bibtex.textContent.trim());
    status.textContent = "BibTeX copied.";
  } catch {
    bibtex.focus();
    const range = document.createRange();
    range.selectNodeContents(bibtex);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = "BibTeX selected. Press Ctrl+C or Command+C to copy.";
  }
});
