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
  if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);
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
  if (event.target instanceof HTMLAnchorElement) closeNavigation();
});

const sections = [
  { id: 1, title: "Viewing & Navigation", count: 27, level: 1, page: 2, summary: "Open, read, search, navigate, and preview PDF documents." },
  { id: 2, title: "Page Management", count: 23, level: 1, page: 2, summary: "Merge, split, reorder, rotate, extract, insert, and arrange pages." },
  { id: 3, title: "Basic Content Additions", count: 23, level: 1, page: 2, summary: "Add text, images, signatures, stamps, shapes, QR codes, and more." },
  { id: 4, title: "Basic Annotation", count: 16, level: 1, page: 2, summary: "Highlight, underline, draw, comment, measure, and manage annotations." },
  { id: 5, title: "Save & Share", count: 14, level: 1, page: 2, summary: "Save, export, share, print, and recover document versions." },
  { id: 6, title: "Handwriting & Drawing Tools", count: 36, level: 2, page: 3, summary: "Stylus and ink tools, erasers, lasso selection, shapes, and notebook paper." },
  { id: 7, title: "Text & Content Editing", count: 34, level: 2, page: 3, summary: "Edit text and images, arrange objects, manage fonts, and add page furniture." },
  { id: 8, title: "Forms", count: 19, level: 2, page: 4, summary: "Fill, create, detect, validate, and export interactive form fields." },
  { id: 9, title: "Basic Security", count: 30, level: 2, page: 4, summary: "Passwords, encryption, safe sharing, sanitization, redaction, and privacy." },
  { id: 10, title: "Basic Conversion", count: 27, level: 2, page: 4, summary: "Convert PDFs, images, office formats, text, web pages, and structured data." },
  { id: 11, title: "Page Layout Tools", count: 14, level: 2, page: 4, summary: "Crop, resize, compare, arrange, preview, and adapt page layouts." },
  { id: 12, title: "Advanced Editing", count: 30, level: 3, page: 5, summary: "Compare, preflight, repair, optimize, and manage advanced PDF content." },
  { id: 13, title: "Scanning & OCR", count: 28, level: 3, page: 5, summary: "Scan documents, clean images, recognize text, and work across languages." },
  { id: 14, title: "Advanced Conversion", count: 11, level: 3, page: 5, summary: "Office conversion, batch jobs, cloud sources, queues, and conversion history." },
  { id: 15, title: "Advanced Security", count: 14, level: 3, page: 6, summary: "Permanent redaction, digital signatures, signer verification, and e-sign flows." },
  { id: 16, title: "India-Specific Document Tools", count: 31, level: 3, page: 6, summary: "Photo sizing, exam presets, Indian languages, document templates, and print layouts." },
  { id: 17, title: "AI Features", count: 39, level: 4, page: 6, summary: "Document chat, summaries, translation, extraction, study aids, and AI assistance." },
  { id: 18, title: "Student Features", count: 27, level: 4, page: 7, summary: "Study notes, quizzes, flashcards, focus tools, revision, and group study." },
  { id: 19, title: "Accessibility", count: 18, level: 4, page: 7, summary: "Accessible reading, keyboard and voice controls, reflow, and document checks." },
  { id: 20, title: "Cloud & Sync", count: 17, level: 5, page: 7, summary: "Cloud providers, offline use, sync, backups, transfers, and storage quotas." },
  { id: 21, title: "Collaboration", count: 23, level: 5, page: 7, summary: "Shared review, comments, permissions, signing, team workspaces, and activity." },
  { id: 22, title: "Productivity & Organization", count: 22, level: 5, page: 8, summary: "Folders, tags, global search, smart organization, automation, and shortcuts." },
  { id: 23, title: "Business & Startup Features", count: 25, level: 5, page: 8, summary: "Plans, teams, integrations, payments, marketplaces, support, and analytics." },
  { id: 24, title: "PDF Creation Tools", count: 16, level: 6, page: 8, summary: "Create documents from templates, forms, images, voice, and common workflows." },
  { id: 25, title: "Printing & Output", count: 12, level: 6, page: 8, summary: "Print ranges, layouts, duplex output, photo sheets, labels, and watermarks." },
  { id: 26, title: "Media & Interactive Content", count: 10, level: 6, page: 8, summary: "Presentations, media, links, indexes, bookmarks, and interactive content." },
  { id: 27, title: "Technical & Architecture Features", count: 20, level: 7, page: 9, summary: "Rendering, annotation layers, workers, caching, autosave, offline, and monitoring." },
  { id: 28, title: "Settings & Customization", count: 14, level: 7, page: 9, summary: "Language, theme, defaults, shortcuts, privacy, notifications, and data controls." },
  { id: 29, title: "Document Insights & Analysis", count: 10, level: 7, page: 9, summary: "Document stats, readability, metadata, links, hidden content, and health reports." },
  { id: 30, title: "Dashboard & File Management", count: 26, level: 8, page: 9, summary: "Documents, projects, folders, uploads, previews, search, filters, and storage." },
  { id: 31, title: "PDF Tools Hub", count: 27, level: 8, page: 10, summary: "Dedicated tool pages, batch workflows, queues, presets, and result actions." },
  { id: 32, title: "Authentication & Account", count: 22, level: 8, page: 10, summary: "Registration, sign-in, recovery, sessions, profiles, roles, and preferences." },
  { id: 33, title: "Upload & File Security", count: 24, level: 8, page: 10, summary: "File validation, malware controls, private storage, access checks, and retention." },
  { id: 34, title: "Error Handling & Recovery", count: 17, level: 8, page: 10, summary: "Clear errors, retry, resume, autosave recovery, logging, and fallback paths." },
  { id: 35, title: "Database Design", count: 22, level: 8, page: 11, summary: "Data models, relationships, indexes, migrations, soft delete, and backups." },
  { id: 36, title: "Backend Architecture & API", count: 23, level: 8, page: 11, summary: "Versioned APIs, services, queues, workers, validation, logging, and health." },
  { id: 37, title: "Testing & QA", count: 16, level: 8, page: 11, summary: "Unit, integration, end-to-end, security, performance, and accessibility testing." },
  { id: 38, title: "Tech Stack & Project Structure", count: 17, level: 9, page: 11, summary: "Frontend, backend, PDF, storage, database, and project structure choices." },
  { id: 39, title: "UI/UX Design System", count: 15, level: 9, page: 12, summary: "Responsive visual language, themes, accessibility, components, and onboarding." },
  { id: 40, title: "Deliverables & Documentation", count: 14, level: 9, page: 12, summary: "Source, API and setup docs, testing, security, deployment, and user guides." },
  { id: 41, title: "Deployment & DevOps", count: 13, level: 9, page: 12, summary: "Hosting, CI/CD, SSL, monitoring, backups, scaling, and cost controls." }
];

