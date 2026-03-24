import DeckCard from "../../components/DeckCard";
import { getDeck } from "@/src/lib/serverMethods/decks/deckMethods";
import EditDeckForm from "../../components/EditDeckForm";

// import { Types } from "mongoose";

export default async function EditDeck({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = await params;
  const deckData = await getDeck(slug);
  const stringifiedDeckData = JSON.stringify(deckData);
  //   const stringifiedDeckData = JSON.parse(
  //   JSON.stringify(deckData, (key, value) =>
  //     value instanceof Types.ObjectId ? value.toString() : value
  //   )
  // );

  return (
    <div className="ml-5 mt-5">
      <h1>Edit deck : {deckData.title}</h1>
      <div className="flex flex-col w-fit md:min-w-190 md:flex-row gap-y-10 gap-x-5 lg:gap-x-10 border border-gray-400 px-2 lg:px-4 py-4 rounded justify-between items-center">
        <DeckCard deckData={deckData} />
        <EditDeckForm stringifiedDeckData={stringifiedDeckData} />
      </div>
    </div>
  );
}
