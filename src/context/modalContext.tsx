"use client";
import {
  createContext,
  Dispatch,
  SetStateAction,
  useState,
  useCallback,
  useMemo,
} from "react";

interface DeleteDeckOrCardsModalDataObject{
    deckId?: string,
    deckName?: string,
    cardsNumber: number,
    cardsIds?: string[],
    cardsNames?: string[]
}
interface ModalStateContextProps {
  shown: boolean;
  handleSetShown: VoidFunction;
  dispatchedObject: DeleteDeckOrCardsModalDataObject | null;
  setDispatchedObject: Dispatch<SetStateAction<DeleteDeckOrCardsModalDataObject | null>>
}
const ModalContext = createContext<ModalStateContextProps | null>(null);

export default function ModalContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [shown, setShown] = useState<boolean>(false);
  const [dispatchedObject, setDispatchedObject] = useState<DeleteDeckOrCardsModalDataObject | null>(null);

  const handleSetShown = useCallback(() => {
    setShown((prev) => !prev);
  }, []);

  const contextValue = useMemo<ModalStateContextProps>(
    () => ({
      shown,
      handleSetShown,
      dispatchedObject,
      setDispatchedObject
    }),
    [shown, handleSetShown, dispatchedObject, setDispatchedObject],
  );
  return (
    <ModalContext.Provider value={contextValue}>
      {children}
    </ModalContext.Provider>
  );
}

export { ModalContext };
