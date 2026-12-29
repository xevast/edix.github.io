export type FeatureSection = {
  id: number;
  title: string;
  count: number;
  level: number;
  page: number;
  summary: string;
  status: "In progress" | "Not started";
};

export const featureSections: FeatureSection[] = [
  { id: 1, title: "Viewing & Navigation", count: 27, level: 1, page: 2, summary: "Open, read, search, navigate, and preview PDF documents.", status: "In progress" },
  { id: 2, title: "Page Management", count: 23, level: 1, page: 2, summary: "Merge, split, reorder, rotate, extract, insert, and arrange pages.", status: "Not started" },
  { id: 3, title: "Basic Content Additions", count: 23, level: 1, page: 2, summary: "Add text, images, signatures, stamps, shapes, QR codes, and more.", status: "Not started" },
  { id: 4, title: "Basic Annotation", count: 16, level: 1, page: 2, summary: "Highlight, underline, draw, comment, measure, and manage annotations.", status: "In progress" },
  { id: 5, title: "Save & Share", count: 14, level: 1, page: 2, summary: "Save, export, share, print, and recover document versions.", status: "In progress" },
  { id: 6, title: "Handwriting & Drawing Tools", count: 36, level: 2, page: 3, summary: "Stylus and ink tools, erasers, lasso selection, shapes, and notebook paper.", status: "Not started" },
  { id: 7, title: "Text & Content Editing", count: 34, level: 2, page: 3, summary: "Edit text and images, arrange objects, manage fonts, and add page furniture.", status: "Not started" },
  { id: 8, title: "Forms", count: 19, level: 2, page: 4, summary: "Fill, create, detect, validate, and export interactive form fields.", status: "Not started" },
  { id: 9, title: "Basic Security", count: 30, level: 2, page: 4, summary: "Passwords, encryption, safe sharing, sanitization, redaction, and privacy.", status: "Not started" },
  { id: 10, title: "Basic Conversion", count: 27, level: 2, page: 4, summary: "Convert PDFs, images, office formats, text, web pages, and structured data.", status: "Not started" },
  { id: 11, title: "Page Layout Tools", count: 14, level: 2, page: 4, summary: "Crop, resize, compare, arrange, preview, and adapt page layouts.", status: "Not started" },
  { id: 12, title: "Advanced Editing", count: 30, level: 3, page: 5, summary: "Compare, preflight, repair, optimize, and manage advanced PDF content.", status: "Not started" },
  { id: 13, title: "Scanning & OCR", count: 28, level: 3, page: 5, summary: "Scan documents, clean images, recognize text, and work across languages.", status: "Not started" },
  { id: 14, title: "Advanced Conversion", count: 11, level: 3, page: 5, summary: "Office conversion, batch jobs, cloud sources, queues, and conversion history.", status: "Not started" },
  { id: 15, title: "Advanced Security", count: 14, level: 3, page: 6, summary: "Permanent redaction, digital signatures, signer verification, and e-sign flows.", status: "Not started" },
  { id: 16, title: "India-Specific Document Tools", count: 31, level: 3, page: 6, summary: "Photo sizing, exam presets, Indian languages, document templates, and print layouts.", status: "Not started" },
  { id: 17, title: "AI Features", count: 39, level: 4, page: 6, summary: "Document chat, summaries, translation, extraction, study aids, and AI assistance.", status: "Not started" },
  { id: 18, title: "Student Features", count: 27, level: 4, page: 7, summary: "Study notes, quizzes, flashcards, focus tools, revision, and group study.", status: "Not started" },
  { id: 19, title: "Accessibility", count: 18, level: 4, page: 7, summary: "Accessible reading, keyboard and voice controls, reflow, and document checks.", status: "Not started" },
  { id: 20, title: "Cloud & Sync", count: 17, level: 5, page: 7, summary: "Cloud providers, offline use, sync, backups, transfers, and storage quotas.", status: "Not started" },
  { id: 21, title: "Collaboration", count: 23, level: 5, page: 7, summary: "Shared review, comments, permissions, signing, team workspaces, and activity.", status: "Not started" },
  { id: 22, title: "Productivity & Organization", count: 22, level: 5, page: 8, summary: "Folders, tags, global search, smart organization, automation, and shortcuts.", status: "Not started" },
  { id: 23, title: "Business & Startup Features", count: 25, level: 5, page: 8, summary: "Plans, teams, integrations, payments, marketplaces, support, and analytics.", status: "Not started" },
  { id: 24, title: "PDF Creation Tools", count: 16, level: 6, page: 8, summary: "Create documents from templates, forms, images, voice, and common workflows.", status: "Not started" },
  { id: 25, title: "Printing & Output", count: 12, level: 6, page: 8, summary: "Print ranges, layouts, duplex output, photo sheets, labels, and watermarks.", status: "Not started" },
  { id: 26, title: "Media & Interactive Content", count: 10, level: 6, page: 8, summary: "Presentations, media, links, indexes, bookmarks, and interactive content.", status: "Not started" },
  { id: 27, title: "Technical & Architecture Features", count: 20, level: 7, page: 9, summary: "Rendering, annotation layers, workers, caching, autosave, offline, and monitoring.", status: "Not started" },
  { id: 28, title: "Settings & Customization", count: 14, level: 7, page: 9, summary: "Language, theme, defaults, shortcuts, privacy, notifications, and data controls.", status: "Not started" },
  { id: 29, title: "Document Insights & Analysis", count: 10, level: 7, page: 9, summary: "Document stats, readability, metadata, links, hidden content, and health reports.", status: "Not started" },
  { id: 30, title: "Dashboard & File Management", count: 26, level: 8, page: 9, summary: "Documents, projects, folders, uploads, previews, search, filters, and storage.", status: "Not started" },
  { id: 31, title: "PDF Tools Hub", count: 27, level: 8, page: 10, summary: "Dedicated tool pages, batch workflows, queues, presets, and result actions.", status: "In progress" },
  { id: 32, title: "Authentication & Account", count: 22, level: 8, page: 10, summary: "Registration, sign-in, recovery, sessions, profiles, roles, and preferences.", status: "Not started" },
  { id: 33, title: "Upload & File Security", count: 24, level: 8, page: 10, summary: "File validation, malware controls, private storage, access checks, and retention.", status: "Not started" },
  { id: 34, title: "Error Handling & Recovery", count: 17, level: 8, page: 10, summary: "Clear errors, retry, resume, autosave recovery, logging, and fallback paths.", status: "Not started" },
  { id: 35, title: "Database Design", count: 22, level: 8, page: 11, summary: "Data models, relationships, indexes, migrations, soft delete, and backups.", status: "Not started" },
  { id: 36, title: "Backend Architecture & API", count: 23, level: 8, page: 11, summary: "Versioned APIs, services, queues, workers, validation, logging, and health.", status: "Not started" },
  { id: 37, title: "Testing & QA", count: 16, level: 8, page: 11, summary: "Unit, integration, end-to-end, security, performance, and accessibility testing.", status: "In progress" },
  { id: 38, title: "Tech Stack & Project Structure", count: 17, level: 9, page: 11, summary: "Frontend, backend, PDF, storage, database, and project structure choices.", status: "In progress" },
  { id: 39, title: "UI/UX Design System", count: 15, level: 9, page: 12, summary: "Responsive visual language, themes, accessibility, components, and onboarding.", status: "In progress" },
  { id: 40, title: "Deliverables & Documentation", count: 14, level: 9, page: 12, summary: "Source, API and setup docs, testing, security, deployment, and user guides.", status: "In progress" },
  { id: 41, title: "Deployment & DevOps", count: 13, level: 9, page: 12, summary: "Hosting, CI/CD, SSL, monitoring, backups, scaling, and cost controls.", status: "In progress" },
];

export const featureLevels = [
  "Basic · MVP",
  "Intermediate",
  "Advanced",
  "Smart & AI",
  "Platform & business",
  "Creation & output",
  "Technical & settings",
  "Dashboard & backend",
  "Design & delivery",
];

export const totalRequirements = featureSections.reduce(
  (total, section) => total + section.count,
  0,
);
