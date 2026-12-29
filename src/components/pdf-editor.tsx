"use client";

import {
  ChangeEvent,
  DragEvent,
  PointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Download,
  FileUp,
  LoaderCircle,
  Minus,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
} from "lucide-react";
import { PDFDocument, rgb } from "pdf-lib";
import {
  GlobalWorkerOptions,
  getDocument,
  type PDFDocumentProxy,
  type PDFDocumentLoadingTask,
  type RenderTask,
} from "pdfjs-dist/legacy/build/pdf.mjs";
import { Point, Stroke, useEditorStore } from "@/lib/editor-store";

GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/legacy/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

const MAX_FILE_SIZE = 25 * 1024 * 1024;
const DEFAULT_INK = "#e51e2a";

function showError(error: unknown): string {
  if (error instanceof Error) return error.message;
  return "The PDF could not be opened. Try another file.";
}

async function releaseLoadingTask(task: PDFDocumentLoadingTask) {
  try {
    await task.destroy();
  } catch (cleanupError) {
    console.error("Could not release a PDF.js loading task.", cleanupError);
  }
}

function drawStrokes(
  context: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  strokes: Stroke[],
  activeStroke?: Stroke,
) {
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.lineCap = "round";
  context.lineJoin = "round";

  for (const stroke of activeStroke ? [...strokes, activeStroke] : strokes) {
    if (stroke.points.length < 1) continue;
    context.strokeStyle = stroke.color;
    context.lineWidth = Math.max(1, stroke.width * canvas.width);
    context.beginPath();
    context.moveTo(
      stroke.points[0].x * canvas.width,
      stroke.points[0].y * canvas.height,
    );
    for (const point of stroke.points.slice(1)) {
      context.lineTo(point.x * canvas.width, point.y * canvas.height);
    }
    if (stroke.points.length === 1) {
      context.lineTo(
        stroke.points[0].x * canvas.width + 0.1,
        stroke.points[0].y * canvas.height + 0.1,
      );
    }
    context.stroke();
  }
}

