"use client";
import useModalState from "@/src/hooks/useModalState";

export default function TestPurposesModalTriggeringBtn() {

  const { handleSetShown, shown } = useModalState();
  function handleClick() {
    if (!shown) handleSetShown();
  }
  return (
    <button onClick={() => handleClick()} className="w-30 bg-blue-500 font-semibold my-3 text-white py-2 hover:bg-blue-600 cursor-pointer rounded">
      Open modal
    </button>
  );
}
