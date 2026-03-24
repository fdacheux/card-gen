"use client";
import { CardsListContext } from "../context/cardsListContext";
import { useContext } from "react";

export default function useCardsListState() {
  const context = useContext(CardsListContext);
  if (!context) {
    throw new Error("Something went wrong");
  }
  return context;
}
