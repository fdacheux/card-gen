import Card from "@/src/app/dashboard/cards/components/Card";
import CardForm from "../../components/CardForm";
import { getCard } from "@/src/lib/serverMethods/cards/cardMethods";
import CardInterface from "@/src/app/interfaces/CardInterface";
import { getDecksByUserId } from "@/src/lib/serverMethods/decks/deckMethods";

export default async function EditCard({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = await params;
  const card = await getCard(slug);
  const cardData: CardInterface = card;
  const stringifiedCardData = JSON.stringify(cardData);
  const decks = await getDecksByUserId("64a7f3f5f1c2b4e8d6a7c9b0"); // Replace with actual user ID
  const parsedDecks = JSON.stringify(decks);

  return (
    <div className="u-container">
      <div className="">
        <h1>Edit card : {card.title}</h1>
      </div>
      <div className="flex flex-col lg:flex-row justify-center gap-10">
        <Card cardsData={cardData} />
        <CardForm stringifiedCardData={stringifiedCardData} parsedDecks={parsedDecks} />
      </div>
    </div>
  );
}
