"use client";

import { useState, useRef } from "react";
import GenerateBtn from "./GenerateBtn";

export default function CardsNumberInput({
  sendDataToParent,
}: {
  sendDataToParent: (data: number) => void;
}) {
  const [cardsNumber, setCardsNumber] = useState(0);
  const generateValidationTextRef = useRef<HTMLElement | null>(null);
  function handleClick(cardsNumber: number, e: React.MouseEvent<HTMLButtonElement, MouseEvent>)  {
    e.preventDefault();
    generateValidationTextRef!.current!.textContent
     = "";
    if(cardsNumber < 1 || cardsNumber > 40) {
      generateValidationTextRef!.current!.textContent = "Please enter a number between 1 and 40.";
      return;
    }
    sendDataToParent(cardsNumber);
  }

  return (
    <div className="flex-col flex-wrap pe-10">
      <label htmlFor="cards-number" className="block mb-2 font-semibold">
        Number of cards to generate (max 40):
      </label>
      <span ref={generateValidationTextRef} className="block h-6 text-red-500 text-sm italic"></span>
      <div className="flex gap-5">
        <input
          onChange={(e) => setCardsNumber(Number(e.target.value))}
          type="number"
          name="cards-number"
          id="cards-number"
          className="shadow-md border border-gray-300 rounded-md p-2"
          min={1}
          max={40}
        />
        <GenerateBtn handleClick={(e) => handleClick(cardsNumber, e)}/>
      </div>
    </div>
  );
}
