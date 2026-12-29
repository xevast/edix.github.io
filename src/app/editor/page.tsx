import type { Metadata } from "next";
import { PdfEditor } from "@/components/pdf-editor";

export const metadata: Metadata = {
  title: "PDF editor",
  description: "Open, view, annotate, and export a PDF locally in your browser.",
};

export default function EditorPage() {
  return <PdfEditor />;
}
