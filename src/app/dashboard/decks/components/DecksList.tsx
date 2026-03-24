import { getDecksByUserId } from "@/src/lib/serverMethods/decks/deckMethods";
import DeckCard from "./DeckCard";
import Link from "next/link";
import DeleteDeckBtn from "./DeleteDeckBtn";
import CardInterface from "@/src/app/interfaces/CardInterface";

export default async function DecksList() {
  const fakeId = "64a7f3f5f1c2b4e8d6a7c9b0";
  const userDecks = await getDecksByUserId(fakeId);
  userDecks.forEach((deck) => {
    deck._id = deck._id.toString();
    deck.cards = deck.cards.map((card: CardInterface) => card?._id?.toString());
  });
  return (
    <ul className="flex gap-5 flex-wrap">
      {userDecks.length > 0 ? (
        userDecks.map((deck, index) => (
          <li key={deck.slug} className="w-fit">
            <div className="flex justify-between mb-1">
              <Link
                href={`/dashboard/decks/edit/${deck.slug}`}
                className="c-btn c-edit-btn-colors"
              >
                Edit deck
              </Link>
              <DeleteDeckBtn
                id={deck._id}
                deckName={deck.title}
                cardsNumber={deck.cards.length}
                cardsIds={deck.cards}
              />
            </div>
            <Link href={`/dashboard/decks/${deck.slug}`}>
              <DeckCard deckData={deck} />
            </Link>
          </li>
        ))
      ) : (
        <li>
          You haven&apos;t created any deck yet.{" "}
          <Link href={"/dashboard/decks/create"}>Create a new deck ?</Link>
        </li>
      )}
    </ul>
  );
}
