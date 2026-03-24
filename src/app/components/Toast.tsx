"use client";
import { useRef, useEffect } from "react";
import useToastState from "@/src/hooks/useToastState";
import Image from "next/image";

export default function Toast() {
  const { displayed, handleSetDisplay, toastClass, toastText, icon } =
    useToastState();
  const toastRef = useRef<HTMLDivElement>(null);

  function closeToast() {
    handleSetDisplay();
  }



  useEffect(() => {
    function handleClickOutside(event: MouseEvent | TouchEvent) {
      if (!toastRef!.current!.contains(event.target as Node) && displayed) {
        handleSetDisplay();
      }
    }
    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [displayed]);

  return (
    <div
      id="toast-default"
      className={`fixed top-20 right-10 flex items-center w-full max-w-xs py-2 px-3 text-body ${toastClass} rounded shadow ${!displayed && "hidden"}`}
      role="alert"
      ref={toastRef}
    >
      <Image src={icon} alt="" height={30} width={30} />

      <div className="ms-2.5 text-sm border-s border-default ps-3.5">
        <p className="font-semibold">{toastText}</p>
      </div>
      <button
        type="button"
        className="ms-auto flex items-center justify-center text-body hover:rotate-180 transition duration-150 ease-in-out   cursor-pointer bg-transparent box-border border border-transparent hover:bg-neutral-secondary-medium focus:ring-4 focus:ring-neutral-tertiary font-medium leading-5 rounded text-sm h-8 w-8 focus:outline-none"
        data-dismiss-target="#toast-default"
        aria-label="Close"
        onClick={closeToast}
      >
        <span className="sr-only">Close</span>
        <svg
          className="w-5 h-5"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            stroke="#fff"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="4"
            d="M6 18 17.94 6M18 18 6.06 6"
          />
        </svg>
      </button>
    </div>
  );
}
