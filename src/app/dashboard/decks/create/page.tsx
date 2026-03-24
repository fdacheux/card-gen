// import CardsList from "@/app/components/cardsList/CardsList";

import CreateDeckForm from "../components/CreateDeckForm";


export default function CreateCards() {
  return (
     <div className="flex-col">
      <h1 className="w-full text-xl text-center py-15">Cards Forge</h1>
      <div className="flex-col px-10">
        <div className="pb-4">Formulaire du  deck : (quand crée, redirection sur cardsList) </div>
        {/* <CardsList /> */}
        <CreateDeckForm />
      </div>
     </div>
  );
}
