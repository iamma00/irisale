"use client";

import React, { useState, useCallback, useEffect, useRef } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import { Button } from "@/components/ui/Button";
import { LinearProgress } from "@/components/ui/M3Progress";
import { M3Toolbar } from "@/components/ui/M3Overlay";
import {
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Maximize,
  Minimize,
  Download,
  X,
  BookOpen,
  RotateCw,
} from "lucide-react";

// Set worker source for react-pdf
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

interface PdfReaderProps {
  pdfUrl: string;
  title?: string;
  onClose?: () => void;
  initialPage?: number;
  className?: string;
}

export function PdfReader({
  pdfUrl,
  title = "PDF Reader",
  onClose,
  initialPage = 1,
  className = "",
}: PdfReaderProps) {
  const [numPages, setNumPages] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState(initialPage);
  const [scale, setScale] = useState(1.0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [pageInputValue, setPageInputValue] = useState(String(initialPage));
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  // Measure container width for responsive PDF rendering
  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.clientWidth);
      }
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, [isFullscreen]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowLeft":
          e.preventDefault();
          goToPrev();
          break;
        case "ArrowRight":
          e.preventDefault();
          goToNext();
          break;
        case "=":
        case "+":
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            zoomIn();
          }
          break;
        case "-":
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            zoomOut();
          }
          break;
        case "Escape":
          if (isFullscreen) {
            toggleFullscreen();
          } else if (onClose) {
            onClose();
          }
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [numPages, pageNumber, isFullscreen]); // eslint-disable-line react-hooks/exhaustive-deps

  const onDocumentLoadSuccess = useCallback(
    ({ numPages: total }: { numPages: number }) => {
      setNumPages(total);
      setIsLoading(false);
      setLoadingProgress(100);
    },
    [],
  );

  const onDocumentLoadProgress = useCallback(
    ({ loaded, total }: { loaded: number; total: number }) => {
      if (total > 0) {
        setLoadingProgress(Math.round((loaded / total) * 100));
      }
    },
    [],
  );

  const goToPrev = () => {
    setPageNumber((p) => {
      const newPage = Math.max(p - 1, 1);
      setPageInputValue(String(newPage));
      return newPage;
    });
  };

  const goToNext = () => {
    setPageNumber((p) => {
      const newPage = Math.min(p + 1, numPages);
      setPageInputValue(String(newPage));
      return newPage;
    });
  };

  const goToPage = (page: number) => {
    const clamped = Math.max(1, Math.min(page, numPages));
    setPageNumber(clamped);
    setPageInputValue(String(clamped));
  };

  const zoomIn = () => setScale((s) => Math.min(s + 0.2, 3.0));
  const zoomOut = () => setScale((s) => Math.max(s - 0.2, 0.4));
  const resetZoom = () => setScale(1.0);

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      containerRef.current?.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
    setIsFullscreen(!isFullscreen);
  };

  useEffect(() => {
    const handler = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", handler);
    return () => document.removeEventListener("fullscreenchange", handler);
  }, []);

  const handlePageInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPageInputValue(e.target.value);
  };

  const handlePageInputSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(pageInputValue, 10);
    if (!isNaN(parsed)) {
      goToPage(parsed);
    }
  };

  // Calculate responsive page width
  const pdfWidth =
    containerWidth > 0 ? Math.min(containerWidth - 48, 900) * scale : undefined;

  return (
    <div
      ref={containerRef}
      className={`flex flex-col bg-surface dark:bg-surface-dark rounded-2xl overflow-hidden border border-border shadow-lg ${
        isFullscreen ? "fixed inset-0 z-50 rounded-none" : ""
      } ${className}`}
    >
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-3 bg-emerald-container/30 dark:bg-emerald-container/20 border-b border-border">
        <div className="flex items-center gap-3">
          <BookOpen className="size-5 text-emerald opacity-70" />
          <h3 className="font-semibold text-text text-sm truncate max-w-[200px] lg:max-w-none">
            {title}
          </h3>
        </div>

        <div className="flex items-center gap-1">
          {/* Page navigation */}
          <Button
            variant="ghost"
            size="icon"
            onClick={goToPrev}
            disabled={pageNumber <= 1}
            aria-label="Previous page"
          >
            <ChevronLeft className="size-4" />
          </Button>

          <form
            onSubmit={handlePageInputSubmit}
            className="flex items-center gap-1"
          >
            <input
              type="text"
              value={pageInputValue}
              onChange={handlePageInputChange}
              onBlur={() => {
                const parsed = parseInt(pageInputValue, 10);
                if (!isNaN(parsed)) goToPage(parsed);
                else setPageInputValue(String(pageNumber));
              }}
              className="w-12 text-center text-sm font-medium bg-white/50 dark:bg-white/10 border border-border rounded-lg px-1 py-1 focus:outline-none focus:ring-2 focus:ring-emerald/50"
              aria-label="Page number"
            />
            <span className="text-sm text-muted">/ {numPages || "—"}</span>
          </form>

          <Button
            variant="ghost"
            size="icon"
            onClick={goToNext}
            disabled={pageNumber >= numPages}
            aria-label="Next page"
          >
            <ChevronRight className="size-4" />
          </Button>

          {/* Separator */}
          <div className="w-px h-6 bg-border mx-1 hidden sm:block" />

          {/* Zoom controls */}
          <div className="hidden sm:flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={zoomOut}
              aria-label="Zoom out"
            >
              <ZoomOut className="size-4" />
            </Button>
            <button
              onClick={resetZoom}
              className="text-xs font-medium text-muted hover:text-text px-1.5 py-1 rounded transition-colors min-w-[3rem] text-center"
            >
              {Math.round(scale * 100)}%
            </button>
            <Button
              variant="ghost"
              size="icon"
              onClick={zoomIn}
              aria-label="Zoom in"
            >
              <ZoomIn className="size-4" />
            </Button>
          </div>

          {/* Separator */}
          <div className="w-px h-6 bg-border mx-1 hidden sm:block" />

          {/* Actions */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
          >
            {isFullscreen ? (
              <Minimize className="size-4" />
            ) : (
              <Maximize className="size-4" />
            )}
          </Button>

          <a href={pdfUrl} download className="inline-flex">
            <Button variant="ghost" size="icon" aria-label="Download PDF">
              <Download className="size-4" />
            </Button>
          </a>

          {onClose && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              aria-label="Close reader"
            >
              <X className="size-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Loading progress */}
      {isLoading && (
        <LinearProgress value={loadingProgress} variant="emerald" size="sm" />
      )}

      {/* PDF Document */}
      <div
        className={`flex-1 overflow-auto flex justify-center p-4 sm:p-6 bg-black/5 dark:bg-black/20 ${
          isFullscreen ? "h-[calc(100vh-60px)]" : "min-h-[500px] max-h-[80vh]"
        }`}
      >
        <Document
          file={pdfUrl}
          onLoadSuccess={onDocumentLoadSuccess}
          onLoadProgress={onDocumentLoadProgress}
          loading={
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <RotateCw className="size-8 text-emerald animate-spin" />
              <p className="text-muted text-sm">Loading PDF...</p>
            </div>
          }
          error={
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <BookOpen className="size-12 text-muted opacity-40" />
              <p className="text-muted">Failed to load PDF</p>
              <p className="text-xs text-muted opacity-60">
                The PDF file may not be available. Try downloading instead.
              </p>
              <a href={pdfUrl} download>
                <Button variant="emerald" size="sm">
                  <Download className="size-4 mr-2" />
                  Download PDF
                </Button>
              </a>
            </div>
          }
          noData={
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <BookOpen className="size-12 text-muted opacity-40" />
              <p className="text-muted">No PDF file specified</p>
            </div>
          }
        >
          <Page
            pageNumber={pageNumber}
            width={pdfWidth}
            renderTextLayer={true}
            renderAnnotationLayer={true}
            className="shadow-xl rounded-lg overflow-hidden"
            loading={
              <div className="flex items-center justify-center py-20">
                <RotateCw className="size-6 text-emerald animate-spin" />
              </div>
            }
          />
        </Document>
      </div>

      {/* Bottom bar — mobile-friendly navigation */}
      <div className="flex items-center justify-between px-4 py-2 border-t border-border bg-surface dark:bg-surface-dark sm:hidden">
        <Button variant="ghost" size="sm" onClick={zoomOut}>
          <ZoomOut className="size-4 mr-1" /> Zoom−
        </Button>
        <span className="text-xs font-medium text-muted">
          {pageNumber} / {numPages}
        </span>
        <Button variant="ghost" size="sm" onClick={zoomIn}>
          <ZoomIn className="size-4 mr-1" /> Zoom+
        </Button>
      </div>
    </div>
  );
}
