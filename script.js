"use strict";

const root = document.documentElement;
const themeButton = document.getElementById("theme-toggle");
const menuButton = document.getElementById("menu-toggle");
const navigation = document.getElementById("site-nav");

function setTheme(theme) {
  root.dataset.theme = theme;
  const isDark = theme === "dark";
  themeButton.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
  themeButton.title = isDark ? "Switch to light theme" : "Switch to dark theme";
  try {
    localStorage.setItem("edix-theme", theme);
  } catch {
    // Theme changes still work when browser storage is disabled.
  }
}

try {
  const savedTheme = localStorage.getItem("edix-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    setTheme(savedTheme);
  }
} catch {
  setTheme("light");
}

themeButton.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

function closeNavigation() {
  navigation.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation");
}

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  navigation.classList.toggle("is-open", !isOpen);
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
});

navigation.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    closeNavigation();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeNavigation();
  }
});

const fileInput = document.getElementById("pdf-file");
const chooseButton = document.getElementById("choose-pdf");
const dropZone = document.getElementById("drop-zone");
const fileStatus = document.getElementById("file-status");
const previewPanel = document.getElementById("preview-panel");
const previewFilename = document.getElementById("preview-filename");
const pdfFrame = document.getElementById("pdf-frame");
const openPdfLink = document.getElementById("open-pdf");
const clearPdfButton = document.getElementById("clear-pdf");
const maxFileSize = 25 * 1024 * 1024;
let currentPdfUrl = null;

function showFileError(message) {
  fileStatus.textContent = message;
  fileStatus.classList.add("is-error");
}

function clearPreview() {
  if (currentPdfUrl) {
    URL.revokeObjectURL(currentPdfUrl);
    currentPdfUrl = null;
  }
  fileInput.value = "";
  pdfFrame.removeAttribute("src");
  openPdfLink.removeAttribute("href");
  previewFilename.textContent = "";
  previewPanel.hidden = true;
  dropZone.hidden = false;
  fileStatus.textContent = "";
  fileStatus.classList.remove("is-error");
}

async function previewFile(file) {
  fileStatus.classList.remove("is-error");
  fileStatus.textContent = "";

  if (!file) return;
  if (!file.name.toLowerCase().endsWith(".pdf")) {
    showFileError("Choose a file with the .pdf extension.");
    fileInput.value = "";
    return;
  }
  if (file.size === 0 || file.size > maxFileSize) {
    showFileError(file.size === 0 ? "That file is empty." : "PDFs must be 25 MB or smaller for local preview.");
    fileInput.value = "";
    return;
  }

  const signature = new Uint8Array(await file.slice(0, 5).arrayBuffer());
  const signatureText = new TextDecoder().decode(signature);
  if (signatureText !== "%PDF-") {
    showFileError("This file does not have a valid PDF signature.");
    fileInput.value = "";
    return;
  }

  if (currentPdfUrl) URL.revokeObjectURL(currentPdfUrl);
  currentPdfUrl = URL.createObjectURL(file);
  previewFilename.textContent = file.name;
  pdfFrame.src = currentPdfUrl;
  openPdfLink.href = currentPdfUrl;
  dropZone.hidden = true;
  previewPanel.hidden = false;
}

chooseButton.addEventListener("click", () => fileInput.click());
fileInput.addEventListener("change", () => previewFile(fileInput.files[0]));
clearPdfButton.addEventListener("click", clearPreview);

for (const eventName of ["dragenter", "dragover"]) {
  dropZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    dropZone.classList.add("is-dragging");
  });
}

for (const eventName of ["dragleave", "drop"]) {
  dropZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    dropZone.classList.remove("is-dragging");
  });
}

dropZone.addEventListener("drop", (event) => {
  const [file] = event.dataTransfer.files;
  previewFile(file);
});

window.addEventListener("beforeunload", () => {
  if (currentPdfUrl) URL.revokeObjectURL(currentPdfUrl);
});
