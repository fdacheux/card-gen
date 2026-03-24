"use client";
import useCardsListState from "@/src/hooks/useCardsListState";
import useModalState from "@/src/hooks/useModalState";
import useToastState from "@/src/hooks/useToastState";
import { deleteCards } from "@/src/lib/serverActions/cards/cardsServerActions";
import { MouseEvent, useEffect, useRef } from "react";

export default function DeleteCardsModal() {
  const { handleSetDisplay, handleSetTypeOfToast, setToastText } =
    useToastState();
  const { shown, handleSetShown, dispatchedObject, setDispatchedObject } =
    useModalState();
  const { handleDeleteCardsInContext } = useCardsListState();
  const validateDeletionBtnRef = useRef<HTMLButtonElement>(null);

  async function handleDelete() {
    validateDeletionBtnRef.current?.setAttribute("disabled", "true");
    validateDeletionBtnRef.current!.textContent = "Deleting...";
    const cardsIds = dispatchedObject?.cardsIds;

    const result = await deleteCards(cardsIds!);

    if (result.success) {
      if (shown) handleSetShown();
      setDispatchedObject(null);
      handleDeleteCardsInContext(cardsIds!);
      handleSetDisplay();
      handleSetTypeOfToast("success");
      setToastText("Cards successfully deleted");
      validateDeletionBtnRef.current?.removeAttribute("disabled");
      validateDeletionBtnRef.current!.textContent = "Successfully deleted";
    }
    if (result?.error) {
      handleSetDisplay();
      handleSetTypeOfToast("error");
      setToastText("An error has occured, deletion failed.");
      validateDeletionBtnRef.current?.removeAttribute("disabled");
      validateDeletionBtnRef.current!.textContent = "Yes";
    }
  }

  function handleClick() {
    setDispatchedObject(null);
    if (shown) {
      handleSetShown();
      document.body.style.overflow = "auto";
      document.body.style.position = "static";
    }
  }

  function handleClickOutside(e: MouseEvent<HTMLDivElement>) {
    setDispatchedObject(null);
    if (shown) {
      handleSetShown();
      document.body.style.overflow = "auto";
      document.body.style.position = "static";
    }
  }

  useEffect(() => { validateDeletionBtnRef.current!.textContent = "Yes" }, [dispatchedObject])

  return (
    <div
      onClick={(e) => handleClickOutside(e)}
      className={`flex ${!shown && "hidden"} u-background-layer z-50`}
    >
      <div className="c-modal-container">
        <div
          onClick={(e) => e.stopPropagation()}
          className="c-modal-window z-50 "
        >
          <div className="flex-col h-full">
            <div className="flex justify-end items-center h-8 bg-red-700">
              <button
                onClick={handleClick}
                className="px-2 cursor-pointer text-white"
              >
                X
              </button>
            </div>
            <div className="flex-col justify-center content-between h-full bg-zinc-50">
              <div className="flex-col px-2 py-3">
                <p className="text-center text-lg">
                  You are about to delete the cards :{" "}
                  {dispatchedObject?.cardsNames?.map(
                    (cardName: string, index: number) => (
                      <span key={index} className="font-semibold">
                        {cardName}
                        {index < (dispatchedObject?.cardsNames?.length || 0) - 1
                          ? ", "
                          : "."}
                      </span>
                    ),
                  )}
                </p>
                <p className="w-full text-center text-xl text-red-600">
                  This operation is permanent. Do you want to proceed anyway ?
                </p>
              </div>

              <div className="flex  text-white font-semibold  bg-slate-800 ">
                <button
                  onClick={() => handleDelete()}
                  className="w-full py-2 cursor-pointer hover:bg-slate-700"
                  ref={validateDeletionBtnRef}
                >
                  Yes
                </button>
                <div className="border-l border-slate-50"></div>
                <button
                  onClick={handleClick}
                  className="w-full cursor-pointer hover:bg-slate-700"
                >
                  No
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
