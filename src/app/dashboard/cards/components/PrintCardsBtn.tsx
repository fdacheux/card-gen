import Image from "next/image";
import usePdfPreviewState from "@/src/hooks/usePdfPreviewState";
import CardInterface from "@/src/app/interfaces/CardInterface";

export default function PrintCardsBtn({
  cardsNumber,
  cardsData,
}: {
  cardsNumber: number;
  cardsData: CardInterface[];
}) {
  const { handleSetShown, shown, setCardsToPrint, cardsToPrint } = usePdfPreviewState();
  function handleOnClick() {
    if (!shown) {
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      setCardsToPrint(cardsData);
      handleSetShown();
    }
  }
  return (
    <button
      className={`mr-3 c-icon-btn ${cardsNumber === 0 ? "c-disabled-btn" : "c-edit-btn-colors"}`}
      disabled={cardsNumber === 0}
      onClick={() => handleOnClick()}
    >
      <span className="sr-only">Print selected cards</span>
      <Image src="/icons/print.svg" alt="" height={18} width={18} />
    </button>
  );
}
