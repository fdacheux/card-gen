import Card from "@/src/app/dashboard/cards/components/Card";
import { getDecksByUserId } from "@/src/lib/serverMethods/decks/deckMethods";
import CardForm from "../components/CardForm";

export default async function CreateCard() {
  const decks = await getDecksByUserId("64a7f3f5f1c2b4e8d6a7c9b0"); // Replace with actual user ID
  const parsedDecks =  JSON.stringify(decks);
  return (
    <div className="u-container">
      <div className="">
        <h1>Create a new card</h1>
      </div>
      <div className="flex flex-col lg:flex-row justify-center gap-10">
        <Card />
        <CardForm parsedDecks={parsedDecks} />
      </div>
    </div>
  );
}
