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

interface CardsListContextProps {
  areCheckboxesDisplayed: boolean;
  setAreCheckboxesDisplayed: Dispatch<SetStateAction<boolean>>;
  selectableCards: { id: string; name: string; checked: boolean }[];
  // selectableCardsNumber: number;
  // setSelectableCardsNumber: Dispatch<SetStateAction<number>>;
  setSelectableCards: Dispatch<
    SetStateAction<{ id: string; name: string; checked: boolean }[]>
  >;
  numberOfSelectedCards?: number;
  handleSelectAllCards: () => void;
  handleSelectCard: (cardId: string) => void;
  handleDeselectAllCards: () => void;
  handleDeleteCardsInContext: (cardsToDeleteIds: string[]) => void;
}

const CardsListContext = createContext<CardsListContextProps | null>(null);

export default function CardsListContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [areCheckboxesDisplayed, setAreCheckboxesDisplayed] = useState(false);
  const [selectableCards, setSelectableCards] = useState<
    { id: string; name: string; checked: boolean }[]
  >([]);
  const [numberOfSelectedCards, setNumberOfSelectedCards] = useState(0);
  // const [selectableCardsNumber, setSelectableCardsNumber] = useState(
  //   selectableCards.length,
  // );

  const handleSelectAllCards = useCallback(() => {
    const allSelected = selectableCards.every((card) => card.checked);
    const updatedCards = selectableCards.map((card) => ({
      ...card,
      checked: !allSelected,
    }));
    setSelectableCards(updatedCards);
    setNumberOfSelectedCards(!allSelected ? updatedCards.length : 0);
  }, [selectableCards]);

  const handleDeselectAllCards = useCallback(() => {
    const updatedCards = selectableCards.map((card) => ({
      ...card,
      checked: false,
    }));
    setSelectableCards(updatedCards);
    setNumberOfSelectedCards(0);
  }, [selectableCards]);

  const handleSelectCard = useCallback(
    (cardId: string) => {
      const updatedCards = selectableCards.map((card) =>
        card.id === cardId ? { ...card, checked: !card.checked } : card,
      );
      setSelectableCards(updatedCards);
      const selectedCount = updatedCards.filter((card) => card.checked).length;
      setNumberOfSelectedCards(selectedCount);
    },
    [selectableCards],
  );

  const handleDeleteCardsInContext = useCallback(
    (cardsToDeleteIds: string[]) => {
      setNumberOfSelectedCards(0);
      setSelectableCards((prevCards) => {
        const updatedCards = prevCards
          .filter((card) => !cardsToDeleteIds.includes(card.id))
          .map((card) => ({ ...card, checked: false }));

        return updatedCards;
      });
    },
    [],
  );

  const contextValue = useMemo<CardsListContextProps>(
    () => ({
      areCheckboxesDisplayed,
      selectableCards,
      // selectableCardsNumber,
      setSelectableCards,
      setAreCheckboxesDisplayed,
      numberOfSelectedCards,
      handleSelectAllCards,
      handleSelectCard,
      handleDeleteCardsInContext,
      handleDeselectAllCards,
      // setSelectableCardsNumber
    }),
    [
      areCheckboxesDisplayed,
      selectableCards,
      // selectableCardsNumber,
      numberOfSelectedCards,
      handleSelectAllCards,
      handleDeselectAllCards,
      handleSelectCard,
      handleDeleteCardsInContext,
      setSelectableCards,
    ],
  );

  return (
    <CardsListContext.Provider value={contextValue}>
      {children}
    </CardsListContext.Provider>
  );
}

export { CardsListContext };
