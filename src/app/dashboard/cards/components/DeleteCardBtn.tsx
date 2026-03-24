"use client";

import Image from "next/image";

export default function DeleteCardBtn({ cardId }: { cardId: string }) {
  function handleDeleteCard(cardId: string) {
    console.log("delete card", cardId);
  }
  return (
    <button
      className="c-icon-btn c-delete-btn-colors"
      onClick={() => handleDeleteCard(cardId)}
    >
      <span className="sr-only">Delete card</span>
      <Image src="/icons/trash.svg" alt="Delete card" width={16} height={16} />
    </button>
  );
}
