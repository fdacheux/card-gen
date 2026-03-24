import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ToastContextProvider from "../context/toastContext";
import ModalContextProvider from "../context/modalContext";
import PdfPreviewContextProvider from "../context/pdfPreviewContext";
import Navbar from "./components/Navbar/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cards Forge",
  description: "Create your own cards for boardgames",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col grow`}
      >
        <Navbar />
        <ToastContextProvider>
          <ModalContextProvider>
            <PdfPreviewContextProvider>{children}</PdfPreviewContextProvider>
          </ModalContextProvider>
        </ToastContextProvider>
      </body>
    </html>
  );
}
