import TestPurposesModalTriggeringBtn from "../../components/TestPurposesModalTriggeringBtn";
import TestsPurposesToastTriggeringBtn from "../../components/TestsPurposesToastTriggeringBtn";
import Toast from "../../components/Toast";
import DecksList from "./components/DecksList";
import DeleteDeckModal from "./components/DeleteDeckModal";

export default function Decks() {
  return (
    <main className="p-10 h-full min-h-screen relative">
      <Toast />
      <DeleteDeckModal />
      <h1>Your decks :</h1>
      <TestsPurposesToastTriggeringBtn />
      <TestPurposesModalTriggeringBtn />
      <DecksList />
    </main>
  );
}
