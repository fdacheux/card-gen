import Image from "next/image";
import styles from "./Card.module.css";
import CardInterface from "@/src/app/interfaces/CardInterface";
import defaultCard from "@/src/app/assests/mockCardData";
import ClickableCardLayer from "./ClickableCardLayer";

export default function Card({
  cardsData,
  isMiniature,
  isLink,
}: {
  cardsData?: CardInterface;
  isMiniature?: boolean;
  isLink?: boolean;
}) {
  const defaultCardData: CardInterface = defaultCard;
  const {
    title,
    iconSrc,
    illustrationSrc,
    type,
    cost,
    ability,
    description,
    additionalInfo,
  } = cardsData || defaultCardData;

  return (
    <div
      className={` z-0 relative overflow-hidden border-2 group border-gray-100 shadow-lg rounded-lg w-[340px] h-[480px] px-2 py-2 bg-[#7a5b3f] ${isMiniature ? "scale-75 origin-top-left -mb-25 -mr-15" : ""}`}
    >
     
      {(isLink && cardsData?.slug) && (
        <ClickableCardLayer slug={cardsData.slug} />
      )}
      <div
        className={` h-full w-full border border-[#7a5c3f4f] bg-white  flex flex-col relative ${styles.cardBg}`}
      >
        <div className="flex justify-between pt-1 px-1">
          <h2>{title ?? "Card's name"}</h2>
          <div className="flex gap-2">
            <div className="h-6 w-6 rounded-full">
              <Image
                src={iconSrc ?? "/leaves-icon.svg"}
                width={20}
                height={20}
                alt=""
                className="cover"
              />
            </div>
          </div>
        </div>
        <div className=" w-full h-60  mt-1 overflow-hidden relative ">
          <Image
            src={illustrationSrc ?? "/images/sample-card-image.png"}
            alt={
              title ? `Illustration of ${title}` : "Sample card illustration"
            }
            // width={318}
            // height={240}
            quality={75}
            fill={true}
            sizes="(max-width: 318px) 100vw"
            className="cover"
            loading="eager"
          />
        </div>
        <div className="flex justify-between border-2 border-[#1c211ac4] text-xs mx-1 mt-1 rounded-lg p-1">
          <div>
            <span className="font-semibold">Type :</span> {type ?? "Elf/Druid"}
          </div>
          <div>
            <span className="font-semibold">Cost : {cost ?? "2"}</span>{" "}
          </div>
        </div>
        <div className="px-2 pt-2">
          {ability && (
            <p className="text-[90%]">
              <span className="font-semibold">Special ability : </span>{" "}
              {ability}
            </p>
          )}

          <p className="italic text-[80%] pt-2">
            {description ??
              `This is a sample description for the card. It provides brief details
            about the content of the card. lorem ipsum dolor sit amet,
            consectetur lore`}
          </p>
        </div>
        {additionalInfo && (
          <div className="flex flex-row  gap-10 justify-between px-2 mt-2 text-sm">
            {additionalInfo.map((info) => (
              <div key={info.id}>
                {info.category && (
                  <span className="font-semibold">{info.category} : </span>
                )}{" "}
                {info.value}
              </div>
            ))}
          </div>
        )}
        <div className="text-center mt-1 text-[60%] absolute bottom-1 w-full">
          <span className="font-semibold ">© Cards Forge</span>
        </div>
      </div>
    </div>
  );
}