const levelNames = [
  "Basic · MVP",
  "Intermediate",
  "Advanced",
  "Smart & AI",
  "Platform & business",
  "Creation & output",
  "Technical & settings",
  "Dashboard & backend",
  "Design & delivery"
];

const catalog = document.getElementById("feature-catalog");
const featureSearch = document.getElementById("feature-search");
const levelFilter = document.getElementById("level-filter");
const catalogResult = document.getElementById("catalog-result");
const emptySearch = document.getElementById("empty-search");
const totalRequirements = sections.reduce((total, section) => total + section.count, 0);

function createCatalogCard(section) {
  const card = document.createElement("article");
  card.className = "catalog-card";
  card.dataset.level = String(section.level);
  card.dataset.search = `${section.title} ${section.summary} ${levelNames[section.level - 1]}`.toLowerCase();

  const top = document.createElement("div");
  top.className = "catalog-card-top";
  const number = document.createElement("span");
  number.className = "catalog-section-number";
  number.textContent = `SECTION ${String(section.id).padStart(2, "0")}`;
  const level = document.createElement("span");
  level.className = "catalog-level";
  level.textContent = `LEVEL ${section.level} · ${levelNames[section.level - 1]}`;
  top.append(number, level);

  const title = document.createElement("h3");
  title.textContent = section.title;
  const meta = document.createElement("div");
  meta.className = "catalog-card-meta";
  const count = document.createElement("span");
  const countNumber = document.createElement("strong");
  countNumber.textContent = String(section.count);
  count.append(countNumber, document.createTextNode(" requirements"));
  const status = document.createElement("span");
  status.className = `catalog-status${section.id === 1 ? " is-progress" : ""}`;
  status.textContent = section.id === 1 ? "In progress · preview only" : "Not started";
  meta.append(count, status);

  const details = document.createElement("details");
  details.className = "catalog-details";
  const summary = document.createElement("summary");
  summary.textContent = "Section overview";
  const description = document.createElement("p");
  description.textContent = section.summary;
  const sourceLink = document.createElement("a");
  sourceLink.href = `docs/requirements/PDF_Editor_App_Complete_Features_List.pdf#page=${section.page}`;
  sourceLink.target = "_blank";
  sourceLink.rel = "noopener noreferrer";
  sourceLink.textContent = `Open source PDF · page ${section.page} ↗`;
  details.append(summary, description, sourceLink);
  card.append(top, title, meta, details);
  return card;
}

const catalogCards = sections.map(createCatalogCard);
catalog.append(...catalogCards);

function updateCatalog() {
  const query = featureSearch.value.trim().toLowerCase();
  const selectedLevel = levelFilter.value;
  let visibleCount = 0;

  for (const card of catalogCards) {
    const matchesText = !query || card.dataset.search.includes(query);
    const matchesLevel = selectedLevel === "all" || card.dataset.level === selectedLevel;
    const isVisible = matchesText && matchesLevel;
    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  }

  emptySearch.hidden = visibleCount > 0;
  const noun = visibleCount === 1 ? "section" : "sections";
  catalogResult.textContent = `Showing ${visibleCount} of ${sections.length} ${noun} · ${totalRequirements} requirements mapped · only local PDF preview is available.`;
}

featureSearch.addEventListener("input", updateCatalog);
levelFilter.addEventListener("change", updateCatalog);
updateCatalog();

document.getElementById("current-year").textContent = String(new Date().getFullYear());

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

  let signatureText;
  try {
    const signature = new Uint8Array(await file.slice(0, 5).arrayBuffer());
    signatureText = new TextDecoder().decode(signature);
  } catch {
    showFileError("The file could not be checked in this browser. Try choosing it again.");
    fileInput.value = "";
    return;
  }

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

document.addEventListener("keydown", (event) => {
  const target = event.target;
  const isTyping = target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement || target.isContentEditable;
  if (event.key === "Escape") closeNavigation();
  if (event.key === "/" && !isTyping) {
    event.preventDefault();
    featureSearch.focus();
  }
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "o") {
    event.preventDefault();
    fileInput.click();
  }
});

window.addEventListener("beforeunload", () => {
  if (currentPdfUrl) URL.revokeObjectURL(currentPdfUrl);
});
