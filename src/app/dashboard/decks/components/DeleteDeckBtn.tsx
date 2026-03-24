"use client";

import useModalState from "@/src/hooks/useModalState";

export default function DeleteDeckBtn({
  id,
  deckName,
  cardsNumber,
  cardsIds,
}: {
  id: string;
  deckName: string;
  cardsNumber: number;
  cardsIds?: string[];
}) {
  const { shown, handleSetShown, setDispatchedObject } = useModalState();

  function handleDelete() {
    if (id && deckName)
      setDispatchedObject({
        deckId: id,
        deckName: deckName,
        cardsNumber: cardsNumber,
        cardsIds: cardsIds,
      });
    if (!shown) {
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      handleSetShown();
    }
  }
  return (
    <>
      <button
        className="c-btn c-delete-btn-colors"
        onClick={() => handleDelete()}
      >
        Delete deck
      </button>
    </>
  );
}
