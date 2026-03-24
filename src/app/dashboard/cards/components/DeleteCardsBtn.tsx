"use client";

import useModalState from "@/src/hooks/useModalState";
import Image from "next/image";

export default function DeleteCardsBtn({cardsNumber, cardsIds, cardsNames }: { cardsNumber: number, cardsIds?: string[], cardsNames?: string[] }) {
  const {shown, handleSetShown, setDispatchedObject} = useModalState()

  function handleDelete(){
    if(cardsIds && cardsNames) setDispatchedObject({cardsNumber: cardsNumber, cardsIds: cardsIds, cardsNames: cardsNames})
    if(!shown){
        document.body.style.overflow = "hidden";
        document.body.style.position = "fixed";
      handleSetShown()
    }
  }
  return (
    <>
      <button
        className={`c-icon-btn ${cardsNumber === 0 ? "c-disabled-btn" : "c-delete-btn-colors"}`}
        disabled={cardsNumber === 0}
        onClick={() => handleDelete()}
      >
        <span className="sr-only">Delete selected cards</span>
        <Image src="/icons/trash.svg" alt="" width={20} height={20} />
      </button>
    </>
  );
}
