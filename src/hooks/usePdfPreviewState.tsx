"use client";
import { PdfPreviewContext } from "../context/pdfPreviewContext";
import { useContext } from "react";

export default function usePdfPreviewState() {
  const context = useContext(PdfPreviewContext);
  if (!context) {
    throw new Error("Something went wrong");
  }
  return context;
}
