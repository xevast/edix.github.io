import { create } from "zustand";

export type Point = {
  x: number;
  y: number;
};

export type Stroke = {
  points: Point[];
  color: string;
  width: number;
};

type EditorState = {
  fileName: string | null;
  pageCount: number;
  currentPage: number;
  zoom: number;
  strokes: Record<number, Stroke[]>;
  setDocument: (fileName: string, pageCount: number) => void;
  clearDocument: () => void;
  setCurrentPage: (page: number) => void;
  setZoom: (zoom: number) => void;
  addStroke: (page: number, stroke: Stroke) => void;
  undoStroke: (page: number) => void;
};

export const useEditorStore = create<EditorState>((set) => ({
  fileName: null,
  pageCount: 0,
  currentPage: 1,
  zoom: 1.15,
  strokes: {},
  setDocument: (fileName, pageCount) =>
    set({
      fileName,
      pageCount,
      currentPage: 1,
      strokes: {},
    }),
  clearDocument: () =>
    set({
      fileName: null,
      pageCount: 0,
      currentPage: 1,
      strokes: {},
    }),
  setCurrentPage: (page) =>
    set((state) => ({
      currentPage: Math.min(Math.max(page, 1), state.pageCount || 1),
    })),
  setZoom: (zoom) =>
    set({ zoom: Math.min(Math.max(zoom, 0.6), 2.4) }),
  addStroke: (page, stroke) =>
    set((state) => ({
      strokes: {
        ...state.strokes,
        [page]: [...(state.strokes[page] ?? []), stroke],
      },
    })),
  undoStroke: (page) =>
    set((state) => ({
      strokes: {
        ...state.strokes,
        [page]: (state.strokes[page] ?? []).slice(0, -1),
      },
    })),
}));
