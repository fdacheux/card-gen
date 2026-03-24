"use client";
import {
  createContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
  Dispatch,
  SetStateAction,
} from "react";

interface ToastStateContextProps {
  displayed: boolean;
  handleSetDisplay: VoidFunction;
  typeOfToast: string;
  handleSetTypeOfToast: (typeOfToast: string) => void;
  toastClass: string;
  toastText: string;
  setToastText: Dispatch<SetStateAction<string>>;
  icon: string;
  startTimer: boolean;
  setStartTimer: Dispatch<SetStateAction<boolean>>;
}
const ToastContext = createContext<ToastStateContextProps | null>(null);

export default function ToastContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [displayed, setDisplay] = useState<boolean>(false);
  const [typeOfToast, setTypeOfToast] = useState<string>("");
  const [toastClass, setToastClass] = useState<string>("");
  const [toastText, setToastText] = useState<string>("");
  const [icon, setIcon] = useState<string>("/icons/interrogation-mark.svg");
  const [startTimer, setStartTimer] = useState<boolean>(false);

  const handleSetDisplay = useCallback(() => {
    setDisplay((prev) => !prev);
    setStartTimer((prev) => !prev);
  }, []);

  useEffect(() => {
    let timer1: NodeJS.Timeout;
    if (startTimer) {
      timer1 = setTimeout(() => handleSetDisplay(), 5000);
    }
  

    // this will clear Timeout
    // when component unmount like in willComponentUnmount
    // and show will not change to true}
    return () => {
      clearTimeout(timer1);
    };
  }, [handleSetDisplay, startTimer]);

  const handleSetTypeOfToast = useCallback((typeOfToast: string) => {
    switch (typeOfToast) {
      case "error":
        setToastClass("c-toast-error-style");
        setIcon("/icons/circle-cross.svg");
        break;
      case "success":
        setToastClass("c-toast-success-style");
        setIcon("/icons/check.svg");
        break;
      case "warning":
        setToastClass("c-toast-warning-style");
        setIcon("/icons/warning.svg");
        break;
      case "info":
        setToastClass("c-toast-info-style");
        setIcon("/icons/info.svg");
        break;
      default:
        setToastClass("c-toast-default-style");
        setIcon("/icons/interrogation-mark.svg");
        break;
    }
    setTypeOfToast(typeOfToast);
  }, []);

  const contextValue = useMemo<ToastStateContextProps>(
    () => ({
      displayed,
      handleSetDisplay,
      typeOfToast,
      handleSetTypeOfToast,
      toastClass,
      setToastClass,
      toastText,
      setToastText,
      icon,
      setIcon,
      startTimer,
      setStartTimer
    }),
    [
      displayed,
      handleSetDisplay,
      typeOfToast,
      handleSetTypeOfToast,
      toastClass,
      setToastClass,
      toastText,
      setToastText,
      icon,
      setIcon,
      startTimer,
      setStartTimer
    ],
  );
  return (
    <ToastContext.Provider value={contextValue}>
      {children}
    </ToastContext.Provider>
  );
}

export { ToastContext };
