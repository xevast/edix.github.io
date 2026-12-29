import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EDIX PDF | Browser-based PDF tools",
  description:
    "EDIX PDF is building a clear, privacy-first website for working with PDF documents.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
