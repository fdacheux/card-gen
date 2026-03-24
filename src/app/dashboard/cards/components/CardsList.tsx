"use client";

import Card from "@/src/app/dashboard/cards/components/Card";
import CardInterface from "@/src/app/interfaces/CardInterface";
import CardListToolBox from "./CardListToolBox";
import useCardsListState from "@/src/hooks/useCardsListState";
import PDFPreviewModal from "./PDFPreviewModal";

const today = Date.now();

export default function UsersCards({ cardsData }: { cardsData: string }) {
  const parsedCardsData: CardInterface[] = JSON.parse(cardsData);
  const allCardsId = parsedCardsData.map((card) => ({
    id: card._id!,
    name: card.title!,
    checked: false,
  }));
  const { areCheckboxesDisplayed, selectableCards, handleSelectCard } =
    useCardsListState();

  function handleOnChangeCheckbox(cardId: string) {
    handleSelectCard(cardId);
  }

  return (
    <>
      {parsedCardsData && parsedCardsData.length >= 1 && (
        <CardListToolBox cardsIds={allCardsId} cardsData={cardsData} />
      )}
      <ul className="flex flex-wrap gap-4 mt-2 justify-center ">
        {parsedCardsData && parsedCardsData.length >= 1 ? (
          parsedCardsData.map((card, index) => (
            <li key={index}>
              <div className="relative flex w-full items-center gap-2 mb-1 justify-end">
                {card.createdAt &&
                  new Date(card.createdAt).getTime() >
                    today - 2 * 24 * 60 * 60 * 1000 && (
                    <div className=" c-new-tag">
                      <span>New</span>
                    </div>
                  )}
                {areCheckboxesDisplayed && (
                  <input
                    type="checkbox"
                    name={`select-card-${card._id}`}
                    id={`select-card-${card._id}`}
                    className="absolute z-1 left-0 cursor-pointer"
                    checked={selectableCards.some(
                      (selectableCard) =>
                        card._id === selectableCard.id &&
                        selectableCard.checked,
                    )}
                    onChange={() => handleOnChangeCheckbox(card!._id!)}
                  />
                )}
                <span className="text-sm z-1">
                  {index + 1}/{parsedCardsData.length}
                </span>
              </div>
              <Card cardsData={card} isLink />
            </li>
          ))
        ) : (
          <li>You haven&apos;t created any card yet !</li>
        )}
      </ul>

      <PDFPreviewModal />
    </>
  );
}
