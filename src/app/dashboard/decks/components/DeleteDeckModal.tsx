"use client";
import useModalState from "@/src/hooks/useModalState";
import useToastState from "@/src/hooks/useToastState";
import { deleteDeck } from "@/src/lib/serverActions/decks/decksServerActions";
import { MouseEvent, useEffect } from "react";

export default function DeleteDeckModal() {
  const { handleSetDisplay, handleSetTypeOfToast, setToastText } =
    useToastState();
  const { shown, handleSetShown, dispatchedObject, setDispatchedObject } =
    useModalState();

  async function handleDelete() {
    const parsedId = JSON.parse(dispatchedObject!.deckId!);
    const cardsIds = dispatchedObject?.cardsIds;

    const result = await deleteDeck(parsedId, cardsIds);
    if (result.success) {
      if (shown) handleSetShown();
      setDispatchedObject(null);
      handleSetDisplay();
      handleSetTypeOfToast("success");
      setToastText("Deck successfully deleted");
    }
    if (result?.error) {
      handleSetDisplay();
      handleSetTypeOfToast("error");
      setToastText("An error has occured, deletion failed.");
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
    if (shown) handleSetShown();
  }

  useEffect(() => { }, [dispatchedObject])

  return (
    <div
      onClick={(e) => handleClickOutside(e)}
      className={`flex ${!shown && "hidden"} u-background-layer z-1`}
    >
      <div className="c-modal-container">
        <div
          onClick={(e) => e.stopPropagation()}
          className="c-modal-window z-10"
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
                  You are about to delete the deck :{" "}
                  <span className="font-semibold">
                    {dispatchedObject?.deckName}
                  </span>
                  .
                </p>
                <p className="w-full text-center text-xl text-red-600">
                  This operation is permanent. Do you want to proceed anyway ?
                </p>
              </div>

              <div className=" border-t pb-3 w-90 mx-auto"></div>
              {dispatchedObject?.cardsNumber &&
              dispatchedObject?.cardsNumber > 0 ? (
                <div className="flex-col px-4 pb-4">
                  <div className="flex gap-5 pb-1">
                    <label htmlFor="cardsRemovalCheckbox" className="text-sm ">
                      Do you also want to delete{" "}
                      <span className="font-semibold">
                        all cards ({dispatchedObject?.cardsNumber})
                      </span>{" "}
                      from this deck ?
                    </label>
                    <input
                      type="checkbox"
                      name="cardsRemovalCheckbox"
                      id="cardsRemovalCheckbox"
                      className=""
                    />
                  </div>
                  <p className="italic font-semibold  text-xs/tight">
                    The cards will be deleted permanently and from all other
                    decks and the general cards list.
                    {dispatchedObject?.cardsIds &&
                      ` The cards ids are : ${dispatchedObject.cardsIds.join(", ")}`}
                  </p>
                </div>
              ) : (
                <span className="italic block pb-3 w-full text-center text-sm">
                  No cards are attached to this deck.
                </span>
              )}
              <div className="flex  text-white font-semibold  bg-slate-800 ">
                <button
                  onClick={() => handleDelete()}
                  className="w-full py-2 cursor-pointer hover:bg-slate-700"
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
