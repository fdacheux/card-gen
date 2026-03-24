"use client";
import useToastState from "@/src/hooks/useToastState";

export default function TestsPurposesToastTriggeringBtn() {
  const { handleSetDisplay, handleSetTypeOfToast, setToastText } =
    useToastState();

  function handleOnClick(typeOfToast: string) {
    if (typeOfToast === "success") {
      setToastText("Success alert");
    } else if (typeOfToast === "error") {
      setToastText("Error Alert");
    } else if (typeOfToast === "warning") {
      setToastText("Warning alert");
    } else if (typeOfToast === "info") {
      setToastText("Info alert");
    } else {
      setToastText("And what would you be ?");
    }
    handleSetTypeOfToast(typeOfToast);
    handleSetDisplay();
  }
  return (
    <div className="flex gap-2 mb-2">
      <button
        className="px-3 py-2 border rounded cursor-pointer bg-green-600 text-white"
        onClick={() => handleOnClick("success")}
      >
        Trigger success
      </button>
      <button
        className="px-3 py-2 border rounded cursor-pointer bg-red-500 text-white"
        onClick={() => handleOnClick("error")}
      >
        Trigger error
      </button>
      <button
        className="px-3 py-2 border rounded cursor-pointer bg-orange-600 text-white"
        onClick={() => handleOnClick("warning")}
      >
        Trigger warning
      </button>
      <button
        className="px-3 py-2 border rounded cursor-pointer bg-blue-600 text-white"
        onClick={() => handleOnClick("info")}
      >
        Trigger info
      </button>
      <button
        className="px-3 py-2 border rounded cursor-pointer bg-slate-600 text-white"
        onClick={() => handleOnClick("halflin")}
      >
        Trigger ???
      </button>
    </div>
  );
}
