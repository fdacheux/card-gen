import DeckInterface from "@/src/app/interfaces/DeckInterface";
import Image from "next/image";

export default async function DeckCard({
  deckData,
}: {
  deckData: DeckInterface;
}) {
  const deck = deckData;
  return (
    <div className="max-w-85 w-85  lg:w-85 lg:min-h-102 h-102 shadow overflow-hidden rounded bg-green-700 text-white border-5 border-neutral-600">
      <Image
        width={340}
        height={180}
        src={deck.coverImg}
        alt={`Image de couverture du deck ${deck.title}`}
        className="max-h-55 h-55"
      />
      <div className="px-2 pt-2 pb-4">
        <div className="flex justify-between items-center pb-2">
          <h2 className="text-lg lg:text-xl font-semibold">{deck.title}</h2>
          {deck.typeIcon && (
            <Image width={30} height={30} src={deck.typeIcon} alt="" />
          )}
        </div>
        <div className="pb-2 text-xs">Main type(s) : <span className="font-semibold">{deck.mainTypes}</span></div>
        <p className="italic text-sm lg:text-md">{deck.description}</p>
      </div>
    </div>
  );
}
