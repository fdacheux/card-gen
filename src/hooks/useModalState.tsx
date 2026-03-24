"use client";
import { ModalContext } from "../context/modalContext";
import { useContext } from "react";

export default function useModalState() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("Something went wrong");
  }
  return context;
}
