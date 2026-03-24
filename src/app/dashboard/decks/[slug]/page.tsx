import { getDeck } from "@/src/lib/serverMethods/decks/deckMethods";
import { getUserCardsFromUserIdAndDeckId } from "@/src/lib/serverMethods/cards/cardMethods";
import Card from "../../cards/components/Card";
import CardInterface from "@/src/app/interfaces/CardInterface";
import Image from "next/image";
import Link from "next/link";

export default async function Deck({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  const deckData = await getDeck(slug);
  const cardsList = await getUserCardsFromUserIdAndDeckId(
    deckData.userId.toString(),
    deckData._id.toString(),
  );

  return (
    <div className="ml-5 mt-5">
      <div className="flex gap-5">
        <Image
          src={deckData.coverImg || null}
          alt={`${deckData.title} cover image`}
          width={300}
          height={200}
          className="object-cover rounded-md mb-5"
        />
        <div>
          <h1>Deck : {deckData.title}</h1>
          <p className="text-sm text-gray-500">
            Created on :{" "}
            <time>{new Date(deckData.createdAt).toLocaleDateString()}</time> by{" "}
            <Link href={`/users/public-profile/carabean`} className="italic">
              Cara Bean
            </Link>
          </p>
          <p className="italic">{deckData.description}</p>
        </div>
      </div>
      {cardsList.length > 0 ? (
        <>
          <h2>Number of cards for this deck : {cardsList.length}</h2>
          <ul className="flex flex-wrap">
            {cardsList.map((card: CardInterface, index: number) => (
              <li key={card._id}>
                <div className="flex justify-between items-center w-[250px]">
                  <button className="c-icon-btn c-delete-btn-colors">
                    <span className="sr-only">Delete</span>
                    <Image
                      src="/icons/trash.svg"
                      alt="Delete card"
                      width={20}
                      height={20}
                    />
                  </button>
                  <span>
                    {index + 1}/{cardsList.length}
                  </span>
                </div>
                <div className="block mb-2 hover:scale-101 transition-transform duration-75 ease-in">
                  <Card cardsData={card} isMiniature={true} isLink={true} />
                </div>
              </li>
            ))}
            <li>
              <Link
                href="/dashboard/cards/create"
                className="group relative overflow-hidden flex justify-center items-center border-2 group border-gray-300 shadow-lg rounded-lg w-[340px] h-[478px] px-2 py-2 scale-75 origin-top-left mt-9 -mb-25 -mr-15 cursor-pointer"
              >
                <span className="text-gray-400 text-9xl font-semibold block group-hover:rotate-180 transition-transform duration-200 ease-in">
                  +
                </span>
              </Link>
            </li>
          </ul>
        </>
      ) : (
        <>
          <p>No cards in this deck yet.</p>{" "}
          <Link
            href={`/dashboard/cards/create`}
            className="c-btn c-create-btn-colors"
          >
            Add card
          </Link>
        </>
      )}
    </div>
  );
}
