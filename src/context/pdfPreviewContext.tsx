"use client";
import {
  createContext,
  Dispatch,
  SetStateAction,
  useState,
  useCallback,
  useMemo,
  useEffect,
} from "react";
import CardInterface from "../app/interfaces/CardInterface";

interface PrintCardsModalDataObject {
  cardsNumber: number;
  cardsIds?: string[];
}
interface PreviewStateContextProps {
  shown: boolean;
  handleSetShown: VoidFunction;
  dispatchedObject: PrintCardsModalDataObject | null;
  setDispatchedObject: Dispatch<
    SetStateAction<PrintCardsModalDataObject | null>
  >;
  cardsToPrint: CardInterface[];
  setCardsToPrint: Dispatch<SetStateAction<CardInterface[]>>;
}
const PdfPreviewContext = createContext<PreviewStateContextProps | null>(null);

export default function PdfPreviewContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [shown, setShown] = useState<boolean>(false);
  const [dispatchedObject, setDispatchedObject] =
    useState<PrintCardsModalDataObject | null>(null);
  const [cardsToPrint, setCardsToPrint] = useState<CardInterface[]>([]);
  const handleSetShown = useCallback(() => {
    setShown((prev) => !prev);
  }, []);
  
  const contextValue = useMemo<PreviewStateContextProps>(
    () => ({
      shown,
      handleSetShown,
      dispatchedObject,
      setDispatchedObject,
      cardsToPrint,
      setCardsToPrint,
    }),
    [
      shown,
      handleSetShown,
      dispatchedObject,
      setDispatchedObject,
      cardsToPrint,
      setCardsToPrint,
    ],
  );
  return (
    <PdfPreviewContext.Provider value={contextValue}>
      {children}
    </PdfPreviewContext.Provider>
  );
}

export { PdfPreviewContext };
