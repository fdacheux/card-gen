"use client";
import PrintCardsDocument from "./PrintCardsDocument";
import dynamic from "next/dynamic";
import usePdfPreviewState from "@/src/hooks/usePdfPreviewState";
import { MouseEvent } from "react";

const PDFViewer = dynamic(
  () => import("@react-pdf/renderer").then((mod) => mod.PDFViewer),
  {
    ssr: false,
    loading: () => <p>Loading...</p>,
  },
);
export default function PDFPreviewModal() {
  const { shown, handleSetShown, cardsToPrint } = usePdfPreviewState();

  function handleClickOutside(e: MouseEvent<HTMLDivElement>) {
    if (shown) {
      handleSetShown();
      document.body.style.overflow = "auto";
      document.body.style.position = "static";
    }
  }

  return (
    <div
      onClick={(e) => handleClickOutside(e)}
      className={`flex ${!shown && "hidden"} u-background-layer z-20`}
    >
      <div className="c-modal-container">
        <div
          onClick={(e) => e.stopPropagation()}
          className="border-8 rounded z-50 bg-white w-[90%] h-[90%] flex justify-center items-center relative"
        >
          <PDFViewer style={{width: '100%', height: '100%'}}>
            <PrintCardsDocument cardsToPrint={cardsToPrint}/>
          </PDFViewer>
        </div>
      </div>
    </div>
  );
}
