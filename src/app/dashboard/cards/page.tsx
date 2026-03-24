import { getUserCardsFromUserId } from "@/src/lib/serverMethods/cards/cardMethods";
import CardsList from "./components/CardsList";
import CardsListContextProvider from "@/src/context/cardsListContext";
import Toast from "../../components/Toast";
import DeleteCardsModal from "./components/DeleteCardsModal";


export default async function UsersCards() {
  const fakeId = "64a7f3f5f1c2b4e8d6a7c9b0";
  const cardsData = await getUserCardsFromUserId(fakeId);
  const stringyfiedCardsData = JSON.stringify(cardsData);

  return (
    <main className="p-10 h-full min-h-screen relative ">
      <h1>Cards list</h1>
      <Toast />
      <CardsListContextProvider>
        <DeleteCardsModal />
        <CardsList cardsData={stringyfiedCardsData} />
      </CardsListContextProvider>
    </main>
  );
}