export function PdfEditor() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const pageCanvasRef = useRef<HTMLCanvasElement>(null);
  const annotationCanvasRef = useRef<HTMLCanvasElement>(null);
  const activeStrokeRef = useRef<Stroke | null>(null);
  const loadingTaskRef = useRef<PDFDocumentLoadingTask | null>(null);
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const [drawingEnabled, setDrawingEnabled] = useState(true);
  const [renderError, setRenderError] = useState("");

  const fileName = useEditorStore((state) => state.fileName);
  const pageCount = useEditorStore((state) => state.pageCount);
  const currentPage = useEditorStore((state) => state.currentPage);
  const zoom = useEditorStore((state) => state.zoom);
  const strokes = useEditorStore((state) => state.strokes);
  const setDocument = useEditorStore((state) => state.setDocument);
  const clearDocument = useEditorStore((state) => state.clearDocument);
  const setCurrentPage = useEditorStore((state) => state.setCurrentPage);
  const setZoom = useEditorStore((state) => state.setZoom);
  const addStroke = useEditorStore((state) => state.addStroke);
  const undoStroke = useEditorStore((state) => state.undoStroke);

  const openFile = useCallback(async (file?: File) => {
    if (!file) return;
    setError("");

    if (!file.name.toLowerCase().endsWith(".pdf")) {
      setError("Choose a file with the .pdf extension.");
      return;
    }
    if (file.size === 0 || file.size > MAX_FILE_SIZE) {
      setError(file.size === 0 ? "That file is empty." : "PDFs must be 25 MiB or smaller.");
      return;
    }

    setBusy(true);
    let candidateTask: PDFDocumentLoadingTask | null = null;
    try {
      const signature = new TextDecoder().decode(
        new Uint8Array(await file.slice(0, 5).arrayBuffer()),
      );
      if (signature !== "%PDF-") {
        throw new Error("This file does not have a valid PDF signature.");
      }

      const bytes = new Uint8Array(await file.arrayBuffer());
      candidateTask = getDocument({ data: bytes });
      const loadedPdf = await candidateTask.promise;
      const oldTask = loadingTaskRef.current;
      loadingTaskRef.current = candidateTask;
      candidateTask = null;
      setPdf(loadedPdf);
      setDocument(file.name, loadedPdf.numPages);
      setRenderError("");
      if (oldTask) void releaseLoadingTask(oldTask);
    } catch (loadError) {
      if (candidateTask) await releaseLoadingTask(candidateTask);
      setError(showError(loadError));
    } finally {
      setBusy(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }, [setDocument]);

  useEffect(() => {
    return () => {
      const loadingTask = loadingTaskRef.current;
      loadingTaskRef.current = null;
      if (loadingTask) void releaseLoadingTask(loadingTask);
      clearDocument();
    };
  }, [clearDocument]);

  useEffect(() => {
    const canvas = pageCanvasRef.current;
    const overlay = annotationCanvasRef.current;
    if (!pdf || !canvas || !overlay) return;

    let cancelled = false;
    let renderTask: RenderTask | undefined;
    setRenderError("");

    const renderPage = async () => {
      const page = await pdf.getPage(currentPage);
      if (cancelled) return;
      const viewport = page.getViewport({ scale: zoom });
      const context = canvas.getContext("2d");
      if (!context) throw new Error("This browser could not create a PDF canvas.");

      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      canvas.style.width = `${viewport.width}px`;
      canvas.style.height = `${viewport.height}px`;
      overlay.width = canvas.width;
      overlay.height = canvas.height;
      overlay.style.width = canvas.style.width;
      overlay.style.height = canvas.style.height;

      renderTask = page.render({ canvas, canvasContext: context, viewport });
      await renderTask.promise;
      if (!cancelled) {
        const overlayContext = overlay.getContext("2d");
        if (overlayContext) {
          drawStrokes(overlayContext, overlay, strokes[currentPage] ?? []);
        }
      }
    };

    void renderPage().catch((renderFailure: unknown) => {
      if (!cancelled && !(renderFailure instanceof Error && renderFailure.name === "RenderingCancelledException")) {
        setRenderError(showError(renderFailure));
      }
    });

    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [pdf, currentPage, zoom, strokes]);

  const getPoint = (event: PointerEvent<HTMLCanvasElement>): Point => {
    const canvas = event.currentTarget;
    const bounds = canvas.getBoundingClientRect();
    return {
      x: Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width)),
      y: Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height)),
    };
  };

  const onPointerDown = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!drawingEnabled || !pdf) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    activeStrokeRef.current = {
      points: [getPoint(event)],
      color: DEFAULT_INK,
      width: 3 / Math.max(1, event.currentTarget.getBoundingClientRect().width),
    };
    const context = event.currentTarget.getContext("2d");
    if (context) {
      drawStrokes(context, event.currentTarget, strokes[currentPage] ?? [], activeStrokeRef.current);
    }
  };

  const onPointerMove = (event: PointerEvent<HTMLCanvasElement>) => {
    const activeStroke = activeStrokeRef.current;
    if (!activeStroke) return;
    activeStroke.points.push(getPoint(event));
    const context = event.currentTarget.getContext("2d");
    if (context) {
      drawStrokes(context, event.currentTarget, strokes[currentPage] ?? [], activeStroke);
    }
  };

  const onPointerUp = (event: PointerEvent<HTMLCanvasElement>) => {
    const activeStroke = activeStrokeRef.current;
    if (!activeStroke) return;
    activeStrokeRef.current = null;
    addStroke(currentPage, activeStroke);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const exportPdf = async () => {
    const sourcePdf = pdf;
    if (!sourcePdf || !fileName) return;
    setBusy(true);
    setError("");
    try {
      const bytes = new Uint8Array(await sourcePdf.getData());
      const editable = await PDFDocument.load(bytes);
      const pages = editable.getPages();
      pages.forEach((page, index) => {
        const pageStrokes = strokes[index + 1] ?? [];
        const { width, height } = page.getSize();
        for (const stroke of pageStrokes) {
          const color = stroke.color.match(/[0-9a-f]{2}/gi)?.map((part) => parseInt(part, 16) / 255);
          if (!color || color.length !== 3 || stroke.points.length < 2) continue;
          for (let pointIndex = 1; pointIndex < stroke.points.length; pointIndex += 1) {
            const start = stroke.points[pointIndex - 1];
            const end = stroke.points[pointIndex];
            page.drawLine({
              start: { x: start.x * width, y: (1 - start.y) * height },
              end: { x: end.x * width, y: (1 - end.y) * height },
              thickness: Math.max(1, stroke.width * width),
              color: rgb(color[0], color[1], color[2]),
              lineCap: 1,
            });
          }
        }
      });

      const saved = await editable.save();
      const blob = new Blob([saved.slice().buffer as ArrayBuffer], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName.replace(/\.pdf$/i, "") + "-annotated.pdf";
      document.body.append(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch (saveError) {
      setError(`Could not export this PDF: ${showError(saveError)}`);
    } finally {
      setBusy(false);
    }
  };

  const clearFile = async () => {
    const loadingTask = loadingTaskRef.current;
    loadingTaskRef.current = null;
    setPdf(null);
    clearDocument();
    setError("");
    setRenderError("");
    if (loadingTask) await releaseLoadingTask(loadingTask);
  };

  const handleFileInput = (event: ChangeEvent<HTMLInputElement>) => {
    void openFile(event.currentTarget.files?.[0]);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    void openFile(event.dataTransfer.files[0]);
  };

  const currentStrokes = strokes[currentPage] ?? [];

  return (
    <main className="editor-app">
      <header className="editor-header">
        <Link className="editor-back" href="/" aria-label="Back to EDIX home">
          <ArrowLeft size={18} aria-hidden="true" /><span>EDIX</span>
        </Link>
        <div className="editor-document-name" title={fileName ?? undefined}>
          {fileName ?? "PDF editor"}
        </div>
        <div className="editor-header-actions">
          {fileName && (
            <button className="button button-primary button-compact" onClick={() => void exportPdf()} disabled={busy}>
              <Download size={16} aria-hidden="true" /> Export PDF
            </button>
          )}
          {fileName && (
            <button className="icon-button" onClick={() => void clearFile()} aria-label="Close document" title="Close document">
              <Trash2 size={17} aria-hidden="true" />
            </button>
          )}
        </div>
      </header>

      {!pdf && (
        <section
          className={`editor-empty${dragging ? " is-dragging" : ""}`}
          onDragOver={(event) => { event.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
        >
          <div className="empty-upload-icon"><FileUp size={28} aria-hidden="true" /></div>
          <h1>Open a PDF to get started</h1>
          <p>Your file is read and edited in this browser. It is not uploaded to EDIX.</p>
          <input
            ref={fileInputRef}
            className="visually-hidden"
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleFileInput}
            aria-label="Choose a PDF file"
          />
          <button className="button button-primary" onClick={() => fileInputRef.current?.click()} disabled={busy}>
            {busy ? <LoaderCircle className="spin" size={17} aria-hidden="true" /> : <FileUp size={17} aria-hidden="true" />}
            {busy ? "Opening PDF…" : "Choose PDF"}
          </button>
          <span className="file-limit">PDF · up to 25 MiB · stays on your device</span>
          {error && <p className="editor-error" role="alert">{error}</p>}
        </section>
      )}

      {pdf && (
        <div className="workspace">
          <aside className="page-sidebar" aria-label="Page navigation">
            <div className="sidebar-heading">PAGES <span>{pageCount}</span></div>
            <div className="page-list">
              {Array.from({ length: pageCount }, (_, index) => {
                const page = index + 1;
                return (
                  <button
                    className={`page-thumb${page === currentPage ? " is-current" : ""}`}
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    aria-current={page === currentPage ? "page" : undefined}
                    aria-label={`Go to page ${page}`}
                  >
                    <span className="page-thumb-paper"><span /><span /><span /></span>
                    <span>Page {page}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          <section className="document-workspace" aria-label="PDF document workspace">
            <div className="editor-toolbar">
              <div className="tool-group">
                <button
                  className={`tool-button${drawingEnabled ? " is-active" : ""}`}
                  onClick={() => setDrawingEnabled((enabled) => !enabled)}
                  aria-pressed={drawingEnabled}
                  title={drawingEnabled ? "Disable drawing" : "Enable drawing"}
                >
                  <Pencil size={17} aria-hidden="true" /><span>Draw</span>
                </button>
                <button
                  className="tool-button"
                  onClick={() => undoStroke(currentPage)}
                  disabled={currentStrokes.length === 0}
                  title="Undo the last stroke on this page"
                >
                  <RotateCcw size={16} aria-hidden="true" /><span>Undo</span>
                </button>
              </div>
              <div className="tool-group page-controls">
                <button
                  className="icon-button"
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage <= 1}
                  aria-label="Previous page"
                ><ChevronLeft size={18} aria-hidden="true" /></button>
                <label className="page-indicator">
                  <input
                    aria-label="Current page number"
                    type="number"
                    min={1}
                    max={pageCount}
                    value={currentPage}
                    onChange={(event) => setCurrentPage(Number(event.currentTarget.value))}
                  />
                  <span>/ {pageCount}</span>
                </label>
                <button
                  className="icon-button"
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage >= pageCount}
                  aria-label="Next page"
                ><ChevronRight size={18} aria-hidden="true" /></button>
              </div>
              <div className="tool-group zoom-controls">
                <button className="icon-button" onClick={() => setZoom(zoom - 0.15)} disabled={zoom <= 0.6} aria-label="Zoom out">
                  <Minus size={16} aria-hidden="true" />
                </button>
                <span>{Math.round(zoom * 100)}%</span>
                <button className="icon-button" onClick={() => setZoom(zoom + 0.15)} disabled={zoom >= 2.4} aria-label="Zoom in">
                  <Plus size={16} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="page-stage">
              <div className="page-stack">
                <canvas ref={pageCanvasRef} className="pdf-canvas" aria-label={`PDF page ${currentPage}`} />
                <canvas
                  ref={annotationCanvasRef}
                  className={`annotation-canvas${drawingEnabled ? " can-draw" : ""}`}
                  aria-label="Freehand annotation layer"
                  onPointerDown={onPointerDown}
                  onPointerMove={onPointerMove}
                  onPointerUp={onPointerUp}
                  onPointerCancel={onPointerUp}
                />
              </div>
              {renderError && <p className="editor-error" role="alert">{renderError}</p>}
            </div>
            <div className="editor-footer">
              <span><span className="privacy-dot" /> Processed in this browser</span>
              <span>{currentStrokes.length} annotation{currentStrokes.length === 1 ? "" : "s"} on this page</span>
            </div>
            {error && <p className="editor-error editor-toast" role="alert">{error}</p>}
          </section>
        </div>
      )}
    </main>
  );
}
