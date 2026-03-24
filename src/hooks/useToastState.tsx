"use client";
import { ToastContext } from "../context/toastContext";
import { useContext } from "react";

export default function useToastState() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("Something went wrong");
  }
  return context;
}
