"use client";

import useCardsListState from "@/src/hooks/useCardsListState";
import { useEffect } from "react";
import DeleteCardsBtn from "./DeleteCardsBtn";
import PrintCardsBtn from "./PrintCardsBtn";
import CardInterface from "@/src/app/interfaces/CardInterface";

export default function CardListToolBox({
  cardsIds,
  cardsData,
}: {
  cardsIds?: { id: string; name: string; checked: boolean }[];
  cardsData: string;
}) {
  const parsedCardsData = JSON.parse(cardsData);
  const {
    areCheckboxesDisplayed,
    setAreCheckboxesDisplayed,
    selectableCards,
    setSelectableCards,
    numberOfSelectedCards,
    handleDeselectAllCards,
    handleSelectAllCards,
  } = useCardsListState();
  const selectedCardsIds = (
    selectableCards: { id: string; name: string; checked: boolean }[],
  ) => {
    const selectedCardsIdsArray = selectableCards
      .filter((card) => card.checked)
      .map((card) => card.id);
      return selectedCardsIdsArray;
  };
  function handleToggleSelectCards(
    cardsIds: { id: string; name: string; checked: boolean }[],
  ) {
    setSelectableCards(cardsIds);
    if (areCheckboxesDisplayed) {
      handleDeselectAllCards();
    }
    setAreCheckboxesDisplayed(!areCheckboxesDisplayed);
  }
  function handleCheckAllCards() {
    handleSelectAllCards();
  }

  useEffect(() => {
    setSelectableCards(cardsIds || []);
  }, []);

  return (
    <div className="flex gap-6">
      <select name="sortBy" id="sortBy">
        <option value="">Sort by:</option>
        <option value="alphabetically">A to Z</option>
        <option value="lastUpdate">Last update</option>
        <option value="creationDate">Creation date</option>
        <option value="Decks">Decks (A to Z)</option>
      </select>

      <div>Filter by : add dropdown with selection here</div>
      <button
        className="c-btn c-primary-btn-colors"
        onClick={() => handleToggleSelectCards(cardsIds || [])}
      >
        Select cards
      </button>
      {areCheckboxesDisplayed && (
        <div className="flex items-center">
          <input
            type="checkbox"
            name="select-all-cards"
            id="select-all-cards"
            className="cursor-pointer"
            onChange={() => handleCheckAllCards()}
            checked={selectableCards.every((card) => card.checked)}
          />
          <label
            htmlFor="select-all-cards"
            className="text-sm flex items-center cursor-pointer mr-2"
          >
            <span className="ml-2 block w-[80px]">
              {selectableCards.every((card) => card.checked)
                ? "Deselect all"
                : "Select all"}
            </span>
          </label>
          <p className="text-sm mr-4">
            Selected cards :
            <span>
              {" "}
              {numberOfSelectedCards}/{selectableCards.length}{" "}
            </span>
          </p>
          <PrintCardsBtn
            cardsNumber={numberOfSelectedCards!}
            cardsData={parsedCardsData.filter((card: CardInterface) => selectedCardsIds(selectableCards).includes(card._id!) && card)}
          />
          <DeleteCardsBtn
            cardsNumber={numberOfSelectedCards!}
            cardsIds={selectedCardsIds(selectableCards)}
            cardsNames={selectableCards
              .filter((card) => card.checked)
              .map((card) => card.name)}
          />
        </div>
      )}
    </div>
  );
}
